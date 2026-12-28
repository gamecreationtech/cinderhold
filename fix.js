// The website version only. An iPhone home screen app can get a page that is too short: it starts under the clock and ends above the bottom of the screen.
// The picture then goes on to the real bottom edge, while buttons stay where touches surely work.
(() => {
  const R = document.documentElement, real = Object.getOwnPropertyDescriptor(window, 'innerHeight'), h = () => real.get.call(window); let gap = 0;
  if (navigator.standalone !== true || !real || !real.get || !real.configurable) return;
  const p = document.createElement('div'); p.style.cssText = 'position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top,0px)'; R.append(p);
  const look = () => { const up = innerWidth < h(), miss = screen.height - h(), g = up && p.offsetHeight > 19 && miss > 15 && miss < 75 ? miss : 0; if (up && p.offsetHeight > 19) R.style.height = '100vh'; if (g !== gap) { gap = g; R.style.setProperty('--gap', g + 'px'); return true; } };
  Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => h() + gap, set: real.set });
  look(); addEventListener('resize', look, true); const again = () => { if (look()) dispatchEvent(new Event('resize')); };
  addEventListener('orientationchange', () => { setTimeout(again, 300); setTimeout(again, 900); }); addEventListener('load', () => { again(); setTimeout(again, 800); }); document.addEventListener('visibilitychange', () => setTimeout(again, 400));
})();
