# Internal Linking Strategy: buyingasst.com

January 1, 2027.

**Data used:**
- A full crawl of 75 URLs that return 200, with links from the main content counted separately from header, footer and nav links.
- The 68 XML sitemap URLs.
- Google Search Console: pages with impressions, Sep 29 to Dec 29, 2026.
- URL Inspection: index status, Jan 1, 2027.

**Backlinks:** no backlink data could be pulled; OpenSEO credits are used up. The only external referrer Google reported is a legacy domain-list page (besthostingprice.com). Treat the site as having effectively no backlink authority yet. Link equity comes from the homepage (the only indexed page) and the sitewide header and footer links.

**How to read "contextual links":** links to a page from the main content of other pages, not counting the header, footer or nav. This includes theme blocks such as "Related comparisons" and the latest-guides cards.

---

## 1. Orphan pages

| URL | Status | In sitemap | Fix |
|---|---|---|---|
| /category/flights/ | 200, indexable, no internal links | Yes | Either add a 100 to 150 word intro and link it from the footer "Explore" menu and from /carry-on-size-by-airline/, or set it to noindex and remove it from the sitemap. **Recommended: noindex.** /carry-on-size-by-airline/ and /personal-item-size-by-airline/ already serve as the flights hubs |
| /category/sizing/ | 200, indexable, no internal links | Yes | Same. **Recommended: noindex.** /all-guides/ is the real hub |
| /category/materials/ | 200, indexable, empty, no links | No | noindex |

No content page is orphaned: every guide, comparison and review has at least 4 contextual links.

## 2. Pages with very few internal links

Contextual inlinks / total inlinks / clicks from the homepage:

| URL | Contextual | Total | Depth | Type | Priority |
|---|---|---|---|---|---|
| /17-inch-laptop-tote/ | 4 | 5 | 2 | Guide feeding the work totes money page | High |
| /duffle-vs-weekender-bag/ | 4 | 5 | 2 | Guide feeding the weekender money pages | High |
| /laptop-tote-vs-backpack-for-work/ | 5 | 6 | 2 | Guide feeding totes and backpacks | High |
| /personal-item-bag-vs-backpack/ | 5 | 6 | 2 | Guide feeding personal item bags | High |
| /beis-commuter-tote/ | 6 | 7 | 2 | Brand product guide (commercial) | High |
| /monos-metro-backpack/ | 6 | 7 | 2 | Brand product guide (commercial) | Medium |
| /pack-personal-item-5-days/ | 6 | 7 | 2 | Guide | Medium |
| /mz-wallace-metro-tote/ | 7 | 8 | 2 | Brand product guide (commercial) | High |
| /away-everywhere-bag/ | 7 | 8 | 2 | Brand product guide (commercial) | High |
| /underseat-bag-dimensions/ | 7 | 8 | 2 | Guide | Medium |
| /work-bag-essentials/ | 7 | 8 | 2 | Guide | Low |
| /frontier-carry-on-size/ | 7 | 8 | 2 | Airline (22,200/mo verified) | High |
| /beis-weekender/ | 8 | 9 | 2 | Brand product guide (commercial) | High |
| /best-carry-on-weekender-bags/ | 8 | 9 | 2 | **Money page** | High |
| /best-underseat-luggage-with-wheels/ | 8 | 9 | 2 | **Money page** | High |
| /best-travel-totes-with-trolley-sleeve/ | 8 | 9 | 2 | **Money page** | High |
| /beis-travel-backpack/ | 8 | 9 | 2 | Brand product guide (commercial) | Medium |
| /best-work-bags-under-200/ | 9 | 10 | 2 | **Money page** | High |

Several of these counts are inflated by the footer hubs (/all-guides/, /sitemap/) and the author and guides archive pages. Counting only real editorial links, the 4 bottom money pages each get 3 to 6 links.

## 3. Pages that can pass authority

