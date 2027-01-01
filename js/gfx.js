// Cinderhold graphics engine. WebGL2, deferred 2D lighting on pre-rendered isometric sprites.
// Pass order: ground + sprites -> G-buffer (colour, normal+glow) -> lights -> composite HDR -> particles -> bloom -> grade.
export const PPU = 80, ISO_X = PPU * Math.SQRT1_2, ISO_Y = PPU * Math.SQRT1_2 * .5, ISO_Z = PPU * .8660254;
export const isoX = (x, y) => (x - y) * ISO_X, isoY = (x, y, z = 0) => (x + y) * ISO_Y - z * ISO_Z;
export const toWorld = (sx, sy) => { const a = sx / ISO_X, b = sy / ISO_Y; return { x: (a + b) / 2, y: (b - a) / 2 }; };
let gl, canvas, W = 0, H = 0, PW = 0, PH = 0, hdr = true; /* the server has no screen */ export const noScreen = x => { gl = x; };
export const view = { x: 0, y: 0, w: 0, h: 0, zoom: 1, quality: 1, low: false };
const FSQ = `#version 300 es
const vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.)); out vec2 uv; void main(){ gl_Position=vec4(P[gl_VertexID],0.,1.); uv=P[gl_VertexID]*.5+.5; }`;
const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + src.split('\n').slice(0, 4).join('\n')); return s; }
function prog(vs, fs) { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), nm = a.name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, a.name); } return { p, u }; }
let P = {}, fb = {}, whiteTex, splatTex, groundTex = [];
function tex(w, h, ifmt, fmt, type, filter = gl.LINEAR) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
function target(w, h, texs) { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); texs.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0)); gl.drawBuffers(texs.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); return { f, w, h, t: texs }; }
const hdrTex = (w, h) => hdr ? tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT) : tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);

// ---- instanced quad batches ----
const SF = 24, MAXS = 4096, PF = 16, MAXP = 5000, LF = 8, MAXL = 220;
const sBuf = new Float32Array(SF * MAXS), pBuf = new Float32Array(PF * MAXP), lBuf = new Float32Array(LF * MAXL);
let sN = 0, pN = 0, lN = 0, vaoS, vboS, vaoP, vboP, vaoL, vboL, vaoE;
function inst(floats, max, layout) { const v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, floats * max * 4, gl.DYNAMIC_DRAW); let o = 0; layout.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, floats * 4, o * 4); gl.vertexAttribDivisor(i, 1); o += n; }); return [v, b]; }

export function init(cv) {
  canvas = cv; gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) return false;
  hdr = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
  P.ground = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; layout(location=0) out vec4 C; layout(location=1) out vec4 X;
uniform vec2 cam,size; uniform float t,world,del,pE; uniform vec3 pA,pB,pR; uniform sampler2D g0,g1,g2,g3,n0,n1,n2,n3,splat; ${NOISE}
void main(){ vec2 s=cam+(vec2(uv.x,1.-uv.y)-.5)*size; vec2 q=vec2(s.x/${ISO_X.toFixed(5)},s.y/${ISO_Y.toFixed(5)}); vec2 w=vec2(q.x+q.y,q.y-q.x)*.5;
 vec4 m=texture(splat,w/world+.5); vec2 T=w/8.; float nz=fbm(w*.9)*.75+vn(w*5.)*.25; vec3 a=texture(g0,T).rgb, na=texture(n0,T).rgb;
 a*=.45+.75*fbm(w*.13+4.); float kc=smoothstep(.42,.58,m.r+(nz-.5)*.5), kp=smoothstep(.45,.55,m.g+(nz-.5)*.35), ks=smoothstep(.35,.6,m.b+(nz-.5)*.4);
 a=mix(a,texture(g3,T*.9).rgb,ks); na=mix(na,texture(n3,T*.9).rgb,ks); a=mix(a,texture(g2,T).rgb,kp); na=mix(na,texture(n2,T).rgb,kp); a=mix(a,texture(g1,T*1.25).rgb*1.05,kc); na=mix(na,texture(n1,T*1.25).rgb,kc);
 float pool=smoothstep(.80,.86,m.b+(nz-.5)*.22), em=0.; if(pool>0.){ float b1=vn(w*3.+vec2(t*.12,t*.07)), b2=vn(w*7.-vec2(t*.2,-t*.16)); vec3 l=mix(pA,pB,smoothstep(.35,.8,b1*.65+b2*.5)); float rim=pool*(1.-smoothstep(.86,.93,m.b+(nz-.5)*.22)); l+=pR*rim*.5; a=mix(a,l,pool); na=mix(na,vec3(.5+(b1-.5)*.25,.5+(b2-.5)*.25,0.),pool); em=pool*(.16+.2*rim)*pE; }
 if(del>0.){ float lm=dot(a,vec3(.35,.5,.15)); a=mix(a,mix(vec3(lm)*vec3(.92,.66,1.12),a*vec3(.9,.66,1.),.4),del*(.74-.3*kc)); if(pool>0.) a=mix(a,mix(vec3(.09,.01,.16),vec3(.5,.1,.85),smoothstep(.35,.8,vn(w*3.+vec2(t*.12,t*.07))*.65+vn(w*7.-vec2(t*.2,-t*.16))*.5)),pool*del); float cr=abs(fbm(w*.42+7.)-.5), ms=smoothstep(.5,.64,fbm(w*.17+31.))*(1.-kc)*(1.-pool); float vein=(smoothstep(.022,.002,cr)+.35*smoothstep(.07,.0,cr))*ms*del*(.7+.3*sin(t*1.3+w.x*.4+w.y*.3)); a=mix(a,vec3(.62,.16,1.),clamp(vein,0.,1.)); em=max(em,vein*.55); }
 a*=1.-m.a*.75; vec3 n=vec3(na.rg*2.-1.,0.); n.z=sqrt(max(0.,1.-dot(n.xy,n.xy))); vec3 v=vec3((n.x+n.y)*.70711, (n.y-n.x)*.35355+n.z*.86603, 0.);
 C=vec4(a,1.); X=vec4(v.xy*.5+.5,em,1.); }`);
  // Dreams: a sea of clouds instead of the ground. It lies deeper than the town, drifts, and slowly changes shape
  P.sky = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; layout(location=0) out vec4 C; layout(location=1) out vec4 X; uniform vec2 cam,size; uniform float t; uniform sampler2D g0; ${NOISE}
void main(){ vec2 s=cam*.86+(vec2(uv.x,1.-uv.y)-.5)*size; vec2 w=vec2(vn(s*.0045+vec2(t*.05,3.)),vn(s*.0045+vec2(9.,-t*.045)))-.5; vec2 T=vec2(3200.,1920.); vec2 a=(s+w*46.+vec2(t*15.,-t*3.))/T, b=(s*.93-w*46.+vec2(t*24.+1300.,t*2.+700.))/T;
 vec3 c=mix(texture(g0,a).rgb,texture(g0,b).rgb,smoothstep(.42,.6,fbm(s*.0016+vec2(t*.02,0.)))); float h=dot(c,vec3(.4,.35,.25)); c=pow(c,vec3(1.75))*(.50+.42*h); C=vec4(c,1.); X=vec4(.5,.80,.26,1.); }`);
  // the other world of the Nightmare: a dark cracked floor that ends in mist
  P.void = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; layout(location=0) out vec4 C; layout(location=1) out vec4 X; uniform vec2 cam,size,cen; uniform float t,rad,k; ${NOISE}
