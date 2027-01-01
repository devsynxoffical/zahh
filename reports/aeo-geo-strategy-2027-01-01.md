# AEO and GEO Strategy: Buying Assistant (buyingasst.com)

January 1, 2027.

**Scope:** Google AI Overviews and AI Mode, ChatGPT Search, Gemini, Perplexity, Bing Copilot.

**No guarantee:** no one controls what AI systems cite. This plan improves the signals these systems are known to use: crawl access, index inclusion, clear answers, entity clarity, corroborating sources and original data. It does not guarantee citations, rankings or traffic.

---

## Where we stand (evidence, January 1, 2027)

| Signal | Finding | Source |
|---|---|---|
| Google AI features | 22 AI Overview and AI Mode impressions, 0 clicks, across 7 pages in 3 months. Most (11) are for /best/best-work-totes-for-women/ | Search Console, generative AI scope |
| Google index | 1 of 70 URLs indexed. 32 crawled but not indexed, 37 unknown to Google | URL Inspection |
| Branded demand | No branded queries. The only brand-like query is "site:buyingasst.com" (3 impressions) | Search Console |
| Bing and Copilot access | The host returns 403 to Bingbot's user agent | Direct request test |
| OpenAI (ChatGPT Search) access | The host returns 429 to GPTBot's user agent. OAI-SearchBot not tested | Direct request test |
| Perplexity access | PerplexityBot gets 200 | Direct request test |
| Google access | Googlebot gets 200. robots.txt only blocks /go/ | Direct request test |
| llms.txt | Present (Yoast). Lists only 5 posts and 4 comparisons, and still shows 2026 titles | Live file |
| Organization schema | Name, URL and logo only. No sameAs, description, legal name or contact | Homepage JSON-LD |
| Author schema | "Buying Assistant Editorial Team" is marked up as a Person. Its sameAs is the site itself | Article JSON-LD |
| Review pages | Product schema with no review, rating or offer. No visible byline | Calpak review JSON-LD |
| Off-site mentions | A web search found only a Pinterest account (pinterest.com/buyingasst). No third-party mentions | Web search, Jan 1 |
| Company facts | Smart Hypes LTD, England and Wales, company no. 15961857, London address, hello@ and partner@ emails | About page |

**Takeaway:** the main blockers are access and trust, not content volume.
- Bing (which feeds Copilot and, in part, ChatGPT Search) may be blocked at the host.
- Google has indexed only the homepage.
- The web has almost nothing about the brand to corroborate it.

---

## How each engine finds sources (what we can influence)

| Engine | Where its sources come from | What matters most for us |
|---|---|---|
| Google AI Overviews and AI Mode | Google's index and ranking systems | Get pages indexed. Clear answers near the top. Helpful content signals |
| Gemini | Google Search grounding | Same as Google |
| ChatGPT Search | Its own crawler (OAI-SearchBot) plus partner search data, including Bing | Allow OAI-SearchBot. Be indexed in Bing. Be mentioned on sites it trusts |
| Perplexity | PerplexityBot plus its own index | Allowed already. Clear, citable facts with dates and sources |
| Bing Copilot | Bing index | Unblock Bingbot. Bing Webmaster Tools. IndexNow |

---

## 1. Brand entity consistency

**Gaps:**
- There is no sameAs linking the brand to any external profile.
- The byline is a Person called "Editorial Team".
- The brand name is written three ways: "Buying Assistant", "buyingasst" and "Buying Asst".
- There is no branded search demand yet.

**Actions:**
1. **Fix the name everywhere.** Use "Buying Assistant" as the brand name and buyingasst.com as the domain. Use the same name, logo, one-line description ("Research-based guides to women's work and travel bags") and founding facts on every profile.
2. **Complete the Organization schema** (Yoast: Settings > Site representation):
   - Organization name: Buying Assistant
   - Legal name: Smart Hypes LTD
   - Logo: already set
   - Description: the one-liner above
   - Email: hello@buyingasst.com
   - Address
   - Company number: as an identifier
   - sameAs: the Pinterest profile now, and each new profile as it is created