| Source | Why | What to do |
|---|---|---|
| **Homepage** | The only indexed page (crawled Dec 28). Linked from every page. 22 impressions, 1 click | Its body links to 8 comparisons, 3 reviews, 3 guides and 3 "latest" posts. The "latest" posts rotate away as new posts are published. Add a fixed **"Popular guides" block** (rows 1 to 8 of the table) |
| /best/nylon-weekender-bags-for-women/ | 161 impressions, the most on the site. Cited in AI answers | Links out to the weekender cluster; add links to the new cluster pages |
| /best/weekender-bags-with-shoe-compartment/ | 46 impressions | Link to the gym and carry-on weekender pages |
| /best/personal-item-bags-with-trolley-sleeve/ | 35 impressions, 31 contextual inlinks, the strongest internal hub | Link down to underseat wheels, travel totes, personal item vs backpack |
| /best/nylon-laptop-totes/ | 29 impressions | Link to under $200, Béis Commuter Tote |
| /best/best-work-totes-for-women/ | 25 impressions. 11 AI Overview/AI Mode impressions, the most on the site | Link to under $200, 17 inch, tote vs backpack |
| /reviews/calpak-luka-duffel-review/ | 17 impressions | Link to the gym bags and Béis Mini pages |
| /carry-on-size-by-airline/, /personal-item-size-by-airline/ | Sitewide nav links, high volume topics (12,100 and 22,200/mo verified) | Link to all airline pages (done) and to the 3 buried money pages |

## 4. Pages targeting similar keywords (cannibalization)

| Topic | Competing pages | Rule | Actions |
|---|---|---|---|
| Weekender bags for women | /best/nylon-weekender-bags-for-women/ (H1 now "Best Weekender Bags for Women: Nylon Travel and Overnight Bags"), /best-carry-on-weekender-bags/ ("Best Carry-On Weekender Bags for Women"), /best-overnight-bags-for-women/, /best/leather-weekender-bags-for-women/, /best/weekender-bags-with-shoe-compartment/ | Each page owns one modifier: nylon, carry-on, overnight (1 to 2 nights), leather, shoe compartment. The nylon page owns the general "weekender bags for women" | Restore the nylon H1 ("Best Nylon Weekender Bags for Women"). Anchors to each page must use its own modifier |
| Laptop bags / work totes | /best/best-work-totes-for-women/, /best/nylon-laptop-totes/ (H1 "Best Laptop Bags for Women: Light Nylon Laptop Totes"), /best-work-bags-under-200/, /16-inch-laptop-tote/, /17-inch-laptop-tote/ | Work totes owns "work tote bags for women". Nylon totes owns "lightweight nylon laptop totes". Under $200 owns price. 16 and 17 inch own size questions | Change the nylon totes H1 back to "Best Nylon Laptop Totes for Women" (the Dec 29 change). Stop using "laptop bag for women" anchors for two different pages |
| Personal item / underseat | /best/personal-item-bags-with-trolley-sleeve/, /best-underseat-luggage-with-wheels/, /underseat-bag-dimensions/, /personal-item-bag-vs-backpack/, /best-travel-totes-with-trolley-sleeve/ | Soft bags with a sleeve, wheeled bags, size question, format question, tote format | Keep them separate. Use precise anchors ("soft personal item bags", "underseat luggage with wheels", "travel totes with a trolley sleeve") |
| Shoe compartment | /best/weekender-bags-with-shoe-compartment/, /best-gym-bags-for-women/ ("With a Shoe Compartment") | Travel vs gym | Use the anchor "gym bags" for the gym page, never "shoe compartment bags" |
| Calpak Luka | /reviews/calpak-luka-duffel-review/ (H1 "A Personal Item Bag With a Shoe Compartment") | The review owns "calpak luka duffel" | All links to it use "Calpak Luka Duffel" or "Calpak Luka Duffel review" (current practice, keep) |

**Over-used exact-match anchor:** "best personal item bags with a trolley sleeve" appears about 20 times, mostly from airline page templates. Vary it, for example:
- "personal item bags that fit under the seat"
- "soft underseat bags with a trolley sleeve"
- "our personal item bag picks"