void main(){ vec2 s=cam+(vec2(uv.x,1.-uv.y)-.5)*size; vec2 q=vec2(s.x/${ISO_X.toFixed(5)},s.y/${ISO_Y.toFixed(5)}); vec2 w=vec2(q.x+q.y,q.y-q.x)*.5, p=w-cen; float d=length(p), n=fbm(w*.55+vec2(t*.12,-t*.07));
 vec3 f=vec3(.17,.13,.24)*(.35+1.1*fbm(w*1.25)); float cr=1.-smoothstep(0.,.035,abs(vn(w*.85+vn(w*2.1)*.5)-.5)); float pu=.55+.45*sin(t*1.7-d*1.1); f=mix(f,vec3(.02,.01,.04),cr*.7); vec3 g=vec3(.45,.14,.95)*cr*pu*.75;
 float e=smoothstep(rad-1.1,rad+1.3,d+(n-.5)*2.4); vec3 mist=vec3(.10,.035,.20)*pow(n,2.)*2.2*exp(-max(0.,d-rad)*.16); float rm=exp(-pow((d-rad)*1.5+(n-.5)*2.,2.));
 vec3 c=mix(f+g,mist,e)+vec3(.38,.10,.85)*rm*(.35+.5*n); float em=mix(cr*pu*.8,.75,e)+rm*.7; C=vec4(c*k,1.); X=vec4(.5,.80,clamp(em,0.,1.),1.); }`);
  P.sprite = prog(`#version 300 es
layout(location=0) in vec4 pr; layout(location=1) in vec4 lo; layout(location=2) in vec4 mt; layout(location=3) in vec4 uvr; layout(location=4) in vec4 tint; layout(location=5) in vec4 par;
uniform vec2 cam,size; out vec2 uv; flat out vec4 tn; flat out vec4 pa; void main(){ vec2 k=vec2(gl_VertexID&1,(gl_VertexID>>1)&1); vec2 l=lo.xy+lo.zw*k; vec2 p=pr.xy+vec2(mt.x*l.x+mt.y*l.y,mt.z*l.x+mt.w*l.y); vec2 c=(p-cam)/size*2.; gl_Position=vec4(c.x,-c.y,0.,1.); uv=mix(uvr.xy,uvr.zw,k); tn=tint; pa=par; }`,
    `#version 300 es
precision highp float; in vec2 uv; flat in vec4 tn; flat in vec4 pa; uniform sampler2D T[14]; layout(location=0) out vec4 C; layout(location=1) out vec4 X;
vec4 S(int i){ ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => `if(i==${i}) return texture(T[${i}],uv);`).join('')} return texture(T[13],uv); }
void main(){ int s=int(pa.x+.5)*2; vec4 c=S(s); if(c.a<.004) discard; if(pa.y>.5){ C=vec4(0.,0.,0.,c.a*tn.a); X=vec4(0.); return; }
 vec3 x=S(s+1).rgb; float a=tn.a; vec3 rgb=c.rgb*tn.rgb; rgb=mix(rgb,vec3(1.,.93,.82)*c.a,pa.z); C=vec4(rgb*a,c.a*a); float al=c.a*a; X=vec4(x.rg*al,clamp(x.b*pa.w+pa.z*.3,0.,1.)*al,al); }`);
  P.light = prog(`#version 300 es
