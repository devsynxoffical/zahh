# Find Your Superpower Funnel: Full Build Plan (for Claude Duet)

You are helping the user build Karl Jacobi's "Find Your Superpower" funnel. The pages are built in **GoHighLevel (GHL)**. Checkout and course delivery are in **Kajabi**. All page code and all message text are finished and are in this package. Your job is to:

1. create the 7 GHL pages and connect every button (this file)
2. set up the Kajabi checkout (`checkout/Kajabi-Checkout-Setup.md`)
3. build everything behind the pages: tags, pipeline, the Kajabi→GHL connection, the calendar, and the email, SMS and WhatsApp workflows (`02-Automations-Build-Guide.md`)
4. test the whole flow end to end, and report back.

Work through this file **top to bottom, one page at a time**. Finish one page and get the user's OK before you start the next.

---

## ⚠ This is a TEST build on a temporary link

- Build everything so it **really works**: real pages, real Kajabi checkout, real webhooks, real emails, SMS and WhatsApp, and the real booking flow.
- Run it **only on a temporary link** with **test contacts** (tag `fys-test`), and **never on Karl's live domain or for his real customers**. The details are in `02-Automations-Build-Guide.md` **Step 0**. Read it before you start.
- **Done means tested:** a step is only done once a test contact has gone through it and the user has seen the result.
- **Go-live is not part of this job.** The checklist for it is in `02-Automations-Build-Guide.md` Step 14. Don't run it.

---

## Ground rules (always)

- **Ask the user before** you save, publish, delete, rename or overwrite anything.
- **Don't publish** anything, and don't change domains, billing, payment or account settings.
- **Don't type passwords or card details.** If a login is needed, ask the user to do it.
- **Don't edit, rename or delete Karl's current live page** at `/superpower` (go.successwithkarl.com/superpower). The new main page goes on a new step.
- **Don't rewrite the page code.** Only change the settings block at the top of each file (`window.KJ3` or `window.KJ_PAGE`), between the quotes.
- **Never say who built the funnel.** No mention of Claude, Duet, AI assistants or any agency/tool names in pages, emails, SMS, layer names, workflow names or notes the client can see. (Karl's own product copy mentions an "AI guide", and his checkout bump text names ChatGPT, Claude and Gemini. That's his approved copy, so keep it word for word.)
- **Don't make up text** for any `[NEED FROM CLIENT ...]` spot. List those spots for the user instead.
- If a GHL or Kajabi screen looks different from these steps, describe what you see and ask the user before guessing.

---

## Part 1: What's in this package

| Folder / file | What it is |
|---|---|
| `START-HERE.md` | This plan |
| `01-Main-Lander-v2-Instructions.md` | Step-by-step for the main sales page (the same setup method works for every page) |
| `code/` | **One file per GHL page. Paste the whole file into one Custom JS/HTML element.** |
| `previews/` | The same pages with images filled in. Open them in a browser to see what each page should look like. `checkout-wireframe.html` shows how the Kajabi checkout should look. |
| `assets/` | Images to upload to GHL Media |
| `client-files/` | What was downloaded from Karl's live page: copy, video transcript, testimonials and images |
| `checkout/Kajabi-Checkout-Setup.md` | Text and settings for the Kajabi checkout |
| `02-Automations-Build-Guide.md` | Tags, pipeline, Kajabi→GHL connection, calendar, all workflows, tracking and the full test plan |
| `messages/01-Email-Templates.md` | The copy, subject lines and preview text of all 19 emails (abandoned checkout, onboarding, bump, upsells, booking, no-show, team alerts) |
| `messages/emails-html/` | **The designed, ready-to-paste HTML version of every email** (`FYS-A1.html` … `FYS-N2.html`) |
| `messages/EMAIL-PREVIEWS.html` | Open in a browser to see every email, designed, with sample data |
| `messages/02-SMS-Templates.md` | Every SMS, plus the A2P 10DLC registration text |
| `messages/03-WhatsApp-Templates.md` | WhatsApp templates to submit to Meta (optional) |

## Part 2: The funnel map

