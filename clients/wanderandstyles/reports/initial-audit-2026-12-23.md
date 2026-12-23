# Initial crawl audit: 2026-12-23

Source: `crawl_audit_2026-12-23.csv` (84 URLs from Yoast `sitemap_index.xml`). Site type: coupon and affiliate content site (blog posts, `/coupon-store/`, `/coupon-category/`, categories). Stack: WordPress, Yoast SEO, MetForm.

## Priority fixes

| # | Issue | Pages | Fix |
|---|---|---|---|
| 1 | 404 URL in sitemap: `/store.uk.co/` | 1 | Find the source (page or store slug), delete or 301, regenerate sitemap |
| 2 | MetForm form post type indexed (`/metform-form/contactpageform/`) | 1 | Yoast > Content types: set "metform-form" to not show in search results |
| 3 | Two H1s on posts (theme title plus H1 in content) | 23 | Change in-content H1 to H2, or set theme post title to H1 only once |
| 4 | Server response slow, median TTFB 841 ms | 45 flagged >800 ms | Page caching (LiteSpeed Cache if host is LiteSpeed), object cache, check PHP version, CDN |
| 5 | Titles over 60 chars (truncated in SERP) | 33 | Rewrite via `data/meta_updates.csv` |
| 6 | Missing meta descriptions | 17 (legal pages, about, contact, all 7 coupon categories) | Write unique descriptions; coupon categories first, they can rank |
| 7 | Meta description length outside 120 to 160 | 15 | Rewrite |
| 8 | Images without alt text | 51 pages | Bulk alt text, priority on posts and coupon stores |
| 9 | Category pages thin, titles too long | 11 | Add 150 to 300 word intro per category, shorter titles |
| 10 | No Organization schema | sitewide | Yoast > Site representation: set Organization, logo, social profiles |

## Notes

- robots.txt is clean (Yoast default, sitemap declared).
- Schema present: WebSite, WebPage, BreadcrumbList, Article with Person on posts. Good base.
- Coupon store pages (9) all lack image alt text; several titles too long.
- Thin-content counts on category pages measure the first `<article>` only; verify manually before acting.
- Many posts carry "2026" in title and slug; plan yearly refresh and avoid year in slugs for new posts.

## Not yet done (needs credits or access)

- Rankings, keyword volume, backlinks: OpenSEO has 0 credits, Semrush has 0 API units.
- Search Console and GA4 data: need access and linking to the OpenSEO project.
- Lighthouse / Core Web Vitals per page.
- WP REST inventory with drafts: needs a WP Application Password.
