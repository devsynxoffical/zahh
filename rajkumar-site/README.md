# RajkumarRamkerathPA.com: WordPress build

Luxury residential & commercial real estate website for **Rajkumar Ramkerath, P.A.** (brokered by Beachfront Realty Inc.).
Built for WordPress on Rocket.net. The client owns the theme, plugin, content and data.

## What's here

| Folder | Purpose |
| --- | --- |
| `theme/rr-luxury/` | Custom classic theme: editorial design system (bone / ink / champagne gold), homepage, page templates, header/footer, fonts, images and 4K video. |
| `plugin/rr-core/` | Site functionality, kept separate from the theme so it survives a redesign: lead forms → email + Follow Up Boss, 4 financial calculators, schema (JSON-LD), SEO/AEO meta, `/llms.txt`, IDX & booking embeds, testimonials. |
| `content/pages/` | Page content, one HTML file per page with a metadata header (title, path, template, hero text, SEO title, FAQ, featured image). |
| `scripts/` | `dev-setup.sh` (local install), `import-pages.php` (create/update pages from `content/`), `setup-menus.php` (main navigation). |

## Design, motion and video

- **Type:** Instrument Serif (headlines) and Poppins (text, buttons and labels), both Google Fonts. Self-hosted, SIL Open Font License; licences in `assets/fonts/`.
- **Motion:** GSAP + ScrollTrigger + SplitText and Lenis smooth scrolling (`assets/js/vendor/`). Headlines rise line by line, images open with a clip reveal and drift slightly (parallax). On the homepage, "FLORIDA" is a window onto video that grows to fill the screen, and the specialties scroll sideways. Visitors who turn on "reduce motion", or have JavaScript off, get a complete static page.
- **Video (`assets/video/`):** four true 3840×2160 clips (Pexels licence: free for commercial use, no attribution required). Each comes as AV1 4K, H.264 4K, 1080p, 720p and a poster image. The script picks one per visitor: AV1 4K on large or retina screens whose browser supports it, H.264 4K otherwise, then 1080p or 720p on small screens or data-saver connections. Videos load only when near the screen and pause when out of view. To swap a clip, keep the file names `{name}-2160-av1.mp4`, `{name}-2160.mp4`, `{name}-1080.mp4`, `{name}-720.mp4` and `{name}-poster.jpg`. `rr_page_video()` in `inc/template-tags.php` chooses each section's clip. When the client's own drone or property footage is ready, encode it the same way and replace the stock clips.

## Page templates

- **Default**: hero, article, sidebar (advisor card + section navigation), FAQ, related pages, lead form.
- **Valuation landing**: form beside the headline (home / commercial / business valuation).
- **Division hub**: introduction plus cards for all child pages.
- **About**, **Contact** (booking calendar + form), **Full width** (calculators, IDX search, legal).

The lead form shown on each page is chosen from the page's `cta` field, or from its section (commercial, business, markets …).

## Settings (Settings → RR Site Settings)

Phone, email, license number, lead notification email, **Follow Up Boss** API key & system key, **IDX** embed code, booking URL, GA4 ID, Google Search Console / Bing verification, social links.
Until IDX and booking are configured, those pages fall back to buyer / consultation forms, nothing is broken on launch.

## Adding or editing pages in bulk

Add `content/pages/NNN-slug.html` (the number sets import order; parents must come first) and run

```
wp eval-file scripts/import-pages.php
```

Pages are matched by path, so re-running updates them in place. Content can also be edited normally in WordPress afterwards.

## Local development

Requires PHP 8+, MySQL/MariaDB, WordPress core and WP-CLI.

```
WP_DIR=/path/to/wordpress ./scripts/dev-setup.sh
php -S localhost:8080 -t /path/to/wordpress
```

## Compliance notes

- "Brokered by Beachfront Realty Inc." and the Equal Housing Opportunity statement appear site-wide.
- Every form carries a TCPA contact-consent checkbox; consent time is stored with the lead.
- Testimonials only display when real entries exist (Testimonials in the dashboard). Do not publish invented reviews or unverified claims.
- Privacy Policy and Accessibility pages are templates for review by the client and his attorney.

## Still needed from the client

License number, verified bio details (designations, languages, notable sales), real testimonials, Follow Up Boss API key, IDX provider + embed code, booking link, GA4 / Search Console access, social profile URLs.
