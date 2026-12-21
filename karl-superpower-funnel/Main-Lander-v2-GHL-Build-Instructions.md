# Build Main Lander v2 in GoHighLevel: Instructions for Claude

You are helping build the **main sales page ("Main Lander v2")** for the *Find Your Superpower* masterclass ($27) in the user's GoHighLevel (GHL) account. The full page is ready as one block of code (at the end of this file). Your job is to put it into GHL, fill in the settings, and check that it looks right.

**Work with the user step by step. Before you click anything that saves, publishes, deletes or changes account settings, ask the user first.**

---

## Ground rules

- **Don't publish the page or connect a domain** unless the user says so.
- **Don't change** billing, payment, domain or account settings.
- **Don't type passwords or payment details.** If a login is needed, stop and let the user do it.
- **Don't rewrite the page code.** Only edit the settings block at the top (`window.KJ3 = { ... }`), as described below.
- Write nothing on the page that mentions AI tools, Claude or who built it.
- If something in GHL looks different from these steps (menus move), describe what you see to the user and ask before guessing.

---

## Step 1: Create the funnel step

1. In GHL, go to **Sites → Funnels**.
2. Open the funnel the user names, or ask them to create one (suggested name: **Find Your Superpower**).
3. Add a step:
   - **Name:** `Main Lander v2`
   - **Path:** `/superpower-v2`
   - **Important:** Karl's current live page already uses `/superpower` (go.successwithkarl.com/superpower). Don't edit, rename or delete that step. Only the user decides when v2 replaces it.
4. Open the step in the page builder (**Edit**).

## Step 2: Set up an empty full-width section

1. If the page has a template or default content, ask the user before deleting it.
2. Add **one Section**. Set it to **Full Width**, with **padding 0** on all sides and no background.
3. Inside it, add **one Row**. Set it to **Full Width**, **padding 0**, one column.
4. Set the **Column** padding to 0.

## Step 3: Add the code element

1. Into that column, drag one **Custom JS/HTML** element. You may find it as "Code" or "Custom HTML" under **Elements**.
2. Open its editor and **paste the full code** from the section *"The page code"* at the end of this file. Copy everything between the first `<!--` and the last `</script>`.
3. Save the element.

## Step 4: Fill in the settings

At the very top of the pasted code, there is a settings block that starts with `window.KJ3 = {`. Edit **only the values inside the quotes**:

| Setting | What to put | Where it comes from |
|---|---|---|
| `CHECKOUT_URL` | The Kajabi checkout link for the $27 masterclass | Ask the user (Kajabi → the offer's checkout link) |
| `PRICE` | `$27` (already set) | — |
| `SUPPORT_EMAIL` | Already `karl@successwithkarl.com` | Ask the user to confirm it |
| `VIDEO_EMBED_URL` | Karl's sales video. **Already filled in** with the video file from Karl's GHL media. | Leave as is, unless the user gives a newer video link (an `.mp4` link or a Vimeo/YouTube embed link both work). |
| `VIDEO_POSTER` | Picture shown before the video plays. **Already filled in.** | Leave as is. |
| `LEAD_WEBHOOK_URL` | Leave `""` unless the user wants a 2-step order form | Optional |
| `VIDEO_TESTIMONIALS` | The embed links for the Ted, Trevor and Yolanda videos | Leave `""` until the videos exist |
| `IMAGES` | Image URLs from GHL Media (see Step 5) | — |

Every button on the page uses `CHECKOUT_URL`. When it is `"#"`, the buttons do nothing.

## Step 5: Upload images and paste their links

Most images are **already filled in**. They point to files that are already in Karl's GHL media library, so they show without uploading anything:

| `IMAGES` key | Already set to |
|---|---|
| `logo` | white Karl Jacobi logo |
| `karl` | Karl studio headshot |
| `course` | course screenshot |
| `workbook` | workbook mockup |
| `ted`, `trevor`, `ben` | client / endorser photos |

Only these still need a link. In GHL, open **Media**, upload the file from the project's `assets` folder, copy its URL and paste it in:

| `IMAGES` key | File to upload |
|---|---|
| `karl2` | `karl-speaking-room.jpg` |
| `karl3` | `karl-podcast.jpg` |
| `karl4` | `karl-studio-coffee.jpg` |
| `yolanda` | no photo yet; leave `""` |
| `bundle`, `plan`, `book`, `seal` | leave `""`. The page draws its own mockups and seal. |

Any image left as `""` shows a grey placeholder box (or the built-in mockup), so the page still works.

## Step 6: Page settings

In the page or funnel step settings (ask before saving):
- **Page title:** `Find Your Superpower | Karl Jacobi`
- **Meta description:** `Find the one thing you already know that people will pay for. 15 short lessons and a printable workbook. $27, one payment.`
- Leave the tracking codes as they are, unless the user gives you new ones.

## Step 7: Check the page

Open **Preview** and check:

1. **Desktop:** the dark hero with the video area and the order card on the right, then the white sections below. Colors are only dark navy-black, teal, white, light grey and slate. There should be no purple, pink or yellow anywhere.
2. **Mobile** (use the preview's phone icon): nothing is cut off, and there is no sideways scrolling.
3. **Buttons:** click a few and make sure they go to `CHECKOUT_URL`.
4. **Header:** the logo shows at the top once `logo` is filled in.
5. **Video:** Karl's sales video shows with its cover picture and plays when clicked.
6. Search the page for **`[NEED FROM CLIENT`**. These are text spots still waiting on Karl. List them for the user. **Don't make up answers** for them:
   - Karl's reason for the $27 price
   - The guarantee terms, in 3 to 4 places. If Karl has no guarantee, these boxes should be removed. Ask the user first.
   - The video testimonials (the 3 tiles in the sidebar)
   - The lesson titles for the last module ("Ask") in the "Look inside the course" list. Ask the user to confirm them with Karl.

To change any page text, open the code element, press **Ctrl+F** to find the words, and type over them. Change only the words between the tags.

## Step 8: Hand back to the user

Tell the user:
- what you set up (funnel, step, path)
- which settings are filled in and which are still empty
- the list of `[NEED FROM CLIENT]` items still on the page
- that the page is **not published**, unless they asked you to publish it

---

## Brand colors (for reference only, already in the code)

The page uses only Karl's approved palette (Option 1 · Light):

| Color | Hex | Used for |
|---|---|---|
| Forge Midnight | `#0A1020` | Hero, dark sections, headlines |
| Forge Black | `#07090F` | Darker sections |
| Forge Teal | `#2AA7A7` | Buttons, highlights |
| Teal Deep | `#1E8E8E` | Button bottom edge, small accents |
| White | `#FFFFFF` | Main background |
| Off-White | `#F5F5F5` | Alternate sections, cards |
| Slate 200 / 400 / 500 / 700 | `#CBD5E1` `#94A3B8` `#64748B` `#334155` | Lines and text |

Button text is dark (`#0A1020`) on teal. Don't change it to white, because white on teal is hard to read.

---

## About the design

The page uses Karl's brand look: simple bold headlines (Inter font) with key words in teal, centred headlines, a floating stats bar under the hero, client video testimonials, dark sections with a fine dot pattern and glowing teal lines, moving diagonal ribbons, and light card effects (a soft teal glow follows the mouse; sections fade in while scrolling). Everything turns off for visitors who choose reduced motion. All of this is already in the code. Don't add or remove effects.

The value sections only use real facts from Karl (1999, six businesses sold, ~$50M career revenue, 80,000-member community, 15 hours a week). Don't add crossed-out prices, countdown timers or "only X left" messages.

If `karl2` / `karl3` photos are left empty, those two collage spots are hidden on purpose. The rest of the collage still shows.

### Product photos (upload these 4 first)

The folder `assets/generated/` has 4 product photos made from Karl's real course screenshot and workbook:

| File | Setting in `IMAGES` | Where it shows |
|---|---|---|
| `fys-bundle-mockup.webp` | `bundle` | Order cards, the "Everything you're getting" section, the sticky bar |
| `fys-one-line-plan.jpg` | `plan` | "One-Line Offer + 5-Person Test Plan" cards |
| `fys-desk-flatlay.jpg` | `desk` | Next to the FAQ |
| `fys-value-stack.webp` | `stack` | Big "Everything you're getting" picture (all 5 steps, videos, workbook, cards) |

Upload each one to **GHL → Media Storage**, copy its link, and paste it into the matching setting in `window.KJ3.IMAGES`. If a setting stays empty, the page still works (the order card shows the course screenshot and workbook instead, and the bundle and desk photos are hidden).

### Client video testimonials (upload these too)

The folder `assets/testimonials/` has 3 client videos (already compressed for the web) and a poster picture for each. Upload all 6 files to **GHL → Media Storage**, then paste the links into `VIDEO_TESTIMONIALS`:

| Client | `video` | `poster` |
|---|---|---|
| Ryan Otwell | `testimonial-ryan-otwell.mp4` | `poster-ryan-otwell.jpg` |
| Gus Anderson | `testimonial-gus-anderson.mp4` | `poster-gus-anderson.jpg` |
| Jennifer Cook | `testimonial-jennifer-cook.mp4` | `poster-jennifer-cook.jpg` |

The quote under each video is the client's own words from the video. Don't change them. Until a link is pasted, that card shows a placeholder.

---

## The page code

Paste **all** of this into the single Custom JS/HTML element:

```html
<!-- =====================================================================
  KARL JACOBI – FIND YOUR SUPERPOWER – MAIN LANDER v2 (client-approved layout, Option 1 Light colors)
  Paste this WHOLE file into ONE GoHighLevel "Custom JS/HTML" element.
  GHL setup: Section = Full Width, padding 0 · Row = Full Width, padding 0
  · Column padding 0.
  >>> EDIT THE SETTINGS RIGHT BELOW. To change text: Ctrl+F and type over it. <<<
===================================================================== -->
<script>
window.KJ3 = {
  CHECKOUT_URL: "#",              // Kajabi checkout link – every button uses this
  PRICE: "$27",                   // shown everywhere
  SUPPORT_EMAIL: "karl@successwithkarl.com", // CONFIRM with Karl which email buyers should write to
  VIDEO_EMBED_URL: "https://files.leadconnectorhq.com/file/6b1d89df0392b37adaeb41f7/superpower-vsl-1080p.mp4", // Karl's sales video (.mp4 file link OR a Vimeo / YouTube embed link). "" = placeholder
  VIDEO_POSTER: "https://files.leadconnectorhq.com/file/6b1bc21a44a43733073ab7e4/fysm-thumb-upload.png", // picture shown before the video plays (only used for .mp4)
  LEAD_WEBHOOK_URL: "",           // OPTIONAL 2-step order: GHL Workflow "Inbound Webhook" URL.
                                  //   Set it = order cards show Name + Email first, send them to GHL,
                                  //   then open checkout. Leave "" = one button straight to checkout.
  PRIVACY_URL: "#",          // link to Karl's Privacy Policy page  [NEED FROM CLIENT]
  TERMS_URL: "#",            // link to Karl's Terms page           [NEED FROM CLIENT]
  DISCLAIMER_URL: "#",       // link to Karl's Earnings Disclaimer   [NEED FROM CLIENT]
  CONTACT_URL: "mailto:karl@successwithkarl.com", // contact link (CONFIRM email)
  VIDEO_TESTIMONIALS: [           // client videos. video = .mp4 link from GHL Media (files in assets/testimonials), poster = picture shown before it plays
    { name: "Ryan Otwell",    role: "7-figure Amazon seller",            length: "0:50", video: "", poster: "",
      quote: "He’s helped to define my purpose, the things that really drive me deep down, helped me to chart a path for success." },
    { name: "Gus Anderson",   role: "1:1 client & program participant",  length: "1:26", video: "", poster: "",
      quote: "I don’t think you can measure the return on investment in my peace. That’s been immeasurable and amazing." },
    { name: "Jennifer Cook",  role: "1:1 client & Accelerator member",   length: "1:09", video: "", poster: "",
      quote: "I’m just going to have to believe in your belief in me because I don’t have the belief yet. And he said he had enough for both of us." }
  ],
  IMAGES: {                       // paste image URLs from GHL Media. "" = placeholder. Files are in the "assets" folder.
    logo: "https://files.leadconnectorhq.com/file/6b070c3a63aa78234dccfba1/bf-kj-logo-white.png",                     // logo for the dark header (use logo-horizontal-white.png)
    bundle: "",
    stack: "",                    // value-stack picture (everything included): upload assets/generated/fys-value-stack.webp, paste URL here                   // bundle photo: upload assets/generated/fys-bundle-mockup.webp to GHL Media, paste URL here
    course: "https://files.leadconnectorhq.com/file/6b1db2d00392b37adaf206fe/fysm-course-screenshot-gifts.jpg",                   // course mockup (single product)
    workbook: "https://files.leadconnectorhq.com/file/6b1db02fbf534504bcfb990e/fysm-workbook-mockup.png",                 // workbook mockup
    plan: "",                     // one-line offer photo: upload assets/generated/fys-one-line-plan.jpg, paste URL here
    desk: "",                     // desk flat-lay photo (FAQ section): upload assets/generated/fys-desk-flatlay.jpg, paste URL here
    karl: "https://files.leadconnectorhq.com/file/6b070c3a736e1e6cfc5df184/bf-karl-headshot-studio.jpg",                     // Karl headshot
    karl2: "", karl3: "", karl4: "",  // Karl lifestyle photos (collage)
    book: "",                     // The Reset Playbook cover
    seal: "",                     // guarantee seal ("" = built-in seal)
    ted: "https://files.leadconnectorhq.com/file/6b1db02f0392b37adaf1a400/fysm-client-ted.jpg",
    trevor: "https://files.leadconnectorhq.com/file/6b1db02f0392b37adaf1a3f5/fysm-client-trevor.jpg",
    yolanda: "",                  // no photo yet [NEED FROM CLIENT]
    ben: "https://files.leadconnectorhq.com/file/6b070c3a98d80ae21c815858/bf-ben-newman.jpg"   // client / endorser photos
  }
};
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500&family=Caveat:wght@700&display=swap" rel="stylesheet">
<style>
#k3{
  --mid:#0A1020; --blk:#07090F; --abyss:#05070C; --teal:#2AA7A7; --teal-d:#1E8E8E; --white:#fff; --off:#F5F5F5;
  --s3:#CBD5E1; --s4:#94A3B8; --s5:#64748B; --s7:#334155;
  --grad:linear-gradient(135deg,#3BC4C4 0%,#2AA7A7 45%,#1E8E8E 100%);
  --glow:0 0 0 1px rgba(42,167,167,.35),0 18px 60px -12px rgba(42,167,167,.45);
  --disp:'Archivo','Inter',Arial,sans-serif; --body:'Inter',Arial,sans-serif; --script:'Caveat',cursive;
  font-family:var(--body);color:var(--s7);font-size:16.5px;line-height:1.65;background:var(--white);width:100%;
  -webkit-font-smoothing:antialiased;overflow-x:hidden;
}
#k3 *,#k3 *::before,#k3 *::after{box-sizing:border-box;margin:0;padding:0}
#k3 img{max-width:100%;display:block}
#k3 a{text-decoration:none;color:inherit}
#k3 p{margin:0 0 14px}
#k3 b,#k3 strong{color:var(--mid);font-weight:700}
#k3 .dk b,#k3 .dk strong{color:#fff}
#k3 .w{max-width:1200px;margin:0 auto;padding:0 24px}
#k3 .hl{background:linear-gradient(transparent 55%,rgba(42,167,167,.28) 55%);padding:0 2px}
#k3 .u{text-decoration:underline;text-decoration-color:var(--teal);text-decoration-thickness:2px;text-underline-offset:3px}
#k3 .ph{background:repeating-linear-gradient(135deg,#EEF2F6 0 12px,#F5F5F5 12px 24px);border-radius:14px;display:flex;align-items:center;justify-content:center;
  color:var(--s5);font:600 13px/1.35 var(--body);text-align:center;padding:12px;width:100%;height:100%;min-height:90px}
#k3 .im{width:100%;height:100%;object-fit:cover;border-radius:14px}
#k3 :focus-visible{outline:3px solid var(--teal);outline-offset:3px;border-radius:6px}

/* display type: Karl's heavy italic caps */
#k3 .d,#k3 h1,#k3 .h2{font-family:var(--disp);font-weight:800;font-style:normal;text-transform:none;font-stretch:100%;letter-spacing:-.015em;line-height:1.02;color:var(--mid)}
#k3 .dk .d,#k3 .dk h1,#k3 .dk .h2{color:#fff}
#k3 .h2{font-size:clamp(28px,4vw,50px);margin:0 0 18px}
#k3 .pill{display:inline;background:var(--grad);color:var(--mid);padding:.02em .28em .06em;border-radius:.32em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
#k3 .ol{color:transparent;-webkit-text-stroke:1.5px currentColor}
#k3 .dk .ol{-webkit-text-stroke-color:#fff}
#k3 .kicker{display:inline-flex;align-items:center;gap:10px;font:700 13px/1 var(--body);color:var(--teal-d);margin-bottom:16px}
#k3 .kicker::before{content:"";width:28px;height:2px;background:var(--teal)}
#k3 .dk .kicker{color:var(--teal)}
#k3 .lead-p{font-size:18.5px;color:var(--s5);max-width:720px}
#k3 .dk .lead-p{color:var(--s4)}
#k3 .ctr{text-align:center}
#k3 .ctr .lead-p{margin-left:auto;margin-right:auto}

/* dark grounds with teal light */
#k3 .dk{background:var(--mid);color:var(--s3);position:relative;isolation:isolate}
#k3 .dk::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(60% 50% at 85% 0%,rgba(42,167,167,.22),transparent 70%),radial-gradient(45% 40% at 0% 100%,rgba(30,142,142,.18),transparent 70%),
  linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/56px 56px,linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/56px 56px}
#k3 .abyss{background:var(--abyss)}

/* buttons */
#k3 .btn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:var(--grad);color:var(--mid);
  font:800 19px/1.15 var(--disp);font-stretch:100%;text-transform:none;letter-spacing:.005em;padding:20px 34px 16px;border-radius:16px;text-align:center;
  box-shadow:0 10px 30px -8px rgba(42,167,167,.7),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .15s ease,box-shadow .15s ease;position:relative;overflow:hidden}
#k3 .btn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:k3sh 4.5s ease-in-out infinite}
@keyframes k3sh{0%,70%{left:-60%}100%{left:130%}}
#k3 .btn:hover{transform:translateY(-2px);box-shadow:0 16px 40px -8px rgba(42,167,167,.8),inset 0 1px 0 rgba(255,255,255,.45)}
#k3 .btn small{font:600 13px/1.2 var(--body);text-transform:none;letter-spacing:0;color:rgba(10,16,32,.75)}
#k3 .btn-wrap{text-align:center;margin:34px 0 0}

/* header */
#k3 .hdr{background:var(--abyss);color:var(--s4);font-size:13.5px;border-bottom:1px solid rgba(42,167,167,.2)}
#k3 .hdr .w{display:flex;align-items:center;justify-content:space-between;height:62px;gap:16px}
#k3 .hdr .brand{font:800 16px/1 var(--disp);font-stretch:100%;text-transform:none;color:#fff;display:flex;align-items:center;gap:8px}
#k3 .hdr .brand i{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:var(--grad);color:var(--mid);font-style:normal}
#k3 .hdr .lft{display:flex;align-items:center;gap:8px}
#k3 .hdr .lft::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 4px rgba(42,167,167,.2)}
#k3 .hdr .help b{color:#fff}

/* hero */
#k3 .hero{padding:64px 0 120px}
#k3 .hero .tagline{display:inline-block;border:1px solid rgba(42,167,167,.45);background:rgba(42,167,167,.1);color:#D7F2F2;border-radius:999px;padding:9px 18px;font:600 14px/1.4 var(--body);margin-bottom:26px;backdrop-filter:blur(6px)}
#k3 .hero h1{font-size:clamp(30px,4.1vw,56px);max-width:1120px;margin-bottom:24px}
#k3 .hero h1 em{font-style:inherit}
@media (min-width:701px){#k3 .hero h1 .pill{white-space:nowrap}}
#k3 .hero .script{font:600 italic 20px/1.5 var(--body);color:#fff;max-width:860px;margin-bottom:10px}
#k3 .hero .script::before{content:"";display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--teal);margin-right:10px;transform:rotate(45deg) translateY(-2px)}
#k3 .hero .sub{color:var(--s4);font-size:17px;max-width:800px;margin-bottom:40px}
#k3 .hero-grid{display:grid;grid-template-columns:1.55fr 1fr;gap:34px;align-items:start}
#k3 .vframe{border-radius:22px;padding:8px;background:linear-gradient(160deg,rgba(42,167,167,.55),rgba(42,167,167,.05) 40%,rgba(42,167,167,.35));box-shadow:0 30px 90px -20px rgba(42,167,167,.5)}
#k3 .vsl{aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#fff}
#k3 .vsl video,#k3 .vsl iframe{width:100%;height:100%;border:0;display:block;object-fit:cover}
#k3 .vsl .play{display:flex;flex-direction:column;align-items:center;gap:14px;font-weight:700}
#k3 .vsl .play i{width:74px;height:74px;border-radius:50%;background:var(--grad);position:relative}
#k3 .vsl .play i::after{content:"";position:absolute;left:29px;top:22px;border-left:22px solid var(--mid);border-top:15px solid transparent;border-bottom:15px solid transparent}
#k3 .whatis{margin-top:22px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:22px 24px}
#k3 .whatis h2{font:800 22px/1.1 var(--disp);font-stretch:100%;text-transform:none;color:#fff;margin-bottom:10px}
#k3 .whatis h2 em{font-style:inherit;color:var(--teal)}
#k3 .whatis p{color:var(--s3);margin:0}
#k3 .trust{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
#k3 .trust span{font:600 13px/1 var(--body);color:#D7F2F2;background:rgba(42,167,167,.12);border:1px solid rgba(42,167,167,.3);border-radius:999px;padding:9px 13px}

/* diagonal ribbons */
#k3 .ribbons{position:relative;height:170px;margin:-80px 0 -90px;z-index:3;pointer-events:none}
#k3 .rb{position:absolute;left:-5%;width:110%;overflow:hidden;white-space:nowrap;padding:16px 0}
#k3 .rb.a{top:22px;transform:rotate(-3.2deg);background:var(--grad);box-shadow:0 14px 40px -12px rgba(42,167,167,.7)}
#k3 .rb.b{top:66px;transform:rotate(2.4deg);background:var(--blk);border-top:1px solid rgba(42,167,167,.4);border-bottom:1px solid rgba(42,167,167,.4);z-index:-1}
#k3 .rb .tr{display:inline-flex;animation:k3mq 38s linear infinite}
#k3 .rb.b .tr{animation-direction:reverse;animation-duration:46s}
#k3 .rb span{font:800 26px/1 var(--disp);font-stretch:100%;text-transform:none;padding:0 22px;display:inline-flex;align-items:center;gap:44px}
#k3 .rb.a span{color:var(--mid)}
#k3 .rb.b span{color:#fff}
#k3 .rb span::after{content:"✦";font-style:normal;font-size:20px}
#k3 .rb.b span::after{color:var(--teal)}
@keyframes k3mq{to{transform:translateX(-50%)}}

/* stats band */
#k3 .stats{padding:130px 0 70px;background:var(--off)}
#k3 .stats-h{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:34px;flex-wrap:wrap}
#k3 .stats-h .h2{max-width:720px;margin:0}
#k3 .stats-h p{max-width:360px;color:var(--s5);margin:0}
#k3 .sgrid{display:grid;grid-template-columns:1.3fr repeat(4,1fr);gap:14px}
#k3 .st{background:#fff;border-radius:20px;padding:24px 22px;border:1px solid #E5EAF0;position:relative;overflow:hidden}
#k3 .st b{display:block;font:800 46px/1 var(--disp);font-stretch:100%;color:var(--mid);margin-bottom:10px;letter-spacing:-.02em}
#k3 .st span{font-size:14px;color:var(--s5);line-height:1.45;display:block}
#k3 .st.feat{background:var(--mid);border-color:var(--mid);background-image:radial-gradient(80% 90% at 100% 0%,rgba(42,167,167,.45),transparent 70%)}
#k3 .st.feat b{color:var(--teal);font-size:58px}
#k3 .st.feat span{color:var(--s3)}

/* two-column body */
#k3 .two{display:grid;grid-template-columns:minmax(0,1fr) 370px;gap:56px;padding-top:80px;padding-bottom:90px;align-items:start}
#k3 .letter{font-size:17.5px;max-width:740px}
#k3 .letter > h2,#k3 .letter .paper h3{font-family:var(--disp);font-weight:800;font-style:normal;text-transform:none;font-stretch:100%;color:var(--mid);line-height:1.06;letter-spacing:-.01em}
#k3 .letter > h2{font-size:clamp(26px,3vw,38px);margin:52px 0 18px}
#k3 .letter > h2:first-child{margin-top:0}
#k3 .letter .paper h3{font-size:clamp(22px,2.4vw,29px);margin:44px 0 16px}
#k3 .letter .paper h3 u{text-decoration:none;background:var(--grad);color:var(--mid);padding:0 .22em;border-radius:.25em}

/* old way / new way */
#k3 .flow{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:34px 0 8px}
#k3 .flow .col{border-radius:22px;padding:24px 20px 20px;position:relative}
#k3 .flow .bad{background:var(--off);border:1px solid #E5EAF0}
#k3 .flow .good{background:var(--mid);color:var(--s3);box-shadow:var(--glow);background-image:radial-gradient(70% 50% at 100% 0%,rgba(42,167,167,.35),transparent 70%)}
#k3 .flow .tag{display:inline-block;font:800 12px/1 var(--body);letter-spacing:.06em;padding:7px 11px;border-radius:999px;margin-bottom:12px;background:var(--s7);color:#fff}
#k3 .flow .good .tag{background:var(--grad);color:var(--mid)}
#k3 .flow h4{font:800 24px/1.05 var(--disp);font-stretch:100%;text-transform:none;color:var(--mid)}
#k3 .flow .good h4{color:#fff}
#k3 .flow .s{font-size:14px;color:var(--s5);margin:4px 0 16px}
#k3 .flow .good .s{color:var(--s4)}
#k3 .flow .node{background:#fff;border:1px solid #E5EAF0;border-radius:14px;padding:11px 14px 11px 44px;margin-bottom:8px;font-weight:700;color:var(--mid);font-size:15px;line-height:1.3;position:relative}
#k3 .flow .node small{display:block;font-weight:500;color:var(--s5);font-size:13px;margin-top:2px}
#k3 .flow .node::before{content:"✕";position:absolute;left:12px;top:50%;transform:translateY(-50%);width:22px;height:22px;border-radius:50%;background:#E2E8F0;color:var(--s5);display:grid;place-items:center;font-size:11px}
#k3 .flow .good .node{background:rgba(255,255,255,.05);border-color:rgba(42,167,167,.25);color:#fff}
#k3 .flow .good .node small{color:var(--s4)}
#k3 .flow .good .node::before{content:"✓";background:var(--grad);color:var(--mid);font-weight:900}
#k3 .flow .good .node:last-child{background:var(--grad);color:var(--mid);border:0}
#k3 .flow .good .node:last-child small{color:rgba(10,16,32,.75)}
#k3 .flow .good .node:last-child::before{background:var(--mid);color:var(--teal)}

/* Ted example: tinted step cards with mini UI */
#k3 .eyebrow{display:inline-block;background:rgba(42,167,167,.12);color:var(--teal-d);font:700 13px/1 var(--body);padding:8px 12px;border-radius:999px;margin-top:46px}
#k3 .eyebrow + h2{margin-top:12px}
#k3 .ex{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0 18px}
#k3 .exb{border-radius:18px;padding:16px 14px;background:#EAF6F6;border:1px solid #CFEAEA;display:flex;flex-direction:column}
#k3 .exb:nth-child(2){background:#E3F2F2}#k3 .exb:nth-child(3){background:#D6EDED}
#k3 .exb .ui{background:#fff;border-radius:12px;height:78px;margin-bottom:12px;padding:10px;font-size:11.5px;line-height:1.3;color:var(--s5);box-shadow:0 6px 16px -8px rgba(10,16,32,.25);position:relative;overflow:hidden}
#k3 .exb h5{font:800 15px/1.1 var(--disp);font-stretch:100%;text-transform:none;color:var(--mid);margin-bottom:4px}
#k3 .exb p{font-size:14px;margin:0;line-height:1.45}
#k3 .exb.res{background:var(--mid);border-color:var(--mid);color:var(--s3);background-image:radial-gradient(90% 70% at 100% 0%,rgba(42,167,167,.45),transparent 70%)}
#k3 .exb.res h5,#k3 .exb.res b{color:#fff}
#k3 .ui .ln{height:7px;border-radius:4px;background:#E2E8F0;margin:5px 0}
#k3 .ui .av{width:22px;height:22px;border-radius:50%;background:var(--grad);display:inline-block;vertical-align:middle;margin-right:6px}
#k3 .ui .hrt{position:absolute;right:10px;bottom:8px;color:var(--teal-d);font-weight:800}
#k3 .ui .cal{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin-top:6px}
#k3 .ui .cal i{height:12px;border-radius:3px;background:#E2E8F0}
#k3 .ui .cal i.on{background:var(--teal)}
#k3 .ui .rc{display:flex;justify-content:space-between;border-bottom:1px dashed #CBD5E1;padding:3px 0}
#k3 .ui .rc.t{border:0;font-weight:800;color:var(--mid)}
#k3 .exb.res .ui{background:rgba(255,255,255,.06);color:var(--s3);box-shadow:none;border:1px solid rgba(42,167,167,.3);display:flex;align-items:center;justify-content:center;flex-direction:column}
#k3 .exb.res .ui b{font:800 26px/1 var(--disp);color:var(--teal)}

/* testimonials */
#k3 .results{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:22px 0 10px}
#k3 .tq{background:#fff;border:1px solid #E5EAF0;border-radius:20px;padding:20px;box-shadow:0 14px 34px -22px rgba(10,16,32,.35);display:flex;flex-direction:column;gap:12px}
#k3 .tq .win{font:800 19px/1.1 var(--disp);font-stretch:100%;text-transform:none;color:var(--mid)}
#k3 .tq .win::before{content:"";display:block;width:34px;height:4px;border-radius:2px;background:var(--grad);margin-bottom:10px}
#k3 .tq .top{display:flex;gap:11px;align-items:center;order:3}
#k3 .tq .av{width:44px;height:44px;border-radius:50%;overflow:hidden;flex:none;border:2px solid var(--teal)}
#k3 .tq .av .ph{min-height:0;font-size:9px;padding:2px;border-radius:50%}
#k3 .tq .av .im{border-radius:50%}
#k3 .tq .nm{font-weight:800;color:var(--mid);font-size:15px;line-height:1.2}
#k3 .tq .rl{font-size:12.5px;color:var(--s5);line-height:1.35}
#k3 .tq .bub{font-size:15px;line-height:1.55;color:var(--s7)}
#k3 .tq .stars{color:var(--teal);letter-spacing:2px;font-size:14px;order:-1}
#k3 .disc-small{font-size:12.5px;color:var(--s5);font-style:italic}

/* sidebar */
#k3 .side{display:flex;flex-direction:column;gap:26px}
#k3 .inc-h,#k3 .vt-h,#k3 .sfaq-h{font:800 19px/1.15 var(--disp);font-stretch:100%;text-transform:none;color:var(--mid);margin-bottom:12px}
#k3 .inc{display:flex;flex-direction:column;gap:10px}
#k3 .inc-item{background:var(--off);border-radius:18px;padding:14px;display:grid;grid-template-columns:96px 1fr;gap:4px 14px;align-items:start}
#k3 .inc-item .pimg{grid-row:span 3;height:76px;border-radius:12px;overflow:hidden;background:var(--mid)}
#k3 .inc-item h4{font-size:15px;color:var(--mid);line-height:1.25}
#k3 .inc-item p{font-size:13px;line-height:1.45;margin:0;color:var(--s5)}
#k3 .chip-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#k3 .chip-row span,#k3 .chip-row em{font:800 10.5px/1 var(--body);letter-spacing:.04em;padding:6px 8px;border-radius:999px;font-style:normal}
#k3 .chip-row span{background:rgba(42,167,167,.14);color:var(--teal-d)}
#k3 .chip-row em{background:var(--mid);color:#fff}
#k3 .pbox{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:8px;background:var(--mid);background-image:radial-gradient(90% 90% at 100% 0%,rgba(42,167,167,.5),transparent 70%)}
#k3 .pbox b{font:800 12px/1.05 var(--disp);color:#fff;text-transform:none}
#k3 .pbox .pl1{width:72%;background:#fff;border-radius:8px;padding:8px 10px;margin-top:10px;text-align:left;font:700 11px/1.6 var(--body);color:var(--mid)}#k3 .pbox .pl1 u{text-decoration:none;border-bottom:2px solid var(--teal);padding:0 12px}#k3 .pbox .pd{display:flex;gap:4px;margin-top:8px}#k3 .pbox .pd s{width:14px;height:14px;border-radius:50%;background:var(--teal);text-decoration:none}
#k3 .pbox i{font:800 9px/1.2 var(--body);color:var(--teal);font-style:normal;margin-top:4px;letter-spacing:.06em}
#k3 .vts{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
#k3 .vt{aspect-ratio:9/14;border-radius:14px;overflow:hidden;background:var(--mid);position:relative}
#k3 .vt iframe{width:100%;height:100%;border:0}
#k3 .vt .pl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;color:var(--s4);font-size:10px;line-height:1.3;padding:8px;
  background:radial-gradient(90% 60% at 50% 0%,rgba(42,167,167,.35),transparent 70%)}
#k3 .vt .pl i{width:34px;height:34px;border-radius:50%;background:var(--grad);position:relative}
#k3 .vt .pl i::after{content:"";position:absolute;left:13px;top:10px;border-left:11px solid var(--mid);border-top:7px solid transparent;border-bottom:7px solid transparent}
#k3 .vt .nm{position:absolute;left:8px;bottom:8px;font:800 12px/1 var(--body);color:#fff}
#k3 .stick{position:sticky;top:20px}
#k3 .sfaq{display:flex;flex-direction:column;gap:8px}
#k3 .sfaq div{background:var(--off);border-radius:14px;padding:13px 15px;font-size:14px;line-height:1.5}
#k3 .sfaq b{display:block;margin-bottom:3px}

/* order card */
#k3 .oc{background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px -24px rgba(10,16,32,.45),0 0 0 1px rgba(10,16,32,.06);color:var(--s7)}
#k3 .dk .oc{box-shadow:0 30px 90px -20px rgba(42,167,167,.55),0 0 0 1px rgba(42,167,167,.4)}
#k3 .oc-h{background:var(--mid);color:#fff;text-align:center;font:800 13px/1 var(--body);letter-spacing:.04em;padding:14px;background-image:linear-gradient(90deg,rgba(42,167,167,.0),rgba(42,167,167,.35),rgba(42,167,167,0))}
#k3 .oc-h::before{content:"● ";color:var(--teal)}
#k3 .oc-b{padding:20px 22px 22px;text-align:center}
#k3 .mock{height:170px;position:relative;margin-bottom:14px}
#k3 .mock.big{height:300px}
#k3 .stack{position:absolute;inset:0}
#k3 .stack .s1{position:absolute;left:0;top:6px;width:76%;border-radius:10px;border:4px solid var(--mid);box-shadow:0 18px 30px -14px rgba(10,16,32,.6)}
#k3 .stack .s2{position:absolute;right:-6px;bottom:0;width:62%;filter:drop-shadow(0 16px 20px rgba(10,16,32,.45))}
#k3 .lap{position:absolute;left:4%;top:0;width:70%;height:76%;background:var(--mid);border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;background-image:radial-gradient(80% 80% at 100% 0%,rgba(42,167,167,.5),transparent 70%)}
#k3 .lap b{font:800 17px/1 var(--disp);color:#fff;text-align:center}
#k3 .lap i{font:800 10px/1 var(--body);color:var(--teal);font-style:normal;margin-top:6px}
#k3 .base{position:absolute;left:0;top:76%;width:78%;height:7px;background:#CBD5E1;border-radius:0 0 8px 8px}
#k3 .bk{position:absolute;right:2%;bottom:0;width:36%;height:84%;background:#fff;border-radius:6px;box-shadow:0 12px 24px -8px rgba(10,16,32,.4);display:flex;flex-direction:column;justify-content:space-between;padding:10px;border-left:5px solid var(--teal)}
#k3 .bk b{font:800 10px/1.05 var(--disp);color:var(--mid)}
#k3 .bk em{font:800 8px/1 var(--body);color:var(--teal-d);font-style:normal}
#k3 .ph1{display:none}
#k3 .oc .price{font:800 30px/1 var(--disp);font-stretch:100%;color:var(--mid);text-transform:none}
#k3 .oc .price span{background:var(--grad);padding:0 .2em;border-radius:.2em}
#k3 .oc .once{font-size:13px;color:var(--s5);margin:6px 0 10px}
#k3 .oc .desc{font-size:14px;line-height:1.5;margin-bottom:10px}
#k3 .oc .now{font:700 13px/1 var(--body);color:var(--teal-d);margin-bottom:14px}
#k3 .oc .lead{text-align:left;margin-bottom:14px;display:flex;flex-direction:column;gap:8px}
#k3 .oc .step{font:800 13px/1.3 var(--body);color:var(--mid)}
#k3 .oc input[type=text],#k3 .oc input[type=email],#k3 .oc input[type=tel]{width:100%;border:1.5px solid var(--s3);border-radius:12px;padding:13px 14px;font:500 15px var(--body);color:var(--mid);background:#fff}
#k3 .oc input:focus{outline:none;border-color:var(--teal);box-shadow:0 0 0 4px rgba(42,167,167,.18)}
#k3 .oc input.bad{border-color:var(--s7);background:#F8FAFC}
#k3 .oc .ok{display:flex;gap:8px;font-size:11.5px;line-height:1.4;color:var(--s5);align-items:flex-start}
#k3 .oc .ok input{margin-top:2px;accent-color:var(--teal)}
#k3 .oc .msg{font:700 13px/1.3 var(--body);color:var(--mid)}
#k3 .oc .msg:empty{display:none}
#k3 .oc .btn{width:100%;font-size:18px;padding:18px 16px 14px}
#k3 .oc .cards{display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin:14px 0 8px}
#k3 .oc .cards span{font:800 9px/1 var(--body);letter-spacing:.05em;border:1px solid var(--s3);border-radius:5px;padding:5px 6px;color:var(--s5)}
#k3 .oc .secure{font-size:12.5px;color:var(--s5)}
#k3 .g-mini{display:flex;align-items:center;gap:10px;text-align:left;font-size:12px;line-height:1.4;margin-top:14px;padding-top:14px;border-top:1px dashed var(--s3);color:var(--s5)}
#k3 .sealx{width:64px;height:64px;flex:none;border-radius:50%;background:var(--grad);color:var(--mid);display:grid;place-items:center;text-align:center;font:800 10px/1.05 var(--disp);
  box-shadow:0 0 0 4px #fff,0 0 0 6px var(--teal);text-transform:none}
#k3 .sealx img{width:100%;height:100%;object-fit:contain}
#k3 .g-mini .sealx{width:46px;height:46px;font-size:7.5px;box-shadow:0 0 0 2px #fff,0 0 0 3px var(--teal)}

/* "inside" section */
#k3 .sys{padding:120px 0 110px}
#k3 .sys .lto{display:inline-block;font:700 13.5px/1.3 var(--body);color:#D7F2F2;border:1px solid rgba(42,167,167,.4);border-radius:999px;padding:9px 16px;margin-bottom:22px}
#k3 .steps{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin:46px 0 60px}
#k3 .stp{border-radius:22px;padding:18px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;transition:transform .2s ease,border-color .2s ease}
#k3 .stp:hover{transform:translateY(-4px);border-color:rgba(42,167,167,.55)}
#k3 .stp:nth-child(2){background:rgba(42,167,167,.07)}#k3 .stp:nth-child(3){background:rgba(42,167,167,.11)}#k3 .stp:nth-child(4){background:rgba(42,167,167,.15)}
#k3 .stp:nth-child(5){background:var(--grad);border:0;box-shadow:var(--glow)}
#k3 .stp .n{font:800 13px/1 var(--disp);color:var(--teal);margin-bottom:8px}
#k3 .stp h4{font:800 30px/1 var(--disp);font-stretch:100%;text-transform:none;color:#fff;margin-bottom:8px}
#k3 .stp p{font-size:13.5px;line-height:1.5;color:var(--s4);margin:0 0 14px;flex:1}
#k3 .stp:nth-child(5) .n,#k3 .stp:nth-child(5) h4{color:var(--mid)}
#k3 .stp:nth-child(5) p{color:rgba(10,16,32,.8)}
#k3 .mui{background:#fff;border-radius:14px;padding:10px;font-size:11.5px;line-height:1.3;color:var(--s7);min-height:112px;box-shadow:0 12px 24px -12px rgba(0,0,0,.6)}
#k3 .mui .r{display:flex;align-items:center;gap:7px;padding:4px 0;border-bottom:1px solid #EEF2F6}
#k3 .mui .r:last-child{border:0}
#k3 .mui .ck{width:15px;height:15px;border-radius:4px;background:var(--teal);color:#fff;display:grid;place-items:center;font-size:9px;font-weight:900;flex:none}
#k3 .mui .bb{background:#EEF2F6;border-radius:10px 10px 10px 3px;padding:5px 8px;margin:3px 0;width:fit-content;max-width:95%}
#k3 .mui .bb.me{background:var(--teal);color:#fff;border-radius:10px 10px 3px 10px;margin-left:auto}
#k3 .mui .tg{margin-left:auto;width:26px;height:15px;border-radius:999px;background:var(--teal);position:relative;flex:none}
#k3 .mui .tg::after{content:"";position:absolute;right:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff}
#k3 .mui .line{font:700 12.5px/1.6 var(--body);color:var(--mid)}
#k3 .mui .line u{text-decoration:none;border-bottom:2px solid var(--teal);padding:0 14px}
#k3 .mui .dots{display:flex;gap:5px;margin:8px 0}
#k3 .mui .dots i{width:24px;height:24px;border-radius:50%;background:var(--mid);color:var(--teal);display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:900}
#k3 .mui small{color:var(--s5);font-size:11px}

#k3 .inside{display:grid;grid-template-columns:1.25fr 1fr;gap:40px;align-items:center;margin-bottom:56px}
#k3 .browser{border-radius:18px;overflow:hidden;background:#0E1628;box-shadow:0 40px 100px -30px rgba(42,167,167,.55),0 0 0 1px rgba(42,167,167,.35);transform:perspective(1400px) rotateY(6deg) rotateX(2deg)}
#k3 .browser .bar3{display:flex;gap:6px;padding:11px 14px;background:#131C31}
#k3 .browser .bar3 i{width:10px;height:10px;border-radius:50%;background:#334155}
#k3 .browser .bar3 i:first-child{background:var(--teal)}
#k3 .browser .scr{aspect-ratio:1367/742}
#k3 .browser .scr .pbox b{font-size:22px}
#k3 .curr h3{font:800 26px/1.05 var(--disp);font-stretch:100%;text-transform:none;color:#fff;margin-bottom:14px}
#k3 .curr .m{border-left:2px solid rgba(42,167,167,.4);padding:2px 0 10px 16px;position:relative}
#k3 .curr .m::before{content:"";position:absolute;left:-6px;top:6px;width:10px;height:10px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 4px rgba(42,167,167,.2)}
#k3 .curr .m b{display:block;font-size:14px;color:#fff}
#k3 .curr .m span{font-size:13.5px;color:var(--s4)}
#k3 .curr .tm{display:inline-flex;gap:8px;margin-top:10px;flex-wrap:wrap}
#k3 .curr .tm span{font:700 12.5px/1 var(--body);color:var(--mid);background:var(--grad);padding:8px 11px;border-radius:999px}

/* value stack (pricing-style) */
#k3 .vs{display:grid;grid-template-columns:1.35fr 1fr;gap:18px;align-items:stretch}
#k3 .vlist{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:24px;padding:10px 26px}
#k3 .vrow{display:grid;grid-template-columns:64px 1fr auto;gap:16px;align-items:center;padding:16px 0;border-bottom:1px dashed rgba(148,163,184,.25)}
#k3 .vrow:last-child{border:0}
#k3 .vrow .pimg{height:52px;border-radius:10px;overflow:hidden;background:var(--mid)}
#k3 .vrow .ic{height:52px;border-radius:12px;display:grid;place-items:center;background:rgba(42,167,167,.14);color:var(--teal);font:800 20px/1 var(--disp)}
#k3 .vrow h4{color:#fff;font-size:16px;line-height:1.3}
#k3 .vrow p{color:var(--s4);font-size:13.5px;margin:2px 0 0;line-height:1.45}
#k3 .vrow em{font:800 11px/1 var(--body);font-style:normal;color:var(--teal);border:1px solid rgba(42,167,167,.45);border-radius:999px;padding:7px 10px;white-space:nowrap}
#k3 .pcard{border-radius:24px;padding:30px 28px;background:var(--grad);color:var(--mid);position:relative;overflow:hidden;box-shadow:0 30px 80px -24px rgba(42,167,167,.75);display:flex;flex-direction:column}
#k3 .pcard::before{content:"";position:absolute;right:-60px;top:-60px;width:220px;height:220px;border-radius:50%;border:30px solid rgba(255,255,255,.14)}
#k3 .pcard .badge{align-self:flex-start;background:var(--mid);color:#fff;font:800 12px/1 var(--body);border-radius:999px;padding:8px 12px;margin-bottom:18px}
#k3 .pcard h3{font:800 24px/1.05 var(--disp);font-stretch:100%;text-transform:none;margin-bottom:12px}
#k3 .pcard p{font-size:15px;color:rgba(10,16,32,.85)}
#k3 .pcard .amt{font:800 84px/.9 var(--disp);font-stretch:100%;margin:10px 0 4px;letter-spacing:-.03em}
#k3 .pcard .amt + small{display:block;font:700 14px/1.3 var(--body);margin-bottom:20px}
#k3 .pcard ul{list-style:none;margin:0 0 22px;display:flex;flex-direction:column;gap:7px;font-size:14.5px;font-weight:600}
#k3 .pcard li::before{content:"✓";display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--mid);color:var(--teal);font-size:10px;margin-right:8px;font-weight:900}
#k3 .pcard .btn{margin-top:auto;background:var(--mid);color:#fff;box-shadow:0 14px 30px -10px rgba(10,16,32,.6)}
#k3 .pcard .btn small{color:var(--s4)}

/* part 2 letter */
#k3 .start{display:inline-block;background:var(--mid);color:#fff;font:800 12px/1 var(--body);letter-spacing:.06em;padding:9px 14px;border-radius:999px;margin:20px 0 -18px 26px;position:relative;z-index:1}
#k3 .paper{background:#fff;border:1px solid #E5EAF0;border-radius:26px;padding:44px 40px;box-shadow:0 30px 70px -40px rgba(10,16,32,.35)}
#k3 .meta{background:var(--off);border-radius:16px;padding:18px 20px;margin-bottom:24px;font-size:16px}
#k3 .meta p{margin:0 0 6px}
#k3 .disclaimer{border:1.5px dashed var(--s3);border-radius:16px;padding:18px 20px;font-size:15px;margin:0 0 10px}
#k3 .disclaimer h5{font-size:15px;color:var(--mid);margin-bottom:6px}
#k3 .collage{position:relative;height:340px;margin:30px 0 10px}
#k3 .collage > div{position:absolute;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px -20px rgba(10,16,32,.5)}
#k3 .collage > div.empty{display:none}
#k3 .collage .badges{position:absolute;right:0;top:30px;display:flex;flex-direction:column;gap:10px;width:52%;box-shadow:none;overflow:visible}
#k3 .collage .badges span{background:var(--mid);color:#fff;border-radius:14px;padding:13px 16px;font:800 16px/1.1 var(--disp);font-stretch:100%;text-transform:none;box-shadow:0 14px 30px -16px rgba(10,16,32,.7)}
#k3 .collage .badges span small{display:block;font:600 12.5px/1.3 var(--body);text-transform:none;color:var(--s4);margin-top:3px}
#k3 .collage .badges span:nth-child(2){margin-left:24px;background:var(--grad);color:var(--mid)}
#k3 .collage .badges span:nth-child(2) small{color:rgba(10,16,32,.75)}
#k3 .collage .badges span:nth-child(3){margin-left:8px}
#k3 .caption{font-size:14px;color:var(--s5);font-style:italic}
#k3 .qbox{background:var(--mid);color:#fff;border-radius:16px;padding:16px 20px 16px 58px;font:800 17px/1.35 var(--body);margin:16px 0 8px;position:relative}
#k3 .qbox::before{content:"?";position:absolute;left:16px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:var(--grad);color:var(--mid);display:grid;place-items:center;font-weight:900}
#k3 .xlist{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}
#k3 .xlist div{background:var(--off);border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.4}
#k3 .xlist div:last-child{grid-column:span 2;background:var(--mid);color:var(--s3);text-align:center}
#k3 .xlist div:last-child b{color:var(--teal)}
#k3 .daves{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
#k3 .dave{border-radius:20px;padding:20px;background:var(--off);font-size:15px}
#k3 .dave:last-child{background:#EAF6F6}
#k3 .dave .who{font:800 12px/1 var(--body);letter-spacing:.05em;color:var(--teal-d);margin-bottom:8px}
#k3 .dave h4{font:800 19px/1.1 var(--disp);text-transform:none;color:var(--mid);margin-bottom:8px}
#k3 .gsteps{counter-reset:g;display:flex;flex-direction:column;gap:10px;margin:16px 0}
#k3 .gsteps div{counter-increment:g;position:relative;padding:16px 18px 16px 76px;border-radius:18px;background:var(--off);font-size:15.5px;line-height:1.5}
#k3 .gsteps div::before{content:counter(g);position:absolute;left:16px;top:14px;width:44px;height:44px;border-radius:12px;background:var(--mid);color:var(--teal);display:grid;place-items:center;font:800 22px/1 var(--disp)}
#k3 .gsteps div:nth-child(5)::before{background:var(--grad);color:var(--mid)}
#k3 .blist{display:flex;flex-direction:column;gap:8px;margin:14px 0}
#k3 .blist div{position:relative;padding:12px 14px 12px 46px;border-bottom:1px solid #EEF2F6;font-size:16px;line-height:1.45}
#k3 .blist div::before{content:"✓";position:absolute;left:10px;top:13px;width:24px;height:24px;border-radius:50%;background:var(--grad);color:var(--mid);display:grid;place-items:center;font-size:12px;font-weight:900}
#k3 .blist em{display:block;font-size:12.5px;color:var(--s5);font-style:normal;margin-top:2px}
#k3 .gbox{border-radius:20px;overflow:hidden;border:1.5px solid var(--teal);margin:24px 0}
#k3 .gbox .gh{background:var(--mid);color:#fff;font:800 17px/1 var(--disp);text-transform:none;padding:14px 20px}
#k3 .gbox .gb{display:flex;gap:18px;align-items:center;padding:20px;font-size:15px}
#k3 .card-inline{max-width:420px;margin:24px auto}
#k3 .sig{font:700 44px/1 var(--script);color:var(--mid);margin:6px 0 2px}

/* gifts / product cards */
#k3 .band{padding:100px 0}
#k3 .band.soft{background:var(--off)}
#k3 .gifts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:34px}
#k3 .gift{background:#fff;border-radius:24px;padding:14px 14px 20px;border:1px solid #E5EAF0;position:relative;box-shadow:0 20px 50px -34px rgba(10,16,32,.4);transition:transform .2s ease}
#k3 .gift:hover{transform:translateY(-4px)}
#k3 .gift .pimg{height:200px;border-radius:16px;overflow:hidden;background:var(--mid);margin-bottom:16px}
#k3 .gift .rib{position:absolute;left:24px;top:24px;z-index:1;background:var(--grad);color:var(--mid);font:800 11px/1 var(--body);letter-spacing:.05em;padding:7px 10px;border-radius:999px}
#k3 .gift h4{font:800 19px/1.1 var(--disp);font-stretch:100%;text-transform:none;color:var(--mid);margin:0 6px 6px}
#k3 .gift p{font-size:14.5px;margin:0 6px 12px;color:var(--s5)}
#k3 .gift .chip-row{margin:0 6px}

/* guarantee */
#k3 .bigg{max-width:820px;margin:0 auto;text-align:center;border-radius:28px;padding:56px 40px 40px;position:relative;background:var(--mid);color:var(--s3);
  background-image:radial-gradient(60% 60% at 50% 0%,rgba(42,167,167,.35),transparent 70%)}
#k3 .bigg .sealx{width:108px;height:108px;font-size:15px;position:absolute;left:50%;top:-54px;transform:translateX(-50%);box-shadow:0 0 0 6px var(--mid),0 0 0 8px var(--teal)}
#k3 .bigg h3{font:800 clamp(24px,3vw,34px)/1.05 var(--disp);font-stretch:100%;text-transform:none;color:#fff;margin:30px 0 14px}

/* FAQ (dark) */
#k3 .faq{padding:110px 0}
#k3 .faq-g{display:grid;grid-template-columns:.8fr 1.2fr;gap:50px;align-items:start}
#k3 .faqb{display:flex;flex-direction:column;gap:10px}
#k3 .faqb details{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:16px;transition:border-color .2s}
#k3 .faqb details[open]{border-color:rgba(42,167,167,.55);background:rgba(42,167,167,.07)}
#k3 .faqb summary{cursor:pointer;list-style:none;padding:18px 54px 18px 20px;font-weight:700;color:#fff;position:relative;font-size:16px}
#k3 .faqb summary::-webkit-details-marker{display:none}
#k3 .faqb summary::after{content:"+";position:absolute;right:16px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:rgba(42,167,167,.18);color:var(--teal);display:grid;place-items:center;font-size:18px;transition:transform .2s}
#k3 .faqb details[open] summary::after{transform:translateY(-50%) rotate(45deg);background:var(--grad);color:var(--mid)}
#k3 .faqb details p{padding:0 20px 18px;margin:0;color:var(--s4);font-size:15.5px}

/* footer */
#k3 .ft{background:var(--abyss);color:var(--s5);font-size:13px;padding:56px 0 0;overflow:hidden}
#k3 .ft .row{display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap;margin-bottom:18px}
#k3 .ft a{color:var(--s4);text-decoration:underline;text-underline-offset:2px}
#k3 .ft a:hover{color:var(--teal)}
#k3 .ft .word{font:800 clamp(38px,8.4vw,124px)/.85 var(--disp);font-stretch:100%;text-transform:none;white-space:nowrap;letter-spacing:-.03em;margin-top:40px;
  background:linear-gradient(180deg,rgba(42,167,167,.55),rgba(42,167,167,0) 92%);-webkit-background-clip:text;background-clip:text;color:transparent;text-align:center;transform:translateY(12%)}

/* sticky bar */
#k3 .bar{position:fixed;left:0;right:0;bottom:0;z-index:50;background:rgba(7,9,15,.92);backdrop-filter:blur(10px);border-top:1px solid rgba(42,167,167,.35);transform:translateY(110%);transition:transform .3s ease}
#k3 .bar.on{transform:none}
#k3 .bar .w{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:10px;padding-bottom:10px}
#k3 .bar .left{display:flex;align-items:center;gap:14px}
#k3 .bar .mini{width:54px;height:40px;border-radius:8px;background:var(--grad);color:var(--mid);font:800 7.5px/1.05 var(--disp);display:grid;place-items:center;text-align:center;overflow:hidden}
#k3 .bar .mini img{width:100%;height:100%;object-fit:contain}
#k3 .bar .btn{padding:13px 22px;font-size:15px;flex-direction:row}
#k3 .bar .pr{text-align:right;color:var(--s4);font-size:12.5px;line-height:1.3}
#k3 .bar .pr b{display:block;color:#fff;font:800 18px/1.1 var(--disp);text-transform:none}

/* responsive */
@media (max-width:1060px){
  #k3 .hero-grid,#k3 .two,#k3 .inside,#k3 .vs,#k3 .faq-g{grid-template-columns:1fr}
  #k3 .hero-card{max-width:460px;margin:0 auto;width:100%}
  #k3 .side{max-width:560px}
  #k3 .stick{position:static}
  #k3 .steps{grid-template-columns:repeat(2,1fr)}
  #k3 .stp:nth-child(5){grid-column:span 2}
  #k3 .sgrid{grid-template-columns:repeat(2,1fr)}
  #k3 .st.feat{grid-column:span 2}
  #k3 .browser{transform:none}
}
@media (max-width:700px){
  #k3{font-size:16px}
  #k3 .w{padding:0 18px}
  #k3 .hdr .lft,#k3 .hdr .help span{display:none}
  #k3 .hero{padding:40px 0 100px}
  #k3 .hero .script{font-size:17px}
  #k3 .ribbons{height:140px;margin:-60px 0 -70px}#k3 .rb.b{top:56px}
  #k3 .rb span{font-size:19px;gap:30px;padding:0 14px}
  #k3 .rb{padding:12px 0}
  #k3 .stats{padding:100px 0 56px}
  #k3 .st b{font-size:36px}#k3 .st.feat b{font-size:46px}
  #k3 .flow,#k3 .results,#k3 .daves,#k3 .gifts,#k3 .xlist{grid-template-columns:1fr}
  #k3 .xlist div:last-child{grid-column:auto}
  #k3 .ex{grid-template-columns:1fr 1fr}
  #k3 .steps{grid-template-columns:1fr}
  #k3 .stp:nth-child(5){grid-column:auto}
  #k3 .letter{font-size:16.5px}
  #k3 .paper{padding:28px 20px;border-radius:20px}
  #k3 .collage{height:auto;display:flex;flex-direction:column;gap:12px}
  #k3 .collage > div{position:static!important;width:100%!important;height:260px!important}
  #k3 .collage .badges{height:auto!important}
  #k3 .collage .badges span:nth-child(n){margin-left:0}
  #k3 .vrow{grid-template-columns:52px 1fr}
  #k3 .vrow em{display:none}
  #k3 .vlist{padding:6px 16px}
  #k3 .pcard .amt{font-size:68px}
  #k3 .bar .pr,#k3 .bar .mini{display:none}
  #k3 .bar .left,#k3 .bar .btn{width:100%}
  #k3 .bigg{padding:56px 22px 30px}
  #k3 .btn{font-size:17px;padding:18px 22px 14px}
  #k3 .sys,#k3 .band,#k3 .faq{padding:80px 0}
}
@media (prefers-reduced-motion:reduce){
  #k3 .rb .tr,#k3 .btn::after{animation:none}
  #k3 *{transition:none!important}
}

/* premium card effects: cursor spotlight + gradient edge + reveal */
#k3 .fx{position:relative;isolation:isolate}
#k3 .fx::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;opacity:0;transition:opacity .25s ease;
  background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(42,167,167,.16),transparent 60%);}
#k3 .fx::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;z-index:2;opacity:0;transition:opacity .25s ease;
  background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%),#3BC4C4,rgba(42,167,167,.25) 45%,transparent 70%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
#k3 .fx:hover::after,#k3 .fx:hover::before{opacity:1}
#k3 .tq,#k3 .gift,#k3 .inc-item,#k3 .st,#k3 .exb,#k3 .dave,#k3 .flow .col{transition:transform .25s ease,box-shadow .25s ease}
#k3 .tq:hover,#k3 .inc-item:hover,#k3 .st:hover,#k3 .exb:hover,#k3 .dave:hover{transform:translateY(-4px);box-shadow:0 26px 50px -26px rgba(10,16,32,.45),0 0 0 1px rgba(42,167,167,.35)}
#k3 .gift:hover{box-shadow:0 30px 60px -28px rgba(42,167,167,.55),0 0 0 1px rgba(42,167,167,.45)}
#k3 .gift .pimg img,#k3 .inc-item .pimg img{transition:transform .5s ease}
#k3 .gift:hover .pimg img{transform:scale(1.05)}
#k3 .browser{transition:transform .6s ease}
#k3 .browser:hover{transform:perspective(1400px) rotateY(0) rotateX(0)}
#k3 .rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
#k3 .rv.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){#k3 .rv{opacity:1;transform:none}#k3 .fx::before,#k3 .fx::after{display:none}}

/* photos + cleaner FAQ / footer */
#k3 [data-pimg="plan"] img{object-fit:cover!important}
#k3 .showcase{position:relative;max-width:760px;margin:10px auto -10px}
#k3 .showcase::before{content:"";position:absolute;inset:12% 8% 4%;background:radial-gradient(closest-side,rgba(42,167,167,.35),transparent);filter:blur(20px);z-index:0}
#k3 .showcase > div{position:relative;z-index:1;aspect-ratio:4/3}
#k3 .showcase > div.empty{display:none}
#k3 .faq-g > div:first-child{position:sticky;top:28px}
#k3 .deskcard{margin-top:34px;border-radius:22px;overflow:hidden;position:relative;aspect-ratio:4/5;max-width:420px;box-shadow:0 30px 70px -30px rgba(0,0,0,.8),0 0 0 1px rgba(42,167,167,.3)}
#k3 .deskcard.empty{display:none}
#k3 .deskcard .im{border-radius:0}
#k3 .deskcard figcaption{position:absolute;left:14px;right:14px;bottom:14px;background:rgba(7,9,15,.78);backdrop-filter:blur(8px);border:1px solid rgba(42,167,167,.3);border-radius:14px;padding:12px 14px;color:#fff;font:600 14px/1.4 var(--body)}
#k3 .deskcard figcaption b{display:block;font:800 15px/1.1 var(--disp);text-transform:none;color:var(--teal);margin-bottom:3px}
#k3 .ft{padding:64px 0 96px;border-top:1px solid rgba(42,167,167,.18)}
#k3 .ft .fg{display:grid;grid-template-columns:1fr 1.2fr;gap:40px;padding-bottom:28px;border-bottom:1px solid rgba(148,163,184,.14)}
#k3 .ft .flogo{display:flex;align-items:center;gap:10px;margin-bottom:14px;color:#fff;font:800 18px/1 var(--disp);text-transform:none;font-stretch:100%}
#k3 .ft .flogo img{height:22px;width:auto}
#k3 .ft .links{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
#k3 .ft .links a{text-decoration:none;color:var(--s3);border:1px solid rgba(148,163,184,.22);border-radius:999px;padding:8px 13px;font-size:12.5px;transition:border-color .2s,color .2s}
#k3 .ft .links a:hover{color:var(--teal);border-color:var(--teal)}
#k3 .ft .legal{font-size:12.5px;line-height:1.65;color:var(--s5)}
#k3 .ft .res{margin:20px 0 0;font-size:12.5px;color:var(--s5)}
#k3 .ft .word{transform:none;margin-top:34px;line-height:.9;padding-bottom:.04em;background:linear-gradient(180deg,rgba(42,167,167,.6),rgba(42,167,167,.06));-webkit-background-clip:text;background-clip:text}
@media (max-width:1060px){#k3 .faq-g > div:first-child{position:static}#k3 .ft .fg{grid-template-columns:1fr}}
@media (max-width:700px){#k3 .deskcard{max-width:none}#k3 .ft{padding-bottom:110px}}

/* hero headline: one clean block, one highlight */
#k3 .hero h1{font-size:clamp(28px,3.05vw,44px);line-height:1.08;font-stretch:108%;letter-spacing:-.01em;max-width:none;margin-bottom:26px}
#k3 .hero h1 em{font-style:inherit}
@media (max-width:700px){#k3 .hero h1{font-size:25px;line-height:1.1;font-stretch:104%}}

/* ===================== HIGH-END LAYER: tight sans + italic serif accents + dot-matrix glow ===================== */
#k3{--disp:'Inter',Arial,sans-serif;--serif:'Inter',Arial,sans-serif;
  --gtext:linear-gradient(100deg,#1E8E8E 0%,#2AA7A7 55%,#1E8E8E 100%);--gtext-dk:linear-gradient(100deg,#9BEFEF 0%,#3BC4C4 45%,#2AA7A7 100%)}
#k3 .d,#k3 h1,#k3 .h2,#k3 h2{font-weight:700;letter-spacing:-.038em;line-height:1.04}
#k3 h3{letter-spacing:-.02em}
/* accent words: italic serif in a teal gradient */
#k3 .pill,#k3 h2 em,#k3 .h2 em,#k3 h1 em{display:inline;background:var(--gtext);-webkit-background-clip:text;background-clip:text;color:transparent;
  font-family:var(--serif);font-style:italic;font-weight:400;letter-spacing:-.005em;padding:0 .06em 0 .02em;border-radius:0;font-size:1.12em;line-height:.9;box-shadow:none}
#k3 .dk .pill,#k3 .dk h2 em,#k3 .dk .h2 em,#k3 .dk h1 em{background:var(--gtext-dk);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 18px rgba(42,167,167,.35))}
#k3 .oc .price span{background:var(--grad)}
/* dark grounds: dot matrix + glow + light seam on top */
#k3 .dk::before{background:
  radial-gradient(55% 45% at 50% 0%,rgba(42,167,167,.26),transparent 70%),
  radial-gradient(40% 40% at 100% 100%,rgba(30,142,142,.16),transparent 70%),
  radial-gradient(rgba(120,220,220,.16) 1px,transparent 1.5px) 0 0/22px 22px}
#k3 .dk::after{content:"";position:absolute;left:0;right:0;top:0;height:1px;z-index:0;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(59,196,196,.9) 50%,transparent);box-shadow:0 0 22px 2px rgba(42,167,167,.55)}
#k3 .hero.dk::after{display:none}
/* labels: tracked caps in teal with a glowing rule */
#k3 .eyebrow,#k3 .kicker{background:none;border-radius:0;padding:0;color:var(--teal-d);font:600 12.5px/1 var(--body);letter-spacing:.22em;text-transform:uppercase;gap:12px}
#k3 .eyebrow::before{content:"";display:inline-block;vertical-align:middle;width:28px;height:2px;margin-right:12px;background:var(--teal);box-shadow:0 0 10px rgba(42,167,167,.8)}
#k3 .kicker::before{box-shadow:0 0 10px rgba(42,167,167,.8)}
#k3 .dk .kicker,#k3 .dk .eyebrow{color:#7FE0E0}
#k3 .hero .tagline{font:600 12.5px/1.4 var(--body);letter-spacing:.18em;text-transform:uppercase;padding:11px 22px;border-color:rgba(59,196,196,.55);box-shadow:0 0 30px -6px rgba(42,167,167,.55),inset 0 0 20px rgba(42,167,167,.12)}
#k3 .hero .tagline::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#3BC4C4;box-shadow:0 0 10px #3BC4C4;margin-right:10px;vertical-align:1px}
/* buttons + video glow */
#k3 .btn{font-weight:700;letter-spacing:-.01em;font-size:19px}
#k3 .vframe{background:linear-gradient(160deg,rgba(59,196,196,.9),rgba(42,167,167,.08) 35%,rgba(42,167,167,.08) 65%,rgba(59,196,196,.8));
  box-shadow:0 0 0 1px rgba(59,196,196,.35),0 0 60px -6px rgba(42,167,167,.65),0 40px 120px -30px rgba(42,167,167,.6)}
/* glass cards on dark */
#k3 .dk .stp,#k3 .dk .whatis{background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.015));border:1px solid rgba(59,196,196,.22);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 20px 60px -30px rgba(0,0,0,.8)}
/* footer wordmark in the serif */
#k3 .ft .word{font-family:var(--serif);font-style:italic;font-weight:400;letter-spacing:-.02em;font-stretch:100%;text-transform:none;font-size:clamp(56px,13vw,200px);line-height:.95}
/* centred layout: hero, section heads, stats, footer */
#k3 .hero .w{text-align:center}
#k3 .hero h1{max-width:1100px;margin-left:auto;margin-right:auto}
#k3 .hero .script,#k3 .hero .sub{margin-left:auto;margin-right:auto}
#k3 .hero .hero-grid{text-align:left;margin-top:8px}
#k3 .stats-h{flex-direction:column;align-items:center;text-align:center;gap:14px}
#k3 .stats-h .h2{max-width:900px}
#k3 .stats-h p{max-width:620px}
#k3 .letter > h2,#k3 .letter > .eyebrow{text-align:center}
#k3 .letter > .eyebrow{display:block}
#k3 .letter > .eyebrow::after{content:"";display:inline-block;vertical-align:middle;width:28px;height:2px;margin-left:12px;background:var(--teal);box-shadow:0 0 10px rgba(42,167,167,.8)}
#k3 .ft .fg{text-align:center;justify-items:center}
#k3 .ft .flogo,#k3 .ft .links{justify-content:center}
#k3 .ft .legal{max-width:780px}
#k3 .ft .res{text-align:center}
#k3 .ft .word{text-align:center}
#k3 .ft .fg{grid-template-columns:1fr !important;gap:22px}
/* FAQ: centred head, photo + questions side by side, centred CTA */
#k3 .faq-g{display:grid;grid-template-columns:340px 1fr;column-gap:40px;align-items:start;
  grid-template-areas:"k k" "h h" "l l" "img q" "b b"}
#k3 .faq-g > div:first-child{display:contents}
#k3 .faq-g .kicker{grid-area:k;justify-self:center}
#k3 .faq-g .h2{grid-area:h;text-align:center}
#k3 .faq-g .lead-p{grid-area:l;text-align:center;margin:0 auto 44px;max-width:620px}
#k3 .faq-g .deskcard{grid-area:img;margin:0}
#k3 .faq-g .faqb{grid-area:q}
#k3 .faq-g .btn-wrap{grid-area:b;justify-self:center;text-align:center;margin-top:40px}
@media(max-width:900px){#k3 .faq-g{grid-template-columns:1fr;grid-template-areas:"k" "h" "l" "q" "b" "img"}
  #k3 .faq-g .deskcard{margin-top:34px}}

/* floating stats bar (sits on the hero edge) */
#k3 .hero{padding-bottom:150px}
#k3 .kbar{position:relative;z-index:5;margin-top:-78px;background:linear-gradient(180deg,transparent 78px,var(--off) 78px)}
#k3 .kbar-in{display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border-radius:22px;border:1px solid #E5EAF0;
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 30px 70px -30px rgba(10,16,32,.45),0 0 0 6px rgba(42,167,167,.06);overflow:hidden}
#k3 .kb{padding:28px 22px 26px;text-align:center;position:relative;transition:background .3s}
#k3 .kb+.kb::before{content:"";position:absolute;left:0;top:22%;bottom:22%;width:1px;background:#E5EAF0}
#k3 .kb:hover{background:linear-gradient(180deg,#fff,rgba(42,167,167,.06))}
#k3 .kb b{display:block;font:700 clamp(30px,3vw,42px)/1 var(--disp);letter-spacing:-.04em;margin-bottom:10px;
  background:linear-gradient(100deg,#1E8E8E,#2AA7A7 60%,#1E8E8E);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}
#k3 .kb span{display:block;font-size:14px;line-height:1.4;color:var(--s5);max-width:200px;margin:0 auto}
#k3 .ribbons{background:var(--off);margin:0 0 -90px;padding-top:10px}
#k3 .stats{padding-top:120px}
/* client videos */
#k3 .tv-head{text-align:center;margin:56px 0 26px}
#k3 .tv-head .eyebrow{display:block}
#k3 .tv-head .eyebrow::after{content:"";display:inline-block;vertical-align:middle;width:28px;height:2px;margin-left:12px;background:var(--teal);box-shadow:0 0 10px rgba(42,167,167,.8)}
#k3 .tv-head p{margin:10px 0 0;color:var(--s5);font-size:15px}
#k3 .tvs{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
#k3 .tv{background:linear-gradient(180deg,#0E1528,#0A1020);border-radius:22px;overflow:hidden;border:1px solid rgba(59,196,196,.18);
  box-shadow:0 30px 60px -34px rgba(10,16,32,.7);display:flex;flex-direction:column;transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .35s}
#k3 .tv:hover{transform:translateY(-4px);border-color:rgba(59,196,196,.5);box-shadow:0 0 0 1px rgba(59,196,196,.25),0 30px 70px -30px rgba(42,167,167,.55)}
#k3 .tv-m{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;margin:0;background:#05070C;cursor:pointer;overflow:hidden}
#k3 .tv-m img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1),filter .4s;filter:saturate(.95) brightness(.88)}
#k3 .tv:hover .tv-m img{transform:scale(1.04);filter:none}
#k3 .tv-m::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(5,7,12,.55));pointer-events:none}
#k3 .tv-on{cursor:default}#k3 .tv-on::after{display:none}
#k3 .tv-m video{width:100%;height:100%;display:block;background:#000}
#k3 .tv-play{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;z-index:2;
  background:rgba(42,167,167,.92);box-shadow:0 0 0 8px rgba(42,167,167,.22),0 10px 30px rgba(0,0,0,.4);transition:transform .3s,box-shadow .3s}
#k3 .tv-play i{position:absolute;left:26px;top:20px;border-left:18px solid #05070C;border-top:12px solid transparent;border-bottom:12px solid transparent}
#k3 .tv:hover .tv-play{transform:scale(1.08);box-shadow:0 0 0 12px rgba(42,167,167,.18),0 0 40px rgba(59,196,196,.6)}
#k3 .tv-len{position:absolute;right:12px;bottom:12px;z-index:2;font:600 12px/1 var(--body);color:#fff;background:rgba(5,7,12,.7);border:1px solid rgba(255,255,255,.15);padding:6px 9px;border-radius:999px;backdrop-filter:blur(6px)}
#k3 .tv-ph{display:flex;align-items:flex-end;justify-content:center;padding-bottom:16px;cursor:default}
#k3 .tv-ph small{color:var(--s4);font-size:12px;position:relative;z-index:2}
#k3 .tv-b{padding:20px 22px 22px;display:flex;flex-direction:column;gap:16px;flex:1}
#k3 .tv-q{margin:0;color:#E6EEF5;font:400 20px/1.3 var(--serif);font-style:italic;letter-spacing:-.005em;flex:1}
#k3 .tv-who{display:flex;flex-direction:column;gap:3px;padding-top:14px;border-top:1px solid rgba(148,163,184,.16)}
#k3 .tv-who b{color:#fff;font:700 15px/1.2 var(--body)}
#k3 .tv-who span{color:#7FE0E0;font-size:13px}
/* Ben Newman endorsement */
#k3 .ben{margin:26px 0 0;display:grid;grid-template-columns:120px 1fr;gap:10px 34px;align-items:center;background:#fff;border:1px solid #E5EAF0;border-radius:24px;
  padding:34px 40px;box-shadow:0 24px 60px -36px rgba(10,16,32,.45);position:relative;overflow:hidden}
#k3 .ben::before{content:"“";position:absolute;right:28px;top:-34px;font:400 220px/1 var(--serif);color:rgba(42,167,167,.12);pointer-events:none}
#k3 .ben-ph{grid-row:span 2;width:120px;height:120px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 4px #fff,0 0 0 6px rgba(42,167,167,.5),0 18px 40px -18px rgba(10,16,32,.6);background:var(--mid);display:grid;place-items:center;color:#fff;font-weight:800}
#k3 .ben-ph img{width:100%;height:100%;object-fit:cover}
#k3 .ben blockquote{margin:0;font:400 clamp(19px,1.8vw,24px)/1.4 var(--serif);font-style:italic;color:var(--mid);position:relative}
#k3 .ben figcaption{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline}
#k3 .ben figcaption b{font:700 16px/1.2 var(--body);color:var(--mid)}
#k3 .ben figcaption span{font-size:13.5px;color:var(--s5)}
@media(max-width:900px){
  #k3 .kbar-in{grid-template-columns:1fr 1fr}
  #k3 .kb:nth-child(3)::before{display:none}
  #k3 .kb:nth-child(n+3){border-top:1px solid #E5EAF0}
  #k3 .kb{padding:20px 12px}
  #k3 .tvs{grid-template-columns:1fr;max-width:560px;margin:0 auto}
  #k3 .ben{grid-template-columns:1fr;text-align:center;justify-items:center;padding:30px 22px}
  #k3 .ben-ph{grid-row:auto;width:96px;height:96px}
  #k3 .ben figcaption{justify-content:center;flex-direction:column;align-items:center}
  #k3 .hero{padding-bottom:120px}
}
@media (prefers-reduced-motion:reduce){#k3 .tv,#k3 .tv-m img,#k3 .tv-play{transition:none}}

/* ===== SIMPLE TYPE: one clean bold sans (Inter) everywhere, no serif / no italic accents ===== */
#k3{--disp:'Inter',Arial,sans-serif;--serif:'Inter',Arial,sans-serif}
#k3 .d,#k3 h1,#k3 .h2,#k3 h2,#k3 h3{font-family:var(--disp);font-weight:800;letter-spacing:-.025em;line-height:1.12;font-style:normal}
#k3 .pill,#k3 h2 em,#k3 .h2 em,#k3 h1 em{font-family:inherit;font-style:normal;font-weight:inherit;font-size:1em;line-height:inherit;letter-spacing:inherit;padding:0;filter:none}
#k3 .ft .word{font-family:var(--disp);font-style:normal;font-weight:900;letter-spacing:-.045em;font-size:clamp(48px,11vw,170px)}
#k3 .tv-q{font:italic 400 16.5px/1.55 var(--body);color:#D5DEE8}
#k3 .ben blockquote{font:italic 400 clamp(17px,1.5vw,20px)/1.6 var(--body)}
#k3 .ben::before{font-family:Georgia,serif;top:-20px;font-size:180px}
#k3 .kb b{font-weight:800;letter-spacing:-.03em}
#k3 .hero .script{font-style:italic}
/* value-stack picture */
#k3 .showcase{max-width:1040px}
#k3 .showcase > div{aspect-ratio:16/9}
#k3 .showcase img{border-radius:18px}
/* no decorative dots */
#k3 .oc-h::before,#k3 .hero .tagline::before,#k3 .hdr .lft::before,#k3 .hero .script::before{content:none !important;display:none !important}

/* desktop scale: matches the approved 80% look */
@media (min-width:1025px){#k3{zoom:.8}}
</style>

<div id="k3">

<!-- ===== HEADER ===== -->
<div class="hdr"><div class="w"><div class="lft">Instant access, one payment</div><div class="brand"><i>K</i>Find Your Superpower</div><a class="help" data-mail href="#"><b>Need help?</b> <span>Email us</span></a></div></div>

<!-- ===== HERO ===== -->
<div class="hero dk"><div class="w">
  <span class="tagline">If your business lives on Amazon, Walmart or any marketplace, you don’t own it. You rent it.</span>
  <h1>How the “<em class="pill">Find Your Superpower</em>” Method Helps Marketplace Sellers Stop <em class="pill">Renting</em> Their Business and Build One No Platform Can Turn Off…</h1>
  <div class="script">Without buying a single unit of inventory, without listings to protect, and without starting from zero. Just what you already know.</div>
  <p class="sub">Even if you think there’s nothing inside you anyone would pay for, even if you’ve already lost money, and even if you’re still selling today.</p>
  <div class="hero-grid">
    <div>
      <div class="vframe"><div class="vsl" id="k3-vsl"><div class="play"><i></i>Watch this short video from Karl first</div></div></div>
      <div class="whatis">
        <h2>What is <em>Find Your Superpower</em>?</h2>
        <p>It’s a short masterclass: <b>15 videos, most of them 2–3 minutes</b>, and a <b>printable workbook</b>. In five simple steps (Look, Listen, Pick, Name and Ask) you find the one thing you already know that people will pay for, and turn it into a coaching, consulting or done-for-you business <b>you own</b>.</p>
        <div class="trust"><span>15 short videos</span><span>Printable workbook</span><span>Done in one afternoon</span><span>Computer or Kajabi app</span></div>
      </div>
    </div>
    <div class="hero-card" data-oc></div>
  </div>
</div></div>

<!-- ===== DIAGONAL RIBBONS ===== -->
<div class="kbar"><div class="w"><div class="kbar-in">
  <div class="kb"><b data-count>~$50M</b><span>career revenue across Karl’s businesses</span></div>
  <div class="kb"><b data-count>6</b><span>businesses built and sold</span></div>
  <div class="kb"><b data-count>27 yrs</b><span>building online businesses, since 1999</span></div>
  <div class="kb"><b data-count>80K</b><span>member Amazon seller community Karl helped lead</span></div>
</div></div></div>
<div class="ribbons" aria-hidden="true">
  <div class="rb b"><div class="tr"><span>Own it</span><span>Don’t rent it</span><span>No inventory</span><span>No listings</span><span>Test it with 5 people</span><span>Own it</span><span>Don’t rent it</span><span>No inventory</span><span>No listings</span><span>Test it with 5 people</span></div></div>
  <div class="rb a"><div class="tr"><span>Look</span><span>Listen</span><span>Pick</span><span>Name</span><span>Ask</span><span>Look</span><span>Listen</span><span>Pick</span><span>Name</span><span>Ask</span><span>Look</span><span>Listen</span><span>Pick</span><span>Name</span><span>Ask</span><span>Look</span><span>Listen</span><span>Pick</span><span>Name</span><span>Ask</span></div></div>
</div>

<!-- ===== CREDENTIALS / VALUE BAND ===== -->
<div class="stats"><div class="w">
  <div class="stats-h">
    <div class="h2">27 years of building businesses, <span class="pill">in one afternoon</span></div>
    <p>Everything inside the masterclass comes from what Karl has built, sold and coached since 1999. You get the short version for <b data-price>$27</b>.</p>
  </div>
    <div class="tv-head"><div class="eyebrow">Hear it from my clients</div><p>Real clients, in their own words. Press play.</p></div>
  <div class="tvs" data-tvs></div>
  <figure class="ben" data-ben>
    <div class="ben-ph" data-ben-ph></div>
    <blockquote>“Karl Jacobi has given YOU the opportunity to own a NEVER FINISHED mindset thru thought provoking questions and exercises to help YOU reset and ATTACK YOUR highest level of performance. Get ready to be challenged and empowered to ATTACK the NEXT LEVEL of YOUR success.”</blockquote>
    <figcaption><b>Ben Newman</b><span>2x Wall Street Journal bestselling author · USA Today Top 5 Mindset &amp; Performance Coach</span></figcaption>
  </figure>
</div></div>

<!-- ===== PART 1: TWO COLUMNS ===== -->
<div class="w two">
<div class="letter">

  <h2>Find Your Superpower is a shortcut</h2>
  <p>Before I made <b>Find Your Superpower</b>,</p>
  <p>I was where a lot of sellers are right now. <b>I lost money on Amazon and quit.</b> Then I came back, scaled to seven figures, and did nearly $50M in total Amazon sales.</p>
  <p>And I still checked my account every morning, wondering if it was still there.</p>
  <p class="u">Because when the platform owns the customer, the listings and the rules, you don’t own a business. You rent one.</p>
  <p>Now, you have the opportunity to find what you <b>already</b> know that people will pay for, with <b>15 short lessons and a printable workbook</b> for <b data-price>$27</b>.</p>

  <!-- OLD WAY vs NEW WAY FLOW -->
  <div class="flow">
    <div class="col bad"><span class="tag">THE OLD WAY</span><h4>Renting a platform</h4><div class="s">Buy first and hope it lasts</div>
      <div class="node">Find a product<small>And hope it sells</small></div>
      <div class="node">Buy inventory first<small>Cash tied up before you sell</small></div>
      <div class="node">Build the listings<small>On land someone else owns</small></div>
      <div class="node">Check your account every morning<small>Is it still there?</small></div>
      <div class="node">One policy change or suspension<small>No one to call</small></div>
      <div class="node">Start over somewhere else<small>Moving to Walmart is still renting</small></div>
    </div>
    <div class="col good"><span class="tag">THE NEW WAY</span><h4>Owning your business</h4><div class="s">Build on what you already know</div>
      <div class="node">Look<small>List your skills, results, gifts and story</small></div>
      <div class="node">Listen<small>3 people tell you what they come to you for</small></div>
      <div class="node">Pick<small>3 filters: people pay, 15 hrs/week, gives you energy</small></div>
      <div class="node">Name<small>Who you help, in one line</small></div>
      <div class="node">Ask<small>Talk to 5 people before you spend a dollar</small></div>
      <div class="node">A business you own<small>No platform can turn you off</small></div>
    </div>
  </div>

  <h2>Here’s what this means for you &amp; your business…</h2>
  <p>Every marketplace business is built on one thing you don’t control: <b>the platform.</b></p>
  <p>You can do everything right (find the product, buy the inventory, build the listings, work hard) and <b>one email can still end it.</b></p>
  <p>That’s why I made <b>Find Your Superpower</b>: to help you find the one thing you already know that people will pay for, as coaching, consulting or a done-for-you service, so you can build a business <b>you own</b>.</p>
  <p>No inventory. No listings to protect. <span class="hl">And you test it with 5 real people before you spend a dollar.</span></p>

  <div class="eyebrow">A real client example</div>
  <h2>How one post turned into Ted’s first sale</h2>
  <p>This isn’t a hypothetical. Here’s how it looked for one of my coaching clients, in his third week:</p>
  <div class="ex">
    <div class="exb"><div class="ui" aria-hidden="true"><span class="av"></span><b style="font-size:11px">Ted</b><div class="ln" style="width:92%"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:80%"></div><span class="hrt">♥ ✦</span></div><h5>1. The post</h5><p>Ted put out one social post.</p></div>
    <div class="exb"><div class="ui" aria-hidden="true"><b style="font-size:11px;color:var(--mid)">Call booked</b><div class="cal"><i></i><i></i><i class="on"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><h5>2. The call</h5><p>That one post turned into a booked call.</p></div>
    <div class="exb"><div class="ui" aria-hidden="true"><div class="rc"><span>Offer</span><span>Sent</span></div><div class="rc"><span>Reply</span><span>Yes</span></div><div class="rc t"><span>Sale</span><span>✓</span></div></div><h5>3. The sale</h5><p>The call turned into a sale.</p></div>
    <div class="exb res"><div class="ui" aria-hidden="true"><b>Week 3</b><span>1 sale</span></div><h5>4. The result</h5><p>Reached out to 3 people, 1 conversation, 1 offer, <b>1 sale</b>.</p></div>
  </div>
  <p>No inventory. No listings. <span class="hl">One post and one real conversation.</span></p>

  <h2>A few of my coaching clients’ results</h2>
  <div class="results">
    <div class="tq" data-tq="ted"></div>
    <div class="tq" data-tq="trevor"></div>
    <div class="tq" data-tq="yolanda"></div>
  </div>
  <p class="disc-small">Results vary and depend on the work you put in. These are individual experiences, not typical results.</p>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Get instant access for only <span data-price>$27</span><small>Start finding your one thing today</small></a></div>
</div>

<aside class="side">
  <div><div class="inc-h">Everything included with your order for just <span data-price>$27</span></div>
    <div class="inc">
      <div class="inc-item"><div class="pimg" data-pimg="course" data-t="FIND YOUR SUPERPOWER" data-s="MASTERCLASS"></div><h4>Find Your Superpower Masterclass</h4><p>15 short video lessons (most 2–3 minutes). Watch on your computer or the Kajabi app.</p><div class="chip-row"><span>✓ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
      <div class="inc-item"><div class="pimg" data-pimg="workbook" data-t="FIND YOUR SUPERPOWER" data-s="WORKBOOK"></div><h4>Find Your Superpower Workbook</h4><p>Printable PDF. One page after each lesson, so you finish with your answer on paper.</p><div class="chip-row"><span>✓ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
      <div class="inc-item"><div class="pimg" data-pimg="plan" data-t="ONE-LINE OFFER" data-s="+ 5-PERSON TEST"></div><h4>Your One-Line Offer + 5-Person Test Plan</h4><p>Your one thing, who it’s for, how to say it, and a plan to test it with real people.</p><div class="chip-row"><span>✓ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    </div>
  </div>
  
  <div class="tq" data-tq="ben"></div>
  <div class="stick" data-oc></div>
</aside>
</div>

<!-- ===== DARK "INSIDE THE MASTERCLASS" SECTION ===== -->
<div class="sys dk"><div class="w">
  <div class="ctr">
    <span class="lto">Find Your Superpower: 15 short lessons + printable workbook for <span data-price>$27</span></span>
    <div class="h2">The only training <span class="pill">you’ll ever need</span> to find the one thing people will pay you for</div>
    <p class="lead-p">I put everything I’ve learned in 25+ years of building online businesses, and from coaching thousands of sellers, into five simple steps you can finish at your own pace.</p>
  </div>

  <div class="steps">
    <div class="stp"><div class="n">Step 1</div><h4>Look</h4><p>A long list of what you bring, on paper, so you can’t talk yourself out of it.</p>
      <div class="mui" aria-hidden="true"><div class="r"><span class="ck">✓</span>My work</div><div class="r"><span class="ck">✓</span>My results</div><div class="r"><span class="ck">✓</span>My gifts</div><div class="r"><span class="ck">✓</span>My story</div></div></div>
    <div class="stp"><div class="n">Step 2</div><h4>Listen</h4><p>Three people who know you tell you what they always come to you for.</p>
      <div class="mui" aria-hidden="true"><div class="bb me">What do you always come to me for?</div><div class="bb">Honestly? You’re the one I call when…</div><small>3 of 3 texts sent</small></div></div>
    <div class="stp"><div class="n">Step 3</div><h4>Pick</h4><p>One idea through 3 filters, so you stop jumping between ideas.</p>
      <div class="mui" aria-hidden="true"><div class="r">People already pay<span class="tg"></span></div><div class="r">Fits 15 hrs a week<span class="tg"></span></div><div class="r">Gives me energy<span class="tg"></span></div></div></div>
    <div class="stp"><div class="n">Step 4</div><h4>Name</h4><p>Who you help and what you help them do, in one line that sounds like you.</p>
      <div class="mui" aria-hidden="true"><small>My one line</small><div class="line">I help <u></u> <br>get <u></u>.</div><small>Say it out loud one more time.</small></div></div>
    <div class="stp"><div class="n">Step 5</div><h4>Ask</h4><p>Ask 5 real people about the problem, before you spend a dollar.</p>
      <div class="mui" aria-hidden="true"><small>Conversations</small><div class="dots"><i>✓</i><i>✓</i><i>✓</i><i>✓</i><i>✓</i></div><small>5 of 5 · you know your next step</small></div></div>
  </div>

  <div class="inside">
    <div class="browser"><div class="bar3"><i></i><i></i><i></i></div><div class="scr" data-pimg="course" data-t="FIND YOUR SUPERPOWER" data-s="MASTERCLASS"></div></div>
    <div class="curr">
      <div class="kicker">Look inside the course</div>
      <h3>15 short videos, in the order you use them</h3>
      <!-- Lesson titles 0–10 are from Karl's Kajabi course. Module 5 titles: CONFIRM with Karl. -->
      <div class="m"><b>Get unstuck</b><span>Start here · Why you’re stuck · It’s already in your hand</span></div>
      <div class="m"><b>Find it</b><span>Your work · Your gifts and your story · What lights you up · What other people see</span></div>
      <div class="m"><b>Pick it</b><span>Will anyone pay for it? · Pick one</span></div>
      <div class="m"><b>Name it</b><span>Who am I to help? · Your one line</span></div>
      <div class="m"><b>Ask</b><span>Talk to 5 people, and your next step</span></div>
      <div class="tm"><span>Most videos 2–3 min</span><span>Longest about 5 min</span><span>One workbook page each</span></div>
    </div>
  </div>

  <div class="vs">
    <div class="vlist">
      <div class="vrow"><div class="pimg" data-pimg="course" data-t="FYS" data-s="VIDEOS"></div><div><h4>Find Your Superpower Masterclass</h4><p>5 steps, 15 short self-paced video lessons in Kajabi. Most are 2–3 minutes; the longest is about 5.</p></div><em>INCLUDED</em></div>
      <div class="vrow"><div class="pimg" data-pimg="workbook" data-t="FYS" data-s="WORKBOOK"></div><div><h4>Find Your Superpower Workbook</h4><p>A printable PDF with one page per lesson: your list, your 3 filters, your one line and your test plan.</p></div><em>INCLUDED</em></div>
      <div class="vrow"><div class="ic">1</div><div><h4>Your one-line offer</h4><p>Your one thing, who it’s for, and how to say it, in words that sound like you.</p></div><em>INCLUDED</em></div>
      <div class="vrow"><div class="ic">5</div><div><h4>The 5-person test plan</h4><p>Exactly who to talk to first, so you know before you spend a dollar.</p></div><em>INCLUDED</em></div>
      <div class="vrow"><div class="ic">∞</div><div><h4>Go at your own pace</h4><p>Knock it out in one afternoon, or take as long as you want. Computer or Kajabi app.</p></div><em>INCLUDED</em></div>
    </div>
    <div class="pcard">
      <span class="badge">Your price today</span>
      <h3>Built from 6 businesses and ~$50M in career revenue</h3>
      <div class="amt" data-price>$27</div>
      <small>One payment. No monthly fees. Start the minute you join.</small>
      <ul><li>15 short videos</li><li>Printable workbook</li><li>One-line offer + 5-person test plan</li><li>Instant access</li></ul>
      <a class="btn" data-cta href="#">Download now for only <span data-price>$27</span><small>One payment · instant access</small></a>
    </div>
  </div>
</div></div>

<!-- ===== PART 2: THE LETTER (TWO COLUMNS) ===== -->
<div class="w two">
<div class="letter">
  <h2>Here’s how I went from losing money on Amazon to nearly <span class="pill">$50M in sales</span>, and then walked out for good</h2>
  <p>And why I now help sellers on the way <b>out</b>, not the way in. <span class="u">Read the story below.</span></p>
  <span class="start">START READING HERE</span>
  <div class="paper">
    <div class="meta">
      <p><b>Dear fellow seller,</b></p>
      <p>From: the desk of <b>Karl Jacobi</b></p>
      <p style="margin:0"><b>Re:</b> How to find the one thing you already know that people will pay for <b>(and why moving from Amazon to Walmart is still renting)</b></p>
    </div>
    <p>If you sell on Amazon, Walmart or any marketplace, you know the feeling. One policy change. One suspension. One email, and the business you built is gone overnight.</p>
    <p>None of this means you did something wrong. You did what you were told.</p>
    <p>But that road works until the day the owner changes the rules.</p>

    <h3>So let me show you another road</h3>
    <div class="disclaimer"><h5>But first, read this disclaimer:</h5>
      <p>Results vary and depend on the work you put in. The client results on this page are individual experiences, not typical results.</p>
      <p style="margin:0"><b>This isn’t passive income and it isn’t get-rich-quick.</b> It’s simple, but it’s not easy. If you won’t talk to real people, this isn’t for you.</p>
    </div>

    <h3>And I did it by getting out of the <u>renting</u> game altogether</h3>
    <p>I’ve been building online businesses since 1999. I started my first one at my dining room table while I was still in uniform (8 years in the U.S. Army, from the infantry to crew chief on Black Hawks) and had my first exit in 2008.</p>
    <p>When I got into Amazon, <b>I lost money and quit.</b> I came back and built it into an eight-figure Amazon brand. Since 1999 I’ve <b>built and sold six businesses</b>, from training courses to that Amazon brand: nearly <b>$50 million in career revenue</b>.</p>
    <p>I’ve coached <b>thousands of sellers</b>, helped lead an <b>80,000-member Amazon seller community</b>, and wrote the Amazon bestseller <i>The Reset Playbook</i>.</p>

    <div class="collage">
      <div style="left:0;top:0;width:46%;height:330px" data-img="karl" data-l="Karl photo"></div>
      <div class="badges"><span>8 years, U.S. Army<small>Infantry to crew chief on Black Hawks</small></span><span>6 businesses sold<small>Nearly $50M in career revenue</small></span><span>The Reset Playbook<small>Amazon bestseller</small></span></div>
      <div style="left:30%;top:200px;width:30%;height:150px" data-img="karl2" data-l="Lifestyle photo (family / Sarasota)"></div>
      <div style="right:0;top:220px;width:30%;height:150px" data-img="karl3" data-l="Lifestyle photo"></div>
    </div>
    <p class="caption">Husband, dad of four, based in Sarasota, FL, and working 15 hours a week or less.</p>

    <h3>Almost every Amazon coach teaches you to sell <u>more</u> on Amazon. I help sellers on the way <u>out</u>.</h3>
    <p>Here’s the hard truth I had to learn myself:</p>
    <div class="qbox">Do you check your seller account every morning?</div>
    <p>Then you already know how it feels to rent.</p>
    <div class="qbox">Have you sunk money into inventory you can’t get back?</div>
    <p>Then you know why “buy first, sell later” is a risky road.</p>
    <div class="qbox">Do people already come to you for help with something?</div>
    <p>Then you may already have the thing people will pay for. <span class="hl">You just haven’t named it yet.</span></p>

    <h3>I call it “The Renting Cycle”</h3>
    <div class="xlist">
      <div><b>Step 1</b> – Find a product. Hope it sells.</div>
      <div><b>Step 2</b> – Buy the inventory first.</div>
      <div><b>Step 3</b> – Build the listings on someone else’s platform.</div>
      <div><b>Step 4</b> – Check your account every morning.</div>
      <div><b>Step 5</b> – A policy change or suspension hits. No one to call.</div>
      <div><b>Step 6</b> – Move to another platform. Still renting.</div>
      <div><b>Step 7</b> – Start over.</div>
    </div>

    <h3>Two kinds of sellers write to me</h3>
    <div class="daves">
      <div class="dave"><div class="who">QUITTER DAVE</div><h4>“I walked away.”</h4><p style="margin:0">He ran out of cash, got tired or lost money. He feels like he failed, and he’s afraid to lose money again. He tells me, “There’s nothing inside me anyone would pay for.” <b>He’s wrong.</b></p></div>
      <div class="dave"><div class="who">SCALER DAVE</div><h4>“I made it work, but I don’t sleep.”</h4><p style="margin:0">Six or seven figures in sales, but he checks his account every morning. One suspension could wipe it out. “It isn’t really my business,” he says. <b>He’s right.</b></p></div>
    </div>
    <p>Both are capable people on the wrong road. <b>What you already know is worth paying for</b>, as coaching, consulting or a done-for-you service you own.</p>

    <h3>Here’s the exact <u>5-step system</u> revealed in Find Your Superpower</h3>
    <div class="gsteps">
      <div><b>Look.</b> You get a long list of what you bring: your work, your results, your gifts and your story. It’s on paper now, so you can’t talk yourself out of it.</div>
      <div><b>Listen.</b> Three people who know you tell you what they always come to you for. When their answers match your list, that’s your superpower showing up.</div>
      <div><b>Pick.</b> Your idea makes it through 3 filters: people already pay to fix that problem, it fits in 15 hours a week, and it gives you energy.</div>
      <div><b>Name.</b> You know who you help and what you help them do. It fits in one line, and it sounds like you.</div>
      <div><b>Ask.</b> You ask 5 people about the problem you want to fix. Now you can stop guessing, because you’re hearing it in their own words.</div>
    </div>
    <p class="u">These are the 5 steps to finding your superpower.</p>

    <h3>Here’s what else you’ll find inside the masterclass</h3>
    <div class="blist">
      <div>Why being on someone else’s platform is <b>renting, not owning</b>, and why moving to Walmart is still renting<em>Explained inside the masterclass</em></div>
      <div>How to make a <b>long list of what you bring</b> so you can’t talk yourself out of it<em>Explained inside the masterclass</em></div>
      <div>The <b>3 people to ask</b> and what to listen for in their answers<em>Explained inside the masterclass</em></div>
      <div>The <b>3 filters</b> to pick an idea that pays, fits in 15 hours a week and gives you energy<em>Explained inside the masterclass</em></div>
      <div>How to say <b>who you help in one line</b>, in words that sound like you<em>Explained inside the masterclass</em></div>
      <div>How to <b>test it with 5 real people</b> before you spend a dollar<em>Explained inside the masterclass</em></div>
      <div>A <b>printable workbook page</b> after every lesson, so you finish with your answer on paper<em>Included with your order</em></div>
    </div>

    <h3>So why only <span data-price>$27</span>?</h3>
    <p>[NEED FROM CLIENT: Karl’s reason for the $27 price, in his own words. Keep it honest: no fake scarcity or “this won’t last long”.]</p>

    <div class="gbox"><div class="gh">Karl’s guarantee</div><div class="gb"><div class="sealx" data-seal>KARL’S<br>GUARANTEE</div><div><p>[NEED FROM CLIENT: exact refund / guarantee terms.]</p><p style="margin:0">Leave this box out if Karl doesn’t offer a guarantee.</p></div></div></div>

    <p>And since you’ve read this far, I’ll assume you’re ready to start…</p>
    <div class="card-inline" data-oc></div>

    <p>I’ll see you inside the masterclass.</p>
    <p>To owning, not renting,</p>
    <div class="sig">Karl Jacobi</div>
    <p class="disc-small" style="font-style:normal">Founder, Find Your Superpower</p>
    <p><b>P.S.</b> If you skimmed down here: Find Your Superpower is 15 short lessons and a printable workbook that help you find the one thing you already know that people will pay for. It’s <b data-price>$27</b>, one payment.</p>
    <p style="margin:0"><b>P.P.S.</b> The workbook is printable. You’ll finish with your answer on paper, not just ideas in your head.</p>
  </div>
</div>

<aside class="side">
  <div class="tq" data-tq="trevor"></div>
  <div class="tq" data-tq="yolanda"></div>
  <div><div class="sfaq-h">Quick answers</div>
    <div class="sfaq">
      <div><b>Who is this for?</b>Marketplace sellers, current or former, who want to own, not rent, and build on what they already know.</div>
      <div><b>How long does it take?</b>15 short videos, most 2–3 minutes, each with one workbook page. Go at your own pace.</div>
      <div><b>How do I watch it?</b>Instantly after checkout, on your computer or in the Kajabi app.</div>
      <div><b>I lost money on inventory. Why spend more?</b>It’s <span data-price>$27</span>, one payment, and you don’t need inventory.</div>
    </div>
  </div>
  <div class="stick" data-oc></div>
</aside>
</div>

<!-- ===== EVERYTHING YOU'RE GETTING ===== -->
<div class="band soft"><div class="w">
  <div class="ctr"><div class="h2">Everything you’re getting for <span class="pill">only <span data-price>$27</span></span> today</div></div>
  <div class="showcase"><div data-pimg="stack" data-opt></div></div>
  <div class="gifts">
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="course" data-t="FIND YOUR SUPERPOWER" data-s="MASTERCLASS"></div><h4>Find Your Superpower Masterclass</h4><p>15 short self-paced video lessons. Computer or Kajabi app.</p><div class="chip-row"><span>✓ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="workbook" data-t="FIND YOUR SUPERPOWER" data-s="WORKBOOK"></div><h4>Find Your Superpower Workbook</h4><p>Printable PDF, one page after each lesson.</p><div class="chip-row"><span>✓ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="plan" data-t="ONE-LINE OFFER" data-s="+ 5-PERSON TEST"></div><h4>One-Line Offer + 5-Person Test Plan</h4><p>Your one thing, who it’s for, and who to talk to first.</p><div class="chip-row"><span>✓ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
  </div>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Download now for only <span data-price>$27</span><small>One payment · instant access</small></a></div>
</div></div>

<!-- ===== GUARANTEE (FULL WIDTH) ===== -->
<div class="band" style="padding-top:130px"><div class="w">
  <div class="bigg">
    <div class="sealx" data-seal>KARL’S<br>GUARANTEE</div>
    <h3>Your purchase is backed by Karl’s guarantee</h3>
    <p>[NEED FROM CLIENT: confirm refund / guarantee terms before this goes live.]</p>
    <p style="margin:0">I know what it’s like to lose money on something that didn’t work. This is <span data-price>$27</span>, one payment, no inventory, and you’ll know your one thing by the end.</p>
  </div>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Download now for only <span data-price>$27</span><small>One payment · instant access</small></a></div>
</div></div>

<!-- ===== FAQ ===== -->
<div class="faq dk"><div class="w faq-g">
  <div>
    <div class="kicker">Questions</div>
    <div class="h2">Frequently asked <span class="pill">questions</span></div>
    <p class="lead-p">Still deciding? Here’s what people ask before they join. Anything else, <a class="u" data-mail href="#" style="color:#fff">email us</a>.</p>
    <div class="btn-wrap" style="text-align:left"><a class="btn" data-cta href="#">Get instant access for <span data-price>$27</span><small>One payment · instant access</small></a></div>
    <figure class="deskcard" data-img="desk" data-l="Desk photo"></figure>
  </div>
  <div class="faqb">
    <details open><summary>Who is this for?</summary><p>Marketplace sellers (on Amazon, Walmart or any platform, current or former) who want to own, not rent, and are ready for simple, not easy. It’s not for you if you want passive income or a get-rich-quick plan.</p></details>
    <details><summary>I already lost money on inventory. Why would I spend more?</summary><p>This costs $27, one payment, and you don’t need inventory. The whole idea is building on what you already know, not on stock you have to buy first.</p></details>
    <details><summary>I don’t think I have anything anyone would pay for.</summary><p>That’s the most common thing I hear. The masterclass walks you through looking at the skills, story and experience you already have, and picking one thing. Then you test it with real people.</p></details>
    <details><summary>I have too many ideas. Will this help me pick?</summary><p>Yes. Step 3 is literally “Pick”. You leave with one thing, who it’s for, and how to say it in one line.</p></details>
    <details><summary>Who am I to help anybody?</summary><p>You don’t help everybody. You help the person three steps behind you. You used to be them.</p></details>
    <details><summary>Do I need a website, or to be good with tech?</summary><p>No. You need your phone, a pen and the workbook.</p></details>
    <details><summary>Is this MLM?</summary><p>No. No recruiting, no products to buy.</p></details>
    <details><summary>When do I start?</summary><p>The minute you join. Open Video 0 and send your three texts.</p></details>
    <details><summary>How long does it take?</summary><p>15 short videos, most 2–3 minutes and the longest about 5, each with one workbook page. Go at your own pace.</p></details>
    <details><summary>How do I access everything after the purchase?</summary><p>Instantly after checkout, on your computer or in the Kajabi app.</p></details>
    <details><summary>Is there a guarantee?</summary><p>[NEED FROM CLIENT: guarantee terms, or remove this question.]</p></details>
  </div>
</div></div>

<!-- ===== FOOTER ===== -->
<div class="ft"><div class="w">
  <div class="fg">
    <div><div class="flogo" data-flogo>Karl Jacobi</div>© 2026 Karl Jacobi. All rights reserved.
      <div class="links"><a href="#" data-link="PRIVACY_URL">Privacy Policy</a><a href="#" data-link="TERMS_URL">Terms of Service</a><a href="#" data-link="DISCLAIMER_URL">Earnings Disclaimer</a><a href="#" data-link="CONTACT_URL">Contact</a></div></div>
    <div class="legal">This site is not part of the Facebook website or Facebook Inc. Additionally, this site is not endorsed by Facebook in any way. Amazon, Walmart and other marketplace names are used for description only; this site is not affiliated with or endorsed by them.</div>
  </div>
  <p class="res">Results vary and depend on the work you put in. Client results shown are individual experiences, not typical results. Nothing on this page is a promise or guarantee of earnings.</p>
  <div class="word" aria-hidden="true">Superpower</div>
</div></div>

<!-- ===== STICKY BOTTOM BAR ===== -->
<div class="bar" id="k3-bar"><div class="w">
  <div class="left"><div class="mini" data-mini>FIND YOUR<br>SUPERPOWER</div><a class="btn" data-cta href="#">Get the masterclass now</a></div>
  <div class="pr"><b>Only <span data-price>$27</span> today</b><span>One payment. Instant access.</span></div>
</div></div>

<!-- ===== ORDER CARD TEMPLATE (edit once – copied into every order-card spot) ===== -->
<template id="k3-oc">
  <div class="oc"><div class="oc-h">NOW AVAILABLE FOR INSTANT ACCESS</div><div class="oc-b">
    <div class="mock" data-bundle></div>
    <div class="price">Only <span data-price>$27</span> today</div>
    <div class="once">One payment · no monthly fees</div>
    <div class="desc">Get Find Your Superpower: 15 short lessons + the printable workbook. Watch on your computer or the Kajabi app.</div>
    <div class="now">✓ Start the minute you join</div>
    <div class="lead" data-lead><div class="step">Step 1: Where should we send your access?</div>
      <input type="text" data-fn placeholder="Your first name..." autocomplete="given-name" aria-label="First name">
      <input type="email" data-em placeholder="Your best email address..." autocomplete="email" aria-label="Email">
      <input type="tel" data-ph placeholder="Mobile number (optional)..." autocomplete="tel" aria-label="Mobile number">
      <label class="ok"><input type="checkbox" data-ok> <span>Yes, text me (SMS or WhatsApp) my access details and call reminders from Karl Jacobi. Optional. Msg &amp; data rates may apply. Reply STOP to opt out.</span></label>
      <div class="msg" data-msg></div></div>
    <a class="btn" data-cta data-go href="#"><span data-gol>Get instant access</span><small>Find your one thing today</small></a>
    <div class="cards"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>DISCOVER</span><span>PAYPAL</span></div>
    <div class="secure">🔒 Secure checkout</div>
    <div class="g-mini"><div class="sealx" data-seal>GUAR-<br>ANTEE</div><div>Karl’s guarantee: [NEED FROM CLIENT: terms]</div></div>
  </div></div>
</template>

</div>

<script>
(function(){
  var S=window.KJ3||{},I=S.IMAGES||{},R=document.getElementById('k3');if(!R)return;
  if(I.logo)R.querySelectorAll('.hdr .brand').forEach(function(b){b.innerHTML='<img src="'+String(I.logo).replace(/"/g,'&quot;')+'" alt="Karl Jacobi" style="height:26px;width:auto">';});
  var TQ={ /* testimonials – edit text here */
    ted:{w:"First sale in week 3",n:"Ted Harton",r:"Coaching client · weekly check-in",q:"Week 3 for me. I got a sale, it came from a social media post, then booked a call."},
    trevor:{w:"$6,500 up front + a $1,000/mo retainer",n:"Trevor",r:"Coaching client · Wins & Receipts post",q:"I just signed my existing client to an AI visibility program for his law business. It was a nice startup fee and his retainer went up 200%."},
    yolanda:{w:"First client at $1,000 a month",n:"Yolanda",r:"Coaching client · text to Karl",q:"Long story short, I landed my first client! $1,000 a month for my post divorce coaching. All I can say is wow, and thank you!!"},
    ben:{n:"Ben Newman",r:"2x Wall Street Journal bestselling author · USA Today Top 5 Mindset & Performance Coach",q:"Get ready to be challenged and empowered to attack the next level of your success."}
  };
  function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
  function pic(k,l){return I[k]?'<img class="im" src="'+e(I[k])+'" alt="'+e(l)+'">':'<div class="ph">'+e(l)+'</div>';}
  function bundle(){if(!I.bundle&&I.course&&I.workbook)return '<div class="stack"><img class="s1" src="'+e(I.course)+'" alt="Course"><img class="s2" src="'+e(I.workbook)+'" alt="Workbook"></div>';return I.bundle?'<img src="'+e(I.bundle)+'" alt="Find Your Superpower" style="width:100%;height:100%;object-fit:contain">':
    '<div class="lap"><b>FIND YOUR<br>SUPERPOWER</b><i>MASTERCLASS</i></div><div class="base"></div><div class="bk"><div><b>FIND YOUR SUPERPOWER</b><span></span></div><em>WORKBOOK</em></div><div class="ph1"></div>';}
  var tpl=document.getElementById('k3-oc');
  R.querySelectorAll('[data-oc]').forEach(function(el){el.appendChild(tpl.content.cloneNode(true));});
  R.querySelectorAll('[data-bundle]').forEach(function(el){el.innerHTML=bundle();});
  R.querySelectorAll('[data-pimg]').forEach(function(el){var k=el.getAttribute('data-pimg');if(!I[k]&&el.hasAttribute('data-opt')){el.classList.add('empty');return;}el.innerHTML=I[k]?'<img src="'+e(I[k])+'" alt="" style="width:100%;height:100%;object-fit:contain">':'<div class="pbox"><b>'+e(el.getAttribute('data-t'))+'</b><i>'+e(el.getAttribute('data-s'))+'</i>'+(k==='plan'&&el.offsetHeight>120?'<div class="pl1">I help <u></u> get <u></u>.</div><div class="pd"><s></s><s></s><s></s><s></s><s></s></div>':'')+'</div>';});
  R.querySelectorAll('[data-img]').forEach(function(el){var k=el.getAttribute('data-img');el.innerHTML=pic(k,el.getAttribute('data-l')||'');if(!I[k]&&(el.parentNode.classList.contains('collage')||k==='desk'))el.classList.add('empty');if(k==='desk'&&I[k])el.insertAdjacentHTML('beforeend','<figcaption><b>All you need</b>Your phone, a pen and the workbook.</figcaption>');});
  if(I.logo)R.querySelectorAll('[data-flogo]').forEach(function(b){b.innerHTML='<img src="'+e(I.logo)+'" alt="Karl Jacobi">';});
  R.querySelectorAll('[data-tq]').forEach(function(el){var k=el.getAttribute('data-tq'),d=TQ[k];if(!d)return;
    el.innerHTML='<div class="stars">★★★★★</div>'+(d.w?'<div class="win">'+e(d.w)+'</div>':'')+'<div class="top"><div class="av">'+pic(k,'Photo')+'</div><div><div class="nm">'+e(d.n)+'</div><div class="rl">'+e(d.r)+'</div></div></div><div class="bub">“'+e(d.q)+'”</div>';});
  if(I.seal)R.querySelectorAll('[data-seal]').forEach(function(el){el.style.background='none';el.style.boxShadow='none';el.innerHTML='<img src="'+e(I.seal)+'" alt="Guarantee">';});
  if(I.bundle||I.workbook)R.querySelectorAll('[data-mini]').forEach(function(el){el.innerHTML='<img src="'+e(I.bundle||I.workbook)+'" alt="">';});
  if(S.VIDEO_EMBED_URL){var vu=String(S.VIDEO_EMBED_URL);document.getElementById('k3-vsl').innerHTML=/\.(mp4|webm|mov)(\?|#|$)/i.test(vu)?
    '<video src="'+e(vu)+'"'+(S.VIDEO_POSTER?' poster="'+e(S.VIDEO_POSTER)+'"':'')+' controls playsinline preload="metadata"></video>':
    '<iframe src="'+e(vu)+'" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';}
  R.querySelectorAll('[data-price]').forEach(function(el){if(S.PRICE)el.textContent=S.PRICE;});
  R.querySelectorAll('[data-cta]').forEach(function(a){a.href=S.CHECKOUT_URL||'#';});
  R.querySelectorAll('[data-link]').forEach(function(a){var k=a.getAttribute('data-link');if(S[k])a.href=S[k];});
  /* ad tracking: fires only if a Meta Pixel / Google tag is installed in the funnel's tracking code */
  function trk(ev){try{if(window.fbq)fbq('track',ev);if(window.gtag)gtag('event',ev==='Lead'?'generate_lead':'begin_checkout');}catch(x){}}
  R.querySelectorAll('[data-cta]').forEach(function(a){a.addEventListener('click',function(){trk('InitiateCheckout');});});
  R.querySelectorAll('[data-mail]').forEach(function(a){a.href=S.SUPPORT_EMAIL?'mailto:'+S.SUPPORT_EMAIL:'#';});
  /* two-step order card */
  var HOOK=S.LEAD_WEBHOOK_URL;
  R.querySelectorAll('.oc').forEach(function(oc){
    var lead=oc.querySelector('[data-lead]'),go=oc.querySelector('[data-go]');
    if(!HOOK){lead.style.display='none';return;}
    oc.querySelector('[data-gol]').textContent='Go to step #2';
    go.querySelector('small').textContent='Secure checkout on the next page';
    go.addEventListener('click',function(ev){
      ev.preventDefault();
      var fn=oc.querySelector('[data-fn]'),em=oc.querySelector('[data-em]'),msg=oc.querySelector('[data-msg]');
      var ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim());
      fn.classList.toggle('bad',!fn.value.trim());em.classList.toggle('bad',!ok);
      if(!fn.value.trim()||!ok){msg.textContent='Please add your first name and a valid email.';return;}
      msg.textContent='';go.style.opacity='.7';trk('Lead');
      var url=S.CHECKOUT_URL||'#',done=false;function next(){if(done)return;done=true;window.location.href=url;}
      try{fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({first_name:fn.value.trim(),email:em.value.trim(),phone:(oc.querySelector('[data-ph]')||{}).value?oc.querySelector('[data-ph]').value.trim():'',sms_consent:!!(oc.querySelector('[data-ok]')||{}).checked&&!!((oc.querySelector('[data-ph]')||{}).value||'').trim(),source:'Find Your Superpower sales page'}),keepalive:true}).then(next,next);}catch(x){next();}
      setTimeout(next,2500);
    });
  });
  /* premium effects: cursor spotlight on cards + reveal on scroll */
  var FX='.tq,.gift,.inc-item,.st,.exb,.stp,.vlist,.dave,.flow .col,.whatis,.oc,.faqb details';
  R.querySelectorAll(FX).forEach(function(c){c.classList.add('fx');c.addEventListener('pointermove',function(ev){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(ev.clientX-r.left)+'px');c.style.setProperty('--my',(ev.clientY-r.top)+'px');});});
  if('IntersectionObserver' in window&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
    R.querySelectorAll('.stats .st,.steps .stp,.inside,.vs > *,.gifts .gift,.results .tq,.ex .exb,.bigg').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=((i%5)*70)+'ms';io.observe(el);});
  }
  var bar=document.getElementById('k3-bar'),first=R.querySelector('.hero-card .btn');
  function sc(){bar.classList.toggle('on',first.getBoundingClientRect().bottom<0);}
  window.addEventListener('scroll',sc,{passive:true});sc();
})();
</script>
<script>
(function(){
  var R=document.getElementById('k3');if(!R)return;var S=window.KJ3||{},I=S.IMAGES||{};
  function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
  /* client videos */
  var V=S.VIDEO_TESTIMONIALS||[];
  R.querySelectorAll('[data-tvs]').forEach(function(box){
    box.innerHTML=V.map(function(v,i){
      var media=v.video?'<button type="button" class="tv-m" data-i="'+i+'" aria-label="Play '+e(v.name)+'’s video">'+(v.poster?'<img src="'+e(v.poster)+'" alt="'+e(v.name)+'" loading="lazy">':'')+'<span class="tv-play"><i></i></span><span class="tv-len">'+e(v.length||'')+'</span></button>'
        :'<div class="tv-m tv-ph"><span class="tv-play"><i></i></span><small>Video: '+e(v.name)+' (upload in settings)</small></div>';
      return '<article class="tv">'+media+'<div class="tv-b"><p class="tv-q">“'+e(v.quote)+'”</p><div class="tv-who"><b>'+e(v.name)+'</b><span>'+e(v.role)+'</span></div></div></article>';
    }).join('');
    box.addEventListener('click',function(ev){var b=ev.target.closest('.tv-m[data-i]');if(!b)return;var v=V[+b.getAttribute('data-i')];
      R.querySelectorAll('.tvs video').forEach(function(x){x.pause();});
      var w=document.createElement('div');w.className='tv-m tv-on';w.innerHTML='<video src="'+e(v.video)+'"'+(v.poster?' poster="'+e(v.poster)+'"':'')+' controls playsinline autoplay></video>';b.replaceWith(w);var vid=w.querySelector('video');vid.play&&vid.play().catch(function(){});});
  });
  R.querySelectorAll('[data-ben-ph]').forEach(function(p){p.innerHTML=I.ben?'<img src="'+e(I.ben)+'" alt="Ben Newman">':'<span>BN</span>';});
  /* count-up on the stats bar */
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=R.querySelectorAll('[data-count]');
  function run(el){var t=el.textContent,m=t.match(/[\d.]+/);if(!m||reduce)return;var end=parseFloat(m[0]),d=m[0].indexOf('.')>-1?1:0,t0=null,dur=1400;
    function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur),v=end*(1-Math.pow(1-k,3));el.textContent=t.replace(m[0],v.toFixed(d));if(k<1)requestAnimationFrame(f);else el.textContent=t;}
    requestAnimationFrame(f);}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){run(x.target);io.unobserve(x.target);}});},{threshold:.6});els.forEach(function(x){io.observe(x);});}
})();
</script>
```