```
Ad / link
   │
   ▼
[1] Main Lander v2 (GHL /superpower-v2)
   │  every button → Kajabi checkout
   ▼
[2] Kajabi checkout: $27 masterclass + optional $27 order bump
   │  after purchase, Kajabi sends the buyer to ↓
   ▼
[3] OTO 1: First Offer & Launch Kit, $197 (GHL /superpower-oto1)
   │  YES → Kajabi checkout for $197 → after purchase → [4]
   │  NO  → [4]
   ▼
[4] OTO 2: Built and Wired Live Workshop, $397 (GHL /superpower-oto2)
   │  YES → Kajabi checkout for $397 → after purchase → [6]
   │  NO  → [5]
   ▼
[5] OTO 2 downsell: same workshop, $297 (GHL /superpower-oto2-ds)
   │  YES → Kajabi checkout for $297 → after purchase → [6]
   │  NO  → [6]
   ▼
[6] Thank you / access (GHL /superpower-thank-you)
   │  "Book your call" button → [7]
   ▼
[7] Booking: call about the Impact to Income Accelerator (GHL /superpower-book)
   │  after booking, the calendar sends the buyer to ↓
   ▼
[8] Booking confirmed (GHL /superpower-booked)
```

**Build order:**
1. `02-Automations-Build-Guide.md` **Step 1**: check the account (read only).
2. This file, **Parts 3–4**: build the 7 GHL pages, all on the same funnel, each as a new step.
3. **Part 5** + `checkout/Kajabi-Checkout-Setup.md`: the Kajabi offers and checkout.
4. `02-Automations-Build-Guide.md` **Steps 2–11**: custom values, tags, pipeline, the Kajabi connection, workflows and messages.
5. `02-Automations-Build-Guide.md` **Step 12**: the full end-to-end test. Part 6 below is the quick page-only check.
6. Report (Part 7).

Ask the user which GHL funnel to use. Suggested name: **Find Your Superpower**.

---

## Part 3: How to build any GHL page (same for all 7)

1. In GHL, go to **Sites → Funnels**, open the funnel, and **add a step** with the name and path from the table in Part 4. The funnel uses the **temporary link** (see the TEST build note at the top); copy each step's full temporary URL into a list as you go.
2. Open the step in the editor. If it has template content, ask before you delete it.
3. Add **one Section** (Full Width, padding 0, no background) → **one Row** (Full Width, padding 0, 1 column) → set the **Column** padding to 0.
4. Add **one Custom JS/HTML element** (sometimes called "Code") to the column.
5. Open the matching file from `code/`, copy **all** of it, and paste it into the element.
6. Fill in the settings at the top of the code (Part 4 says what goes where).
7. Page settings: set the **page title** (from Part 4). Set **Background** to white.
8. **Preview** on desktop and mobile, and compare with the matching file in `previews/`.
9. Show the user, and ask before you **Save**.

`01-Main-Lander-v2-Instructions.md` covers steps 2 to 4 in more detail.

---

## Part 4: Page by page

### Page 1: Main Lander v2
- **Step name / path:** `Main Lander v2` / `/superpower-v2` (**not** `/superpower`; that is the live page)
- **Code:** `code/ghl-main-lander-v2.html`
- **Page title:** `Find Your Superpower | Karl Jacobi`
- **Follow `01-Main-Lander-v2-Instructions.md`.** The sales video, logo, headshot, course, workbook and client photos are already filled in. Still to do:
  - `CHECKOUT_URL` = the Kajabi checkout link for the $27 masterclass (from Part 5)
  - `LEAD_WEBHOOK_URL` = the W1 webhook URL (`02-Automations-Build-Guide.md` Step 7). This turns on the Step 1 form (name, email, optional phone, text consent).
  - `PRIVACY_URL`, `TERMS_URL`, `DISCLAIMER_URL` = Karl's legal pages (ask the user)
  - Upload `assets/karl-speaking-room.jpg`, `karl-podcast.jpg` and `karl-studio-coffee.jpg` to GHL Media, then paste their links into `karl2`, `karl3` and `karl4`
  - Upload `assets/generated/fys-value-stack.webp` and paste its link into `IMAGES.stack`
  - Upload the 3 client videos and 3 posters from `assets/testimonials/` and paste their links into `VIDEO_TESTIMONIALS` (see the lander instructions)

### Page 3: OTO 1 (First Offer & Launch Kit, $197)
- **Step name / path:** `OTO 1` / `/superpower-oto1`
- **Code:** `code/ghl-oto1-page.html`
- **Page title:** `Your Next Step | Karl Jacobi`
- **Settings:**

