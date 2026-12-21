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
   - 3 FAQ answers: still selling on Amazon, being on camera, too old or too late to start
   - The video testimonials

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
  VIDEO_TESTIMONIALS: [           // sidebar video column. embed = Vimeo/YouTube EMBED link, "" = placeholder
    { name: "Ted",     embed: "" },
    { name: "Trevor",  embed: "" },
    { name: "Yolanda", embed: "" }
  ],
  IMAGES: {                       // paste image URLs from GHL Media. "" = placeholder. Files are in the "assets" folder.
    logo: "https://files.leadconnectorhq.com/file/6b070c3a63aa78234dccfba1/bf-kj-logo-white.png",                     // logo for the dark header (use logo-horizontal-white.png)
    bundle: "",                   // bundle mockup: course + workbook + phone (transparent PNG)
    course: "https://files.leadconnectorhq.com/file/6b1db2d00392b37adaf206fe/fysm-course-screenshot-gifts.jpg",                   // course mockup (single product)
    workbook: "https://files.leadconnectorhq.com/file/6b1db02fbf534504bcfb990e/fysm-workbook-mockup.png",                 // workbook mockup
    plan: "",                     // one-line offer / test plan mockup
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
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,500;1,600;1,700&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<style>
#k3{
  --navy:#0A1020; --navy2:#07090F; --blue:#1E8E8E; --blue-d:#1E8E8E; --pink:#2AA7A7; --mag:#2AA7A7;
  --gold:#2AA7A7; --red:#334155; --green:#2AA7A7; --green-d:#1E8E8E;
  --yel1:#2AA7A7; --yel2:#1E8E8E; --hl:rgba(30,142,142,.22); --ink:#0A1020; --text:#334155; --muted:#64748B;
  --line:#CBD5E1; --soft:#F5F5F5; --cream:#F5F5F5;
  --head:'Inter',Arial,sans-serif; --script:'Caveat',cursive;
  font-family:var(--head);color:var(--text);font-size:16px;line-height:1.65;background:#fff;width:100%;-webkit-font-smoothing:antialiased;
}
#k3 *,#k3 *::before,#k3 *::after{box-sizing:border-box;margin:0;padding:0}
#k3 img{max-width:100%;display:block}
#k3 a{text-decoration:none;color:inherit}
#k3 p{margin:0 0 14px}
#k3 b,#k3 strong{color:var(--ink);font-weight:700}
#k3 .w{max-width:1180px;margin:0 auto;padding:0 24px}
#k3 .hl{background:var(--hl);padding:0 2px}
#k3 .u{text-decoration:underline}
#k3 .ph{background:repeating-linear-gradient(135deg,#F5F5F5 0 12px,#F5F5F5 12px 24px);border-radius:10px;display:flex;align-items:center;justify-content:center;
  color:#64748B;font:600 13px/1.35 var(--head);text-align:center;padding:12px;width:100%;height:100%;min-height:90px}
#k3 .im{width:100%;height:100%;object-fit:cover;border-radius:10px}

/* header */
#k3 .hdr{background:#0A1020;color:#fff;border-bottom:1px solid rgba(255,255,255,.08)}
#k3 .hdr .w{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding-top:13px;padding-bottom:13px}
#k3 .hdr .lft{font:500 13px var(--head);color:#F5F5F5}
#k3 .brand{font:800 18px var(--head);letter-spacing:-.01em;display:flex;align-items:center;gap:10px}
#k3 .brand i{width:30px;height:30px;border-radius:7px;background:linear-gradient(135deg,var(--blue),var(--mag) 60%,#2AA7A7);display:inline-flex;align-items:center;justify-content:center;font:normal 900 15px var(--head)}
#k3 .help{font:500 13px var(--head);justify-self:end;color:#F5F5F5}
#k3 .help b{color:#fff}

/* hero */
#k3 .hero{background:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.5px) 0 0/26px 26px,linear-gradient(135deg,#0A1020 0%,#0A1020 50%,#1E8E8E 160%);color:#fff;padding:30px 0 64px;text-align:center}
#k3 .pill{display:inline-block;background:rgba(10,16,32,.55);border-radius:8px;padding:6px 16px;font:500 13.5px var(--head);color:#F5F5F5}
#k3 .hero h1{font:800 40px/1.2 var(--head);color:#fff;max-width:1000px;margin:18px auto 10px;letter-spacing:-.02em}
#k3 .hero h1 em,#k3 .whatis h2 em,#k3 .gt{font-style:normal;background:linear-gradient(90deg,var(--gold),var(--pink));-webkit-background-clip:text;background-clip:text;color:transparent}
#k3 .script{font:italic 600 23px/1.35 var(--head);color:#F5F5F5;max-width:900px;margin:0 auto}
#k3 .hero .sub{font-size:16.5px;color:#F5F5F5;max-width:860px;margin:14px auto 34px}
#k3 .hero-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:32px;text-align:left;align-items:start}
#k3 .vsl{position:relative;aspect-ratio:16/9;background:#0A1020;border-radius:6px;overflow:hidden;box-shadow:0 20px 50px rgba(10,16,32,.35)}
#k3 .vsl iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#k3 .vsl video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#07090F}
#k3 .vsl .play{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font:700 22px var(--head);color:#fff;text-align:center;padding:20px}
#k3 .vsl .play i{width:78px;height:78px;border-radius:50%;border:3px solid #fff;display:flex;align-items:center;justify-content:center}
#k3 .vsl .play i::after{content:"";border-left:22px solid #fff;border-top:14px solid transparent;border-bottom:14px solid transparent;margin-left:6px}
#k3 .whatis{margin-top:30px}
#k3 .whatis h2{font:800 30px var(--head);color:#fff;margin-bottom:12px}
#k3 .whatis p{color:#F5F5F5}
#k3 .whatis p b{color:#fff}

