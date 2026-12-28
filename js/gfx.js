// Cinderhold graphics engine. WebGL2, deferred 2D lighting on pre-rendered isometric sprites.
// Pass order: ground + sprites -> G-buffer (colour, normal+glow) -> lights -> composite HDR -> particles -> bloom -> grade.
export const PPU = 80, ISO_X = PPU * Math.SQRT1_2, ISO_Y = PPU * Math.SQRT1_2 * .5, ISO_Z = PPU * .8660254;
export const isoX = (x, y) => (x - y) * ISO_X, isoY = (x, y, z = 0) => (x + y) * ISO_Y - z * ISO_Z;
export const toWorld = (sx, sy) => { const a = sx / ISO_X, b = sy / ISO_Y; return { x: (a + b) / 2, y: (b - a) / 2 }; };
let gl, canvas, W = 0, H = 0, PW = 0, PH = 0, hdr = true;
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
  fb.g = target(PW, PH, [c8(PW, PH), c8(PW, PH)]); { const [w, h] = h2(1); fb.l = target(w, h, [hdrTex(w, h)]); } fb.s = target(PW, PH, [hdrTex(PW, PH)]); for (const n of [2, 3, 4]) { const [w, h] = h2(n); fb['b' + n] = target(w, h, [hdrTex(w, h)]); fb['c' + n] = target(w, h, [hdrTex(w, h)]); }
}
export function setZoom(cssW, cssH, z) { view.zoom = z; view.w = cssW / z; view.h = cssH / z; }

// ---- textures ----
export async function loadBitmap(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.blob(); }
export async function upload(blob, repeat = false, premul = true) { const o = { premultiplyAlpha: premul ? 'premultiply' : 'none', colorSpaceConversion: 'none' }; let bmp = await createImageBitmap(blob, o); if (view.low && !repeat && bmp.width > 1024) { try { const s = await createImageBitmap(blob, { ...o, resizeWidth: Math.round(bmp.width * .7), resizeHeight: Math.round(bmp.height * .7), resizeQuality: 'medium' }); bmp.close(); bmp = s; } catch (e) { } } /* phones get smaller pictures, half the memory */ const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp); const w = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (repeat) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); bmp.close && bmp.close(); return t; }
export const freeTex = t => gl.deleteTexture(t);
export function canvasTex(c) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; }
export function setGround(i, t) { groundTex[i] = t; }
export function setSplat(data, n) { if (splatTex && splatTex !== whiteTex) gl.deleteTexture(splatTex); splatTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, splatTex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, data); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }

// ---- frame ----
let slots = [], time = 0;
const bindT = (u, t, loc) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); if (loc) gl.uniform1i(loc, u); };
const go = (f, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); };
const camU = p => { gl.uniform2f(p.u.cam, view.x, view.y); gl.uniform2f(p.u.size, view.w, view.h); };
export function begin(t, worldSize) {
  time = t; pN = lN = sN = 0; slots = []; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); go(fb.g.f, PW, PH); gl.useProgram(P.ground.p); camU(P.ground); gl.uniform1f(P.ground.u.t, t % 1000); gl.uniform1f(P.ground.u.world, worldSize); gl.uniform1f(P.ground.u.del, look.del); { const [a, b, e, r] = look.pool; gl.uniform3fv(P.ground.u.pA, a); gl.uniform3fv(P.ground.u.pB, b); gl.uniform1f(P.ground.u.pE, e); gl.uniform3fv(P.ground.u.pR, r || [b[0] * .8, b[1] * .8, b[2] * .8]); }
  ['g0', 'g1', 'g2', 'g3', 'n0', 'n1', 'n2', 'n3'].forEach((n, i) => bindT(i, groundTex[i], P.ground.u[n])); bindT(8, splatTex, P.ground.u.splat); gl.bindVertexArray(vaoE); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