layout(location=0) in vec4 a; layout(location=1) in vec4 b; uniform vec2 cam,size; out vec2 d; flat out vec4 A; flat out vec4 B; void main(){ vec2 k=vec2(gl_VertexID&1,(gl_VertexID>>1)&1)*2.-1.; d=k*vec2(a.w,a.w*.75); vec2 p=a.xy+d; vec2 c=(p-cam)/size*2.; gl_Position=vec4(c.x,-c.y,0.,1.); A=a; B=b; }`,
    `#version 300 es
precision highp float; in vec2 d; flat in vec4 A; flat in vec4 B; uniform sampler2D X; uniform vec2 res; out vec4 C;
void main(){ vec2 g=vec2(d.x,(d.y+A.z*.35)*1.75); float r=length(g)/A.w; if(r>1.) discard; float at=1.-r*r; at=at*at/(1.+r*r*5.); vec2 n2=texture(X,gl_FragCoord.xy/res).rg*2.-1.; vec3 n=vec3(n2,sqrt(max(0.,1.-dot(n2,n2)))); vec3 L=normalize(vec3(-d.x,d.y+A.z*.866+12.,-d.y*1.3+A.z*.5+30.)); float nl=max(0.,.22+.95*dot(n,L)); C=vec4(B.rgb*B.a*at*nl,at*B.a); }`);
  P.comp = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D G,X,L; uniform vec2 cam,size; uniform vec3 amb,fogc; uniform vec4 dk,dh; uniform float t,fog,town,worldR,bk; out vec4 C; ${NOISE}
void main(){ vec3 b=texture(G,uv).rgb; vec4 x=texture(X,uv); vec3 l=texture(L,uv).rgb; vec2 s=cam+(vec2(uv.x,1.-uv.y)-.5)*size; vec2 n2=x.rg*2.-1.; float moon=max(0.,dot(vec3(n2,sqrt(max(0.,1.-dot(n2,n2)))),normalize(vec3(-.55,.6,.45))));
 b=pow(b,vec3(2.1)); float df=bk; if(dk.w>0.){ float dq=length((s-dk.xy)*vec2(1.,2.)/dk.z)+(fbm(s*.018+t*.25)-.5)*.16; df=max(df,dk.w*smoothstep(1.05,.93,dq)); } if(df>0.) df*=1.-.62*smoothstep(1.,.1,length((s-dh.xy)/dh.zw)); vec3 c=b*((amb*(.35+1.25*moon)+l)*(1.-df)+df*vec3(.011,.013,.024)*(1.+2.*moon)); c+=b*x.b*1.7+b*b*x.b*1.1;
 vec2 q=vec2(s.x/${ISO_X.toFixed(5)},s.y/${ISO_Y.toFixed(5)}); vec2 w=vec2(q.x+q.y,q.y-q.x)*.5; float f=fbm(w*.11+vec2(t*.05,-t*.03))*.7+fbm(w*.31-vec2(t*.09,t*.02))*.45; f=smoothstep(.42,.95,f)*fog; float edge=smoothstep(worldR-9.,worldR+3.,length(w)); f=max(f,edge*.97);
 c=mix(c,fogc*(.7+l*1.1),f*.62*(1.-edge)+edge); C=vec4(c,1.); }`);
  P.part = prog(`#version 300 es
layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 col; layout(location=3) in vec4 par; uniform vec2 cam,size; out vec2 q; flat out vec4 K; flat out vec4 R; out vec2 suv;
void main(){ vec2 k=vec2(gl_VertexID&1,(gl_VertexID>>1)&1)*2.-1.; q=k; vec2 l=k*b.xy; float s=sin(b.z),c=cos(b.z); vec2 p=a.xy+vec2(l.x*c-l.y*s,l.x*s+l.y*c)*vec2(1.,b.w); vec2 n=(p-cam)/size*2.; gl_Position=vec4(n.x,-n.y,0.,1.); suv=gl_Position.xy*.5+.5; K=col; R=par; }`,
    `#version 300 es
precision highp float; in vec2 q,suv; flat in vec4 K; flat in vec4 R; uniform sampler2D L; uniform vec3 amb; uniform float t; out vec4 C; ${NOISE}
void main(){ int k=int(R.x+.5); float r=length(q),a=0.,add=R.y; vec3 c=K.rgb;
 if(k==0){ a=max(0.,1.-r); a*=a; }                                   // soft glow
 else if(k==1){ float n=fbm(q*1.7+R.z*37.+t*.12); a=smoothstep(1.,.15,r+n*.75-.3); a*=.85; c*=amb*1.4+texture(L,suv).rgb*.9; c*=.75+.5*n; } // smoke
 else if(k==2){ a=max(0.,1.-abs(q.y))*max(0.,1.-abs(q.x)); a=pow(a,.8); c=mix(c,vec3(1.),a*a*.7); }          // streak
 else if(k==3){ float w=R.w; a=smoothstep(w,0.,abs(r-1.+w))*step(r,1.); }                                    // ring
 else if(k==4){ float n=fbm(vec2(q.x*2.2,q.y*2.2+t*3.)+R.z*31.); a=smoothstep(1.,.2,r+n*.8-.28); c=mix(c,mix(vec3(1.,.9,.55),vec3(1.5,.72,.18),R.w),smoothstep(.6-.1*R.w,.0,r+n*.6-.2)); a*=1.1; } // flame
 else if(k==5){ float an=atan(q.y,q.x),h=R.w; float e=smoothstep(h,h*.35,abs(an)); a=e*smoothstep(.45,.93,r)*smoothstep(1.,.95,r)*smoothstep(-h,h,an); c=mix(c,vec3(1.),smoothstep(.85,.97,r)*.8); } // slash arc
 else if(k==6){ float h=R.w,an=abs(atan(q.y,q.x)); a=step(r,1.)*step(an,h); float ed=max(smoothstep(.93,.99,r),smoothstep(h-.07,h-.02,an)*step(h,3.1)); a*=.22+ed*.6+.5*step(r,R.z)*.55; } // warning sector
 else if(k==7){ a=step(abs(q.x),1.)*(.2+.6*smoothstep(.86,.97,max(abs(q.y),abs(q.x)))+.3*step(q.x*.5+.5,R.z)); }  // warning lane
 else if(k==8){ a=smoothstep(1.,.75,r); c*=amb+texture(L,suv).rgb; }                                          // solid lit blob
 else if(k==9){ float y=q.y*.5+.5; a=smoothstep(1.,.0,abs(q.x))*pow(1.-y,.0)*smoothstep(0.,.6,y); a*=a; }      // loot beam
 a*=K.a; C=vec4(c*a,a*(1.-add)); }`);
  P.outl = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D T; uniform vec2 d; uniform vec3 c; out vec4 C;
