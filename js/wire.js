// A line to the real server. Every message has a number: after a lost connection both sides send again what the other one missed
export function wire(url, hear, lost, WS = globalThis.WebSocket) {
  let ws = null, key = '', got = 0, sent = 0, box = [], tries = 0, dead = false, since = performance.now(), timer = 0, last = performance.now(), hold = 0;
  const L = { down: 0, up: 0, on: false, send, drop, stop, away: () => L.on ? 0 : (performance.now() - since) / 1000 };
  function go() {
    if (dead) return; if (hold > performance.now()) { timer = setTimeout(go, 200); return; } let w; try { w = new WS(url); } catch (e) { return fail(); } ws = w; const t = setTimeout(() => w.close(), 6000);
    w.onopen = () => { last = performance.now(); w.send('hi|' + JSON.stringify(key ? { key, got } : {})); };
    w.onmessage = e => { if (ws !== w) return; last = performance.now(); const d = String(e.data), i = d.indexOf('|'), a = d.slice(0, i), b = d.slice(i + 1); L.down += d.length;
      if (a === 'key') { key = b; up(t); for (const m of box) put(m[1]); } else if (a === 'back') { ack(+b); up(t); for (const m of box) put(m[1]); } else if (a === 'new') { stop(); lost('away'); } else if (a === 'a') ack(+b);
      else if (+a > got) { got = +a; if (got % 20 === 0) put('a|' + got); hear(b); } };
    w.onclose = () => { clearTimeout(t); if (ws === w) fail(); }; w.onerror = () => {}; }
  const up = t => { clearTimeout(t); L.on = true; tries = 0; }, ack = n => { while (box.length && box[0][0] <= n) box.shift(); };
  function put(t) { if (ws && ws.readyState === 1) { L.up += t.length; ws.send(t); } }
  function send(m) { const t = ++sent + '|' + m; box.push([sent, t]); if (L.on) put(t); }
  function fail() { ws = null; if (L.on) since = performance.now(); L.on = false; if (dead) return; if ((performance.now() - since) / 1000 > (key ? 65 : 12)) { stop(); lost(key ? 'away' : 'none'); return; } clearTimeout(timer); timer = setTimeout(go, Math.min(3000, 250 * 2 ** tries++)); }
  // nothing at all for 5 seconds while playing: the connection is dead, even if the phone has not noticed
  const watch = setInterval(() => { if (L.on && L.live && performance.now() - last > 5000 && ws) { const w = ws; w.onclose = null; try { w.close(); } catch (e) { } fail(); } }, 1000);
  function drop(s = 0) { hold = performance.now() + s * 1000; if (ws) { const w = ws; w.onclose = null; w.close(); fail(); } }
  function stop() { dead = true; clearInterval(watch); clearTimeout(timer); if (ws) { const w = ws; ws = null; w.onclose = null; w.close(); } L.on = false; }
  go(); return L; }
