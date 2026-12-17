"""Builds the Phase 1 pack (reference funnels + content + wireframe + needs) as one HTML file for PDF export."""
import html, re, pathlib, markdown

ROOT = pathlib.Path(__file__).resolve().parent
DRAFT = (ROOT.parent / "02-content-draft.md").read_text()

AL = "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&q="
FUNNELS = [
    dict(k="joy", n="Consulting Fast Track", who="JoyBrand (Laura Meyer)", price="$27",
         url="https://getfractionalfreedom.com/fast", ads=AL + "%22JoyBrand%22&search_type=keyword_exact_phrase",
         since="7 Oct 2026", count="~51", pick="Top pick: structure and audience",
         offer="Turn your expertise into a consulting business. Aimed at experienced professionals around 40 and up who are \"tired of overworking and under-earning\".",
         borrow=["Speaks to experienced people who already have expertise, not beginners. This is the closest audience to Karl's buyers.",
                 "A numbered grid of what you get (1–6, each with a mockup) right under the headline",
                 "Practical \"templates and tools\" framing that makes a $27 product feel complete",
                 "A strong earnings disclaimer in the footer",
                 "A money-back guarantee next to the checkout button"],
         avoid=["The \"ON SALE FOR A LIMITED TIME!\" banner and the \"limited time bonus\" line",
                "\"$ value\" next to every item (an inflated value stack)",
                "Media logos (Fox, Forbes, Inc and others). Karl has none to show, so we won't copy this."]),
    dict(k="luisa", n="Impossible to Ignore", who="Luisa Zhou", price="$27",
         url="https://learn.luisazhou.com/impossible-to-ignore", ads=AL + "%22Luisa%20Zhou%22&search_type=keyword_exact_phrase",
         since="20 Oct 2026", count="~16", pick="Top pick: tone",
         offer="A $27 audio masterclass + action guides on making potential clients want your content.",
         borrow=["Calm, specific copy: no crossed-out price, no timer, no income claims",
                 "The price inside the button: \"Get Impossible to Ignore for $27\"",
                 "An honest origin story (\"for six years I rarely cracked 1,000 views\")",
                 "Benefit bullets, each with a short \"why it matters\" paragraph",
                 "A transparent note on how testimonials were collected, and a short page with the button repeated"],
         avoid=["No video and little about the founder. Karl's VSL and seller story should lead instead.",
                "The topic is content creation, which Karl's buyers dislike. We borrow the format only."]),
    dict(k="rapid", n="Rapid Ascension System", who="Miles Stutz", price="$17",
         url="https://rapidascension.freeclientsystem.com/lander", ads=AL + "rapidascension&search_type=keyword_unordered",
         since="31 Jul 2026", count="~120", pick="The biggest advertiser in this lane",
         offer="Turn your expertise into a $17 product that upgrades buyers into a high-ticket program. Sold as a stack of AI kits and templates.",
         borrow=["A buy card inside the hero (price, button and contents next to the main visual)",
                 "A button after every major section",
                 "A long FAQ that answers objections one by one"],
         avoid=["Income and volume claims (\"$1.65M system… 50–100 customers per day\")",
                "Crossed-out \"$147 → $17\", \"88% OFF\" and \"only a few days left\"",
                "A neon \"tech launch\" look, which is wrong for a 35–60 audience"]),
    dict(k="dirty", n="The Funnel Ritual", who="Sam Garcia (Dirty Alchemy)", price="$27",
         url="https://learn.thedirtyalchemy.com/funnel-ritual", ads=AL + "thedirtyalchemy&search_type=keyword_unordered",
         since="5 May 2026", count="~73", pick="Longest-running ads in this set",
         offer="A $27 video training for spiritual business owners on building a funnel \"that feels good\".",
         borrow=["An \"anti-hype\" list: \"No manipulation · No scarcity countdowns · No complicated tech\"",
                 "Myth vs fact blocks, which fit our \"renting vs owning\" section",
                 "An optional add-on on the checkout page"],
         avoid=["A crossed-out \"$138 → $27\" price on desktop",
                "\"Someone just purchased\" pop-ups, which feel like pressure to a skeptical buyer",
                "\"Passive income\" and \"autopilot\" claims, plus revenue and ad-return screenshots",
                "Spiritual and lifestyle imagery"]),
    dict(k="four", n="The 4-Hour Book Bundle", who="D Arlando Fortune", price="$5",
         url="https://fourhourbook.com/letter", ads=AL + "fourhourbook&search_type=keyword_unordered",
         since="5 Sep 2026", count="~10", pick="Best guarantee placement",
         offer="An ebook + audiobook bundle on writing a signature book that brings in buyers.",
         borrow=["The guarantee printed directly under the first button",
                 "\"No countdown clock. No fake urgency. Only you know if you're ready.\"",
                 "A \"Here's what you'll get\" box beside the product in the hero"],
         avoid=["A checkout that appears to pre-tick a $27 add-on (the total shows $32 before you choose anything)",
                "A big \"total real-world value\" stack",
                "A results claim in the headline (\"3–5 qualified buyers every single day\")"]),
]