3. **Create consistent profiles.** Only create ones the team will maintain:
   - Pinterest (exists)
   - Instagram
   - LinkedIn company page for Smart Hypes LTD / Buying Assistant
   - Crunchbase
   - YouTube, if short bag-fit videos are planned

   Use identical bios that link to the site.
4. **Fix the author entity:**
   - Either change the byline to the Organization (Yoast can set the author type for the team account),
   - or publish real named editors with real bios, credentials and profiles.

   Do not invent people or credentials.
5. **Reassign the 14 posts** bylined "Buying Assistant SEO Team" to the Editorial Team. Then set the duplicate author archive to noindex.
6. **Update llms.txt** (Yoast regenerates it): make sure it lists the main guides and hubs, and fix the 2026 titles after the price re-check.

## 2. Topical authority

The core topic cluster is "what fits: women's work and travel bags versus laptops and airline size limits". No competitor owns this intersection as tightly.

| Cluster | Hub | Existing spokes | Missing spokes (from the keyword research) |
|---|---|---|---|
| Airline size rules | /personal-item-size-by-airline/, /carry-on-size-by-airline/ | 16 airline pages | "Is a backpack a personal item?" (by airline), "Carry-on vs personal item" |
| Weekenders | /best/nylon-weekender-bags-for-women/ | leather, shoe compartment, carry-on, overnight, size guide, duffle vs weekender | Weekender bag with wheels, Béis Weekender vs Mini |
| Work bags | /best/best-work-totes-for-women/ | nylon laptop totes, backpacks, under $200, 16/17 inch, essentials | Best work tote for 15 inch laptop, work tote with water bottle holder |
| Brands | none | Longchamp, Béis x4, Away, MZ Wallace, Monos, Calpak, Cuyana, Dagne Dover | Brand hub pages (MZ Wallace, Lo & Sons), "Is Calpak a good brand", Calpak vs Béis |

**Actions:**
- Build one hub per cluster that links to every spoke with descriptive anchors, and have every spoke link back to its hub.
- Fill the missing spokes before starting new clusters.
- Do not expand into unrelated products. Narrow, deep coverage is a stronger signal for a new site than broad, thin coverage.

## 3. Structured data and schema

| Page type | Current | Change |
|---|---|---|
| Sitewide | WebSite, Organization (minimal), BreadcrumbList | Complete Organization (section 1) |
| Comparisons (/best/) | ItemList, FAQPage, Breadcrumb | Keep. Make each ItemList item a Product with brand, name and url, plus offers (price, priceCurrency, availability, priceValidUntil) only where the price on the page is current |
| Reviews | Product with no review, rating or offer | Add Review schema (author = Organization, reviewBody) **without** a star rating unless the team has actually used the bag. Add offers with the checked price. This also clears the Product "missing offers/review" warning in Search Console |
| Airline and guide pages | Article, FAQPage | Keep. Add a dateModified that matches the visible "Last checked" line |
| How-to content (packing, measuring) | Article | Use HowTo markup only as text structure; Google no longer shows HowTo rich results, so it is for clarity only |

**Rules:**
- Schema must match what is visible on the page.
- No fake ratings or review counts.
- Check each template with the Rich Results Test and the Schema.org validator after changes.

## 4. Author expertise and trust signals

Already good (keep):
- The About page names the company and its registration.
- There is a How We Compare method page.
- Pages state "not tested in person".
- Sources are named and dated.
- There is an affiliate disclosure.

**Add:**
1. **A visible byline and "Reviewed/updated by" line with a date** on every page, linking to the author or team page.
2. **A team page** with real people's names, roles and experience, if they agree to be named. Otherwise, make the Organization the author.
3. **First-hand evidence, the biggest trust gap.** Buy the 3 to 5 bags that matter most commercially and add:
   - measured dimensions and weight
   - a laptop fit test with real laptops
   - an under-seat fit test
   - the team's own photos

   Label these clearly as "We bought and measured this bag". This is the strongest signal available and produces original data.
4. **A corrections policy and changelog** on How We Compare: what was updated and when.
5. **A sources box on each page** linking to the official airline and brand pages used.

## 5. Relevant industry citations (outbound)