/* order card */
#k3 .oc{background:#fff;border-radius:8px;overflow:hidden;border:0;box-shadow:0 22px 50px rgba(10,16,32,.35);color:var(--text);text-align:center}
#k3 .oc-h{background:linear-gradient(90deg,var(--blue-d),var(--blue));color:#fff;font:800 13px var(--head);letter-spacing:.02em;padding:12px 10px;text-transform:uppercase}
#k3 .oc-b{padding:18px 18px 20px}
#k3 .oc .mock{margin:0 auto 12px}
#k3 .oc .price{font:900 22px var(--head);color:var(--green);margin-top:6px}
#k3 .oc .once{font:700 13.5px var(--head);color:var(--ink)}
#k3 .oc .desc{font-size:13.5px;color:var(--text);margin:8px 0 6px;line-height:1.5}
#k3 .oc .incl{font:700 13.5px var(--head);color:var(--ink)}
#k3 .oc .now{font:600 13px var(--head);color:var(--green-d);margin:4px 0 14px}
#k3 .oc .btn{width:100%;font-size:16px;padding:14px 10px}
#k3 .oc .step{font:800 11px var(--head);letter-spacing:.06em;color:var(--blue);text-transform:uppercase;margin:4px 0 8px}
#k3 .oc .lead{display:grid;gap:8px;margin-bottom:12px}
#k3 .oc .lead input:not([type=checkbox]){width:100%;border:1px solid #CBD5E1;border-radius:5px;padding:11px 12px;font:500 14px var(--head);color:var(--ink);background:#FFFFFF}
#k3 .oc .lead input:focus{outline:2px solid var(--blue);border-color:transparent}
#k3 .oc .lead input.bad{border-color:var(--red);background:#FFFFFF}
#k3 .oc .lead .ok{display:flex;gap:8px;align-items:flex-start;text-align:left;font:400 11.5px/1.45 var(--head);color:var(--muted);cursor:pointer}
#k3 .oc .lead .ok input{margin-top:2px;width:16px;height:16px;flex:0 0 16px;accent-color:#1E8E8E}
#k3 .oc .msg{font-size:12px;color:var(--red);min-height:0;margin:-4px 0 8px}
#k3 .cards{display:flex;justify-content:center;gap:5px;margin:14px 0 8px;flex-wrap:wrap}
#k3 .cards span{font:800 9px var(--head);border:1px solid var(--line);border-radius:3px;padding:3px 5px;color:#334155;background:#fff}
#k3 .secure{font-size:11.5px;color:var(--muted)}
#k3 .g-mini{display:flex;gap:10px;align-items:center;text-align:left;background:var(--cream);border:1px solid #2AA7A7;border-radius:6px;padding:10px;margin-top:12px;font-size:11.5px;line-height:1.4}
#k3 .g-mini .sealx{flex:0 0 46px;height:46px;font-size:7px}

/* buttons */
#k3 .btn{display:inline-block;background:linear-gradient(180deg,#2AA7A7,#1E8E8E);color:#0A1020;border:1px solid #1E8E8E;border-radius:6px;
  font:800 18px/1.2 var(--head);text-transform:uppercase;padding:16px 34px;text-align:center;box-shadow:0 4px 0 #1E8E8E,0 12px 24px rgba(30,142,142,.30);cursor:pointer;transition:transform .1s}
#k3 .sys .btn,#k3 .on-dark .btn{background:linear-gradient(180deg,#2AA7A7,#1E8E8E);color:#0A1020;border-color:#1E8E8E;box-shadow:0 4px 0 #1E8E8E,0 12px 24px rgba(10,16,32,.25)}
#k3 .btn .ar{display:inline-block;width:20px;height:20px;border:2px solid currentColor;border-radius:50%;vertical-align:-4px;margin-left:8px;position:relative}
#k3 .btn .ar::after{content:"";position:absolute;left:4px;top:5px;width:5px;height:5px;border-top:2px solid currentColor;border-right:2px solid currentColor;transform:rotate(45deg)}
#k3 .btn:hover{transform:translateY(2px)}
#k3 .btn small{display:block;font:600 10.5px var(--head);letter-spacing:.04em;opacity:.8;margin-top:4px}
#k3 .btn-wrap{text-align:center;margin:26px 0}
#k3 .btn-note{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px var(--head);color:var(--muted);margin-top:12px}
#k3 .btn-note .sealx{width:30px;height:30px;font-size:5px;flex:none}

/* seal */
#k3 .sealx{border-radius:50%;background:radial-gradient(circle,#2AA7A7 0 55%,#2AA7A7 56% 62%,#2AA7A7 63%);color:#0A1020;display:flex;align-items:center;justify-content:center;text-align:center;
  font:900 12px/1.05 var(--head);box-shadow:0 0 0 3px #1E8E8E inset}
#k3 .sealx img{width:100%;height:100%;object-fit:contain}

/* bundle mockup */
#k3 .mock{position:relative;width:260px;height:150px}
#k3 .mock .lap{position:absolute;left:30px;top:4px;width:160px;height:100px;background:linear-gradient(135deg,#0A1020,#2AA7A7);border:5px solid #0A1020;border-radius:6px 6px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center}
#k3 .mock .lap b{font:900 13px/1.05 var(--head);color:#fff}
#k3 .mock .lap i{font:normal 700 7px var(--head);letter-spacing:.2em;color:var(--gold);margin-top:5px}
#k3 .mock .base{position:absolute;left:18px;top:104px;width:184px;height:8px;background:#CBD5E1;border-radius:0 0 8px 8px}
#k3 .mock .bk{position:absolute;right:26px;top:28px;width:66px;height:94px;background:#fff;border:1px solid var(--line);border-radius:3px;box-shadow:0 8px 16px rgba(10,16,32,.2);padding:7px 6px;display:flex;flex-direction:column;justify-content:space-between}
#k3 .mock .bk b{font:900 8px/1.1 var(--head);color:var(--navy)}
#k3 .mock .bk span{display:block;height:4px;background:var(--gold);border-radius:2px;margin-top:4px}
#k3 .mock .bk em{font:normal 700 6px var(--head);color:var(--muted);letter-spacing:.1em}
#k3 .mock .ph1{position:absolute;right:0;top:62px;width:30px;height:56px;background:linear-gradient(160deg,#2AA7A7,#2AA7A7);border-radius:6px;border:2px solid #334155}
#k3 .mock.big{transform:scale(1.6);transform-origin:top center;margin-bottom:90px}

/* two-column letter */
#k3 .two{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:48px;align-items:stretch;padding-top:56px;padding-bottom:56px}
#k3 .letter{font-size:16px}
#k3 .letter h2{font:800 26px/1.25 var(--head);color:var(--ink);margin:6px 0 16px}
#k3 .letter h3.red{font:800 22px/1.3 var(--head);color:var(--red);text-align:center;margin:36px 0 16px}
#k3 .letter h3.red u{color:var(--red)}
#k3 .side{display:flex;flex-direction:column;gap:18px}
#k3 .stick{position:sticky;top:16px}

/* sidebar "everything included" */
#k3 .inc-h{background:linear-gradient(90deg,var(--blue-d),var(--blue));color:#fff;font:800 13px/1.3 var(--head);text-transform:uppercase;text-align:center;padding:10px 12px;border-radius:6px 6px 0 0}
#k3 .inc{border:1px solid var(--line);border-top:0;border-radius:0 0 6px 6px;padding:16px;display:grid;gap:22px;text-align:center}
#k3 .inc-item .pimg{width:120px;height:140px;margin:0 auto 10px}
#k3 .inc-item h4{font:800 14px var(--head);color:var(--ink);margin-bottom:6px}
#k3 .inc-item p{font-size:12.5px;line-height:1.5;margin-bottom:8px}
#k3 .chip-row{display:flex;justify-content:space-between;align-items:center;font:800 10px var(--head);color:var(--ink)}
#k3 .chip-row em{font-style:normal;background:var(--green);color:#0A1020;border-radius:3px;padding:2px 6px}
#k3 .pbox{width:100%;height:100%;background:linear-gradient(160deg,#0A1020,var(--blue) 55%,var(--mag));border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;padding:10px;box-shadow:0 10px 20px rgba(10,16,32,.25)}
#k3 .pbox b{font:900 15px/1.1 var(--head);color:#fff} #k3 .pbox i{font:normal 700 8px var(--head);letter-spacing:.18em;color:var(--gold);margin-top:6px}

