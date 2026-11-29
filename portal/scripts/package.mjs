// Copies the PHP API into dist/ (without secrets) and zips everything for cPanel upload.
import { cpSync, rmSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const out = 'dist/api';
rmSync(out, { recursive: true, force: true });
cpSync('api', out, { recursive: true, filter: (src) => !src.endsWith('config.php') });
// Keep the uploads folder (with its protection) but none of the uploaded files
rmSync(`${out}/uploads`, { recursive: true, force: true });
mkdirSync(`${out}/uploads`, { recursive: true });
cpSync('api/uploads/.htaccess', `${out}/uploads/.htaccess`);
writeFileSync(`${out}/uploads/index.html`, '');
rmSync(`${out}/config.php`, { force: true });
rmSync('release', { recursive: true, force: true });
mkdirSync('release', { recursive: true });
execSync('cd dist && zip -qr ../release/suthra-paani-portal.zip .', { stdio: 'inherit' });
console.log('Created release/suthra-paani-portal.zip');
if (existsSync(`${out}/config.php`)) throw new Error('config.php must not be packaged');
