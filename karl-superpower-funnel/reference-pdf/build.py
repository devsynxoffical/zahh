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
    return f"""
<div class="funnel">
  <h3>{i}. {esc(f['n'])} – {esc(f['who'])}</h3>
  <table class="facts">
    <tr><th>Live funnel</th><td><a href="{f['url']}">{esc(f['url'])}</a></td></tr>
    <tr><th>Meta Ad Library</th><td><a href="{esc(f['ads'])}">View active ads</a></td></tr>
    <tr><th>Ads running since</th><td>{f['since']}</td></tr>
    <tr><th>Active ads (approx.)</th><td>{f['count']}</td></tr>
    <tr><th>Price</th><td>{f['price']}</td></tr>
    <tr><th>Offer</th><td>{esc(f['offer'])}</td></tr>
  </table>
</div>"""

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
body_html = md(body).replace("[NEED FROM CLIENT", '<mark>[NEED FROM CLIENT').replace("[KEEP", '<mark>[KEEP')
body_html = re.sub(r"(<mark[^>]*>\[[^\]]*\])", r"\1</mark>", body_html)
needs_html = md(needs)

rows = "".join(
    f"<tr><td>{i}</td><td><b>{esc(f['n'])}</b><br>{esc(f['who'])}</td><td>{f['price']}</td>"
    f"<td>{f['since']}</td><td>{f['count']}</td><td><a href=\"{f['url']}\">Funnel</a><br><a href=\"{esc(f['ads'])}\">Ad Library</a></td></tr>"
    for i, f in enumerate(FUNNELS, 1))

wf_d = "".join(f'<section class="page wf">{"<h1>3. Wireframe – Desktop</h1>" if n == 0 else ""}<img src="img/wf_d_{n}.jpg"></section>' for n in range(5))
wf_m = "".join(f'<img src="img/wf_m_{n}.jpg">' for n in range(7))

HTML = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>Find Your Superpower Funnel – Phase 1</title>
<style>
@page {{ size: A4; margin: 16mm 15mm; }}
* {{ box-sizing:border-box; color:#000 !important; background:#fff }}
body {{ font-family: "Times New Roman", "Liberation Serif", Times, serif; font-size:11.5pt; line-height:1.4; margin:0 }}
a {{ text-decoration:underline }}
h1 {{ font-size:20pt; font-weight:bold; margin:0 0 6px }}
h2 {{ font-size:15pt; font-weight:bold; margin:20px 0 8px; page-break-after:avoid }}
h3 {{ font-size:12.5pt; font-weight:bold; margin:16px 0 6px; page-break-after:avoid }}
h4,strong,b,th {{ font-weight:bold }}
.page {{ page-break-after: always; }}
table {{ border-collapse:collapse; width:100%; margin:6px 0 }}
th,td {{ border:1px solid #000; padding:5px 7px; text-align:left; vertical-align:top; font-size:10.5pt }}
.facts th {{ width:42mm }}
.funnel {{ page-break-inside:avoid }}
ul,ol {{ margin:4px 0; padding-left:20px }} li {{ margin:2px 0 }}
blockquote {{ margin:8px 0; padding:4px 12px; border-left:2px solid #000; font-style:italic }}
hr {{ border:none; border-top:1px solid #000 }}
mark {{ background:none; font-weight:bold }}
.content h2 {{ border-top:1px solid #000; padding-top:10px }}
.wf img {{ width:100%; border:1px solid #000; margin-top:6px }}
.mob {{ display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-top:8px }} .mob img {{ width:100%; border:1px solid #000 }}
.note {{ font-size:10pt }}
</style></head><body>

<section class="page">
  <h1>1. Live Funnel References and Meta Ads Details</h1>
  <p>Karl Jacobi – Find Your Superpower Masterclass ($27). Research date: 17 December 2026.</p>
  <p><b>Method:</b> Meta Ad Library, United States, active ads only. Keywords searched: "$27 masterclass", "$27 workshop", "$7 workshop", "$47 workshop", "coaching business workshop", "turn your expertise into", "consulting business masterclass", "leave Amazon", "Amazon sellers coaching", "FBA sellers business". Only long-form, low-ticket funnels ($5–$27) selling "turn your expertise into a business" with active ads were kept.</p>
  <h2>Summary</h2>
  <table><tr><th>#</th><th>Funnel</th><th>Price</th><th>Ads running since</th><th>Active ads*</th><th>Links</th></tr>{rows}</table>
  <p class="note">*Approximate counts from the Meta Ad Library, including every version of an ad.</p>
  <p><b>Key finding:</b> none of the 10 searches returned a live funnel aimed at Amazon or marketplace sellers.</p>
  <h2>Funnel Details</h2>
  {''.join(funnel_page(i, f) for i, f in enumerate(FUNNELS, 1))}
</section>

<section class="page content">
  <h1>2. Website Content</h1>
  <p class="note"><b>[NEED FROM CLIENT]</b> marks items we need from you. <b>[KEEP]</b> marks existing assets we're reusing.</p>
  {body_html}
  <h2>What We Need From the Client</h2>
  {needs_html}
</section>

{wf_d}
<section class="wf">
  <h1>3. Wireframe – Mobile</h1>
  <p class="note">Same section order as the website content. Read left to right, top to bottom.</p>
  <div class="mob">{wf_m}<div><img src="img/wf_sticky.jpg"><p class="note"><b>Sticky CTA:</b> appears after the hero scrolls away, fixed to the bottom of the screen.</p></div></div>
</section>
</body></html>"""

(ROOT / "phase1-pack.html").write_text(HTML)
print("ok")