function flushS() { if (!sN) { slots = []; return; } gl.useProgram(P.sprite.p); camU(P.sprite); const loc = P.sprite.u.T, ids = []; for (let i = 0; i < 7; i++) { const s = slots[i]; bindT(i * 2, s ? s.c : whiteTex); bindT(i * 2 + 1, s ? s.n : whiteTex); ids.push(i * 2, i * 2 + 1); } gl.uniform1iv(loc, ids); gl.bindVertexArray(vaoS); gl.bindBuffer(gl.ARRAY_BUFFER, vboS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sBuf, 0, sN * SF); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, sN); sN = 0; slots = []; }
// at: atlas {c,n,w,h}. f: [x,y,w,h,ax,ay]. o: options
export function sprite(at, f, sx, sy, r, g, b, a, flash, emis, shadow, m0, m1, m2, m3) {
  if (!at || !at.c || !f) return; let s = slots.indexOf(at); if (s < 0) { if (slots.length >= 7) flushS(); s = slots.push(at) - 1; } if (sN >= MAXS) { flushS(); slots = [at]; s = 0; }
  const o = sN++ * SF, B = sBuf; B[o] = sx; B[o + 1] = sy; B[o + 4] = -f[4]; B[o + 5] = -f[5]; B[o + 6] = f[2]; B[o + 7] = f[3]; B[o + 8] = m0; B[o + 9] = m1; B[o + 10] = m2; B[o + 11] = m3; B[o + 12] = f[0] / at.w; B[o + 13] = f[1] / at.h; B[o + 14] = (f[0] + f[2]) / at.w; B[o + 15] = (f[1] + f[3]) / at.h; B[o + 16] = r; B[o + 17] = g; B[o + 18] = b; B[o + 19] = a; B[o + 20] = s; B[o + 21] = shadow ? 1 : 0; B[o + 22] = flash; B[o + 23] = emis;
}
export function light(sx, sy, h, rad, r, g, b, i) { if (lN >= MAXL || i <= .001) return; if (sx + rad < view.x - view.w / 2 || sx - rad > view.x + view.w / 2 || sy + rad * .75 < view.y - view.h / 2 || sy - rad * .75 > view.y + view.h / 2) return; const o = lN++ * LF; lBuf[o] = sx; lBuf[o + 1] = sy; lBuf[o + 2] = h; lBuf[o + 3] = rad; lBuf[o + 4] = r; lBuf[o + 5] = g; lBuf[o + 6] = b; lBuf[o + 7] = i; }
// kind: 0 glow 1 smoke 2 streak 3 ring 4 flame 5 slash 6 warn sector 7 warn lane 8 blob 9 beam
export function part(kind, sx, sy, hw, hh, rot, sq, r, g, b, a, add, seed = 0, ex = 0) { if (pN >= MAXP || a <= .003) return; const o = pN++ * PF, B = pBuf; B[o] = sx; B[o + 1] = sy; B[o + 4] = hw; B[o + 5] = hh; B[o + 6] = rot; B[o + 7] = sq; B[o + 8] = r; B[o + 9] = g; B[o + 10] = b; B[o + 11] = a; B[o + 12] = kind; B[o + 13] = add; B[o + 14] = seed; B[o + 15] = ex; }
export const POOL0 = [[.05, .10, .03], [.26, .42, .08], 1, [.2, .3, .05]]; export const look = { del: 0, pool: POOL0 }; // the Delirium look, 0 to 1
export const night = { dk: [0, 0, 1, 0], dh: [1e9, 0, 1, 1], bk: 0 }; // darkness: one circle, or the whole map
export function end(e) {
  flushS(); gl.bindVertexArray(vaoL); go(fb.l.f, fb.l.w, fb.l.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.blendFunc(gl.ONE, gl.ONE);
  if (lN) { gl.useProgram(P.light.p); camU(P.light); gl.uniform2f(P.light.u.res, fb.l.w, fb.l.h); bindT(0, fb.g.t[1], P.light.u.X); gl.bindBuffer(gl.ARRAY_BUFFER, vboL); gl.bufferSubData(gl.ARRAY_BUFFER, 0, lBuf, 0, lN * LF); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, lN); }
  gl.disable(gl.BLEND); gl.bindVertexArray(vaoE); go(fb.s.f, PW, PH); let p = P.comp; gl.useProgram(p.p); camU(p); bindT(0, fb.g.t[0], p.u.G); bindT(1, fb.g.t[1], p.u.X); bindT(2, fb.l.t[0], p.u.L); gl.uniform3fv(p.u.amb, e.amb); gl.uniform3fv(p.u.fogc, e.fogc); gl.uniform1f(p.u.t, time % 2000); gl.uniform1f(p.u.fog, e.fog); gl.uniform1f(p.u.worldR, e.worldR); gl.uniform4fv(p.u.dk, night.dk); gl.uniform4fv(p.u.dh, night.dh); gl.uniform1f(p.u.bk, night.bk); gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (pN) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); p = P.part; gl.useProgram(p.p); camU(p); gl.uniform1f(p.u.t, time % 1000); gl.uniform3fv(p.u.amb, e.amb); bindT(0, fb.l.t[0], p.u.L); gl.bindVertexArray(vaoP); gl.bindBuffer(gl.ARRAY_BUFFER, vboP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pBuf, 0, pN * PF); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pN); gl.disable(gl.BLEND); gl.bindVertexArray(vaoE); }
  let src = fb.s; for (const n of [2, 3, 4]) { const d = fb['b' + n], x = fb['c' + n]; gl.useProgram(P.down.p); go(d.f, d.w, d.h); bindT(0, src.t[0], P.down.u.T); gl.uniform2f(P.down.u.px, 1 / src.w, 1 / src.h); gl.uniform1f(P.down.u.th, n === 2 ? .75 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.useProgram(P.blur.p); go(x.f, x.w, x.h); bindT(0, d.t[0], P.blur.u.T); gl.uniform2f(P.blur.u.d, 1 / d.w, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); go(d.f, d.w, d.h); bindT(0, x.t[0], P.blur.u.T); gl.uniform2f(P.blur.u.d, 0, 1 / d.h); gl.drawArrays(gl.TRIANGLES, 0, 3); src = d; }
  p = P.final; gl.useProgram(p.p); go(null, PW, PH); bindT(0, fb.s.t[0], p.u.S); bindT(1, fb.b2.t[0], p.u.B1); bindT(2, fb.b3.t[0], p.u.B2); bindT(3, fb.b4.t[0], p.u.B3); gl.uniform2f(p.u.px, 1 / PW, 1 / PH); gl.uniform1f(p.u.t, time); gl.uniform1f(p.u.hurt, e.hurt); gl.uniform1f(p.u.flash, e.flash); gl.uniform3fv(p.u.fcol, e.fcol); gl.uniform1f(p.u.sat, e.sat); gl.uniform1f(p.u.del, look.del); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
  return { parts: pN, lights: lN };
}