float A(vec2 o){ return smoothstep(.3,.7,texture(T,uv+o*d).a); }
void main(){ float m=0.,k=0.; for(int i=0;i<12;i++){ float a=float(i)*.5236; vec2 o=vec2(cos(a),sin(a)); m=max(m,A(o)); k=max(k,A(o*2.3)); } float i0=A(vec2(0.)); float l=m*(1.-i0), e=k*(1.-m)*(1.-i0)*.6; C=vec4(c*l,l+e); }`);
  P.down = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D T; uniform vec2 px; uniform float th; out vec4 C; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1)*2.-1.; c+=min(texture(T,uv+o*px*.75).rgb,vec3(6.)); } c*=.25; float l=max(c.r,max(c.g,c.b)); c*=th>0.?smoothstep(th,th+.7,l):1.; C=vec4(c,1.); }`);
  P.blur = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D T; uniform vec2 d; out vec4 C; void main(){ vec3 c=texture(T,uv).rgb*.227; c+=(texture(T,uv+d*1.385).rgb+texture(T,uv-d*1.385).rgb)*.316; c+=(texture(T,uv+d*3.231).rgb+texture(T,uv-d*3.231).rgb)*.0703; C=vec4(c,1.); }`);
  P.final = prog(FSQ, `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D S,B1,B2,B3; uniform vec2 px; uniform float t,hurt,flash,sat,del; uniform vec3 fcol; out vec4 C; ${NOISE}