def esc(s): return html.escape(s)

def funnel_page(i, f):
    li = lambda xs: "".join(f"<li>{esc(x)}</li>" for x in xs)
    return f"""
<section class="page funnel">
  <div class="kicker">Reference {i} · {esc(f['pick'])}</div>
  <h2>{esc(f['n'])} <span class="muted">– {esc(f['who'])}</span></h2>
  <table class="facts">
    <tr><th>Live funnel</th><td><a href="{f['url']}">{esc(f['url'])}</a></td></tr>
    <tr><th>Meta Ad Library</th><td><a href="{esc(f['ads'])}">View active ads</a> · running since {f['since']} · {f['count']} active ads</td></tr>
    <tr><th>Offer and price</th><td><b>{f['price']}</b> · {esc(f['offer'])}</td></tr>
  </table>
  <div class="shots">
    <figure class="d"><img src="img/{f['k']}_d.jpg"><figcaption>Desktop, first screen</figcaption></figure>
    <figure class="m"><img src="img/{f['k']}_m.jpg"><figcaption>Mobile (iPhone 12 Pro)</figcaption></figure>
  </div>
  <div class="cols">
    <div class="good"><h3>✔ What we'll borrow</h3><ul>{li(f['borrow'])}</ul></div>
    <div class="bad"><h3>✖ What we'll avoid</h3><ul>{li(f['avoid'])}</ul></div>
  </div>
</section>"""

# split content draft: body vs. master "need from client" list
body, needs = DRAFT.split("## Master list: what we need from the client")
body = body.split("---", 1)[1]  # drop internal header block
def fixlists(t):
    out = []
    for line in t.split("\n"):
        is_item = bool(re.match(r"\s*([-*]|\d+[.)]|\d+b\.)\s", line))
        if is_item and out and out[-1].strip() and not re.match(r"\s*([-*]|\d+[.)]|\d+b\.)\s", out[-1]):
            out.append("")
        out.append(line)
    return "\n".join(out)
md = lambda t: markdown.markdown(fixlists(t), extensions=["tables"])
body_html = md(body).replace("[NEED FROM CLIENT", '<mark>[NEED FROM CLIENT').replace("[KEEP", '<mark class="keep">[KEEP')
body_html = re.sub(r"(<mark[^>]*>\[[^\]]*\])", r"\1</mark>", body_html)
needs_html = md(needs)

rows = "".join(
    f"<tr><td>{i}</td><td><b>{esc(f['n'])}</b><br><span class=muted>{esc(f['who'])}</span></td><td>{f['price']}</td>"
    f"<td>{f['since']}</td><td>{f['count']}</td><td><a href=\"{f['url']}\">Open funnel</a><br><a href=\"{esc(f['ads'])}\">Ad Library</a></td></tr>"
    for i, f in enumerate(FUNNELS, 1))

wf_d = "".join(f'<section class="page wf"><div class="kicker">Wireframe · Desktop ({n+1}/5)</div><img src="img/wf_d_{n}.jpg"></section>' for n in range(5))
wf_m = "".join(f'<img src="img/wf_m_{n}.jpg">' for n in range(7))

