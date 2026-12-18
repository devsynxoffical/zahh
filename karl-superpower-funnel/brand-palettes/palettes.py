# Builds palette-options.html: 3 color options made only from the SuccessWithKarl brand palette v2.
import os, html
HERE = os.path.dirname(os.path.abspath(__file__))
def lum(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def ratio(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True);return (la+0.05)/(lb+0.05)

NAVY="#142D4A"
OPTIONS=[
 {"name":"Option 1 · Navy & Teal","tag":"Classic, trustworthy, clean",
  "about":"Karl’s logo navy leads. White and cream pages, navy hero and headlines, teal buttons. The safest, most on-brand choice.",
  "v":{"bg":"#FFFFFF","bg2":"#F6F1E6","surface":"#FFFFFF","text":NAVY,"body":"#334155","muted":"#64748B","accent":"#2AA7A7","accent2":"#1E8E8E","btnText":"#0A1020","line":"#E2E8F0"},
  "swatches":[(NAVY,"Logo Navy","Hero, headlines"),("#2AA7A7","Forge Teal","Buttons"),("#1E8E8E","Teal Deep","Hover, kickers"),("#F6F1E6","Cream","Alt sections"),("#FFFFFF","White","Background"),("#334155","Slate 700","Body text")],
  "grads":[("Navy hero","linear-gradient(135deg,#142D4A 0%,#142D4A 45%,#2AA7A7 160%)"),("Navy to midnight","linear-gradient(180deg,#142D4A 0%,#0A1020 100%)"),("Teal button","linear-gradient(180deg,#2AA7A7 0%,#1E8E8E 100%)"),("Cream fade","linear-gradient(180deg,#FFFFFF 0%,#F6F1E6 100%)")],
  "hero":"linear-gradient(135deg,#142D4A 0%,#142D4A 45%,#2AA7A7 160%)","heroText":"#FFFFFF","heroBody":"#CBD5E1",
  "btn":"linear-gradient(180deg,#2AA7A7 0%,#1E8E8E 100%)","hl":"rgba(42,167,167,.45)","band":"linear-gradient(180deg,#142D4A 0%,#0A1020 100%)","bandText":"#FFFFFF","bandBtn":None},
 {"name":"Option 2 · Teal Forward","tag":"Fresh, energetic, modern",
  "about":"Teal becomes the big color: teal hero and teal bands, with navy buttons and headlines on cream. Stands out the most.",
  "v":{"bg":"#F6F1E6","bg2":"#FFFFFF","surface":"#FFFFFF","text":"#0A1020","body":"#334155","muted":"#64748B","accent":NAVY,"accent2":"#2AA7A7","btnText":"#FFFFFF","line":"#E2E8F0"},
  "swatches":[("#2AA7A7","Forge Teal","Hero, bands"),("#1E8E8E","Teal Deep","Gradients, tags"),(NAVY,"Logo Navy","Buttons"),("#0A1020","Forge Midnight","Headlines"),("#F6F1E6","Cream","Background"),("#FFFFFF","White","Cards")],
  "grads":[("Teal hero","linear-gradient(135deg,#2AA7A7 0%,#1E8E8E 100%)"),("Teal to navy","linear-gradient(135deg,#2AA7A7 0%,#142D4A 100%)"),("Navy button","linear-gradient(180deg,#142D4A 0%,#0A1020 100%)"),("Cream to white","linear-gradient(180deg,#F6F1E6 0%,#FFFFFF 100%)")],
  "hero":"linear-gradient(135deg,#2AA7A7 0%,#1E8E8E 100%)","heroText":"#0A1020","heroBody":"#0A1020",
  "btn":"linear-gradient(180deg,#142D4A 0%,#0A1020 100%)","hl":"rgba(246,241,230,.75)","band":"linear-gradient(135deg,#2AA7A7 0%,#142D4A 100%)","bandText":"#FFFFFF","bandBtn":None},
 {"name":"Option 3 · Navy & Amber","tag":"Warm, bold, personal",
  "about":"Navy and cream with Fire Amber buttons and highlights. The warmest look. Note: Karl’s brand rules say amber is a rare accent, so this option needs his OK.",
  "v":{"bg":"#F6F1E6","bg2":"#FFFFFF","surface":"#FFFFFF","text":NAVY,"body":"#334155","muted":"#64748B","accent":"#E07B39","accent2":"#E07B39","btnText":"#0A1020","line":"#E2E8F0"},
  "swatches":[(NAVY,"Logo Navy","Hero, headlines"),("#0A1020","Forge Midnight","Dark bands"),("#E07B39","Fire Amber","Buttons, highlights"),("#F6F1E6","Cream","Background"),("#FFFFFF","White","Cards"),("#334155","Slate 700","Body text")],
  "grads":[("Navy hero","linear-gradient(160deg,#142D4A 0%,#0A1020 100%)"),("Amber glow","radial-gradient(600px 300px at 80% 0%, rgba(224,123,57,.45), transparent 70%), #142D4A"),("Amber button","linear-gradient(180deg,#E07B39 0%,#E07B39 100%)"),("Cream fade","linear-gradient(180deg,#FFFFFF 0%,#F6F1E6 100%)")],
  "hero":"radial-gradient(700px 360px at 85% -10%, rgba(224,123,57,.35), transparent 70%), linear-gradient(160deg,#142D4A 0%,#0A1020 100%)","heroText":"#FFFFFF","heroBody":"#CBD5E1",
  "btn":"linear-gradient(180deg,#E07B39 0%,#E07B39 100%)","hl":"rgba(224,123,57,.55)","band":"linear-gradient(160deg,#142D4A 0%,#0A1020 100%)","bandText":"#FFFFFF","bandBtn":None},
]

def css_vars(o):
    v=o["v"];lines=[f"  --kj-{k}: {val};" for k,val in v.items()]
    lines.append(f"  --kj-hero: {o['hero']};");lines.append(f"  --kj-btn: {o['btn']};")
    return ":root{\n"+"\n".join(lines)+"\n}"

def board(o,i):
    v=o["v"];dark=v["bg"]=="#0A1020"
    sw="".join(f'<div class="sw"><div class="chip" style="background:{h}"></div><b>{n}</b><code>{h}</code><span>{r}</span></div>' for h,n,r in o["swatches"])
    gr="".join(f'<div class="gr"><div class="gchip" style="background:{g}"></div><b>{n}</b><code>{html.escape(g)}</code></div>' for n,g in o["grads"])
    pairs=[("Body text",v["body"],v["bg"]),("Headline",v["text"],v["bg"]),("Button text",v["btnText"],"#"+o["btn"].split("#")[1][:6])]
    con="".join(f'<span>{n}: <b>{ratio(a,b):.1f}:1</b> {"✓ AA" if ratio(a,b)>=4.5 else ("✓ AA large" if ratio(a,b)>=3 else "✗")}</span>' for n,a,b in pairs)
    heroText=o["heroText"]; heroBody=o["heroBody"]; amber=''
    return f'''
<section class="opt" style="--bg:{v['bg']};--bg2:{v['bg2']};--surface:{v['surface']};--text:{v['text']};--body:{v['body']};--muted:{v['muted']};--accent:{v['accent']};--accent2:{v['accent2']};--line:{v['line']};--btn:{o['btn']};--btnText:{v['btnText']};--hl:{o['hl']}">
 <div class="opt-head"><div><div class="k">{o['tag']}</div><h2>{o['name']}</h2><p>{o['about']}</p></div></div>
 <h4>Colors</h4><div class="sws">{sw}</div>
 <h4>Gradients</h4><div class="grs">{gr}</div>
 <h4>Sample: how a page looks</h4>
 <div class="demo" style="background:var(--bg)">
  <div class="hero" style="background:{o['hero']}">
    <span class="kick">Offer 1 of 2 · First Offer &amp; Launch Kit</span>
    <h1 style="color:{heroText}">Now Turn Your Superpower Into <span class="hl">Your First Offer</span></h1>
    <p style="color:{heroBody}">Take the idea you find in the masterclass and turn it into one offer. Then launch it to the people who already know and trust you.</p>
    <div class="btns"><a class="btn">Yes, add the kit →<small>$197 · one payment</small></a><a class="ghost" style="color:{heroText};border-color:{heroText}">See what’s inside</a></div>
  </div>
  <div class="body" style="background:var(--bg)">
    <div class="cards">
      <div class="card"><span class="tag">Part 1</span><h3>Build your offer</h3><p>4 short videos, a workbook and an AI guide.</p></div>
      <div class="card"><span class="tag">Part 2</span><h3>Launch it</h3><p>Your List of 50 and word-for-word messages.</p></div>
      <div class="card"><span class="tag">Part 3</span><h3>Stay on track</h3><p>One small task a day for 14 days.</p></div>
    </div>
    <div class="quote"><p>“I landed my first client! $1,000 a month for my post divorce coaching.”</p><b>Yolanda</b> <span>· text to Karl</span></div>
    {amber}
  </div>
  <div class="band" style="background:{o['band']}"><h3 style="color:{o['bandText']}">Turn Your Superpower Into Your First Offer</h3><a class="btn">Yes, add the kit →</a></div>
 </div>
 <h4>Contrast check (WCAG)</h4><div class="con">{con}</div>
 <h4>Ready-to-paste CSS</h4><pre>{html.escape(css_vars(o))}</pre>
</section>'''

CSS='''
body{margin:0;background:#E9ECF1;font-family:Inter,Arial,sans-serif;color:#0A1020}
.wrap{width:1440px;margin:0 auto;padding:60px 0}
.top{padding:0 60px 30px} .top h1{font:800 44px Montserrat,Arial;margin:0 0 8px} .top p{font-size:18px;color:#334155;max-width:900px;margin:0}
.opt{background:#fff;margin:0 60px 60px;border-radius:20px;padding:48px;box-shadow:0 10px 40px rgba(10,16,32,.08)}
.opt-head .k{font:800 13px Montserrat;letter-spacing:.12em;text-transform:uppercase;color:#1E8E8E}
.opt-head h2{font:800 34px Montserrat;margin:6px 0 8px} .opt-head p{font-size:17px;color:#334155;max-width:900px;margin:0}
h4{font:800 14px Montserrat;letter-spacing:.1em;text-transform:uppercase;margin:34px 0 14px;color:#0A1020}
.sws{display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.sw .chip{height:110px;border-radius:14px;border:1px solid #E2E8F0;margin-bottom:10px}
.sw b{display:block;font-size:15px} .sw code{display:block;font-size:13px;color:#334155} .sw span{font-size:12.5px;color:#64748B}
.grs{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.gr .gchip{height:120px;border-radius:14px;border:1px solid #E2E8F0;margin-bottom:10px}
.gr b{display:block;font-size:15px} .gr code{display:block;font-size:11px;color:#64748B;word-break:break-all;margin-top:4px}
.demo{border-radius:16px;overflow:hidden;border:1px solid #E2E8F0}
.hero{padding:64px 64px 70px}
.kick{font:800 13px Montserrat;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.hero h1{font:800 46px/1.12 Montserrat;margin:12px 0 14px;max-width:820px}
.hl{background:linear-gradient(transparent 62%, var(--hl) 62%)}
.hero p{font-size:19px;max-width:700px;margin:0 0 28px}
.btns{display:flex;gap:16px;align-items:center}
.btn{display:inline-block;background:var(--btn);color:var(--btnText);font:800 17px Montserrat;text-transform:uppercase;padding:18px 30px;border-radius:12px;box-shadow:0 8px 24px rgba(10,16,32,.25);text-align:center}
.btn small{display:block;font:600 12px Inter;text-transform:none;margin-top:3px}
.ghost{border:2px solid;border-radius:12px;padding:16px 26px;font:700 16px Inter;opacity:.9}
.body{padding:48px 64px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:26px}
.card .tag{display:inline-block;background:var(--accent);color:var(--btnText);font:800 11px Montserrat;letter-spacing:.08em;text-transform:uppercase;padding:5px 10px;border-radius:99px}
.card h3{font:800 21px Montserrat;color:var(--text);margin:12px 0 6px} .card p{color:var(--body);margin:0;font-size:15.5px}
.quote{margin-top:24px;background:var(--bg2);border-left:4px solid var(--accent);border-radius:12px;padding:22px 26px}
.quote p{font-size:19px;font-style:italic;color:var(--text);margin:0 0 8px} .quote b{color:var(--text)} .quote span{color:var(--muted)}
.amber{margin-top:20px;border:2px solid #E07B39;border-radius:12px;padding:14px 20px;color:#0A1020;background:#fff} .amber b{color:#E07B39;margin-right:8px}
.band{padding:52px;text-align:center} .band h3{color:#fff;font:800 30px Montserrat;margin:0 0 20px}
.con{display:flex;gap:28px;font-size:15px;color:#334155}
pre{background:#0A1020;color:#CBD5E1;border-radius:12px;padding:20px 24px;font-size:13px;line-height:1.6;overflow:auto}
.rules{background:#fff;margin:0 60px;border-radius:20px;padding:40px 48px} .rules li{margin-bottom:8px;font-size:16px;color:#334155}
'''

def build():
    h=['<!DOCTYPE html><html><head><meta charset="utf-8"><title>Color Palette Options · Karl Jacobi</title>',
       '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Montserrat:wght@700;800&display=swap" rel="stylesheet">',
       f'<style>{CSS}</style></head><body><div class="wrap">',
       '<div class="top"><h1>Color Palette Options</h1><p>Three different looks for the funnel, built from Karl’s logo navy (#142D4A) and his brand palette (Success With Karl, v2).</p></div>']
    for i,o in enumerate(OPTIONS): h.append(board(o,i))
    h.append('<div class="rules"><h4 style="margin-top:0">Notes</h4><ul><li>Logo Navy #142D4A comes from Karl’s logo files. It isn’t listed in the palette PDF, so confirm it with Karl.</li><li>Text on teal or amber buttons is dark, not white, because white text on those colors is hard to read.</li><li>Option 3 uses Fire Amber for buttons. Karl’s rules say amber is a rare accent, so it needs his OK.</li></ul></div>')
    h.append('</div></body></html>')
    open(os.path.join(HERE,'palette-options.html'),'w',encoding='utf-8').write(''.join(h))
if __name__=='__main__': build()
