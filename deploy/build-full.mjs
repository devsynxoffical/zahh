// Builds ONE zip for cPanel: ZAHH website at the root + Management Portal in /admin.
// Usage (from the repo root):  node deploy/build-full.mjs            (first install)
//                               node deploy/build-full.mjs --update   (update an existing site: code only)
// If portal/api/.env exists, it is included so the portal connects to the database automatically.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
// --update: for a site that is already running. No .env (keeps the server's database settings),
// no install.php (setup can never run again). Uploading files never changes the MySQL data.
const UPDATE = process.argv.includes('--update');
const out = join(root, 'deploy/out');
const stage = join(out, 'public_html');
const run = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: 'inherit' });

console.log('1/4 Building website…');
if (!existsSync(join(root, 'node_modules'))) run('npm ci --no-audit --no-fund');
run('npx vite build --emptyOutDir');
console.log('2/4 Building management portal…');
if (!existsSync(join(root, 'portal/node_modules'))) run('npm ci --no-audit --no-fund', join(root, 'portal'));
run('npm run build', join(root, 'portal'));

console.log('3/4 Assembling public_html…');
rmSync(out, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });
const dist = join(root, 'dist');
// website files, except the big media folders (only the media the site uses is copied below)
for (const f of readdirSync(dist)) if (!['images', 'logo', 'instagram'].includes(f)) cpSync(join(dist, f), join(stage, f), { recursive: true, dereference: true });
const texts = [join(dist, 'index.html'), ...readdirSync(join(dist, 'assets')).filter((f) => /\.(js|css)$/.test(f)).map((f) => join(dist, 'assets', f))];
const refs = new Set();
// every file the site references under these folders (images, videos, 3D models, embedded pages)
for (const t of texts) for (const m of readFileSync(t, 'utf8').matchAll(/\/((?:images|logo|instagram)\/[A-Za-z0-9_./ -]+\.[A-Za-z0-9]{2,5})(?=["'`)\s?#])/g)) refs.add(m[1]);
let bytes = 0;
const dirSize = (d) => readdirSync(d).reduce((n, f) => { const x = join(d, f); return n + (statSync(x).isDirectory() ? dirSize(x) : statSync(x).size); }, 0);
for (const r of refs) {
  const src = join(root, 'public', r);
  if (!existsSync(src)) { console.warn('  missing media:', r); continue; }
  // an embedded page (e.g. the 3D bottle viewer) needs the files next to it, so copy its whole folder
  const isPage = /\.html?$/.test(r);
  const from = isPage ? dirname(src) : src, to = isPage ? dirname(join(stage, r)) : join(stage, r);
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to, { recursive: true, dereference: true });
  bytes += isPage ? dirSize(from) : statSync(src).size;
}
console.log(`  website files referenced: ${refs.size}, ${(bytes / 1048576).toFixed(1)} MB`);
cpSync(join(root, 'deploy/site.htaccess'), join(stage, '.htaccess'));
cpSync(join(root, 'portal/dist'), join(stage, 'admin'), { recursive: true });
const env = join(root, 'portal/api/.env');
const withEnv = !UPDATE && existsSync(env);
if (UPDATE) rmSync(join(stage, 'admin/api/install.php'), { force: true });
if (withEnv) cpSync(env, join(stage, 'admin/api/.env'));
writeFileSync(join(stage, 'admin/api/uploads/index.html'), '');

console.log('4/4 Zipping…');
const name = UPDATE ? 'zahh-UPDATE.zip' : withEnv ? 'zahh-website-and-portal-PRIVATE.zip' : 'zahh-website-and-portal.zip';
run(`cd "${stage}" && zip -qr "../${name}" .`);
// Some hosts' virus scanners (Sanesecurity "Foxhole JS_Zip") reject any .zip that contains .js files.
// The same files as .tar.gz are not affected, and cPanel File Manager extracts .tar.gz too.
const tgz = name.replace(/\.zip$/, '.tar.gz');
run(`tar -czf "${join(out, tgz)}" -C "${stage}" .`);
console.log(`Also: deploy/out/${tgz}  (use this if your host's virus scan rejects the .zip)`);
console.log(`\nDone: deploy/out/${name}${UPDATE ? '  (update: no .env, no install.php — server settings and data are kept)' : withEnv ? '  (contains api/.env with the database password — do not share)' : '  (add admin/api/.env before uploading)'}`);
