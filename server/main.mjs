/* The Cinderhold server. Players connect here, make or find a room, and every room is a game on its own thread.
   Every message has a number, so a player who loses his connection for less than a minute comes back and gets what he missed.
   Line from a player:  n|json    Line to a player: n|json    "a|n" = I have everything up to n */
import { WebSocketServer } from 'ws'; import http from 'node:http'; import { Worker } from 'node:worker_threads'; import { randomBytes, randomInt } from 'node:crypto'; import fs from 'node:fs';
const E = process.env, PORT = +(E.PORT || 8080), MAXROOMS = +(E.MAXROOMS || 30), AWAY = +(E.AWAY || 60) * 1000, PERIP = +(E.PERIP || 12), ORIGINS = (E.ORIGINS || 'https://gamecreationtech.github.io').split(',');
// the game and the server have to be the same version
const VER = /VER = '([^']+)'/.exec(fs.readFileSync(new URL('../js/log.js', import.meta.url), 'utf8'))[1];
const rooms = new Map(), people = new Map(), ips = new Map(); const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const log = (...a) => console.log(new Date().toISOString().slice(0, 19), ...a);
const clean = (t, n) => String(t ?? '').replace(/[^\p{L}\p{N} _.'-]/gu, '').trim().slice(0, n);
// ---- rooms
function openRoom(wave, pub, name) {
  let id; do id = Array.from({ length: 5 }, () => ABC[randomInt(ABC.length)]).join(''); while (rooms.has(id));
  const r = { id, wave, pub, name, who: new Set(), w: new Worker(new URL('./room.mjs', import.meta.url), { resourceLimits: { maxOldGenerationSizeMb: 256 } }), t: Date.now(), ready: null }; rooms.set(id, r);
  r.ready = new Promise((ok, no) => { const t = setTimeout(() => no(Error('slow')), 20000); r.w.on('message', d => { if (d.up) r.w.postMessage({ open: { wave, bots: [] } }); else if (d.ready) { clearTimeout(t); r.on = true; ok(); } else if (d.err) log('room', id, d.err); else if (d.to) { const p = people.get(d.to); if (p && p.room === r) { if (d.m.startsWith('{"t":"room"')) { const w = JSON.parse(d.m).wave; if (w > 0) r.wave = w; } else tell(p, d.m); } } }); r.w.on('error', e => { log('room', id, 'broke', e.stack || e); no(e); close(r, 'The game stopped because of an error.'); }); });
  r.ready.catch(() => {}); return r; }
function close(r, why) { if (!rooms.delete(r.id)) return; for (const p of r.who) { p.room = null; tell(p, JSON.stringify({ t: 'closed', why })); } r.w.terminate(); }
function out(p) { const r = p.room; if (!r) return; p.room = null; r.who.delete(p); r.w.postMessage({ from: p.id, gone: 1 }); if (!r.who.size) close(r, ''); }
// ---- players
function tell(p, m) { const l = ++p.sent + '|' + m; p.box.push([p.sent, l]); if (p.box.length > 1500) p.box.shift(); if (p.ws && p.ws.readyState === 1) { if (p.ws.bufferedAmount > 4e6) return p.ws.terminate(); p.ws.send(l); } }
const say = (p, m) => tell(p, JSON.stringify(m));
function forget(p) { out(p); people.delete(p.id); if (p.ws) p.ws.terminate(); }
async function hear(p, t) {
  let m; try { m = JSON.parse(t); } catch { return; } if (!m || typeof m !== 'object') return; const k = m.t;
  if (k === 'p' || k === 'ping' || k === 'leave') { if (p.room) { if (k === 'p') p.seen = Date.now(); p.room.w.postMessage({ from: p.id, m: t }); if (k === 'leave') out(p); } else if (k === 'ping') say(p, { t: 'pong', c: +m.c || 0 }); else if (k === 'p') say(p, { t: 'gone' }); return; }
  if (k === 'rooms') { say(p, { t: 'rooms', v: VER, L: [...rooms.values()].filter(r => r.pub && r.who.size && r.who.size < 4).slice(0, 40).map(r => ({ id: r.id, name: r.name, wave: r.wave, n: r.who.size })) }); return; }
  if (k === 'open' || k === 'into') { if (p.busy) return; p.busy = 1; try { out(p); let r; const name = clean(m.name, 16) || 'Player';
      if (k === 'open') { if (rooms.size >= MAXROOMS) return say(p, { t: 'noroom', why: 'The server is full. Try again in a few minutes.' }); r = openRoom(Math.max(1, Math.min(400, m.wave | 0)), !!m.pub, name); } else { r = rooms.get(clean(m.id, 5).toUpperCase()); if (!r) return say(p, { t: 'noroom', why: 'There is no room with that code.' }); if (r.who.size > 3) return say(p, { t: 'noroom', why: 'That room already has 4 players.' }); }
      r.who.add(p); p.room = r; p.seen = Date.now(); try { await r.ready; } catch { close(r, ''); return say(p, { t: 'noroom', why: 'The room did not start.' }); } if (p.room !== r) return; p.name = name; say(p, { t: 'in', v: VER, id: r.id, wave: r.wave, pub: r.pub }); } finally { p.busy = 0; } return; }
  if (k === 'join' && p.room) { m.name = p.name; p.room.w.postMessage({ from: p.id, m: JSON.stringify({ t: 'join', name: p.name, kit: String(m.kit) }) }); } }
const web = http.createServer((q, a) => { a.writeHead(q.url === '/health' ? 200 : 404, { 'content-type': 'text/plain' }); a.end(q.url === '/health' ? `ok rooms ${rooms.size} players ${people.size}` : ''); });
const wss = new WebSocketServer({ server: web, maxPayload: 200000, perMessageDeflate: E.ZIP === '0' ? false : { threshold: 400, concurrencyLimit: 4, zlibDeflateOptions: { level: 1, memLevel: 7 }, serverNoContextTakeover: false }, verifyClient: ({ origin, req }, ok) => { const ip = ipOf(req); if (!ORIGINS.includes('*') && !ORIGINS.includes(origin)) return ok(false, 403); if ((ips.get(ip) || 0) >= PERIP) return ok(false, 429); ok(true); } });
const ipOf = q => E.PROXY ? String(q.headers['x-forwarded-for'] || '').split(',').pop().trim() || q.socket.remoteAddress : q.socket.remoteAddress;
wss.on('connection', (ws, q) => {
  const ip = ipOf(q); ips.set(ip, (ips.get(ip) || 0) + 1); let p = null, n = 0, tb = Date.now(); ws.alive = true; ws.on('pong', () => ws.alive = true); ws.on('error', () => {});
  const hi = setTimeout(() => ws.terminate(), 8000);
  ws.on('message', (d, bin) => { if (bin) return ws.terminate(); const now = Date.now(); if (now - tb > 5000) { n = 0; tb = now; } if (++n > 600) return ws.terminate(); // four times what the game ever sends
    const t = d.toString(), i = t.indexOf('|'); if (i < 1) return ws.terminate(); const a = t.slice(0, i), b = t.slice(i + 1);
    if (!p) { clearTimeout(hi); if (a !== 'hi') return ws.terminate(); let h; try { h = JSON.parse(b); } catch { return ws.terminate(); } const o = typeof h.key === 'string' && people.get(h.key);
      if (o) { p = o; if (p.ws && p.ws !== ws) p.ws.terminate(); p.ws = ws; p.gone = 0; const from = +h.got || 0; if (p.box.length && p.box[0][0] > from + 1) { ws.send('new|'); forget(p); return; } ws.send('back|' + p.heard); for (const [k, l] of p.box) if (k > from) ws.send(l); }
      else { p = { id: randomBytes(18).toString('base64url'), ws, room: null, box: [], sent: 0, heard: 0, gone: 0, name: '' }; people.set(p.id, p); ws.send('key|' + p.id); } return; }
    if (p.ws !== ws) return; if (a === 'a') { const k = +b; while (p.box.length && p.box[0][0] <= k) p.box.shift(); return; } const k = +a; if (!(k > p.heard)) return; p.heard = k; if (k % 20 === 0) ws.send('a|' + k); hear(p, b).catch(e => log(e.stack)); });
  ws.on('close', () => { clearTimeout(hi); ips.set(ip, ips.get(ip) - 1); if (ips.get(ip) < 1) ips.delete(ip); if (p && p.ws === ws) { p.ws = null; p.gone = Date.now(); } });
});
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } const n = Date.now(); for (const p of people.values()) if (p.gone && n - p.gone > (p.room ? AWAY : 15000)) forget(p); for (const p of people.values()) if (p.room && n - p.seen > 90000) out(p); // in a room without playing
  for (const r of rooms.values()) if (r.on && r.who.size) r.w.postMessage({ from: [...r.who][0].id, m: '{"t":"room"}' }); }, 10000);
web.listen(PORT, E.HOST || '0.0.0.0', () => log('Cinderhold server', VER, 'on', PORT, 'rooms', MAXROOMS)); const bye = () => { for (const r of [...rooms.values()]) close(r, 'The server is restarting. Try again in a minute.'); setTimeout(() => process.exit(), 500); }; process.on('SIGTERM', bye); process.on('SIGINT', bye);
