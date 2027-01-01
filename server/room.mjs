// One game for up to 4 players, on its own thread: the same js/server.js that runs in the page for the test
import { parentPort } from 'node:worker_threads'; import fs from 'node:fs';
globalThis.postMessage = m => parentPort.postMessage(m); globalThis.onmessage = null;
globalThis.fetch = async u => ({ json: async () => JSON.parse(fs.readFileSync(u, 'utf8')) });
const early = []; parentPort.on('message', d => onmessage ? onmessage({ data: d }) : early.push(d));
await import('../js/server.js'); for (const d of early.splice(0)) onmessage({ data: d });