/* old vs new flow */
#k3 .flow{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:30px 0}
#k3 .flow .col{text-align:center}
#k3 .flow .tag{display:inline-block;font:800 10.5px var(--head);color:#fff;border-radius:999px;padding:4px 12px;letter-spacing:.05em}
#k3 .flow h4{font:900 20px/1.15 var(--head);margin:8px 0 2px}
#k3 .flow .s{font:600 11.5px var(--head);color:var(--muted);margin-bottom:16px}
#k3 .flow .node{position:relative;margin:0 34px 0 34px;border-radius:4px;color:#fff;padding:9px 10px;font:800 12px/1.3 var(--head)}
#k3 .flow .node small{display:block;font:500 10px/1.3 var(--head);opacity:.85}
#k3 .flow .node + .node{margin-top:22px}
#k3 .flow .node + .node::before{content:"";position:absolute;left:50%;top:-22px;width:2px;height:22px;background:currentColor;opacity:.5}
#k3 .flow .bad .node{background:var(--red)} #k3 .flow .bad .node + .node::before{background:var(--red)}
#k3 .flow .good .node{background:var(--green)} #k3 .flow .good .node + .node::before{background:var(--green)}
#k3 .flow .node::after{position:absolute;right:-30px;top:50%;transform:translateY(-50%);font:900 22px var(--head)}
#k3 .flow .bad .node::after{content:"✕";color:var(--red)}
#k3 .flow .good .node::after{content:"✓";color:var(--green);border:2px solid var(--green);border-radius:50%;width:24px;height:24px;font-size:14px;display:flex;align-items:center;justify-content:center;right:-34px}

/* quote cards (client results) */
#k3 .tq{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;box-shadow:0 6px 18px rgba(10,16,32,.06)}
#k3 .tq .top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
#k3 .tq .av{width:40px;height:40px;border-radius:50%;overflow:hidden;flex:none}
#k3 .tq .av .ph{min-height:40px;border-radius:50%;font-size:8px;padding:2px}
#k3 .tq .nm{font:800 14px var(--head);color:var(--ink)} #k3 .tq .rl{font-size:12px;color:var(--muted)}
#k3 .tq .bub{background:#F5F5F5;border-radius:4px 14px 14px 14px;padding:12px 14px;font-size:14.5px;color:var(--ink);line-height:1.5}
#k3 .tq .st{color:#2AA7A7;letter-spacing:2px;font-size:13px;margin-top:8px}
#k3 .results{display:grid;gap:16px;margin:16px 0}
#k3 .disc-small{font-size:12px;color:var(--muted);font-style:italic}

/* dark system section */
#k3 .sys{background:radial-gradient(900px 420px at 50% 25%,rgba(30,142,142,.30),transparent),linear-gradient(180deg,#0A1020,#07090F);color:#F5F5F5;text-align:center;padding:64px 0}
#k3 .sys .lto{display:inline-block;background:var(--red);color:#fff;font:700 12px var(--head);padding:5px 14px;border-radius:3px}
#k3 .sys h2{font:800 40px/1.2 var(--head);color:#fff;max-width:900px;margin:16px auto 12px}
#k3 .sys h2 u{text-decoration:none;background:linear-gradient(90deg,var(--gold),var(--pink));-webkit-background-clip:text;background-clip:text;color:transparent}
#k3 .sys .intro{max-width:780px;margin:0 auto}
#k3 .callouts{position:relative;max-width:900px;height:360px;margin:30px auto 10px}
#k3 .callouts .center{position:absolute;left:50%;top:10px;transform:translateX(-50%)}
#k3 .callouts .c{position:absolute;font:700 20px/1.15 var(--script);color:#fff;width:200px}
#k3 .callouts .c::after{content:"";position:absolute;top:50%;height:2px;width:60px;background:#fff;opacity:.8}
#k3 .callouts .l{text-align:right} #k3 .callouts .l::after{right:-70px}
#k3 .callouts .r{text-align:left} #k3 .callouts .r::after{left:-70px}
#k3 .gift-h{font:800 26px var(--head);color:#fff;margin:36px 0 22px}
#k3 .gifts{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;max-width:960px;margin:0 auto}
#k3 .gift{background:#fff;border:0;border-radius:10px;padding:18px;position:relative;text-align:center;color:var(--text);box-shadow:0 14px 30px rgba(10,16,32,.3)}
#k3 .gift .rib{position:absolute;top:10px;right:10px;background:var(--green);color:#0A1020;font:800 9px var(--head);padding:3px 8px;border-radius:2px}
#k3 .gift .pimg{width:110px;height:130px;margin:10px auto 14px}
#k3 .gift h4{font:800 15px var(--head);color:var(--ink);margin-bottom:8px}
#k3 .gift p{font-size:12.5px;line-height:1.5;margin-bottom:10px}
#k3 .gift .chip-row{color:var(--ink)}

/* letter parts */
#k3 .meta p{margin-bottom:10px}
#k3 .start{display:inline-block;background:#0A1020;color:#fff;font:800 11px var(--head);padding:5px 16px;border-radius:2px 2px 0 0;letter-spacing:.06em}
#k3 .paper{border:1px solid var(--line);border-radius:0 6px 6px 6px;padding:26px 28px;box-shadow:0 10px 30px rgba(10,16,32,.05)}
#k3 .disclaimer{border:2px solid var(--red);border-radius:6px;padding:16px 18px;margin:18px 0;font-size:14px}
#k3 .disclaimer h5{font:800 14px var(--head);color:var(--ink);margin-bottom:8px}
#k3 .disclaimer h5::before{content:"⚠ ";color:var(--red)}
#k3 .qbox{border:1.5px dashed var(--red);border-radius:4px;padding:9px 14px;font:700 14.5px var(--head);color:var(--ink);margin:14px 0 8px}
#k3 .qbox::before{content:"?";display:inline-flex;width:18px;height:18px;border-radius:50%;background:var(--red);color:#fff;font-size:12px;align-items:center;justify-content:center;margin-right:10px}
#k3 .xlist{border:1.5px solid var(--red);border-radius:6px;padding:6px 16px;margin:16px 0}
#k3 .xlist div{padding:9px 0 9px 28px;position:relative;font-size:14.5px;border-bottom:1px dashed #CBD5E1}
#k3 .xlist div:last-child{border-bottom:0}
#k3 .xlist div::before{content:"✕";position:absolute;left:0;top:9px;width:18px;height:18px;border-radius:50%;background:var(--red);color:#fff;font:900 10px/18px var(--head);text-align:center}
#k3 .xlist b{color:var(--red)}
#k3 .collage{position:relative;height:330px;margin:20px 0}
#k3 .collage > div{position:absolute;border:5px solid #fff;box-shadow:0 8px 20px rgba(10,16,32,.18);border-radius:4px;overflow:hidden}
#k3 .collage .ph,#k3 .collage img{border-radius:0;min-height:0}
#k3 .caption{text-align:center;font-size:13px;background:var(--hl);display:table;margin:0 auto 10px;padding:2px 8px}
#k3 .gsteps{position:relative;margin:22px 0;padding-left:0;counter-reset:st}
#k3 .gsteps div{position:relative;background:#F5F5F5;border:1.5px solid var(--green);border-radius:8px;padding:30px 18px 14px;font-size:14.5px;margin:0 0 30px;counter-increment:st}
#k3 .gsteps div:last-child{margin-bottom:0}
#k3 .gsteps div::before{content:"STEP " counter(st);position:absolute;left:16px;top:-11px;background:var(--green);color:#0A1020;font:800 11px var(--head);letter-spacing:.08em;padding:4px 12px;border-radius:999px}
#k3 .gsteps div + div::after{content:"";position:absolute;left:50%;top:-31px;width:2px;height:30px;background:var(--green)}
#k3 .gsteps b{color:var(--green-d)}
#k3 .blist{display:grid;gap:12px;margin:16px 0}
#k3 .blist div{padding-left:28px;position:relative;font-size:14.5px}
#k3 .blist div::before{content:"✓";position:absolute;left:0;top:2px;width:18px;height:18px;border-radius:3px;background:var(--green);color:#fff;font:900 11px/18px var(--head);text-align:center}
#k3 .blist em{display:block;color:var(--red);font-size:12px;margin-top:2px}
#k3 .daves{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0}
#k3 .dave{border:1px solid var(--line);border-radius:8px;padding:16px;font-size:14.5px}
#k3 .dave h4{font:900 17px var(--head);color:var(--ink);margin-bottom:8px}
#k3 .dave .who{font:800 11px var(--head);letter-spacing:.1em;color:var(--red);text-transform:uppercase}
#k3 .dave.good .who{color:var(--green)}
#k3 .gbox{background:var(--hl);border:2px solid #2AA7A7;border-radius:8px;overflow:hidden;margin:24px 0}
#k3 .gbox .gh{background:var(--red);color:#fff;font:800 18px var(--head);padding:10px 16px}
#k3 .gbox .gb{padding:18px;display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:start}
#k3 .gbox .sealx{width:120px;height:120px;font-size:13px}
#k3 .sig{font:700 46px var(--script);color:var(--blue);margin:6px 0 0}
#k3 .card-inline{max-width:420px;margin:22px auto}

