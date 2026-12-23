# Onboarding checklist

## Access
- [x] WP admin login received
- [x] FTP login received
- [ ] WP Application Password created for API work (Users > Profile > Application Passwords)
- [ ] Google Search Console access (owner or full user)
- [ ] GA4 access (editor) and confirm key events / conversions
- [ ] Bing Webmaster Tools (import from GSC)
- [ ] GSC and GA4 linked to the OpenSEO project
- [ ] Hosting panel access (backups, PHP version, caching), if available

## Baseline (save numbers in reports/baseline.md)
- [ ] GSC: clicks, impressions, CTR, position for last 3 and 12 months
- [ ] GSC: indexed vs not indexed pages, top reasons
- [ ] GA4: organic sessions, engagement, conversions
- [ ] Ranked keywords count and top 20
- [ ] Referring domains and backlinks
- [ ] PageSpeed / Core Web Vitals for home, top post, top category
- [ ] Full crawl: `python scripts/crawl_audit.py`
- [ ] Content inventory: `python scripts/wp_inventory.py`

## Site facts
- [ ] SEO plugin: ______
- [ ] Cache / performance plugin: ______
- [ ] Theme / builder: ______
- [ ] Monetisation model and main goal: ______
- [ ] Target countries and language: ______
- [ ] Main competitors (3 to 5): ______

## Safety
- [ ] Full backup taken before first change
- [ ] Staging site available, or changes made in small logged batches
- [ ] Login password changed after onboarding (it was shared in chat)