HTML = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>Find Your Superpower Funnel – Phase 1</title>
<style>
@page {{ size: A4; margin: 14mm 13mm; }}
* {{ box-sizing:border-box }}
body {{ font-family: 'Helvetica Neue', Arial, sans-serif; color:#1d2430; font-size:10.5pt; line-height:1.45; margin:0 }}
a {{ color:#0b6e69 }}
.page {{ page-break-after: always; }}
h1 {{ font-size:30pt; line-height:1.1; margin:0 0 10px }} h2 {{ font-size:17pt; margin:4px 0 10px }} h3 {{ font-size:11.5pt; margin:8px 0 6px }}
.muted {{ color:#6b7280; font-weight:400 }}
.kicker {{ font-size:8.5pt; letter-spacing:.12em; text-transform:uppercase; color:#0b6e69; font-weight:700 }}
.cover {{ height:265mm; display:flex; flex-direction:column; justify-content:center; padding:0 6mm; background:linear-gradient(160deg,#0f2b2a,#14403d); color:#fff; margin:-14mm -13mm; padding:30mm 22mm }}
.cover .kicker {{ color:#7fd8cf }} .cover p {{ font-size:12pt; color:#d5ece9; max-width:150mm }}
.toc {{ margin-top:26px; font-size:11.5pt }} .toc div {{ padding:7px 0; border-bottom:1px solid rgba(255,255,255,.2) }}
table {{ border-collapse:collapse; width:100% }} th,td {{ border:1px solid #d9dee5; padding:6px 8px; text-align:left; vertical-align:top; font-size:9.5pt }}
th {{ background:#f1f5f4 }}
.facts th {{ width:32mm }}
.shots {{ display:flex; gap:10px; margin:12px 0; align-items:flex-start }}
.shots figure {{ margin:0 }} .shots .d {{ flex:3 }} .shots .m {{ flex:1 }}
.shots img {{ width:100%; border:1px solid #d9dee5; border-radius:4px; display:block }}
.shots .m img {{ max-height:118mm; object-fit:cover; object-position:top }}
figcaption {{ font-size:8pt; color:#6b7280; margin-top:3px }}
.cols {{ display:flex; gap:12px }} .cols > div {{ flex:1; border-radius:6px; padding:8px 12px }}
.good {{ background:#eef8f4; border:1px solid #bfe3d4 }} .bad {{ background:#fdf1f0; border:1px solid #f1c9c4 }}
ul {{ margin:4px 0; padding-left:18px }} li {{ margin:3px 0 }}
.callout {{ background:#f1f5f4; border-left:4px solid #0b6e69; padding:10px 14px; margin:12px 0 }}
.content h2 {{ font-size:14pt; margin-top:22px; padding-top:8px; border-top:2px solid #e5e7eb; page-break-after:avoid }}
.content h3 {{ page-break-after:avoid }} .content table {{ margin:8px 0 }}
.content blockquote {{ margin:8px 0; padding:6px 12px; border-left:3px solid #cbd5e1; color:#374151 }}
mark {{ background:#fff1c2; padding:0 2px }} mark.keep {{ background:#dff3ee }}
.wf img {{ width:100%; border:1px solid #d9dee5; margin-top:6px }}
.mob {{ display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-top:8px }} .mob img {{ width:100%; border:1px solid #d9dee5 }}
.picks {{ display:flex; gap:12px }} .picks > div {{ flex:1; border:2px solid #0b6e69; border-radius:8px; padding:10px 14px }}
</style></head><body>

<section class="page cover">
  <div class="kicker">Phase 1 · Design direction, content and wireframe</div>
  <h1>Find Your Superpower Masterclass<br>Sales Funnel</h1>
  <p>Karl Jacobi · successwithkarl.com · Prepared 17 December 2026</p>
  <div class="toc">
    <div>1 · Market research: 5 live funnels that are performing right now</div>
    <div>2 · Recommended design direction</div>
    <div>3 · Full page content, section by section</div>
    <div>4 · Wireframe: desktop and mobile</div>
    <div>5 · What we need from you</div>
  </div>
</section>

<section class="page">
  <div class="kicker">1 · Market research</div>
  <h2>5 low-ticket funnels running Meta ads right now</h2>
  <p>We searched the Meta Ad Library (United States, active ads only) using 10 keywords, including "$27 masterclass", "$27 workshop", "coaching business workshop", "turn your expertise into", "leave Amazon" and "Amazon sellers coaching". We kept only long-form paid funnels ($5–$27) that sell "turn your expertise into a business" and are actively advertising. Free webinars, high-ticket events and unrelated niches were removed.</p>
  <table><tr><th>#</th><th>Funnel</th><th>Price</th><th>Ads running since</th><th>Active ads*</th><th>Links</th></tr>{rows}</table>
  <p class="muted" style="font-size:8.5pt">*Approximate counts from the Meta Ad Library, including every version of an ad. Funnels that keep ads running for months, in many versions, are almost always profitable, because advertisers stop paying for ads that lose money.</p>
  <div class="callout"><b>Key finding:</b> none of the 10 searches returned a live funnel aimed at Amazon or marketplace sellers. The "leave the platform, build on what you know" message is <b>uncontested on Meta right now</b>. That's the opening for Karl's funnel.</div>
  <h3>Your current page, for comparison</h3>
  <div class="shots"><figure class="d"><img src="img/karl_d.jpg"><figcaption>go.successwithkarl.com/superpower: desktop</figcaption></figure><figure class="m"><img src="img/karl_m.jpg"><figcaption>Mobile</figcaption></figure></div>
</section>

{''.join(funnel_page(i, f) for i, f in enumerate(FUNNELS, 1))}

<section class="page">
  <div class="kicker">2 · Recommended design direction</div>
  <h2>Our top picks, and how we'll combine them</h2>
  <div class="picks">
    <div><h3>1 · JoyBrand: structure and audience</h3>Sells one consulting offer to experienced people aged 40 and up who already have expertise. We'll follow its section flow, numbered "what you get" grid, practical templates framing and clear earnings disclaimer. We'll leave out its sale banner and inflated value stack.</div>
    <div><h3>2 · Luisa Zhou: tone</h3>Calm, specific and honest: no crossed-out price, no timer, no income claims, and the price shown in the button. This is the right voice for a capable seller who has been sold hype before.</div>
  </div>
  <h3 style="margin-top:16px">The combined direction for Karl's page</h3>
  <ul>
    <li><b>Hero:</b> a seller-specific headline + Karl's VSL + "$27 · one payment" + one clear button (a buy card next to the video on desktop, like Rapid Ascension)</li>
    <li><b>Voice:</b> Luisa Zhou's calm tone. Lead with peace, then the risk of renting a platform, then freedom.</li>
    <li><b>Structure:</b> JoyBrand's flow, with a numbered grid for the 5 steps and the workbook</li>
    <li><b>Trust:</b> a "No hype" list (Dirty Alchemy), testimonials with the "Results vary" disclaimer directly under them, and a guarantee under the button <i>if you decide to offer one</i> (4-Hour Book)</li>
    <li><b>Mobile:</b> a sticky "Count me in – $27" bar, because cold Meta traffic is mostly mobile</li>
    <li><b>Visual style:</b> clean, warm and grown-up (white and off-white, one deep accent colour, real photos of Karl). No neon "tech" look, countdowns or purchase pop-ups.</li>
  </ul>
  <h3>Where the current page can improve</h3>
  <ul>
    <li>It speaks to 9-to-5 workers, retirees and business owners. The words "Amazon", "account suspension" and "own it, don't rent it" never appear.</li>
    <li>The crossed-out "$197" conflicts with your "no discounts" direction. Luisa Zhou's page shows a plain $27 selling well.</li>
    <li>Three of the five winners show a money-back guarantee near the button. The current page shows none. Whether to add one is your call.</li>
    <li>There's no sticky button on mobile.</li>
  </ul>
</section>

<section class="page content">
  <div class="kicker">3 · Full page content</div>
  <h2 style="border:none;margin-top:4px">Section-by-section copy</h2>
  <p class="muted">Highlighted <mark>[NEED FROM CLIENT]</mark> items are what we need from you. <mark class="keep">[KEEP]</mark> marks existing assets we're reusing. Every fact comes from your onboarding form and current page. Nothing is invented.</p>
  {body_html}
</section>

{wf_d}
<section class="page">
  <div class="kicker">4 · Wireframe · Mobile</div>
  <p class="muted">Same section order as the content. Read left to right, top to bottom.</p>
  <div class="mob">{wf_m}<div><img src="img/wf_sticky.jpg"><p style="font-size:8.5pt"><b>Sticky CTA:</b> appears after the hero scrolls away, fixed to the bottom of the screen.</p></div></div>
</section>

<section class="content">
  <div class="kicker">5 · What we need from you</div>
  <h2 style="border:none;margin-top:4px">To finish the build</h2>
  {needs_html}
  <div class="callout">Once these are in, we move to Phase 2: the high-fidelity design in this direction, then the GoHighLevel build, with all buttons going to your Kajabi checkout.</div>
</section>
</body></html>"""

(ROOT / "phase1-pack.html").write_text(HTML)
print("ok")