/* sidebar video testimonials */
#k3 .vt-h{background:#0A1020;color:#fff;font:800 13px var(--head);text-transform:uppercase;text-align:center;padding:9px;border-radius:6px 6px 0 0}
#k3 .vts{display:grid;gap:12px;padding-top:12px}
#k3 .vt{position:relative;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:linear-gradient(135deg,#0A1020,#2AA7A7);box-shadow:0 8px 18px rgba(10,16,32,.2)}
#k3 .vt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#k3 .vt .pl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff;font:700 12px/1.3 var(--head);text-align:center;padding:8px}
#k3 .vt .pl i{width:42px;height:30px;border-radius:8px;background:#fff;display:flex;align-items:center;justify-content:center}
#k3 .vt .pl i::after{content:"";border-left:11px solid var(--blue);border-top:7px solid transparent;border-bottom:7px solid transparent;margin-left:3px}
#k3 .vt .nm{position:absolute;left:8px;bottom:8px;background:rgba(10,16,32,.55);color:#fff;font:700 11px var(--head);padding:2px 8px;border-radius:3px}

/* real example breakdown */
#k3 .ex{display:grid;gap:14px;margin:16px 0 20px}
#k3 .exb{border:1px solid var(--line);border-left:4px solid var(--blue);border-radius:8px;padding:14px 16px;box-shadow:0 6px 16px rgba(10,16,32,.05)}
#k3 .exb h5{font:800 15px var(--head);color:var(--ink);margin-bottom:4px}
#k3 .exb p{margin:0;font-size:14.5px}
#k3 .exb.res{border-left-color:var(--green);background:#F5F5F5}
#k3 .eyebrow{font:800 11px var(--head);letter-spacing:.1em;color:var(--blue);text-transform:uppercase;margin-bottom:4px}

/* sidebar FAQ */
#k3 .sfaq-h{background:linear-gradient(90deg,var(--blue-d),var(--blue));color:#fff;font:800 13px var(--head);text-transform:uppercase;text-align:center;padding:9px}
#k3 .sfaq{display:grid;gap:12px;padding:12px 2px;font-size:12.5px;line-height:1.5}
#k3 .sfaq b{display:block;color:var(--red);font-size:13px;margin-bottom:3px}

/* full width blocks */
#k3 .band{padding:64px 0;text-align:center}
#k3 .band.soft{background:var(--soft)}
#k3 .band h2{font:800 28px/1.25 var(--head);color:var(--ink);margin-bottom:26px}
#k3 .gifts.light .gift{border:1px solid var(--line)}
#k3 .bigg{max-width:720px;margin:0 auto;background:var(--cream);border:2px dashed #2AA7A7;border-radius:10px;padding:34px;text-align:left}
#k3 .bigg .sealx{width:130px;height:130px;margin:-90px auto 16px;font-size:14px}
#k3 .bigg h3{font:800 24px var(--head);color:var(--ink);text-align:center;margin-bottom:14px}
#k3 .faqb{max-width:760px;margin:0 auto;display:grid;gap:10px;text-align:left}
#k3 .faqb details{background:linear-gradient(90deg,#0A1020,#1E8E8E);border-radius:4px;color:#fff}
#k3 .faqb summary{list-style:none;cursor:pointer;padding:12px 40px 12px 14px;font:700 14.5px var(--head);position:relative}
#k3 .faqb summary::-webkit-details-marker{display:none}
#k3 .faqb summary::after{content:"⌄";position:absolute;right:16px;top:6px;font-size:20px}
#k3 .faqb details[open] summary::after{content:"⌃";top:12px}
#k3 .faqb details p{background:#fff;color:var(--text);margin:0;padding:14px;border:1px solid var(--line);border-top:0;font-size:14.5px}
#k3 .ft{background:#0A1020;color:#2AA7A7;font-size:12px;padding:30px 0 90px}
#k3 .ft .row{display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap;margin-bottom:16px}
#k3 .ft a{color:#CBD5E1}

/* sticky bottom bar */
#k3 .bar{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0A1020;box-shadow:0 -6px 20px rgba(10,16,32,.3);transform:translateY(110%);transition:transform .3s}
#k3 .bar.on{transform:none}
#k3 .bar .w{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-top:10px;padding-bottom:10px}
#k3 .bar .mini{width:64px;height:44px;flex:none;background:linear-gradient(160deg,#0A1020,var(--mag));border-radius:4px;color:#fff;font:900 8px/1.1 var(--head);display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden}
#k3 .bar .mini img{width:100%;height:100%;object-fit:contain}
#k3 .bar .btn{padding:12px 22px;font-size:15px;background:#fff;color:#0A1020;border-color:#fff;box-shadow:none}
#k3 .bar .pr{background:var(--green)!important}
#k3 .bar .pr{background:var(--red);color:#fff;border-radius:4px;padding:6px 12px;text-align:center}
#k3 .bar .pr b{display:block;color:#fff;font:900 17px var(--head)}
#k3 .bar .pr > span{font-size:11px}
#k3 .bar .left{display:flex;align-items:center;gap:12px}

