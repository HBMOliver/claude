// node tools/pulse-preview.mjs <a pulse-crm checkout> [port] [database file]
//
// The preview's Pulse: a local copy of Pulse CRM started the way its own tests start it (createApp without the web
// app's Vite middleware, whose dev server answered "Unknown API route" for every sub-account call on 2026-12-10), with
// its demo data on a database of its own. Never point it at the owner's own Pulse folder's database: use a fresh clone.
// Then `node tools/pulse-setup.mjs http://localhost:<port>` makes the SocialStream sub-account, its forms and the
// socialstream.localhost domain there, and uploads the preview build (README, "Preview").
// Emails are not sent from a local copy: Pulse prints each one to this process's output instead ([email:log]).
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [dir, port = '5391', db] = process.argv.slice(2);
if (!dir) throw new Error('usage: node tools/pulse-preview.mjs <pulse-crm checkout> [port] [database file]');
// The port must be free on every address localhost can mean: on 2026-12-10 another app (Pulse Social, whose own default
// is 5190) answered on localhost while this one listened beside it, and the setup wrote into that app's database.
for (const host of ['127.0.0.1', '[::1]']) {
  const answered = await fetch(`http://${host}:${port}/healthz`, { signal: AbortSignal.timeout(1500) }).then(() => true, () => false);
  if (answered) throw new Error(`something already answers on ${host}:${port}; pick another port`);
}
const root = path.resolve(dir);
process.env.PULSE_DB = path.resolve(db || path.join(root, 'data', 'preview.db'));
process.env.PORT = port;
const load = f => import(pathToFileURL(path.join(root, f)).href);
const { seed } = await load('server/seed.js');
const { createApp } = await load('server/index.js');
const { get } = await load('server/db.js');
if (!get('SELECT 1 AS x FROM agencies')) seed();
const app = await createApp({ withFrontend: false });
app.listen(Number(port), '127.0.0.1', () => console.log(`Pulse (preview) at http://127.0.0.1:${port} (and http://socialstream.localhost:${port}/ once set up), database ${process.env.PULSE_DB}`));
