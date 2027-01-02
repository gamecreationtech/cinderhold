// Touch controls for phones and tablets: a stick for the left thumb, an attack button and spell buttons for the right.
// Nothing here runs with a mouse. A touch turns it on, a real mouse turns it off again.
import * as G from './gfx.js';
import * as M from './game.js';
import * as UI from './ui.js';
import * as W from './world.js';
const $ = i => document.getElementById(i), I = M.input, K = I.k, hyp = Math.hypot;
let use = null, changed = null, stick = null, held = {}, dir = { x: 0, y: 1 }, key = '', btns = [];
export const on = () => !!I.touch;
export const phone = matchMedia('(hover:none) and (pointer:coarse)').matches;
function set(v) { if (!!I.touch === v) return; I.touch = v; document.body.classList.toggle('touch', v); if (!v) { reset(); I.aim = I.show = null; } changed(); }
// a move on the screen as a direction on the ground
const ground = (dx, dy) => { const w = G.toWorld(dx, dy), l = hyp(w.x, w.y) || 1; return { x: w.x / l, y: w.y / l }; };
function reset() { stick = null; I.sm = false; for (const c in held) if (held[c].hold) K[held[c].code] = false; held = {}; I.l = I.r = false; I.rol = 0; K.KeyE = false; I.show = null; for (const b of btns) b.el.classList.remove('dn'); draw(); }
function draw() { const s = $('stk'); s.classList.toggle('on', !!stick); s.style.left = stick ? stick.x0 + 'px' : ''; s.style.top = stick ? stick.y0 + 'px' : ''; s.firstChild.style.transform = stick ? `translate(${stick.kx}px,${stick.ky}px)` : ''; }
function moveStick(e) { let dx = e.clientX - stick.x0, dy = e.clientY - stick.y0; const l = hyp(dx, dy), R = 46; if (l > R * 1.7) { const q = (l - R * 1.7) / l; stick.x0 += dx * q; stick.y0 += dy * q; dx = e.clientX - stick.x0; dy = e.clientY - stick.y0; } const m = hyp(dx, dy), c = Math.min(1, R / (m || 1)); stick.kx = dx * c; stick.ky = dy * c; I.sm = m > 9; if (I.sm) { dir = ground(dx, dy); const a = Math.atan2(dir.y, dir.x) + Math.PI / 4; I.sx = Math.cos(a); I.sy = Math.sin(a); } draw(); }

/* what the game aims at by itself: the closest monster, or the middle of the biggest group for spells */
function foes(r) { const P = M.P, L = P.train ? M.dummies : P.inTown ? [] : M.enemies; return L.filter(e => !(e.hp <= 0) && !e.gone && hyp(e.x - P.x, e.y - P.y) < r + (e.r || 0)); }
function nearest(r) { const P = M.P; let b = null, bd = 1e9; for (const e of foes(r)) { const d = hyp(e.x - P.x, e.y - P.y) + (M.adv() && !P.inTown && M.lineBlocked(P.x, P.y, e.x, e.y) ? 30 : 0); if (d < bd) { bd = d; b = e; } } return b && bd < r + 2 ? { e: b, d: bd } : null; }
function group(r) { const P = M.P, L = foes(r); let b = null, bs = -1e9; for (const e of L) { let s = -hyp(e.x - P.x, e.y - P.y) * .15; for (const o of L) if (hyp(o.x - e.x, o.y - e.y) < 2.6) s++; if (e.d && e.d.boss) s += 4; if (s > bs) { bs = s; b = e; } } return b; }
function node(r) { const P = M.P; if (P.inTown || M.adv() || M.enemies.some(e => e.hp > 0 && !e.gone)) return null; /* resources only once every monster is dead */ let b = null, bd = r; for (const q of W.nodes) { if (q.off) continue; const d = hyp(q.x - P.x, q.y - P.y); if (d < bd) { bd = d; b = q; } } return b && { e: b, d: bd }; }
const at = (d, l) => ({ x: M.P.x + d.x * l, y: M.P.y + d.y * l });
function dragAim(h, r) { const l = hyp(h.dx, h.dy); return at(ground(h.dx, h.dy), r * Math.min(1, l / 80)); }
const FAR = new Set(['scrap', 'hive', 'illus']); // their basic attack reaches 8m
const NEAR = new Set(['rewind', 'flashp']);
function spellAim(h) { if (h.drag) return dragAim(h, 9); const n = nearest(NEAR.has(h.k) ? 9 : 5.5), b = NEAR.has(h.k) ? n && n.e : group(9); return b ? { x: b.x, y: b.y } : at(dir, 5); }