/* responsive */
@media (max-width:1000px){
  #k3 .hero-grid,#k3 .two{grid-template-columns:1fr}
  #k3 .side > :not(.stick){display:none}
  #k3 .stick{position:static;max-width:420px;margin:0 auto;width:100%}
  #k3 .hero-card{max-width:420px;margin:0 auto;width:100%}
}
@media (max-width:720px){
  #k3 .hero h1{font-size:27px}
  #k3 .sys h2{font-size:27px} #k3 .letter h2{font-size:22px} #k3 .letter h3.red{font-size:19px}
  #k3 .w{padding:0 16px}
  #k3 .paper{padding:18px 16px}
  #k3 .flow{grid-template-columns:1fr;gap:34px}
  #k3 .gifts,#k3 .daves{grid-template-columns:1fr}
  #k3 .callouts{height:auto}
  #k3 .callouts .center{position:static;transform:none;display:flex;justify-content:center;margin-bottom:10px}
  #k3 .callouts .c{position:static;display:inline-block;width:auto;margin:4px 8px;font-size:18px}
  #k3 .callouts .c::after{display:none}
  #k3 .mock.big{transform:scale(1.15);margin-bottom:30px}
  #k3 .collage{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:8px}
  #k3 .collage > div{position:static!important;width:auto!important;height:140px!important}
  #k3 .gbox .gb{grid-template-columns:1fr} #k3 .gbox .sealx{margin:0 auto}
  #k3 .btn{display:block;width:100%;font-size:16px;padding:15px 12px}
  #k3 .bar .btn{display:inline-block;width:auto;font-size:13px;padding:11px 12px}
  #k3 .bar .pr{display:none}
  #k3 .bar .btn .ar{display:none}
  #k3 .help,#k3 .hdr .lft{display:none}
  #k3 .hdr .w{grid-template-columns:1fr;justify-items:center}
  #k3 .script{font-size:18px}
}
</style>

<div id="k3">

<!-- ===== HEADER ===== -->
<div class="hdr"><div class="w"><div class="lft">⚡ Instant access · one payment</div><div class="brand"><i>K</i>Find Your Superpower</div><a class="help" data-mail href="#"><b>Need help?</b> Email us</a></div></div>

<!-- ===== HERO ===== -->
<div class="hero"><div class="w">
  <span class="pill">If your business lives on Amazon, Walmart or any marketplace, you don’t own it. You rent it.</span>
  <h1>How the “<em>Find Your Superpower</em>” Method Helps Marketplace Sellers Stop <em>Renting</em> Their Business and Build One No Platform Can Turn Off…</h1>
  <div class="script">Without buying a single unit of inventory, without listings to protect, and without starting from zero. Just what you already know.</div>
  <p class="sub">Even if you think there’s nothing inside you anyone would pay for, even if you’ve already lost money, and even if you’re still selling today.</p>
  <div class="hero-grid">
    <div>
      <div class="vsl" id="k3-vsl"><div class="play"><i></i>Watch this short video from Karl first</div></div>
      <div class="whatis">
        <h2>What is <em>Find Your Superpower</em>?</h2>
        <p>It’s a short masterclass: <b>15 videos, most of them 2–3 minutes</b>, and a <b>printable workbook</b>. In five simple steps — Look, Listen, Pick, Name and Ask — you find the one thing you already know that people will pay for, and turn it into a coaching, consulting or done-for-you business <b>you own</b>.</p>
      </div>
    </div>
    <div class="hero-card" data-oc></div>
  </div>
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
    <div class="col bad"><span class="tag" style="background:var(--red)">THE OLD WAY</span><h4 style="color:var(--red)">Renting a Platform</h4><div class="s">Buy first and hope it lasts</div>
      <div class="node">Find a product<small>And hope it sells</small></div>
      <div class="node">Buy inventory first<small>Cash tied up before you sell</small></div>
      <div class="node">Build the listings<small>On land someone else owns</small></div>
      <div class="node">Check your account every morning<small>Is it still there?</small></div>
      <div class="node">One policy change or suspension<small>No one to call</small></div>
      <div class="node">Start over somewhere else<small>Moving to Walmart is still renting</small></div>
    </div>
    <div class="col good"><span class="tag" style="background:var(--green)">THE NEW WAY</span><h4 style="color:var(--green)">Owning Your Business</h4><div class="s">Build on what you already know</div>
      <div class="node">Look<small>List your skills, results, gifts and story</small></div>
      <div class="node">Listen<small>3 people tell you what they come to you for</small></div>
      <div class="node">Pick<small>3 filters: people pay, 15 hrs/week, gives you energy</small></div>
      <div class="node">Name<small>Who you help, in one line</small></div>
      <div class="node">Ask<small>Talk to 5 people before you spend a dollar</small></div>
      <div class="node">A business you own<small>No platform can turn you off</small></div>
    </div>
  </div>

  <h2>Here’s What This Means For You &amp; Your Business…</h2>
  <p>Every marketplace business is built on one thing you don’t control: <b>the platform.</b></p>
  <p>You can do everything right — find the product, buy the inventory, build the listings, work hard — and <b>one email can still end it.</b></p>
  <p>That’s why I made <b>Find Your Superpower</b>: to help you find the one thing you already know that people will pay for — as coaching, consulting or a done-for-you service — so you can build a business <b>you own</b>.</p>
  <p>No inventory. No listings to protect. <span class="hl">And you test it with 5 real people before you spend a dollar.</span></p>

  <div class="eyebrow">Check out this real client example</div>
  <h2>How One Post Turned Into Ted’s First Sale</h2>
  <p>This isn’t a hypothetical. Here’s how it looked for one of my coaching clients, in his third week:</p>
  <div class="ex">
    <div class="exb"><h5>1. The Post</h5><p>Ted put out one social post.</p></div>
    <div class="exb"><h5>2. The Call</h5><p>That one post turned into a booked call.</p></div>
    <div class="exb"><h5>3. The Sale</h5><p>The call turned into a sale.</p></div>
    <div class="exb res"><h5>4. The Result</h5><p>Week 3: reached out to 3 people, 1 conversation, 1 offer, <b>1 sale</b>.</p></div>
  </div>
  <p>No inventory. No listings. <span class="hl">One post and one real conversation.</span></p>

  <h2>Here Are A Few Of My Coaching Clients’ Results</h2>
  <div class="results">
    <div class="tq" data-tq="ted"></div>
    <div class="tq" data-tq="trevor"></div>
    <div class="tq" data-tq="yolanda"></div>
  </div>
  <p class="disc-small">Results vary and depend on the work you put in. These are individual experiences, not typical results.</p>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Get instant access for only <span data-price>$27</span> <i class="ar"></i><small>Start finding your one thing today</small></a></div>
</div>