void main(){ vec2 d=uv-.5; float v=dot(d,d); vec2 ca=d*v*.0045*(1.+hurt*7.+del*(1.6+1.*sin(t*.9))); vec2 uw=uv+del*v*.02*vec2(sin(uv.y*9.+t*.8),cos(uv.x*8.-t*.7)); vec3 c=vec3(texture(S,uw+ca).r,texture(S,uw).g,texture(S,uw-ca).b); vec3 e=texture(S,uv+vec2(px.x,0.)).rgb+texture(S,uv-vec2(px.x,0.)).rgb+texture(S,uv+vec2(0.,px.y)).rgb+texture(S,uv-vec2(0.,px.y)).rgb; c=max(vec3(0.),c+(c-e*.25)*.32);
 c+=texture(B1,uv).rgb*.34+texture(B2,uv).rgb*.3+texture(B3,uv).rgb*.3; c*=1.-smoothstep(.09,.55,v)*.8; c+=fcol*flash; c=mix(c,vec3(.55,.02,.01)*(.4+c),smoothstep(.1,.5,v)*hurt); c=mix(c,c*vec3(.8,.62,1.)+vec3(.010,.0,.018),del*(.2+.8*smoothstep(.06,.42,v)));
 c*=1.22; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.15)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=mix(c,c*vec3(1.05,1.,.93)+vec3(-.006,.0,.012)*(1.-l),.8); c+=(h21(uv*vec2(913.,717.)+fract(t))-.5)*.028; C=vec4(c,1.); }`);
  [vaoS, vboS] = inst(SF, MAXS, [4, 4, 4, 4, 4, 4]);[vaoP, vboP] = inst(PF, MAXP, [4, 4, 4, 4]);[vaoL, vboL] = inst(LF, MAXL, [4, 4]); vaoE = gl.createVertexArray(); gl.bindVertexArray(null);
  whiteTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, whiteTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255])); for (let i = 0; i < 8; i++) groundTex.push(whiteTex); splatTex = whiteTex;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); }); return true;
}
export function resize(cssW, cssH, dpr) {
  const q = view.quality; PW = Math.max(320, Math.round(cssW * dpr * q)); PH = Math.max(200, Math.round(cssH * dpr * q)); if (canvas.width !== PW || canvas.height !== PH) { canvas.width = PW; canvas.height = PH; } else if (fb.g) return;
  for (const k in fb) { fb[k].t.forEach(t => gl.deleteTexture(t)); gl.deleteFramebuffer(fb[k].f); }
  const c8 = (w, h) => tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), h2 = n => [Math.max(2, PW >> n), Math.max(2, PH >> n)];
  fb.g = target(PW, PH, [c8(PW, PH), c8(PW, PH)]); { const [w, h] = h2(1); fb.l = target(w, h, [hdrTex(w, h)]); } fb.s = target(PW, PH, [hdrTex(PW, PH)]); fb.o = target(PW, PH, [c8(PW, PH)]); for (const n of [2, 3, 4]) { const [w, h] = h2(n); fb['b' + n] = target(w, h, [hdrTex(w, h)]); fb['c' + n] = target(w, h, [hdrTex(w, h)]); }
}
export function setZoom(cssW, cssH, z) { view.zoom = z; view.w = cssW / z; view.h = cssH / z; }

// ---- textures ----
export async function loadBitmap(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.blob(); }
export async function upload(blob, repeat = false, premul = true, sz) { const o = { premultiplyAlpha: premul ? 'premultiply' : 'none', colorSpaceConversion: 'none' }; let bmp = null; const k = sz && sz.k || .7; if (view.low && !repeat && sz && sz.w > 1024) try { bmp = await createImageBitmap(blob, { ...o, resizeWidth: Math.round(sz.w * k), resizeHeight: Math.round(sz.h * k), resizeQuality: 'medium' }); } catch (e) { } const small = !!bmp; if (!bmp) bmp = await createImageBitmap(blob, o); if (view.low && !repeat && !small && bmp.width > 1024) { try { const s = await createImageBitmap(blob, { ...o, resizeWidth: Math.round(bmp.width * k), resizeHeight: Math.round(bmp.height * k), resizeQuality: 'medium' }); bmp.close(); bmp = s; } catch (e) { } } /* phones get smaller pictures, half the memory */ const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp); const w = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (repeat) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); bmp.close && bmp.close(); return t; }
export const freeTex = t => gl.deleteTexture(t);
export function canvasTex(c) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; }
export function setGround(i, t) { groundTex[i] = t; }
export function setSplat(data, n) { if (splatTex && splatTex !== whiteTex) gl.deleteTexture(splatTex); splatTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, splatTex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, data); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }

// ---- frame ----
let slots = [], time = 0;
const bindT = (u, t, loc) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); if (loc) gl.uniform1i(loc, u); };
const go = (f, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); };
const camU = p => { gl.uniform2f(p.u.cam, view.x, view.y); gl.uniform2f(p.u.size, view.w, view.h); };
// ---- small 3D models (the sky whales). Each one is drawn into its own picture with real depth, then used like any other sprite ----
const M3 = { ms: null }; const cR = Math.SQRT1_2, c30 = .8660254;
export function meshSet(head, bin, col, glo) { if (M3.set) return; M3.set = { col, glo, k: {} }; const f = new Uint8Array(bin); for (const k in head) { const h = head[k], v = gl.createVertexArray(), b = gl.createBuffer(), e = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, f.subarray(h.v, h.v + h.nv * 16), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.SHORT, true, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 16, 8); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.UNSIGNED_SHORT, true, 16, 12); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, f.subarray(h.i, h.i + h.ni * 2), gl.STATIC_DRAW); gl.bindVertexArray(null); M3.set.k[k] = { ...h, vao: v, b, e }; }
  P.mesh = prog(`#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 u; uniform mat3 R; uniform float s,L,W,ph,flap; uniform vec2 cell; uniform vec4 tr; out vec3 N; out vec2 uv;
void main(){ vec3 q=p*s; float t=max(0.,.5-q.x/L); q.z+=.085*L*t*t*sin(ph-t*3.1); q.y+=.012*L*t*sin(ph*.5-t*2.); float a=max(0.,abs(q.y)-W*.75)*step(t,.68); q.z+=a*flap*sin(ph*.5+.6); q.x-=a*.12*flap*cos(ph*.5+.6);
 vec3 w=R*q, m=R*n; vec2 v=vec2((w.x+w.y)*${cR},(w.y-w.x)*${cR}*.5+w.z*${c30})*80.; float d=(w.x-w.y)*${cR}*${c30}+w.z*.5; gl_Position=vec4(v.x/cell.x,-v.y/cell.y,-d/40.,1.);
 N=vec3((m.x+m.y)*${cR},(m.y-m.x)*${cR}*.5+m.z*${c30},(m.x-m.y)*${cR}*${c30}+m.z*.5); uv=tr.xy+vec2(u.x*2.,1.-u.y*2.)*tr.zw; }`,
    `#version 300 es
