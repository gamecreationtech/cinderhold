// The game server: the same game with no screen. It runs in a worker of the page for now, and on a rented computer later.
// In: {from, m} from a player. Out: {to, m} to a player. from and to are the line a player is on
import './headless.js';
const M = await import('./game.js'), meta = await (await fetch(new URL('../a/meta.json', import.meta.url))).json();
const pidOf = new Map(), lineOf = new Map(); let wave = 1;
const put = (to, m) => postMessage({ to, m: JSON.stringify(m) });
const leave = from => { const p = pidOf.get(from); if (!p) return; M.srvLeave(p); pidOf.delete(from); lineOf.delete(p); };
const seen = new Map();
function get({ from, m, open, gone }) {
  if (open) { wave = open.wave; M.srvInit(meta, wave, Math.random() * 1e9 | 0); for (const b of open.bots) M.srvJoin(M.botKit(b, wave), 'Robot', 1); setInterval(loop, 33); postMessage({ ready: 1 }); return; }
  if (gone) return leave(from); m = JSON.parse(m); seen.set(from, performance.now());
  if (m.t === 'room') put(from, { t: 'room', wave: M.NET.wv, n: M.NET.pid.length });
  else if (m.t === 'join') { if (M.NET.pid.length > 3) return put(from, { t: 'full' }); { const why = M.kitWhy(m.kit); if (why) return put(from, { t: 'bad', why }); } leave(from); const pid = M.srvJoin(m.kit, String(m.name).slice(0, 24)); pidOf.set(from, pid); lineOf.set(pid, from); put(from, M.srvHi(pid)); }
  else if (m.t === 'ping') put(from, { t: 'pong', c: m.c }); else if (m.t === 'leave') leave(from); else if (pidOf.has(from)) M.srvGet(pidOf.get(from), m); else if (m.t === 'p') put(from, { t: 'gone' });
}
onmessage = e => { try { get(e.data); } catch (x) { postMessage({ err: String(x.stack || x).slice(0, 600) }); } };
let last = performance.now(), k = 0; postMessage({ up: 1 });
function loop() {
  const n = performance.now(), dt = Math.min(.05, (n - last) / 1000); last = n;
  try { M.srvTick(dt); if (++k % 2 === 0) M.srvSend((pid, m) => { if (lineOf.has(pid)) put(lineOf.get(pid), m); }); } catch (x) { postMessage({ err: String(x.stack || x).slice(0, 600) }); }
  if (k % 30 === 0) for (const p of M.srvOuts()) if (lineOf.has(p)) leave(lineOf.get(p));
  if (k % 60 === 0) for (const [f, t] of seen) if (pidOf.has(f) && n - t > 60000) leave(f); // closed the window, or lost the internet for a minute
}