Cite the primary source for every fact that could be disputed:
- airline baggage pages
- TSA
- brand size and warranty pages
- DOT consumer pages for airline fee rules

AI systems prefer answers they can cross-check. Prefer official sources over other affiliate sites.

**Action:** add a "Sources" list at the end of each airline and comparison page, with check dates. Airline pages already cite airlines; extend this to the comparisons.

## 6. Question-based content

AI engines answer questions, so pages should contain the exact question and a direct 40 to 60 word answer right below it.

**Pattern for every page:**
- An H2 or H3 with the question as users phrase it.
- A first sentence that answers it directly, with the number. For example: "Frontier's personal item limit is 14 x 18 x 8 inches."
- Then the detail, exceptions and source.

**Priority questions** (from Google Autocomplete, Jan 1, 2027, and Search Console):

| Question | Page |
|---|---|
| Is a backpack a personal item? (plus Frontier, United, Delta, Southwest, American, Allegiant versions) | New page plus an FAQ on each airline page |
| Can a weekender bag be a personal item? / Does a weekender count as a carry-on? | /weekender-bag-size/ and the weekender comparisons |
| Carry on vs personal item: what is the difference? | New page |
| What size is a personal item on a plane? | /personal-item-size-by-airline/ (answer first) |
| What fits in a personal item? / How to pack a personal item for a week | /pack-personal-item-5-days/ |
| Is Calpak a good brand? / Is Béis worth it? / Is Longchamp a luxury brand? | Brand pages, FAQ |
| Calpak vs Béis / Béis vs Away | New versus pages |
| What size tote fits a 15 or 16 inch laptop? | /16-inch-laptop-tote/, work totes |

## 7. Comparison and solution pages

AI answers to "best X for Y" and "A vs B" pull from pages that state a clear verdict plus comparable specs.

**Standard every comparison page should meet:**
- a verdict in the first 60 words
- a spec table with the same columns on every page (price, size, weight, laptop fit, airline fit, returns)
- a "best for" line for each pick
- "who should skip it"
- a sources list
- a last-checked date

**New pages, in priority order:**
1. Is a backpack a personal item? Answers for each airline. *(Many autocomplete variants; existing airline data)*
2. Carry-on vs personal item: size and fee differences by airline.
3. Calpak vs Béis: weekenders and carry-ons.
4. Béis Weekender vs Mini Weekender: which fits under the seat.
5. Weekender bags with wheels.
6. MZ Wallace bags for work and travel (brand hub; "mz wallace" 60,500/mo, KD 1, verified).
7. Lo & Sons bags (brand hub; 12,100/mo, KD 1, verified).

## 8. Original research and statistics

This is the only lasting way to earn citations: publish data nobody else has. It must be real data the team collects.

| Asset | Method | Why it is likely to be cited |
|---|---|---|
| **Personal item and carry-on limits of 20 US and EU airlines, with a change log** | Check every airline page each quarter; publish a dated table and a log of changes | Airline rules change and few sources track the changes. Journalists and AI answers need a current number |
| **Laptop fit index** | Measure laptop sleeves in 15 to 20 popular totes and backpacks; publish the inner dimensions and which MacBook and Dell sizes fit | Brands rarely publish inner sleeve sizes |
| **Return policy tracker** | Return windows, fees and final-sale rules for 30 bag brands, updated monthly | Clear facts that are easy to check and useful |
| **Under-seat fit test** | Measure bags against an 18 x 14 x 8 sizer, with photos | Original, with a photo |

**Rules:**
- Publish the method, date and raw table.
- Use a CC BY license on the data so others can reuse it with a link back.
- Give each dataset its own URL and Dataset schema.

## 9. Brand mentions on authoritative sites

**Current state:** a web search found no third-party mentions.

**Work-based outreach** (earned, not paid; no link schemes):
1. **Data pitches:**
   - Send the airline-limit change log and the return-policy tracker to travel journalists and newsletters whenever a rule changes. For example, when an airline changes its personal item rule, send the updated table the same day.
2. **Expert comments:**
   - Answer travel and packing questions on journalist request services (Qwoted, Featured, Source of Sources) under the brand name.
