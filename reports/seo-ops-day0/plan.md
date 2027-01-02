# Action plan: buyingasst.com (Day 0, 2 January 2027)

Status: waiting for owner approval. Items marked (approval) are not started.

## Honest target check

Target: 5,000 organic visits a month by end of February 2027.
Today: 1 click in 3 months, and the 6 pages that earned almost all impressions were dropped from Google's index on 31 Dec to 1 Jan.

Even if those pages return at their old positions, their impressions (about 350 in 3 months) at a good 3% CTR give about 10 clicks a month. 5,000 visits needs top 3 rankings for several 10,000+ volume keywords. A 6 week old domain with no links and no indexed money pages will not get there by end of February. I rate the target as very unlikely, and say so now rather than on the first Monday.

What can realistically happen in 60 days: money pages re-indexed, first non-brand clicks, a few long-tail buyer keywords in the top 10, and Pinterest as a parallel traffic source.

## Decision needed: 2 new pages a day (section 7.2)

I recommend not publishing 2 new research-based pages a day yet. Google is currently refusing to index pages of exactly that kind on this site. Adding 40 to 80 more untested, partly templated pages is more likely to lower the site-wide quality signal than to add traffic.
Recommended instead: pause new pages until at least 3 of the 6 dropped money pages are indexed again, then publish 1 page a day, each with real evidence.
The owner decides. If you want 2 a day anyway, I will do it within the section 2B rules.

## Keep and improve (priority order)

1. /best/nylon-weekender-bags-for-women/: most impressions (161). Publish the ready optimised version (content/upgrades/nylon-weekender-282/) after the 7 day rule clears on 5 Jan.
2. /best/weekender-bags-with-shoe-compartment/
3. /best/personal-item-bags-with-trolley-sleeve/
4. /best/nylon-laptop-totes/
5. /best/best-work-totes-for-women/
6. /reviews/calpak-luka-duffel-review/: biggest query volume behind it (calpak luka duffel, 27,100).
7. /delta-personal-item-size/: position 61.7.
8. /best/work-backpacks-for-women/, /best/leather-weekender-bags-for-women/, the 2 other reviews.
9. Money posts: best-overnight, best-gym, best-underseat-with-wheels, best-work-bags-under-200, best-travel-totes, best-carry-on-weekender.

For each, add (section 7.1):
- Quick answer box.
- Comparison table with the date prices were checked.
- Real photos.
- FAQ from real queries.
- ItemList schema on /best/ pages.
- Titles that say "Compared", never "Tested".
- The owner evidence slot: [[TODO: owner input: own photos or testing notes]].

## Merge (approval)

None proposed now. The airline pages target different searches with real volume (1,900 to 49,500 a month), so merging them would throw that away. They are fixed by making each one unique (see Technical fixes). If that is not possible within 3 weeks, the fallback is to merge Alaska (1,900 a month) and JetBlue (4,400 a month) into /personal-item-size-by-airline/ with 301s.

## Noindex (approval: 17 URLs)

Thin archives that compete with the real pages:
- /guides/page/2/ to /guides/page/5/ (4)
- /author/buying-asst-seo-team/ and /page/2/ (2)
- /author/editorial-team/ and /page/2/, /page/3/ (3)
- /category/flights/ and /page/2/, /page/3/ (3)
- /category/sizing/ and /page/2/ (2)
- /category/materials/ (empty)
- /offers/ (132 words)
- Also remove category and author sitemaps in Yoast (this changes the sitemap generator).

Keep indexed: /guides/, /best/, /reviews/, /all-guides/, /sitemap/.

## Return 410

None. There is no dead junk.

## Redirect

None now. Only the fallback merge above would need redirects.

## Missing pages to create (approval, and only after the pause above)

| Keyword | US volume | KD | Intent | Source |
|---|---|---|---|---|
| mz wallace (brand guide: which MZ Wallace bag) | 60,500 | 1 | commercial / navigational | verified OpenSEO, 28 Dec |
| lo and sons (brand guide) | 12,100 | 1 | commercial / navigational | verified, 28 Dec |
| longchamp large tote | 12,100 | 5 | commercial | verified, 28 Dec |
| travel backpack women | 22,200 | not given | commercial | verified, 28 Dec |
| away weekender | 720 | 0 | transactional | verified, 23 Dec |
| quince weekender bag | 590 | 0 | transactional | verified, 23 Dec |
| carry on vs personal item | not measured | not measured | informational | Autocomplete |
| calpak vs beis | not measured | not measured | commercial | Autocomplete |

Hubs (7.3):
- /best/ and /personal-item-size-by-airline/ plus /carry-on-size-by-airline/ already act as hubs.
- New /best/travel-bags/, /best/work-bags/ and /airline-bag-size-guide/ would overlap them and need theme work (the /best/ path belongs to the comparison post type).
- Proposal: turn /best/ into the real hub with a section per topic instead. Owner to decide.

## Technical fixes (may start now, no deletes or moves)

1. Titles over 60 characters on 4 airline pages (after 7 day rule).
2. Images:
   - Add real, free-licensed photos to the 22 content pages without one (WebP, unique per page, credit line).
   - Give the logo width and height.
3. Organization schema:
   - Add sameAs (only Pinterest exists; owner to confirm other profiles).
   - Stop marking "Editorial Team" as a Person.
4. ItemList schema on the 7 /best/ pages.
5. Reassign the 14 "Buying Assistant SEO Team" posts to the Editorial Team author.
6. llms.txt: list all money pages and the 2 size charts.
7. Airline pages: add unique content to each. Owner photos would help most here: the airline's gate sizer, a measured bag.
   [[TODO: owner input: any own photos of sizers or measured bags]]
8. Render-blocking: defer the Complianz banner CSS if WP Rocket allows it (plugin setting, approval).
9. Owner actions:
   - robots.txt first line.
   - Hostinger CDN to allow Bingbot and GPTBot.
   - Bing Webmaster Tools.
   - Resubmit sitemap_index.xml in Search Console.
   - Homepage "Popular guides" block (theme).

## What would move the needle most (owner)

1. Buy or borrow 3 to 5 of the bags already reviewed (Calpak Luka Duffel first) and send photos plus notes: measured size packed and empty, weight, what fit, what you liked and disliked after a trip. I turn that into genuine hands-on sections.
2. Pinterest: pins for every guide. I prepare titles, descriptions and image briefs.
3. 5 to 10 real links: brand outreach, travel blogger pitches, HARO style answers. I prepare the templates.
