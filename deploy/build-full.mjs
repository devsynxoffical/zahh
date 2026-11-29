// Builds ONE zip for cPanel: ZAHH website at the root + Management Portal in /admin.
// Usage (from the repo root):  node deploy/build-full.mjs
// If portal/api/.env exists, it is included so the portal connects to the database automatically.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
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
for (const t of texts) for (const m of readFileSync(t, 'utf8').matchAll(/\/((?:images|logo|instagram)\/[A-Za-z0-9_./ -]+\.(?:webp|png|jpe?g|mp4|webm|svg|gif|ico))/g)) refs.add(m[1]);
let bytes = 0;
for (const r of refs) {
  const src = join(root, 'public', r);
  if (!existsSync(src)) { console.warn('  missing media:', r); continue; }
  mkdirSync(dirname(join(stage, r)), { recursive: true });
  cpSync(src, join(stage, r), { dereference: true });
  bytes += statSync(src).size;
}
console.log(`  website media: ${refs.size} files, ${(bytes / 1048576).toFixed(1)} MB`);
cpSync(join(root, 'deploy/site.htaccess'), join(stage, '.htaccess'));
cpSync(join(root, 'portal/dist'), join(stage, 'admin'), { recursive: true });
const env = join(root, 'portal/api/.env');
const withEnv = existsSync(env);
if (withEnv) cpSync(env, join(stage, 'admin/api/.env'));
writeFileSync(join(stage, 'admin/api/uploads/index.html'), '');

console.log('4/4 Zipping…');
const name = withEnv ? 'zahh-website-and-portal-PRIVATE.zip' : 'zahh-website-and-portal.zip';
run(`cd "${stage}" && zip -qr "../${name}" .`);
// Some hosts' virus scanners (Sanesecurity "Foxhole JS_Zip") reject any .zip that contains .js files.
// The same files as .tar.gz are not affected, and cPanel File Manager extracts .tar.gz too.
const tgz = name.replace(/\.zip$/, '.tar.gz');
run(`tar -czf "${join(out, tgz)}" -C "${stage}" .`);
console.log(`Also: deploy/out/${tgz}  (use this if your host's virus scan rejects the .zip)`);
console.log(`\nDone: deploy/out/${name}${withEnv ? '  (contains api/.env with the database password — do not share)' : '  (add admin/api/.env before uploading)'}`);
