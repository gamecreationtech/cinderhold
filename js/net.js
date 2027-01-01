// The line between a player and the server, with a delay that can be made worse on purpose
import * as M from './game.js';
export const LAGS = [['None', 0, 0, 0], ['Good: 40 ms', 40, 6, 0], ['Normal: 100 ms', 100, 15, 0], ['Far away: 180 ms', 180, 25, 0], ['Bad wifi: 150 ms', 150, 70, .03]];
export const lag = { i: 2 }; const CH = 'cinderhold-room'; let worker = null, chan = null, link = null; export const errors = [];
// one direction: everything arrives late but in order, and a lost message holds up the ones behind it, like on the real internet
const pipe = f => { let t = 0; return m => { const [, ms, j, loss] = LAGS[lag.i], n = performance.now(); let d = ms / 2 + Math.random() * j; if (Math.random() < loss) d += ms + 80; t = Math.max(t, n + d); t - n < 1 ? f(m) : setTimeout(f, t - n, m); }; };
function connect(send) { const wait = {}, l = { up: pipe(send), get: pipe(t => { const m = JSON.parse(t); l.down += t.length; if (m.t === 'bad' || m.t === 'full') { if (wait.hi) { wait.hi(m); delete wait.hi; } } else if (m.t === 'gone') { if (M.NET.onLost) M.NET.onLost(); } else if (wait[m.t]) { wait[m.t](m); delete wait[m.t]; } else M.netGet(m); }), down: 0, upB: 0, send: m => { const t = JSON.stringify(m); l.upB += t.length; l.up(t); }, ask: (m, k, ms = 6000) => new Promise((ok, no) => { wait[k] = ok; l.send(m); setTimeout(() => no(Error('no answer')), ms); }) }; return link = l; }
// this window runs the server, and lets other windows in
export function host(wave, bots) {
  stop(); return new Promise((ok, no) => {
    worker = new Worker(new URL('./server.js', import.meta.url), { type: 'module' }); const t = setTimeout(() => no(Error('The server did not start')), 20000); worker.onerror = e => { errors.push(e.message); no(Error(e.message || 'The server did not start')); };
    const l = connect(m => worker && worker.postMessage({ from: 'me', m })); try { chan = new BroadcastChannel(CH); chan.onmessage = e => { const d = e.data; if (d.up && worker) worker.postMessage({ from: d.from, m: d.m, gone: d.gone }); }; } catch (e) { chan = null; }
    worker.onmessage = e => { const d = e.data; if (d.up) worker.postMessage({ open: { wave, bots } }); else if (d.ready) { clearTimeout(t); ok(l); } else if (d.err) { errors.push(d.err); console.error('server', d.err); } else if (d.to === 'me') l.get(d.m); else if (chan) chan.postMessage({ to: d.to, m: d.m }); };
  });
}
// this window joins the server of another window of the same browser
export function joinOther() { stop(); const me = 'w' + Math.random().toString(36).slice(2); chan = new BroadcastChannel(CH); const l = connect(m => chan && chan.postMessage({ up: 1, from: me, m })); chan.onmessage = e => { if (e.data.to === me) l.get(e.data.m); }; addEventListener('pagehide', () => chan && chan.postMessage({ up: 1, from: me, gone: 1 })); return l; }
export function stop() { if (worker) worker.terminate(); if (chan) chan.close(); worker = chan = link = null; }
export const room = l => l.ask({ t: 'room' }, 'room', 3000), enter = (l, name, kit) => l.ask({ t: 'join', name, kit }, 'hi');
let was = [0, 0, 0], rate = [0, 0]; export const stats = () => { const n = performance.now(); if (link && n - was[0] > 2000) { const s = (n - was[0]) / 1000; rate = [(link.down - was[1]) / s / 1000, (link.upB - was[2]) / s / 1000]; was = [n, link.down, link.upB]; } return { rtt: Math.round(M.NET.rtt), down: rate[0], up: rate[1] }; };