## 5. Missing topic clusters

| Cluster | Existing | Missing pages (volumes verified where given) | Hub |
|---|---|---|---|
| Brand hubs | 10 single-product pages (Béis x4, Away, Longchamp, MZ Wallace, Monos, Calpak, Cuyana, Dagne Dover) | MZ Wallace bags (60,500, KD 1), Lo & Sons bags (12,100, KD 1), Béis bags hub, Calpak vs Béis | A "/brands/" hub linking to each brand page |
| "Backpack as personal item" | /personal-item-bag-vs-backpack/ | Is a backpack a personal item? (by airline, Autocomplete), travel backpack for women (22,200 verified) | /personal-item-size-by-airline/ |
| Carry-on vs personal item | Two charts | Carry-on vs personal item (Autocomplete) | Both charts |
| Wheels | /best-underseat-luggage-with-wheels/ | Weekender bag with wheels (Autocomplete) | /best-carry-on-weekender-bags/ |
| Gym and commute | /best-gym-bags-for-women/ | Gym bag with laptop compartment (Autocomplete) | Gym bags page |
| Airline pages | 16 | Breeze, Sun Country, Hawaiian personal item pages (Autocomplete shows Breeze) | Charts |

## 6. Important pages buried too deep

Every page is at most 2 clicks from the homepage, thanks to the footer hubs. But these money pages sit at depth 2 and are reached mainly through footer hubs, with no link from the homepage body:

- /best-carry-on-weekender-bags/
- /best-underseat-luggage-with-wheels/
- /best-travel-totes-with-trolley-sleeve/
- /best-work-bags-under-200/
- /best-gym-bags-for-women/ and /best-overnight-bags-for-women/: linked only from the "latest" cards, which will rotate away.

**Fix:** a fixed homepage block, plus a link from each parent comparison (rows 1 to 12 below).

**Pagination:** /guides/ pages 2 to 5 and author pages 2 to 3 have depth 3. The guides listed there are linked elsewhere, so no action is needed.

---

## 7. Link table

Priority: **P1** = commercial or buried money page, do first. **P2** = supporting guide or brand page. **P3** = cluster hygiene.