<aside class="side">
  <div><div class="inc-h">Here’s everything included with your order for just <span data-price>$27</span></div>
    <div class="inc">
      <div class="inc-item"><div class="pimg" data-pimg="course" data-t="FIND YOUR SUPERPOWER" data-s="MASTERCLASS"></div><h4>Find Your Superpower Masterclass</h4><p>15 short video lessons (most 2–3 minutes). Watch on your computer or the Kajabi app.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
      <div class="inc-item"><div class="pimg" data-pimg="workbook" data-t="FIND YOUR SUPERPOWER" data-s="WORKBOOK"></div><h4>Find Your Superpower Workbook</h4><p>Printable PDF. One page after each lesson, so you finish with your answer on paper.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
      <div class="inc-item"><div class="pimg" data-pimg="plan" data-t="ONE-LINE OFFER" data-s="+ 5-PERSON TEST"></div><h4>Your One-Line Offer + 5-Person Test Plan</h4><p>Your one thing, who it’s for, how to say it, and a plan to test it with real people.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    </div>
  </div>
  <div><div class="vt-h">Hear it from my clients</div><div class="vts" data-vts></div></div>
  <div class="tq" data-tq="ben"></div>
  <div class="stick" data-oc></div>
</aside>
</div>

<!-- ===== DARK "THE ONLY TRAINING" SECTION ===== -->
<div class="sys"><div class="w">
  <span class="lto">Find Your Superpower · 15 short lessons + printable workbook · <span data-price>$27</span></span>
  <h2>The Only Training <u>You’ll Ever Need</u> To Find The One Thing People Will Pay You For</h2>
  <p class="intro">I put everything I’ve learned in 25+ years of building online businesses — and from coaching thousands of sellers — into five simple steps you can finish at your own pace.</p>
  <div class="callouts">
    <div class="center"><div class="mock big" data-bundle></div></div>
    <div class="c l" style="left:0;top:20px">Look: your skills, results &amp; story</div>
    <div class="c l" style="left:0;top:130px">Listen: what people come to you for</div>
    <div class="c l" style="left:0;top:240px">Pick: one idea through 3 filters</div>
    <div class="c r" style="right:0;top:20px">Name: who you help, in one line</div>
    <div class="c r" style="right:0;top:130px">Ask: 5 real conversations</div>
    <div class="c r" style="right:0;top:240px">Build a business you own</div>
  </div>
  <a class="btn" data-cta href="#">Download now for only <span data-price>$27</span> <i class="ar"></i><small>One payment · instant access</small></a>
  <div class="gift-h">Everything You’re Getting With Your Order For Only <span data-price>$27</span> Today</div>
  <div class="gifts">
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="course" data-t="FIND YOUR SUPERPOWER" data-s="MASTERCLASS"></div><h4>Find Your Superpower Masterclass</h4><p>5 steps, 15 short self-paced video lessons in Kajabi. Most are 2–3 minutes; the longest is about 5.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="workbook" data-t="FIND YOUR SUPERPOWER" data-s="WORKBOOK"></div><h4>Find Your Superpower Workbook</h4><p>A printable PDF with one page per lesson — your list, your 3 filters, your one line and your test plan.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="plan" data-t="ONE-LINE OFFER" data-s="+ 5-PERSON TEST"></div><h4>One-Line Offer + 5-Person Test Plan</h4><p>You walk away knowing your one thing, who it’s for, how to say it, and exactly who to talk to first.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
  </div>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Download now for only <span data-price>$27</span> <i class="ar"></i><small>One payment · instant access</small></a></div>
</div></div>

<!-- ===== PART 2: THE LETTER (TWO COLUMNS) ===== -->
<div class="w two">
<div class="letter">
  <h2 style="text-align:center;font-size:30px">Here’s How I Went From Losing Money On Amazon To Nearly <span style="color:var(--blue)">$50M In Sales</span> — And Then Walked Out For Good</h2>
  <p style="text-align:center">And why I now help sellers on the way <b>out</b>, not the way in. <span class="u">Read the story below.</span></p>
  <span class="start">START READING HERE</span>
  <div class="paper">
    <div class="meta">
      <p><b>Dear fellow seller,</b></p>
      <p>From: the desk of <b>Karl Jacobi</b></p>
      <p><b>Re:</b> How to find the one thing you already know that people will pay for <b>(and why moving from Amazon to Walmart is still renting)</b></p>
    </div>
    <p>If you sell on Amazon, Walmart or any marketplace, you know the feeling. One policy change. One suspension. One email — and the business you built is gone overnight.</p>
    <p>None of this means you did something wrong. You did what you were told.</p>
    <p>But that road works until the day the owner changes the rules.</p>

    <h3 class="red">So Let Me Show You Another Road</h3>
    <div class="disclaimer"><h5>But first, read this disclaimer:</h5>
      <p>Results vary and depend on the work you put in. The client results on this page are individual experiences, not typical results.</p>
      <p style="margin:0"><b>This isn’t passive income and it isn’t get-rich-quick.</b> It’s simple, but it’s not easy. If you won’t talk to real people, this isn’t for you.</p>
    </div>

    <h3 class="red">And I Did It By Getting Out Of The <u>Renting</u> Game Altogether</h3>
    <p>I’ve been building online businesses since 1999. I started my first one at my dining room table while I was still in uniform — 8 years in the U.S. Army, from the infantry to crew chief on Black Hawks — and had my first exit in 2008.</p>
    <p>When I got into Amazon, <b>I lost money and quit.</b> I came back and built it into an eight-figure Amazon brand. Since 1999 I’ve <b>built and sold six businesses</b>, from training courses to that Amazon brand: nearly <b>$50 million in career revenue</b>.</p>
    <p>I’ve coached <b>thousands of sellers</b>, helped lead an <b>80,000-member Amazon seller community</b>, and wrote the Amazon bestseller <i>The Reset Playbook</i>.</p>

    <div class="collage">
      <div style="left:0;top:0;width:44%;height:200px" data-img="karl" data-l="Karl photo"></div>
      <div style="left:30%;top:120px;width:42%;height:190px" data-img="karl2" data-l="Lifestyle photo (family / Sarasota)"></div>
      <div style="right:0;top:20px;width:34%;height:230px" data-img="karl3" data-l="Lifestyle photo"></div>
    </div>
    <p class="caption">Husband, dad of four, based in Sarasota, FL — and working 15 hours a week or less.</p>

    <h3 class="red">Almost Every Amazon Coach Teaches You To Sell <u>More</u> On Amazon. I Help Sellers On The Way <u>Out</u>.</h3>
    <p>Here’s the hard truth I had to learn myself:</p>
    <div class="qbox">Do you check your seller account every morning?</div>
    <p>Then you already know how it feels to rent.</p>
    <div class="qbox">Have you sunk money into inventory you can’t get back?</div>
    <p>Then you know why “buy first, sell later” is a risky road.</p>
    <div class="qbox">Do people already come to you for help with something?</div>
    <p>Then you may already have the thing people will pay for. <span class="hl">You just haven’t named it yet.</span></p>

    <h3 class="red">I Call It “The Renting Cycle”</h3>
    <div class="xlist">
      <div><b>Step 1</b> – Find a product. Hope it sells.</div>
      <div><b>Step 2</b> – Buy the inventory first.</div>
      <div><b>Step 3</b> – Build the listings on someone else’s platform.</div>
      <div><b>Step 4</b> – Check your account every morning.</div>
      <div><b>Step 5</b> – A policy change or suspension hits. No one to call.</div>
      <div><b>Step 6</b> – Move to another platform. Still renting.</div>
      <div><b>Step 7</b> – Start over.</div>
    </div>

    <h3 class="red">Two Kinds Of Sellers Write To Me</h3>
    <div class="daves">
      <div class="dave"><div class="who">Quitter Dave</div><h4>“I walked away.”</h4><p style="margin:0">He ran out of cash, got tired or lost money. He feels like he failed, and he’s afraid to lose money again. He tells me, “There’s nothing inside me anyone would pay for.” <b>He’s wrong.</b></p></div>
      <div class="dave"><div class="who">Scaler Dave</div><h4>“I made it work, but I don’t sleep.”</h4><p style="margin:0">Six or seven figures in sales — but he checks his account every morning. One suspension could wipe it out. “It isn’t really my business,” he says. <b>He’s right.</b></p></div>
    </div>
    <p>Both are capable people on the wrong road. <b>What you already know is worth paying for</b> — as coaching, consulting or a done-for-you service you own.</p>

    <h3 class="red">Here’s The Exact <u>5-Step System</u> Revealed In Find Your Superpower</h3>
    <div class="gsteps">
      <div><b>Step 1 – Look.</b> You get a long list of what you bring: your work, your results, your gifts and your story. It’s on paper now, so you can’t talk yourself out of it.</div>
      <div><b>Step 2 – Listen.</b> Three people who know you tell you what they always come to you for. When their answers match your list, that’s your superpower showing up.</div>
      <div><b>Step 3 – Pick.</b> Your idea makes it through 3 filters: people already pay to fix that problem, it fits in 15 hours a week, and it gives you energy.</div>
      <div><b>Step 4 – Name.</b> You know who you help and what you help them do. It fits in one line, and it sounds like you.</div>
      <div><b>Step 5 – Ask.</b> You ask 5 people about the problem you want to fix. Now you can stop guessing, because you’re hearing it in their own words.</div>
    </div>
    <p class="u">These are the 5 steps to finding your superpower.</p>

    <h3 class="red">Here’s What Else You’ll Find Inside The Masterclass</h3>
    <div class="blist">
      <div>Why being on someone else’s platform is <b>renting, not owning</b> — and why moving to Walmart is still renting<em>Explained inside the masterclass</em></div>
      <div>How to make a <b>long list of what you bring</b> so you can’t talk yourself out of it<em>Explained inside the masterclass</em></div>
      <div>The <b>3 people to ask</b> and what to listen for in their answers<em>Explained inside the masterclass</em></div>
      <div>The <b>3 filters</b> to pick an idea that pays, fits in 15 hours a week and gives you energy<em>Explained inside the masterclass</em></div>
      <div>How to say <b>who you help in one line</b>, in words that sound like you<em>Explained inside the masterclass</em></div>
      <div>How to <b>test it with 5 real people</b> before you spend a dollar<em>Explained inside the masterclass</em></div>
      <div>A <b>printable workbook page</b> after every lesson, so you finish with your answer on paper<em>Included with your order</em></div>
    </div>

    <h3 class="red">So Why Only <span data-price>$27</span>?</h3>
    <p>[NEED FROM CLIENT: Karl’s reason for the $27 price, in his own words. Keep it honest — no fake scarcity or “this won’t last long”.]</p>

    <div class="gbox"><div class="gh">Karl’s Guarantee</div><div class="gb"><div class="sealx" data-seal>KARL’S<br>GUARANTEE</div><div><p>[NEED FROM CLIENT: exact refund / guarantee terms.]</p><p style="margin:0">Leave this box out if Karl doesn’t offer a guarantee.</p></div></div></div>

    <p>And since you’ve read this far, I’ll assume you’re ready to start…</p>
    <div class="card-inline" data-oc></div>

    <p>I’ll see you inside the masterclass.</p>
    <p>To owning, not renting,</p>
    <div class="sig">Karl Jacobi</div>
    <p class="disc-small" style="font-style:normal">Founder · Find Your Superpower</p>
    <p><b>P.S.</b> If you skimmed down here: Find Your Superpower is 15 short lessons and a printable workbook that help you find the one thing you already know that people will pay for. It’s <b data-price>$27</b>, one payment.</p>
    <p style="margin:0"><b>P.P.S.</b> The workbook is printable. You’ll finish with your answer on paper, not just ideas in your head.</p>
  </div>
