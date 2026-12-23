# Wander and Styles: SEO client workspace

Site: https://wanderandstyles.com (WordPress)
Start date: 2026-12-23
OpenSEO project: https://app.openseo.so/p/cd6726e2-7f74-4c1b-a3c6-66408a6b8292 (market: US, English)

Credentials live only in a local, git-ignored `.env` (template: `.env.example`). Never commit them.

## Layout

| Path | Purpose |
|---|---|
| `PIPELINE.md` | The full SEO pipeline, phase by phase, with owners and cadence |
| `docs/onboarding-checklist.md` | Access and baseline items to tick off in week 1 |
| `docs/content-sop.md` | Brief to publish to index workflow for every article |
| `docs/tracker.md` | Running log of changes, so ranking moves can be tied to work |
| `scripts/crawl_audit.py` | Sitemap crawl: status, titles, descriptions, H1, canonical, schema, alt, thin pages |
| `scripts/wp_inventory.py` | Exports all posts/pages with SEO fields via WP REST API |
| `scripts/wp_update_meta.py` | Bulk title/description updates from CSV (dry run unless `--apply`) |
| `scripts/ftp_backup.py` | Read-only FTP(S) download of a folder before any change |
| `data/` | Inventories, keyword maps, meta update sheets |
| `reports/` | Dated audit outputs and monthly reports |

## Quick start

```bash
cp .env.example .env   # fill in WP application password and FTP login
pip install requests beautifulsoup4
python scripts/crawl_audit.py
python scripts/wp_inventory.py
python scripts/ftp_backup.py            # lists FTP root
```