| Setting | What to put |
|---|---|
| `YES_URL` | Kajabi checkout link for the First Offer & Launch Kit ($197) |
| `NO_URL` | the full link of the OTO 2 page (`…/superpower-oto2`) |
| `VIDEO_EMBED_URL` | Karl's OTO 1 video when it's ready (an .mp4 link from GHL Media or a Vimeo/YouTube embed link). Until then leave `""`; a placeholder shows. |
| `IMAGES.logo` | already filled in with the **white** logo (the header is dark now). Don't change it to the blue logo. |
| `IMAGES.kit` | upload `assets/karl-laptop.jpg` and paste its link |
| `IMAGES.stack` | upload `assets/generated/oto1-value-stack.webp` and paste its link (the big "everything inside" picture; hidden while empty) |
| `VIDEO_TESTIMONIALS` | the same 3 client videos and posters as the lander (`assets/testimonials/`). Reuse the GHL Media links already uploaded and paste them into `video` and `poster`. Names, roles and quotes are already filled in. |
| `IMAGES.ben` | Ben Newman's photo: reuse the `assets/ben-newman.jpg` link from the lander |
| `ITEMS` | 15 card photos. Upload `assets/generated/items/oto1-01-videos.webp` to `oto1-15-karl-video.webp` to GHL Media and paste each link into `ITEMS`, in the same order (each slot has the file name next to it). |
| `IMAGES.shotTed` / `shotTrevor` / `shotYolanda` | upload `assets/shot-ted-week3.png`, `shot-trevor.png` and `shot-yolanda.png` and paste their links |

### Page 4: OTO 2 (Built and Wired Live Workshop, $397)
- **Step name / path:** `OTO 2` / `/superpower-oto2`
- **Code:** `code/ghl-oto2-page.html`
- **Page title:** `Built and Wired | Karl Jacobi`
- **Settings:**

| Setting | What to put |
|---|---|
| `YES_URL` | Kajabi checkout link for the workshop ($397) |
| `NO_URL` | the full link of the downsell page (`…/superpower-oto2-ds`) |
| `VIDEO_EMBED_URL` | Karl's OTO 2 video when it's ready, else `""` |
| `IMAGES.logo` | already filled in (white logo) |
| `shotTed`, `shotTrevor`, `shotYolanda` | the same links you used on OTO 1 |
| `IMAGES.workshop` | upload `assets/karl-speaking-room.jpg` and paste its link |
| `IMAGES.stack` | upload `assets/generated/oto2-value-stack.webp` and paste its link (hidden while empty) |
| `VIDEO_TESTIMONIALS` | the same 3 client videos and posters as the lander (`assets/testimonials/`). Reuse the GHL Media links already uploaded and paste them into `video` and `poster`. Names, roles and quotes are already filled in. |
| `IMAGES.ben` | Ben Newman's photo: reuse the `assets/ben-newman.jpg` link from the lander |
| `ITEMS` | 8 card photos. Upload `assets/generated/items/oto2-01-disc.webp` to `oto2-08-game-plan.webp` and paste each link into `ITEMS`, in order (each slot has the file name next to it). |

### Page 5: OTO 2 downsell (same workshop, $297)
- **Step name / path:** `OTO 2 Downsell` / `/superpower-oto2-ds`
- **Code:** `code/ghl-oto2-downsell-page.html`
- **Page title:** `Built and Wired | Karl Jacobi`
- **Settings:** `YES_URL` = Kajabi checkout link for the $297 option. `NO_URL` = the thank-you page link (`…/superpower-thank-you`). Images, `ITEMS`, `VIDEO_TESTIMONIALS` and `IMAGES.ben`: the same links as OTO 2.

### Page 6: Thank you / access
- **Step name / path:** `Thank You` / `/superpower-thank-you`
- **Code:** `code/ghl-thank-you-page.html`
- **Page title:** `You're In | Karl Jacobi`
- **Settings:**