| # | P | Source URL | Destination URL | Suggested anchor text | Reason |
|---|---|---|---|---|---|
| 1 | P1 | / (new "Popular guides" block) | /best-carry-on-weekender-bags/ | carry-on weekender bags that fit the overhead bin | Money page at depth 2; the homepage is the only indexed page |
| 2 | P1 | / (Popular guides) | /best-underseat-luggage-with-wheels/ | underseat luggage with wheels | Money page at depth 2, 9 total inlinks |
| 3 | P1 | / (Popular guides) | /best-travel-totes-with-trolley-sleeve/ | travel totes with a trolley sleeve | Money page at depth 2 |
| 4 | P1 | / (Popular guides) | /best-work-bags-under-200/ | work bags under $200 | Money page at depth 2, price intent |
| 5 | P1 | / (Popular guides) | /best-overnight-bags-for-women/ | overnight bags for 1 to 2 nights | Today only a rotating "latest" card links it, which disappears as new posts go up; a fixed link keeps it (9,900/mo "overnight bag" verified) |
| 6 | P1 | / (Popular guides) | /best-gym-bags-for-women/ | gym bags with a shoe compartment | Same: only a rotating card today (22,200/mo "gym bag women" verified) |
| 7 | P1 | / (Popular guides) | /personal-item-size-by-airline/ | personal item size by airline | Body link to the flights hub (22,200/mo "personal item size"); currently only in the nav |
| 8 | P1 | / (Popular guides) | /frontier-personal-item-size/ | Frontier personal item size | Highest-volume airline topic (49,500/mo verified); not linked from the homepage body |
| 9 | P1 | /pack-personal-item-5-days/ | /best-underseat-luggage-with-wheels/ | wheeled underseat bags | Packing guide to a buried money page; readers who want wheels for 5 days |
| 10 | P1 | /16-inch-laptop-tote/ | /best-work-bags-under-200/ | work bags under $200 with a laptop pocket | Sizing guide (12 links) to a buried money page; price-sensitive next step |
| 11 | P1 | /laptop-tote-vs-backpack-for-work/ | /best-travel-totes-with-trolley-sleeve/ | totes with a trolley sleeve for work trips | Readers deciding on a work bag who also fly |
| 12 | P1 | /best-overnight-bags-for-women/ | /best/weekender-bags-with-shoe-compartment/ | weekenders with a shoe compartment | Readers who need shoe space; link missing today |
| 13 | P1 | /best-carry-on-weekender-bags/ | /best-overnight-bags-for-women/ | smaller overnight bags | Readers with 1 to 2 night trips; link missing today |
| 14 | P1 | /reviews/calpak-luka-duffel-review/ | /best-gym-bags-for-women/ | gym bags for women | The Luka is also used as a gym bag; review has 17 impressions |
| 15 | P1 | /carry-on-size-by-airline/ | /best-underseat-luggage-with-wheels/ | wheeled bags that fit under the seat | Sitewide hub to a buried money page |
| 16 | P1 | /personal-item-size-by-airline/ | /best-underseat-luggage-with-wheels/ | underseat bags with wheels | Same; hub to money page |
| 17 | P1 | /frontier-personal-item-size/ | /best-underseat-luggage-with-wheels/ | small wheeled bags for Frontier's 14 x 18 x 8 limit | High-volume airline page to a money page; the strict limit is the reason to buy |
| 18 | P1 | /spirit-personal-item-size/ | /best-underseat-luggage-with-wheels/ | wheeled underseat bags that fit Spirit | Same reasoning (14,800/mo verified) |
| 19 | P1 | /17-inch-laptop-tote/ | /best-work-bags-under-200/ | work bags under $200 | Guide to a buried money page; link missing today |
| 20 | P1 | /personal-item-bag-vs-backpack/ | /beis-travel-backpack/ | Béis Travel Backpack as a personal item | Brand page (2,400/mo verified) that answers the guide's question |
| 21 | P2 | /best/nylon-laptop-totes/ | /17-inch-laptop-tote/ | totes that fit a 17 inch laptop | Weakest guide (4 links); size question from the same readers |
| 22 | P2 | /16-inch-laptop-tote/ | /beis-commuter-tote/ | Béis Commuter Tote laptop fit | Brand page with 6 links (1,900/mo verified); related size question |
| 23 | P2 | /best/best-work-totes-for-women/ | /laptop-tote-vs-backpack-for-work/ | tote or backpack for work | Decision guide with 5 links; readers deciding on format |
| 24 | P2 | /best/work-backpacks-for-women/ | /laptop-tote-vs-backpack-for-work/ | laptop tote vs backpack | Same decision from the backpack side |
| 25 | P2 | /personal-item-bag-vs-backpack/ | /monos-metro-backpack/ | Monos Metro Backpack | Brand page with 6 links (1,600/mo verified); a backpack that doubles as a personal item |
| 26 | P2 | /best/nylon-weekender-bags-for-women/ | /duffle-vs-weekender-bag/ | the difference between a duffle and a weekender | Guide with 4 links; a real question readers have |
| 27 | P2 | /best-carry-on-weekender-bags/ | /duffle-vs-weekender-bag/ | duffle vs weekender | Same |
| 28 | P2 | /best/personal-item-bags-with-trolley-sleeve/ | /personal-item-bag-vs-backpack/ | personal item bag or backpack | Guide with 5 links; readers choosing a format |
| 29 | P2 | /best/personal-item-bags-with-trolley-sleeve/ | /pack-personal-item-5-days/ | how to pack a personal item for 5 days | Guide with 6 links; the next step after buying |
| 30 | P2 | /underseat-bag-dimensions/ | /away-everywhere-bag/ | Away Everywhere Bag dimensions | Brand page with 7 links (2,900/mo verified); a worked example of underseat sizing |
| 31 | P2 | /best/nylon-laptop-totes/ | /reviews/cuyana-system-tote-review/ | Cuyana System Tote review | Review last crawled Dec 14 (4,400/mo verified); a leather alternative for the same reader |
| 32 | P2 | /best/nylon-weekender-bags-for-women/ | /mz-wallace-metro-tote/ | MZ Wallace Metro Tote | The Large Metro Travel Tote is a pick; brand page has 7 links |
| 33 | P2 | /best-overnight-bags-for-women/ | /beis-mini-weekender/ | Béis Mini Weekender | Smaller bag for short trips (4,400/mo verified); brand page |
| 34 | P2 | /best-carry-on-weekender-bags/ | /beis-weekender/ | Béis Weekender carry-on fit | Brand page with 8 links (4,400/mo verified) |
| 35 | P2 | /how-to-measure-carry-on-bag/ | /best/personal-item-bags-with-trolley-sleeve/ | personal item bags that fit the sizer | Measuring guide to the strongest hub, varied anchor |
| 36 | P2 | /how-to-measure-carry-on-bag/ | /underseat-bag-dimensions/ | underseat bag dimensions | Guide with 7 links; related size question |
| 37 | P2 | /3-day-trip-packing-list/ | /best-overnight-bags-for-women/ | overnight bags | Packing guide to a money page; link missing today |
| 38 | P2 | /3-day-trip-packing-list/ | /best/nylon-weekender-bags-for-women/ | nylon weekender bags | Packing guide to the top money page |
| 39 | P2 | /16-inch-laptop-tote/ | /17-inch-laptop-tote/ | 17 inch laptop totes | Sibling size guide with 4 links |
| 40 | P2 | /nylon-vs-leather-tote/ | /best/work-backpacks-for-women/ | work backpacks in nylon or leather | Material guide to a money page; link missing today |
| 41 | P3 | /reviews/dagne-dover-dakota-backpack-review/ | /best/best-work-totes-for-women/ | work totes instead of a backpack | Readers of a backpack review who prefer a tote; link missing today |
| 42 | P3 | /beis-mini-weekender/ | /beis-travel-backpack/ | Béis Travel Backpack | Brand siblings; supports a future Béis hub |
| 43 | P3 | /beis-weekender/ | /beis-commuter-tote/ | Béis Commuter Tote | Brand siblings |
| 44 | P3 | /beis-commuter-tote/ | /beis-weekender/ | Béis Weekender | Brand siblings (reverse link) |
| 45 | P3 | /all-guides/ | /sitemap/ | full list of every page | The HTML sitemap has 0 contextual links; one link is enough |