</div>

<aside class="side">
  <div class="tq" data-tq="trevor"></div>
  <div class="tq" data-tq="yolanda"></div>
  <div><div class="sfaq-h">Frequently asked questions</div>
    <div class="sfaq">
      <div><b>Who is this for?</b>Marketplace sellers — current or former — who want to own, not rent, and build on what they already know.</div>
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
  <h2>Everything You’re Getting With Your Order For Only <span data-price>$27</span> Today</h2>
  <div class="gifts light">
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="course" data-t="FIND YOUR SUPERPOWER" data-s="MASTERCLASS"></div><h4>Find Your Superpower Masterclass</h4><p>15 short self-paced video lessons. Computer or Kajabi app.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="workbook" data-t="FIND YOUR SUPERPOWER" data-s="WORKBOOK"></div><h4>Find Your Superpower Workbook</h4><p>Printable PDF — one page after each lesson.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
    <div class="gift"><span class="rib">INCLUDED</span><div class="pimg" data-pimg="plan" data-t="ONE-LINE OFFER" data-s="+ 5-PERSON TEST"></div><h4>One-Line Offer + 5-Person Test Plan</h4><p>Your one thing, who it’s for, and who to talk to first.</p><div class="chip-row"><span>✔ INSTANT ACCESS</span><em>INCLUDED</em></div></div>
  </div>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Download now for only <span data-price>$27</span> <i class="ar"></i><small>One payment · instant access</small></a></div>
</div></div>

<!-- ===== GUARANTEE (FULL WIDTH) ===== -->
<div class="band" style="padding-top:100px"><div class="w">
  <div class="bigg">
    <div class="sealx" data-seal>KARL’S<br>GUARANTEE</div>
    <h3>Your Purchase Is Backed By Karl’s Guarantee</h3>
    <p>[NEED FROM CLIENT: confirm refund / guarantee terms before this goes live.]</p>
    <p style="margin:0">I know what it’s like to lose money on something that didn’t work. This is <span data-price>$27</span>, one payment, no inventory — and you’ll know your one thing by the end.</p>
  </div>
  <div class="btn-wrap"><a class="btn" data-cta href="#">Download now for only <span data-price>$27</span> <i class="ar"></i><small>One payment · instant access</small></a></div>
</div></div>

<!-- ===== FAQ ===== -->
<div class="band soft"><div class="w">
  <h2>Frequently Asked Questions</h2>
  <div class="faqb">
    <details><summary>Who is this for?</summary><p>Marketplace sellers — on Amazon, Walmart or any platform, current or former — who want to own, not rent, and are ready for simple, not easy. It’s not for you if you want passive income or a get-rich-quick plan.</p></details>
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
  <div class="btn-wrap"><a class="btn" data-cta href="#">Download now for only <span data-price>$27</span> <i class="ar"></i><small>One payment · instant access</small></a></div>
</div></div>

