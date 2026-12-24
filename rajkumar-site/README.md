# RajkumarRamkerathPA.com — WordPress build

Luxury residential & commercial real estate website for **Rajkumar Ramkerath, P.A.** (brokered by Beachfront Realty Inc.).
Built for WordPress on Rocket.net. The client owns the theme, plugin, content and data.

## What's here

| Folder | Purpose |
| --- | --- |
| `theme/rr-luxury/` | Custom classic theme: design system (navy / black / champagne gold), homepage, page templates, header/footer, fonts and images. |
| `plugin/rr-core/` | Site functionality, kept separate from the theme so it survives a redesign: lead forms → email + Follow Up Boss, 4 financial calculators, schema (JSON-LD), SEO/AEO meta, `/llms.txt`, IDX & booking embeds, testimonials. |
| `content/pages/` | Page content, one HTML file per page with a metadata header (title, path, template, hero text, SEO title, FAQ, featured image). |
| `scripts/` | `dev-setup.sh` (local install), `import-pages.php` (create/update pages from `content/`), `setup-menus.php` (main navigation). |

## Page templates

- **Default** — hero, article, sidebar (advisor card + section navigation), FAQ, related pages, lead form.
- **Valuation landing** — form beside the headline (home / commercial / business valuation).
- **Division hub** — introduction plus cards for all child pages.
- **About**, **Contact** (booking calendar + form), **Full width** (calculators, IDX search, legal).

The lead form shown on each page is chosen from the page's `cta` field, or from its section (commercial, business, markets …).

## Settings (Settings → RR Site Settings)

Phone, email, license number, lead notification email, **Follow Up Boss** API key & system key, **IDX** embed code, booking URL, GA4 ID, Google Search Console / Bing verification, social links.
Until IDX and booking are configured, those pages fall back to buyer / consultation forms — nothing is broken on launch.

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