### Anchor text rules

- Describe the destination's topic, not "click here".
- Use each page's own modifier (nylon, leather, carry-on, overnight, shoe compartment, under $200).
- No more than about 1 in 3 links to a page should use the exact target keyword.
- Use brand and model names for brand pages.
- Place the link in a sentence that explains why the reader would go there, in the section where that need comes up.
- Limit new links to 3 to 5 per source page per round. Do not add links to the footer or sidebar for this.

## 8. Implementation order

1. **Day 1:**
   - Homepage "Popular guides" block (rows 1 to 8). The homepage is a WordPress page, which I can edit via REST.
   - Set the 3 category archives to noindex and drop them from the sitemap (owner, in Yoast settings).
2. **Days 1 to 2:** rows 9 to 20: money page links from hubs and comparisons. Comparison (cw_comparison) content can be edited via REST; Yoast fields cannot.
3. **Days 3 to 5:** rows 21 to 40.
4. **Day 5:**
   - Restore the nylon weekender and nylon laptop totes H1s (section 4).
   - Vary the airline template anchor.
5. **Week 2:** rows 41 to 45, and start the missing clusters (MZ Wallace and Lo & Sons hubs, "Is a backpack a personal item?", "Carry-on vs personal item").
6. **After publishing:**
   - Recrawl to confirm no broken links and that depth and inlink counts changed.
   - Request indexing for the 4 buried money pages.
   - Check the Search Console Links report after 2 to 4 weeks.