/* called once a frame, before the game moves */
export function update() {
  if (!I.touch) return; const P = M.P, open = UI.isOpen(); if (open || P.dead) { if (stick || I.l || I.r || Object.keys(held).length) reset(); I.aim = at(dir, 5); return; }
  const a = held.LMB, r = held.RMB, h = a || r; I.l = !!a; I.r = !!r; I.show = null; I.aim = at(dir, 5);
  if (h) { if (h.drag) I.aim = at(ground(h.dx, h.dy), 7); else { const n = nearest(FAR.has(M.S.cls) ? 8.5 : M.noGun() && !M.isJ() ? 6 : 12), q = node(M.isJ() ? 5 : 2.4), t = q && !(n && n.d < 4.5) ? q : n; if (t) { I.aim = { x: t.e.x, y: t.e.y }; if (t === q && a && !M.noGun()) { I.l = false; I.r = true; } } } }
  for (const c in held) { const s = held[c]; if (c === 'LMB' || c === 'RMB') continue; if (s.rol) { I.rol = s.drag ? 1 : 0; if (s.drag) I.aim = dragAim(s, 9); } else if (s.hold) I.aim = spellAim(s); else if (s.drag) I.show = dragAim(s, 9); }
}
function cast(h) { const P = M.P, t = spellAim(h); I.aim = t; I.wx = t.x; I.wy = t.y; P.face = Math.atan2(t.y - P.y, t.x - P.x); use(h.code); }

/* the buttons follow the skill bar of the class */
const RING = [[182, 118], [151, 118], [120, 118], [89, 118]];
export function sync() {
  if (!I.touch) return; const L = UI.barNow(), k = L.map(s => s.icon + s.key + (s.off === 2)).join(); const box = $('tbs'); if (k !== key) { key = k; const s0 = stick, m0 = I.sm; reset(); stick = s0; I.sm = m0; draw(); /* the buttons can change while you walk */ btns = []; box.innerHTML = ''; let n = 0;
    L.forEach((s, i) => { if (s.key === 'Passive') { const p = $('tpas'); p.innerHTML = s.icon; p.onclick = () => UI.tapTip('s', i, p); return; } const el = document.createElement('button'); el.className = 'tbn' + (s.key === 'LMB' ? ' big' : '') + (s.off === 2 ? ' lk' : ''); el.innerHTML = `${s.icon}<em></em>${s.key.length === 1 && UI.keyNo(s.key) ? `<kbd>${UI.keyNo(s.key)}</kbd>` : ''}<u></u>`; if (s.key !== 'LMB') { const [a, r] = RING[n++], q = a * Math.PI / 180; el.style.right = 14 - Math.cos(q) * r + 18 + 'px'; el.style.bottom = 14 + Math.sin(q) * r + 18 + 'px'; } box.append(el); const b = { el, i, s }; btns.push(b); bind(b); }); }
  for (const b of btns) { const s = L[b.i]; if (!s) continue; const t = `scaleY(${Math.min(1, s.cd)})`; if (b.t !== t) { b.t = t; b.el.querySelector('em').style.transform = t; } if (b.x !== s.text) { b.x = s.text; b.el.lastChild.textContent = s.text; } const o = s.off && s.off !== 2; if (b.o !== o) { b.o = o; b.el.classList.toggle('off', !!o); } }
}
function bind(b) {
  const id = b.s.key, code = 'Key' + id; b.el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; e.preventDefault(); try { b.el.setPointerCapture(e.pointerId); } catch (_) { } if (b.s.off === 2) { UI.tapTip('s', b.i, b.el); return; } if (UI.isOpen()) return; b.el.classList.add('dn'); const h = held[id] = { p: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, drag: false, code, k: b.s.k, hold: M.holds(b.s.k) }; if (h.hold) K[code] = true; if (h.k === 'roller') { h.rol = 1; cast(h); } });
  b.el.addEventListener('pointermove', e => { const h = held[id]; if (!h || h.p !== e.pointerId) return; h.dx = e.clientX - h.x; h.dy = e.clientY - h.y; if (hyp(h.dx, h.dy) > 18) h.drag = true; });
  const up = ok => e => { const h = held[id]; if (!h || h.p !== e.pointerId) return; b.el.classList.remove('dn'); delete held[id]; if (h.hold) K[code] = false; else if (h.rol) I.rol = 0; else if (ok && id !== 'LMB' && id !== 'RMB') cast(h); };
  b.el.addEventListener('pointerup', up(true)); b.el.addEventListener('pointercancel', up(false));
}
export function init(o) {
  use = o.use; changed = o.changed;
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') set(true); else if (e.pointerType === 'mouse') set(false); }, true); addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) set(false); }, true);
  $('c').addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' || !M.playing || stick || e.clientX > innerWidth * .6) return; stick = { p: e.pointerId, x0: e.clientX, y0: e.clientY, kx: 0, ky: 0 }; draw(); });
  addEventListener('pointermove', e => { if (stick && stick.p === e.pointerId) moveStick(e); }); const end = e => { if (stick && stick.p === e.pointerId) { stick = null; I.sm = false; draw(); } K.KeyE = false; }; addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('blur', reset);
  $('prompt').addEventListener('pointerdown', e => { if (!I.touch) return; e.stopPropagation(); if (UI.promptAct() === 'e') K.KeyE = true; }); $('prompt').addEventListener('click', () => { if (!I.touch) return; const a = UI.promptAct(); if (a === 'b') UI.open('build'); else if (a === 't') M.recall(); else if (a === 'e') UI.interact(); });
  $('sp').addEventListener('click', () => { if (I.touch) UI.open('skills'); }); $('buffs').addEventListener('pointerdown', e => { const b = I.touch && e.target.closest('.bf'); if (b) UI.tapTip('b', [...$('buffs').children].indexOf(b), b); });
  document.addEventListener('gesturestart', e => e.preventDefault()); if (phone) set(true);
}