3. **Communities:**
   - Give genuinely helpful answers, with data, in r/onebag, r/travel and r/HerOneBag, and on Quora.
   - Disclose the affiliation, follow each subreddit's self-promotion rules, and link only when it directly answers the question.
   - AI engines often cite Reddit threads, so a helpful, disclosed answer there also builds the brand name.
4. **Pinterest:**
   - One pin per guide, each with a clear title and link. The account already exists.
5. **Brand partners:**
   - Ask the brands already covered (Béis, Quince, Lo & Sons, MZ Wallace) to share a guide if they find it accurate. Do not offer payment for coverage.
6. **Avoid:**
   - paid guest posts
   - link exchanges
   - PBNs
   - mass directory submissions
   - AI-generated forum spam

   These risk penalties and do not build real mentions.

## 10. Content accessibility and crawlability

| # | Action | Owner | Notes |
|---|---|---|---|
| 1 | **Allow Bingbot**, and test again: Hostinger CDN/WAF bot settings or Wordfence rate limiting | Site owner | Copilot and much of ChatGPT Search depend on Bing |
| 2 | **Allow OAI-SearchBot** (ChatGPT Search); decide separately on GPTBot (training) | Site owner | You can allow search crawlers and block training crawlers |
| 3 | Allow Google-Extended? Optional | Site owner | Controls only Gemini training and grounding use, not Google Search or AI Overviews |
| 4 | Bing Webmaster Tools: verify, submit the sitemap, upload the IndexNow key file | Site owner | The key file still returns 404 |
| 5 | Get the 69 unindexed URLs indexed | Both | See the Jan 1 indexing audit |
| 6 | Key facts in HTML text, not only in images or tabs | Us | The theme FAQ uses accordions (content is in the HTML, so fine); do not put specs only in images |
| 7 | Fast, light pages | Both | TTFB 0.13 s and 101 KB HTML: good |
| 8 | A "Last checked" date on every page, matching dateModified | Us | Freshness is a common selection factor for answer engines |
| 9 | llms.txt: include hubs and key guides | Us / Yoast | Low effort. Its effect on AI engines is unproven, so treat it as a nice-to-have |

---

## Implementation plan

| When | Work | Who |
|---|---|---|
| Week 1 | Unblock Bingbot and OAI-SearchBot. Set up Bing Webmaster Tools and IndexNow. Complete the Organization schema and sameAs. Reassign the 14 posts. Resubmit sitemaps | Owner (CDN, Yoast settings, Bing); us (posts via API) |
| Week 1 to 2 | Answer-first rewrite of the top 10 pages (question H2 plus a 40 to 60 word answer, verdict first, sources box, last-checked date) | Us |
| Week 2 | Review schema on the 3 review pages. Product and offers in the comparisons. Validate | Us |
| Weeks 2 to 4 | Publish the 4 question and versus pages (backpack personal item, carry-on vs personal item, Calpak vs Béis, Béis Weekender vs Mini) | Us |
| Weeks 2 to 6 | Buy and measure 3 to 5 bags, publish the fit tests with the team's own photos | Owner buys; us write |
| Month 2 | Publish the Airline Limits Tracker as a dataset page. Start data pitches and community answers | Us and owner |
| Month 2 to 3 | Brand hubs (MZ Wallace, Lo & Sons), second dataset (laptop fit index) | Us |
| Monthly | Update dates, the trackers and llms.txt | Us |

## How to measure (no guarantees, only tracking)

- **Search Console, generative AI scope:** AI Overview and AI Mode impressions and clicks per page. Baseline: 22 impressions in 3 months.
- **Search Console, index:** indexed pages. Baseline: 1 of 70.
- **Bing Webmaster Tools:** indexed pages and Copilot-related data where reported.
- **Manual prompt panel, monthly:** run the same 20 questions in ChatGPT, Perplexity, Gemini, Copilot and Google AI Mode, and record whether buyingasst.com is cited. Keep it on a logged-out browser with the date recorded. Results vary by session, so look for trends, not single answers.
- **Branded queries** in Search Console. Baseline: none.
- **Referral traffic** from chatgpt.com, perplexity.ai, copilot.microsoft.com and gemini.google.com in analytics.