precision highp float; in vec3 N; in vec2 uv; uniform sampler2D C0,G0; layout(location=0) out vec4 C; layout(location=1) out vec4 X;
void main(){ vec3 n=normalize(N); if(n.z<0.) n.z=-n.z*.2; vec3 c=pow(texture(C0,uv).rgb,vec3(2.1)); float g=texture(G0,uv).r; float k=max(0.,dot(n,normalize(vec3(-.55,.62,.5)))), b=max(0.,dot(n,normalize(vec3(.75,.35,-.15)))); float gold=clamp((c.r-c.b)*2.4-.25,0.,1.)*step(g,.1); float sp=pow(max(0.,dot(n,normalize(vec3(-.32,.38,.86)))),22.);
 vec3 o=c*(vec3(.24,.25,.34)+k*vec3(1.05,1.08,1.18)+b*b*vec3(.55,.36,.62)); o+=sp*(vec3(.05)+c*gold*1.6); o=mix(o,c*1.15,min(1.,g*1.4)); C=vec4(pow(clamp(o,0.,1.),vec3(1./2.1)),1.); X=vec4(n.xy*.5+.5,clamp(g,0.,1.),1.); }`); }
export const meshReady = () => !!M3.set;
// at: where the picture of this one is kept. yaw, pitch, roll in radians, k: pixels for one pixel of the world
export function mesh(at, kind, yaw, pitch, roll, ph, sc, flap = .5) { const h = M3.set && M3.set.k[kind]; if (!h) return null; const lo = view.low, MW = lo ? 720 : 1280, MH = lo ? 540 : 960, hx = (h.s * sc + .4) * 80, hy = (h.s * .58 + h.W * 1.6 + 1.2) * sc * 80, k = Math.min(lo ? .8 : 1.15, PW / view.w * (lo ? .8 : 1), MW / (2 * hx), MH / (2 * hy)), w = Math.max(8, Math.floor(2 * hx * k)), q = Math.max(8, Math.floor(2 * hy * k));
  if (!M3.ms) { const S = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), rb = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, S, f, MW, MH); return r; }; const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb(gl.RGBA8)); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.RENDERBUFFER, rb(gl.RGBA8)); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb(gl.DEPTH_COMPONENT16)); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); M3.ms = f; }
  if (!at.c || Math.abs(at.w - w) > 2 || Math.abs(at.h - q) > 2) { meshFree(at); at.w = w; at.h = q; at.c = tex(w, q, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE); at.n = tex(w, q, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE); at.fb = [at.c, at.n].map(t => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f; }); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, M3.ms); gl.viewport(0, 0, at.w, at.h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, at.w, at.h); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]); gl.clearBufferfv(gl.COLOR, 1, [.5, .5, 0, 0]); gl.clearBufferfv(gl.DEPTH, 0, [1]);
  const p = P.mesh, a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch), e = Math.cos(roll), f = Math.sin(roll); gl.useProgram(p.p); gl.uniformMatrix3fv(p.u.R, false, [a * c, b * c, -d, a * d * f - b * e, b * d * f + a * e, c * f, a * d * e + b * f, b * d * e - a * f, c * e]); gl.uniform1f(p.u.s, h.s * sc); gl.uniform1f(p.u.L, h.L * sc); gl.uniform1f(p.u.W, h.W * sc); gl.uniform1f(p.u.ph, ph); gl.uniform1f(p.u.flap, flap); gl.uniform2f(p.u.cell, hx, hy); gl.uniform4fv(p.u.tr, h.t); bindT(0, M3.set.col, p.u.C0); bindT(1, M3.set.glo, p.u.G0); gl.bindVertexArray(h.vao); gl.drawElements(gl.TRIANGLES, h.ni, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(null); gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, M3.ms); for (let i = 0; i < 2; i++) { gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, at.fb[i]); gl.blitFramebuffer(0, 0, at.w, at.h, 0, 0, at.w, at.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); } gl.disable(gl.SCISSOR_TEST); at.f = [0, 0, at.w, at.h, at.w / 2, at.h / 2]; at.k = 2 * hx / at.w; return at; }
export function meshFree(at) { if (!at.c) return; gl.deleteTexture(at.c); gl.deleteTexture(at.n); at.fb.forEach(f => gl.deleteFramebuffer(f)); at.c = at.n = null; }
export function begin(t, worldSize) {
  if (look.void) { const v = look.void; time = t; pN = lN = sN = 0; slots = []; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); go(fb.g.f, PW, PH); gl.useProgram(P.void.p); camU(P.void); gl.uniform1f(P.void.u.t, t % 1000); gl.uniform2f(P.void.u.cen, v.x, v.y); gl.uniform1f(P.void.u.rad, v.r); gl.uniform1f(P.void.u.k, v.k); gl.bindVertexArray(vaoE); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); return; }
  if (look.sky) { time = t; pN = lN = sN = 0; slots = []; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); go(fb.g.f, PW, PH); gl.useProgram(P.sky.p); camU(P.sky); gl.uniform1f(P.sky.u.t, t % 4000); bindT(0, look.sky, P.sky.u.g0); gl.bindVertexArray(vaoE); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); return; }
  time = t; pN = lN = sN = 0; slots = []; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); go(fb.g.f, PW, PH); gl.useProgram(P.ground.p); camU(P.ground); gl.uniform1f(P.ground.u.t, t % 1000); gl.uniform1f(P.ground.u.world, worldSize); gl.uniform1f(P.ground.u.del, look.del); { const [a, b, e, r] = look.pool; gl.uniform3fv(P.ground.u.pA, a); gl.uniform3fv(P.ground.u.pB, b); gl.uniform1f(P.ground.u.pE, e); gl.uniform3fv(P.ground.u.pR, r || [b[0] * .8, b[1] * .8, b[2] * .8]); }
  ['g0', 'g1', 'g2', 'g3', 'n0', 'n1', 'n2', 'n3'].forEach((n, i) => bindT(i, groundTex[i], P.ground.u[n])); bindT(8, splatTex, P.ground.u.splat); gl.bindVertexArray(vaoE); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
function flushS() { if (!sN) { slots = []; return; } gl.useProgram(P.sprite.p); camU(P.sprite); const loc = P.sprite.u.T, ids = []; for (let i = 0; i < 7; i++) { const s = slots[i]; bindT(i * 2, s ? s.c : whiteTex); bindT(i * 2 + 1, s ? s.n : whiteTex); ids.push(i * 2, i * 2 + 1); } gl.uniform1iv(loc, ids); gl.bindVertexArray(vaoS); gl.bindBuffer(gl.ARRAY_BUFFER, vboS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sBuf, 0, sN * SF); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, sN); sN = 0; slots = []; }
// at: atlas {c,n,w,h}. f: [x,y,w,h,ax,ay]. o: options
// the outline of your hero: sprites drawn while mark.on is set are drawn once more at the very end, as a thin line on top of everything
export const mark = { on: 0, w: 2, c: [1, 1, 1] }; const oL = [];
function outline() {
  if (!oL.length || !fb.o) { oL.length = 0; return; } const kx = PW / view.w, ky = PH / view.h, w = Math.max(1, mark.w * kx * .8), pad = Math.ceil(w * 3) + 2; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; slots = []; sN = 0;
  for (const q of oL) { const B = q.d; for (let i = 0; i < 4; i++) { const lx = B[4] + B[6] * (i & 1), ly = B[5] + B[7] * (i >> 1), x = B[0] + B[8] * lx + B[9] * ly, y = B[1] + B[10] * lx + B[11] * ly, X = (x - view.x) * kx + PW / 2, Y = PH / 2 - (y - view.y) * ky; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } let s = slots.indexOf(q.at); if (s < 0) { if (slots.length >= 7) continue; s = slots.push(q.at) - 1; } B[19] = 1; B[20] = s; B[21] = B[22] = 0; sBuf.set(B, sN++ * SF); } oL.length = 0;
  x0 = Math.max(0, Math.floor(x0) - pad); y0 = Math.max(0, Math.floor(y0) - pad); x1 = Math.min(PW, Math.ceil(x1) + pad); y1 = Math.min(PH, Math.ceil(y1) + pad); if (x1 <= x0 || y1 <= y0) { sN = 0; slots = []; return; }
  gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, y0, x1 - x0, y1 - y0); go(fb.o.f, PW, PH); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); flushS();
  go(null, PW, PH); const p = P.outl; gl.useProgram(p.p); bindT(0, fb.o.t[0], p.u.T); gl.uniform2f(p.u.d, w / PW, w / PH); gl.uniform3fv(p.u.c, mark.c); gl.bindVertexArray(vaoE); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST); }
export const fade = { a: 1 }; // everything drawn while this is under 1 is see-through: other players' spells and summons
export function sprite(at, f, sx, sy, r, g, b, a, flash, emis, shadow, m0, m1, m2, m3) {
  if (fade.a !== 1) { if (fade.a <= 0) return; a *= fade.a; }
  if (!at || !at.c || !f) return; let s = slots.indexOf(at); if (s < 0) { if (slots.length >= 7) flushS(); s = slots.push(at) - 1; } if (sN >= MAXS) { flushS(); slots = [at]; s = 0; }
  const o = sN++ * SF, B = sBuf; B[o] = sx; B[o + 1] = sy; B[o + 4] = -f[4]; B[o + 5] = -f[5]; B[o + 6] = f[2]; B[o + 7] = f[3]; B[o + 8] = m0; B[o + 9] = m1; B[o + 10] = m2; B[o + 11] = m3; B[o + 12] = f[0] / at.w; B[o + 13] = f[1] / at.h; B[o + 14] = (f[0] + f[2]) / at.w; B[o + 15] = (f[1] + f[3]) / at.h; B[o + 16] = r; B[o + 17] = g; B[o + 18] = b; B[o + 19] = a; B[o + 20] = s; B[o + 21] = shadow ? 1 : 0; B[o + 22] = flash; B[o + 23] = emis; if (mark.on && !shadow && a > .08) oL.push({ at, d: B.slice(o, o + SF) });
}
export function light(sx, sy, h, rad, r, g, b, i) { i *= fade.a; if (lN >= MAXL || i <= .001) return; if (sx + rad < view.x - view.w / 2 || sx - rad > view.x + view.w / 2 || sy + rad * .75 < view.y - view.h / 2 || sy - rad * .75 > view.y + view.h / 2) return; const o = lN++ * LF; lBuf[o] = sx; lBuf[o + 1] = sy; lBuf[o + 2] = h; lBuf[o + 3] = rad; lBuf[o + 4] = r; lBuf[o + 5] = g; lBuf[o + 6] = b; lBuf[o + 7] = i; }
// kind: 0 glow 1 smoke 2 streak 3 ring 4 flame 5 slash 6 warn sector 7 warn lane 8 blob 9 beam
export function part(kind, sx, sy, hw, hh, rot, sq, r, g, b, a, add, seed = 0, ex = 0) { a *= fade.a; if (pN >= MAXP || a <= .003) return; const o = pN++ * PF, B = pBuf; B[o] = sx; B[o + 1] = sy; B[o + 4] = hw; B[o + 5] = hh; B[o + 6] = rot; B[o + 7] = sq; B[o + 8] = r; B[o + 9] = g; B[o + 10] = b; B[o + 11] = a; B[o + 12] = kind; B[o + 13] = add; B[o + 14] = seed; B[o + 15] = ex; }
export const POOL0 = [[.05, .10, .03], [.26, .42, .08], 1, [.2, .3, .05]]; export const look = { del: 0, pool: POOL0, sky: null, void: null }; // the Delirium look, 0 to 1
export const night = { dk: [0, 0, 1, 0], dh: [1e9, 0, 1, 1], bk: 0 }; // darkness: one circle, or the whole map
export function end(e) {
  flushS(); gl.bindVertexArray(vaoL); go(fb.l.f, fb.l.w, fb.l.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE);
  if (lN) { gl.useProgram(P.light.p); camU(P.light); gl.uniform2f(P.light.u.res, fb.l.w, fb.l.h); bindT(0, fb.g.t[1], P.light.u.X); gl.bindBuffer(gl.ARRAY_BUFFER, vboL); gl.bufferSubData(gl.ARRAY_BUFFER, 0, lBuf, 0, lN * LF); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, lN); }
  gl.disable(gl.BLEND); gl.bindVertexArray(vaoE); go(fb.s.f, PW, PH); let p = P.comp; gl.useProgram(p.p); camU(p); bindT(0, fb.g.t[0], p.u.G); bindT(1, fb.g.t[1], p.u.X); bindT(2, fb.l.t[0], p.u.L); gl.uniform3fv(p.u.amb, e.amb); gl.uniform3fv(p.u.fogc, e.fogc); gl.uniform1f(p.u.t, time % 2000); gl.uniform1f(p.u.fog, e.fog); gl.uniform1f(p.u.worldR, e.worldR); gl.uniform4fv(p.u.dk, night.dk); gl.uniform4fv(p.u.dh, night.dh); gl.uniform1f(p.u.bk, night.bk); gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (pN) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); p = P.part; gl.useProgram(p.p); camU(p); gl.uniform1f(p.u.t, time % 1000); gl.uniform3fv(p.u.amb, e.amb); bindT(0, fb.l.t[0], p.u.L); gl.bindVertexArray(vaoP); gl.bindBuffer(gl.ARRAY_BUFFER, vboP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pBuf, 0, pN * PF); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pN); gl.disable(gl.BLEND); gl.bindVertexArray(vaoE); }
  let src = fb.s; for (const n of [2, 3, 4]) { const d = fb['b' + n], x = fb['c' + n]; gl.useProgram(P.down.p); go(d.f, d.w, d.h); bindT(0, src.t[0], P.down.u.T); gl.uniform2f(P.down.u.px, 1 / src.w, 1 / src.h); gl.uniform1f(P.down.u.th, n === 2 ? .75 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.useProgram(P.blur.p); go(x.f, x.w, x.h); bindT(0, d.t[0], P.blur.u.T); gl.uniform2f(P.blur.u.d, 1 / d.w, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); go(d.f, d.w, d.h); bindT(0, x.t[0], P.blur.u.T); gl.uniform2f(P.blur.u.d, 0, 1 / d.h); gl.drawArrays(gl.TRIANGLES, 0, 3); src = d; }
  p = P.final; gl.useProgram(p.p); go(null, PW, PH); bindT(0, fb.s.t[0], p.u.S); bindT(1, fb.b2.t[0], p.u.B1); bindT(2, fb.b3.t[0], p.u.B2); bindT(3, fb.b4.t[0], p.u.B3); gl.uniform2f(p.u.px, 1 / PW, 1 / PH); gl.uniform1f(p.u.t, time); gl.uniform1f(p.u.hurt, e.hurt); gl.uniform1f(p.u.flash, e.flash); gl.uniform3fv(p.u.fcol, e.fcol); gl.uniform1f(p.u.sat, e.sat); gl.uniform1f(p.u.del, look.del); gl.drawArrays(gl.TRIANGLES, 0, 3); outline(); gl.bindVertexArray(null);
  return { parts: pN, lights: lN };
}