<!-- ===== FOOTER ===== -->
<div class="ft"><div class="w">
  <div class="row"><div><b style="color:#fff">KARL JACOBI</b><br>© 2026 Karl Jacobi. All rights reserved.<br><a href="#" data-link="PRIVACY_URL">Privacy Policy</a> | <a href="#" data-link="TERMS_URL">Terms of Service</a> | <a href="#" data-link="DISCLAIMER_URL">Earnings Disclaimer</a> | <a href="#" data-link="CONTACT_URL">Contact</a></div>
  <div style="max-width:520px">This site is not part of the Facebook website or Facebook Inc. Additionally, this site is not endorsed by Facebook in any way. Amazon, Walmart and other marketplace names are used for description only; this site is not affiliated with or endorsed by them.</div></div>
  <p style="margin:0">Results vary and depend on the work you put in. Client results shown are individual experiences, not typical results. Nothing on this page is a promise or guarantee of earnings.</p>
</div></div>

<!-- ===== STICKY BOTTOM BAR ===== -->
<div class="bar" id="k3-bar"><div class="w">
  <div class="left"><div class="mini" data-mini>FIND YOUR<br>SUPERPOWER</div><a class="btn" data-cta href="#">Download the masterclass now <i class="ar"></i></a></div>
  <div class="pr"><b>Only <span data-price>$27</span> Today</b><span>One payment. Instant access.</span></div>
</div></div>

<!-- ===== ORDER CARD TEMPLATE (edit once – copied into every order-card spot) ===== -->
<template id="k3-oc">
  <div class="oc"><div class="oc-h">Now available for instant access</div><div class="oc-b">
    <div class="mock" data-bundle></div>
    <div class="price">ONLY <span data-price>$27</span> TODAY</div>
    <div class="once">One payment · no monthly fees</div>
    <div class="desc">Get Find Your Superpower: 15 short lessons + the printable workbook. Watch on your computer or the Kajabi app.</div>
    <div class="now">✔ Now available for instant access</div>
    <div class="lead" data-lead><div class="step">Step 1: Where should we send your access?</div>
      <input type="text" data-fn placeholder="Your first name..." autocomplete="given-name">
      <input type="email" data-em placeholder="Your best email address..." autocomplete="email">
      <input type="tel" data-ph placeholder="Mobile number (optional)..." autocomplete="tel">
      <label class="ok"><input type="checkbox" data-ok> <span>Yes, text me (SMS or WhatsApp) my access details and call reminders from Karl Jacobi. Optional. Msg &amp; data rates may apply. Reply STOP to opt out.</span></label>
      <div class="msg" data-msg></div></div>
    <a class="btn" data-cta data-go href="#"><span data-gol>Get instant access</span> <i class="ar"></i><small>Find your one thing today</small></a>
    <div class="cards"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>DISCOVER</span><span>PAYPAL</span></div>
    <div class="secure">🔒 Secure checkout</div>
    <div class="g-mini"><div class="sealx" data-seal>GUAR-<br>ANTEE</div><div>Karl’s guarantee — [NEED FROM CLIENT: terms]</div></div>
  </div></div>
</template>

</div>

<script>
(function(){
  var S=window.KJ3||{},I=S.IMAGES||{},R=document.getElementById('k3');if(!R)return;
  if(I.logo)R.querySelectorAll('.hdr .brand').forEach(function(b){b.innerHTML='<img src="'+String(I.logo).replace(/"/g,'&quot;')+'" alt="Karl Jacobi" style="height:26px;width:auto">';});
  var TQ={ /* testimonials – edit text here */
    ted:{n:"Ted Harton",r:"Coaching client · weekly check-in",q:"Week 3 for me. I got a sale, it came from a social media post, then booked a call."},
    trevor:{n:"Trevor",r:"Coaching client · Wins & Receipts post",q:"I just signed my existing client to an AI visibility program for his law business. It was a nice startup fee and his retainer went up 200%."},
    yolanda:{n:"Yolanda",r:"Coaching client · text to Karl",q:"Long story short, I landed my first client! $1,000 a month for my post divorce coaching. All I can say is wow, and thank you!!"},
    ben:{n:"Ben Newman",r:"2x Wall Street Journal bestselling author · USA Today Top 5 Mindset & Performance Coach",q:"Get ready to be challenged and empowered to attack the next level of your success."}
  };
  function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
  function pic(k,l){return I[k]?'<img class="im" src="'+e(I[k])+'" alt="'+e(l)+'">':'<div class="ph">'+e(l)+'</div>';}
  function bundle(){return I.bundle?'<img src="'+e(I.bundle)+'" alt="Find Your Superpower" style="width:100%;height:100%;object-fit:contain">':
    '<div class="lap"><b>FIND YOUR<br>SUPERPOWER</b><i>MASTERCLASS</i></div><div class="base"></div><div class="bk"><div><b>FIND YOUR SUPERPOWER</b><span></span></div><em>WORKBOOK</em></div><div class="ph1"></div>';}
  var VT=S.VIDEO_TESTIMONIALS||[];
  R.querySelectorAll('[data-vts]').forEach(function(box){box.innerHTML=VT.map(function(v){return '<div class="vt">'+(v.embed?'<iframe src="'+e(v.embed)+'" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>':'<div class="pl"><i></i>Video testimonial – '+e(v.name)+'<br>[NEED FROM CLIENT]</div><span class="nm">'+e(v.name)+'</span>')+'</div>';}).join('');});
  var tpl=document.getElementById('k3-oc');
  R.querySelectorAll('[data-oc]').forEach(function(el){el.appendChild(tpl.content.cloneNode(true));});
  R.querySelectorAll('[data-bundle]').forEach(function(el){el.innerHTML=bundle();});
  R.querySelectorAll('[data-pimg]').forEach(function(el){var k=el.getAttribute('data-pimg');el.innerHTML=I[k]?'<img src="'+e(I[k])+'" alt="" style="width:100%;height:100%;object-fit:contain">':'<div class="pbox"><b>'+e(el.getAttribute('data-t'))+'</b><i>'+e(el.getAttribute('data-s'))+'</i></div>';});
  R.querySelectorAll('[data-img]').forEach(function(el){el.innerHTML=pic(el.getAttribute('data-img'),el.getAttribute('data-l')||'');});
  R.querySelectorAll('[data-tq]').forEach(function(el){var k=el.getAttribute('data-tq'),d=TQ[k];if(!d)return;
    el.innerHTML='<div class="top"><div class="av">'+pic(k,'Photo')+'</div><div><div class="nm">'+e(d.n)+'</div><div class="rl">'+e(d.r)+'</div></div></div><div class="bub">“'+e(d.q)+'”</div><div class="st">★★★★★</div>';});
  if(I.seal)R.querySelectorAll('[data-seal]').forEach(function(el){el.style.background='none';el.style.boxShadow='none';el.innerHTML='<img src="'+e(I.seal)+'" alt="Guarantee">';});
  if(I.bundle)R.querySelectorAll('[data-mini]').forEach(function(el){el.innerHTML='<img src="'+e(I.bundle)+'" alt="">';});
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
  var bar=document.getElementById('k3-bar'),first=R.querySelector('.hero-card .btn');
  function sc(){bar.classList.toggle('on',first.getBoundingClientRect().bottom<0);}
  window.addEventListener('scroll',sc,{passive:true});sc();
})();
</script>
```