| Setting | What to put |
|---|---|
| `LOGIN_URL` | Kajabi login link (ask the user, e.g. `https://<karls-kajabi-site>/login`) |
| `APP_URL` | Kajabi app download link (optional) |
| `WORKBOOK_URL` | direct link to the workbook PDF (optional, ask the user) |
| `BOOKING_URL` | the full link of the booking page (`…/superpower-book`) |
| `VIDEO_EMBED_URL` | Karl's welcome video when it's ready, else `""` |
| `IMAGES.logo` | already filled in (white logo) |
| `IMAGES.bundle` | the link of `assets/generated/fys-bundle-mockup.webp` (the same picture uploaded for the main lander's `bundle`) |
| `IMAGES.karl` | already filled in |

### Page 7: Booking
- **Step name / path:** `Book a Call` / `/superpower-book`
- **Code:** `code/ghl-booking-page.html`
- **Page title:** `Book Your Call | Karl Jacobi`
- **Settings:**

| Setting | What to put |
|---|---|
| `CALENDAR_EMBED_URL` | In GHL, go to **Calendars**, find Karl's call calendar (ask the user which one), open **Share / Embed** and copy the calendar link. If the user prefers, leave it `""`; the button then uses `BOOKING_LINK`. |
| `BOOKING_LINK` | already set to `https://successwithkarl.net/book-now`. Confirm it with the user. |
| `CALL_LENGTH` | ask the user (`[30] minutes` is a placeholder) |
| `VIDEO_EMBED_URL` | Karl's booking-page video when it's ready, else `""` |
| `VIDEO_TESTIMONIALS` | the same 3 client videos as the lander. For each person, upload `assets/testimonials/testimonial-<name>.mp4` and `poster-<name>.jpg` to GHL Media (reuse them if already uploaded for the lander) and paste the links into `video` and `poster`. Names, roles and quotes are already filled in. |
| `IMAGES.ben` | Ben Newman's photo: reuse the `assets/ben-newman.jpg` link from the lander |
| `IMAGES.logo` | already filled in (white logo) |
| `shotTed`, `shotTrevor`, `shotYolanda` | the same links as OTO 1 |
| `IMAGES.karl` | already filled in |

In the calendar's settings, ask the user whether to set the **"after booking" redirect** to the booking-confirmed page (`…/superpower-booked`).

### Page 8: Booking confirmed
- **Step name / path:** `Booking Confirmed` / `/superpower-booked`
- **Code:** `code/ghl-booking-confirmed-page.html`
- **Page title:** `You're Booked | Karl Jacobi`
- **Settings:** `LOGIN_URL` = the same Kajabi login link. `RESCHEDULE_URL` = optional. `VIDEO_EMBED_URL` = optional. `IMAGES.logo` and `IMAGES.karl` are already filled in.

**On every page:**
- `SUPPORT_EMAIL` and `CONTACT_URL` are set to `karl@successwithkarl.com`. Ask the user to confirm it is the right email for buyers.
- `PRIVACY_URL`, `TERMS_URL` and `DISCLAIMER_URL` are the footer links. Fill them with Karl's legal page links. If he has none, tell the user. Don't write legal pages yourself.

---

## Part 5: Kajabi (checkout and links)

Open `checkout/Kajabi-Checkout-Setup.md`. Kajabi needs 4 offers. Ask the user which of them already exist. Don't create or change prices or payment settings without the user's OK.

| Offer | Price | After purchase, send the buyer to |
|---|---|---|
| Find Your Superpower Masterclass (with the $27 order bump) | $27 | OTO 1 page |
| First Offer & Launch Kit | $197 | OTO 2 page |
| Built and Wired Live Workshop | $397 | Thank-you page |
| Built and Wired Live Workshop (downsell) | $297 | Thank-you page |

In each Kajabi offer, the setting is usually called **Checkout → Thank You page / Redirect URL**. Then copy each offer's **checkout link** into the matching GHL page setting:
- masterclass → Main Lander `CHECKOUT_URL`
- $197 → OTO 1 `YES_URL`
- $397 → OTO 2 `YES_URL`
- $297 → downsell `YES_URL`

## Part 6: Test the whole flow (preview only, no real payment)

1. Open the Main Lander preview, click a button, and check that it lands on the Kajabi $27 checkout.
2. Open each OTO page and click **YES** and **NO**. Check that each goes where the funnel map says.
3. Thank-you page: the login, workbook and booking buttons work.
4. Booking page: the calendar (or the backup button) loads.
5. Check every page on mobile: nothing cut off, and no sideways scrolling.
6. Don't place a real order. If the user wants a test order, they do it themselves.

## Part 7: Report back to the user

Send one short report:
- the pages created, each with its path and whether it's saved
- which settings are filled in and which are still empty
- every `[NEED FROM CLIENT ...]` spot still showing on any page
- anything that didn't work or looked different from the preview

Also include the automation report from `02-Automations-Build-Guide.md` Step 13.

**Known open items (waiting on Karl):**
- guarantee terms, and his reason for the $27 price
- videos for OTO 1, OTO 2, thank-you and booking
- a photo of Yolanda
- call length, and the Kajabi login link
- whether `karl@successwithkarl.com` is the support email
- links to his Privacy, Terms and Earnings Disclaimer pages
- his business mailing address (for the email footer)
- the DISC and Enneagram assessment links, and how workshop buyers join sessions
- A2P 10DLC registration (for SMS), and the WhatsApp setup if wanted
- Pixel / GA4 IDs if running ads
