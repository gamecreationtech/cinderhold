// The website version only: "Play offline" on the title screen. Saves every file of the game on the phone, and keeps them up to date.
(async () => {
  const say = (t, p) => { btn.firstChild.textContent = t; bar.style.width = (p || 0) * 100 + '%'; }, C = 'cinderhold-offline', K = 'cinderhold-offline-files';
  const css = document.createElement('style'); css.textContent = `#off{position:fixed;right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));z-index:60;font:600 15px "Barlow Condensed",sans-serif;color:#e9dcc3;background:#1b1511e6;border:1px solid #7a5a2c;border-radius:4px;padding:9px 14px;overflow:hidden;cursor:pointer;letter-spacing:.02em}#off:disabled{cursor:default}#off span{position:relative}#off i{position:absolute;left:0;bottom:0;height:3px;background:#ff8a3a;width:0}#off.ok{border-color:#4d7a3a;color:#bfe0a4}#offm{position:fixed;right:max(12px,env(safe-area-inset-right));top:calc(max(12px,env(safe-area-inset-top)) + 48px);z-index:60;max-width:300px;font:500 15px/1.35 "Barlow Condensed",sans-serif;color:#e9dcc3;background:#1b1511f2;border:1px solid #7a5a2c;border-radius:4px;padding:11px 14px}`;
  document.head.append(css); const btn = document.createElement('button'), bar = document.createElement('i'), msg = document.createElement('div'); btn.id = 'off'; btn.append(document.createElement('span'), bar); msg.id = 'offm'; msg.hidden = true;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, app = matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true;
  let off = 0; const tell = t => { msg.textContent = t; msg.hidden = !t; clearTimeout(off); if (t) off = setTimeout(() => { msg.hidden = true; }, 9000); }, T = document.getElementById('title'), show = () => { const v = T.style.display !== 'none' && !T.hidden && !T.classList.contains('sub'); btn.style.display = v ? '' : 'none'; if (!v) msg.hidden = true; };
  if (!('serviceWorker' in navigator) || !('caches' in window)) return;
  try { await navigator.serviceWorker.register('sw.js'); } catch (e) { return; }
  document.body.append(btn, msg); new MutationObserver(show).observe(T, { attributes: true }); show();
  const got = () => { try { return JSON.parse(localStorage.getItem(K)) || null; } catch (e) { return null; } }, abs = f => new URL(f, location.href.replace(/[^/]*([?#].*)?$/, '')).href;
  const list = async () => { const r = await fetch('files.json', { cache: 'no-store' }); if (!r.ok) throw 0; return r.json(); };
  let busy = false;
  // downloads what is missing or changed, then forgets the files the game no longer has
  async function sync(L, all) {
    if (busy) return; busy = true; btn.disabled = true; tell('');
    try {
      const c = await caches.open(C), have = got() || {}, part = { ...have }, keys = new Set((await c.keys()).map(q => q.url)), todo = Object.entries(L.files).filter(([f, [h]]) => have[f] !== h || !keys.has(abs(f))), sum = todo.reduce((s, q) => s + q[1][1], 0) || 1; let done = 0, i = 0, bad = null;
      const keep = () => { try { localStorage.setItem(K, JSON.stringify(part)); } catch (e) { } }, mb = n => Math.round(n / 1e6);
      const one = async () => { while (i < todo.length && !bad) { const [f, [h, n]] = todo[i++]; try { let r; for (let k = 0; k < 3; k++) { try { r = await fetch(abs(f) + '?v=' + h, { cache: 'no-cache' }); if (r.ok) break; } catch (e) { r = null; } await new Promise(q => setTimeout(q, 600)); } if (!r || !r.ok) throw new Error('net'); await c.put(abs(f), new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })); part[f] = h; done += n; say(`${all ? 'Saving' : 'Updating'} ${mb(done)} of ${mb(sum)} MB`, done / sum); if (i % 12 === 0) keep(); } catch (e) { bad = e; } } };
      if (todo.length) { say(all ? 'Saving…' : 'Updating…', 0); await Promise.all([one(), one(), one(), one(), one()]); }
      if (bad) { keep(); throw bad; } for (const f in part) if (!L.files[f]) { delete part[f]; await c.delete(abs(f)); } part._ok = L.v; keep(); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); btn.className = 'ok'; say('Ready offline ✓', 0); if (all) tell('Saved. You can turn off your internet and play.');
    } catch (e) { btn.className = ''; say(got() && got()._ok ? 'Ready offline ✓' : 'Continue saving', 0); tell(e && e.name === 'QuotaExceededError' ? 'There is not enough free space on this device. The game needs about 150 MB.' : 'The connection stopped. Press the button to go on from here.'); }
    busy = false; btn.disabled = false;
  }
  const g = got(); if (g && g._ok) { btn.className = 'ok'; say('Ready offline ✓'); list().then(L => { if (L.v !== g._ok) sync(L); }).catch(() => { }); } else say(g ? 'Continue saving' : 'Play offline (150 MB)');
  btn.onclick = async () => { if (busy) return; if (!msg.hidden) { tell(''); if (ios && !app) return; } if (ios && !app) { tell('On iPhone and iPad: press Share, then "Add to Home Screen". Open Cinderhold from your home screen and press this button there.'); return; } let L; try { L = await list(); } catch (e) { tell(got() && got()._ok ? 'You are offline. The game is saved, just play.' : 'You need the internet one time to save the game.'); return; } sync(L, true); };
})();
