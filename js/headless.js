// The game without a screen, for the server: everything a browser has and a server does not, as an empty shell
const st = () => new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === 'then' ? undefined : st(), apply: () => st(), construct: () => st(), set: () => true });
const g = globalThis; g.window = g; g.document = st(); if (!g.addEventListener) g.addEventListener = () => { }; g.innerWidth = 800; g.innerHeight = 600; g.devicePixelRatio = 1; g.__manual = 1; g.__shell = st();
try { Object.defineProperty(g, 'localStorage', { value: { getItem: () => null, setItem() { }, removeItem() { } }, configurable: true }); } catch (e) { }
