# One-zip deployment: ZAHH website + Management Portal

`node deploy/build-full.mjs` builds `deploy/out/zahh-website-and-portal*.zip`:

```
public_html/
├── .htaccess        clean page addresses (/our-water …), old .html redirects, caching
├── index.html, assets/, images/, logo/, favicons   ← ZAHH website  (yourdomain.com)
└── admin/                                          ← Management Portal (yourdomain.com/admin)
    └── api/.env     database settings (included only if portal/api/.env exists when building)
```

Only the images and videos the website actually uses are packaged (about 24 MB instead of 250 MB).

## Upload
1. cPanel → File Manager → `public_html` → Upload the zip → right-click → Extract. Delete the zip.
2. Open `yourdomain.com/admin` → setup opens by itself → enter your name and a password → Install.
   (The setup page deletes itself afterwards.)
3. Log in at `yourdomain.com/admin`. The website is at `yourdomain.com`.

The `-PRIVATE` zip contains the database password — never share it or commit it.
