# SEO pipeline: wanderandstyles.com

Seven phases. Phases 1 to 3 run once (weeks 1 to 4), phases 4 to 7 repeat monthly.

## Phase 1. Onboarding and baseline (week 1)

- Access: WP admin, FTP, Google Search Console (owner or full user), GA4 (editor), Bing Webmaster Tools.
- Full backup before any change: hosting backup plus `scripts/ftp_backup.py /public_html/wp-content`.
- Record the baseline: GSC clicks, impressions, avg position, indexed pages (last 3 and 12 months), GA4 organic sessions and conversions, referring domains, top 20 keywords.
- Confirm SEO plugin (Yoast or Rank Math), caching plugin, theme, page builder, hosting stack.
- Confirm business goal: affiliate revenue, ad RPM, product sales or leads. This decides which pages get priority.
- Checklist: `docs/onboarding-checklist.md`.

## Phase 2. Technical audit and fixes (weeks 1 to 2)

Run `scripts/crawl_audit.py` and the OpenSEO site audit (with Lighthouse). Fix in this order:

1. Indexing: robots.txt, stray `noindex`, sitemap valid and submitted, GSC "Pages" report exclusions.
2. Status codes: 4xx and 5xx, redirect chains, internal links pointing at redirects.
3. Canonicals and duplicates: tag, category, author, date and attachment archives (noindex thin archives, disable attachment pages).
4. Core Web Vitals: image size and WebP/AVIF, lazy load, caching, unused CSS/JS, font loading, hosting TTFB.
5. Mobile rendering and layout shift.
6. Schema: Organization and WebSite sitewide, Article/BlogPosting with author on posts, BreadcrumbList, FAQ only where real Q&A exists, Product/Review where relevant.
7. HTTPS, mixed content, www/non-www consistency.

## Phase 3. Keyword research and site architecture (weeks 2 to 4)

- Pull current rankings (GSC queries, OpenSEO ranked keywords) and quick wins: positions 5 to 20 with decent impressions.
- Competitor gap: 3 to 5 sites ranking for the core travel and style topics.
- Build `data/keyword_map.csv`: keyword, volume, KD, intent, cluster, target URL (existing or new), priority.
- Topic clusters: one pillar page per cluster, supporting posts linking up to the pillar and across.
- Fix cannibalisation: one target URL per primary keyword; merge or 301 overlapping posts.

## Phase 4. On-page optimisation (monthly, ongoing)

- Run `scripts/wp_inventory.py`, prioritise pages by impressions and position.
- Per page: title (50 to 60 chars, keyword first), meta description (120 to 160, clear benefit), one H1, logical H2/H3, intent match in the first 100 words, internal links (3 to 5 in, 3 to 5 out), image alt text, updated date.
- Bulk title and description changes via `data/meta_updates.csv` and `scripts/wp_update_meta.py` (dry run first, then `--apply`).
- Content refresh: posts older than 12 months with falling clicks get updated facts, new sections, new images.

## Phase 5. Content production (monthly)

- Target: 4 to 8 new articles plus 4 refreshes per month (adjust to budget).
- Workflow per article: `docs/content-sop.md` (brief, draft, edit, on-page, publish, internal links, index request).
- E-E-A-T for travel and fashion: real author bios, first-hand photos, trip details, dates, prices, sources.

## Phase 6. Off-page and authority (monthly)

- Link building: travel and fashion guest posts, digital PR (data pieces, destination guides), HARO-style expert quotes, unlinked brand mentions, broken link replacement.
- Social signals and Pinterest (strong fit for travel and style), Google Business Profile if there is a physical business.
- Monitor and disavow only clearly toxic links.

## Phase 7. Tracking and reporting

- Weekly: rank tracker (OpenSEO), GSC coverage errors, uptime.
- Monthly report in `reports/`: clicks, impressions, CTR, avg position, keywords in top 3/10/20, organic sessions and conversions, new referring domains, work completed, next month plan.
- Log every change in `docs/tracker.md` with the date so ranking moves can be tied to work.
- Quarterly: re-run full audit, revisit keyword map and priorities.

## Tooling

| Need | Tool |
|---|---|
| Rankings, keyword research, site audit, backlinks | OpenSEO project (needs credits), Semrush (needs API units) |
| Real search data | Google Search Console, connected to OpenSEO |
| Traffic and conversions | GA4, connected to OpenSEO |
| Crawl and inventory | `scripts/` in this folder |
| Indexing pushes | IndexNow (OpenSEO `submit_indexnow_urls`), GSC URL inspection |
