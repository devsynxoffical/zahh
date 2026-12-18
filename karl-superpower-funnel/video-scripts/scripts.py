# Builds Karl-Video-Scripts.pdf (+ .md) from the script text below.
# Run: python3 scripts.py   (needs Playwright for the PDF step)
import html, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))

# Each block: (label, text). Labels: HOOK, PROBLEM, STORY, OFFER, PROOF, CTA ...
# [ON SCREEN: ...] lines are cues for the editor, not spoken.
VIDEOS = [
 {
  "id": "OTO 1", "title": "First Offer & Launch Kit", "price": "$197, one payment",
  "where": "Top of the OTO 1 page, right after the buyer pays $27 for the masterclass.",
  "goal": "Get a yes to the $197 kit. The buyer has just paid. They are excited, but have not watched anything yet.",
  "versions": [
   {"name": "Version A: The Next Step", "angle": "Story-led. Karl explains why finding your superpower is only step one, then walks through the kit.",
    "blocks": [
     ("HOOK", "Hey, it’s Karl. Don’t close this page just yet. Your masterclass is on its way to your inbox, and pretty soon you’re going to find your superpower: the one thing you’re built to help people with."),
     ("PROBLEM", "But here’s what I’ve seen after coaching thousands of people. Finding it is step one. Step two is where most people get stuck: turning it into something people can actually say yes to. What do I sell? What do I charge? Who do I even ask? So they sit on a great idea for months, and nothing happens."),
     ("STORY", "I’ve been building businesses since 1999. I’ve sold close to fifty million dollars on Amazon, and I’ve built and sold a software company and two fulfillment companies. And one lesson has held every single time: your first offer doesn’t need to be perfect. It needs to exist, and it needs to get in front of real people."),
     ("OFFER", "That’s why I built the First Offer and Launch Kit. It has three parts.\n[ON SCREEN: Part 1: Build your offer]\nPart one, you build your offer. Four short videos on who it’s for, the promise, the price, and the name. A fill-in workbook. An AI guide that walks you through your offer step by step. And a pricing cheat sheet, so you don’t charge too little.\n[ON SCREEN: Part 2: Launch it]\nPart two, you launch it. You’ll write your List of 50, the people who already know and trust you. You get opener messages, word for word, with no pitch. Scripts to turn a reply into a short call. A simple call flow: ask, listen, offer. And what to say when you hear “too expensive,” “let me think,” or “I need to ask my spouse.”\n[ON SCREEN: Part 3: Stay on track]\nPart three keeps you moving. A 14-day plan with one small task a day, a tracker for your talks, offers and yeses, and post templates to tell people what you do now. Plus an AI prompt pack, and a short video from me."),
     ("PROOF", "This is the same path my coaching clients walk. Ted made a sale in his third week. It came from one social media post, then a booked call. Yolanda landed her first client at a thousand dollars a month for her post-divorce coaching.\n[ON SCREEN: Ted’s and Yolanda’s screenshots + “Results vary.”]"),
     ("CTA", "The kit is one hundred ninety-seven dollars, one payment. Click the button below this video to add it to your order. If you’d rather build your offer on your own, that’s okay. Your masterclass is ready either way. But if you want the shortcut, I’ll see you inside.\n[ON SCREEN: button “Yes, add the First Offer & Launch Kit”]"),
    ]},
   {"name": "Version B: The Three Questions", "angle": "Problem-led and direct. Built around the 3 questions every new seller asks.",
    "blocks": [
     ("HOOK", "Right after people find their idea, three questions stop almost all of them. What do I sell? What do I charge? And who do I ask? This kit answers all three. Give me two minutes."),
     ("WHAT DO I SELL?", "[ON SCREEN: 1. What do I sell?]\nIn part one, you build one offer. Four short videos walk you through who it’s for, the promise, the price, and the name. You fill in the workbook as you go, and an AI guide helps you shape the offer one question at a time. There’s even a one-page guide with my pizza example, so you can see how a good offer is put together."),
     ("WHAT DO I CHARGE?", "[ON SCREEN: 2. What do I charge?]\nThe pricing cheat sheet shows you what to charge for a first offer, and why going too low hurts you more than it helps."),
     ("WHO DO I ASK?", "[ON SCREEN: 3. Who do I ask?]\nThis is the part most courses skip. You don’t need ads or a big audience. You need your List of 50: the people who already know and trust you. I give you the opening messages word for word, with no pitch. Scripts to turn a reply into a short call. A simple call flow: ask, listen, offer. And honest answers for “too expensive,” “let me think,” and “I need to ask my spouse.”"),
     ("STAY ON TRACK", "Then the 14-day plan gives you one small task a day, from idea to offer made. You track your talks, your offers and your yeses, and you use the post templates to tell people what you do now."),
     ("PROOF", "Ted, one of my coaching clients, kept his numbers simple. Week three: he reached out to three people, had one conversation, made one offer, and made one sale. That’s how this works. Small numbers, done every day.\n[ON SCREEN: Ted’s week 3 check-in + “Results vary.”]"),
     ("CTA", "The First Offer and Launch Kit is one hundred ninety-seven dollars, one payment. Click the button below to add it to your order. Or click “no thanks” and head to your lessons. Either way, I’m glad you’re here."),
    ]},
   {"name": "Version C: Short and Punchy", "angle": "Under a minute. For buyers who skim. Same message, fewer words.",
    "blocks": [
     ("HOOK", "Your masterclass helps you find your superpower. This kit helps you get paid for it."),
     ("OFFER", "The First Offer and Launch Kit takes you from idea to offer in fourteen days.\n[ON SCREEN: Build it · Launch it · Stay on track]\nYou build one offer: who it’s for, the promise, the price and the name, with a workbook and an AI guide to help you. You launch it to the people who already know and trust you, with messages and call scripts written out word for word. And you stay on track with one small task a day."),
     ("PROOF", "My client Yolanda was nervous. She reminded herself that she has value, and she landed her first client at a thousand dollars a month.\n[ON SCREEN: Yolanda’s text + “Results vary.”]"),
     ("CTA", "It’s one hundred ninety-seven dollars, one payment. Click the button below to add it. Your first offer won’t be your last, but it has to be your first."),
    ]},
  ]},
 {
  "id": "OTO 2", "title": "Built and Wired: Live Workshop", "price": "$397, one payment (the downsell page offers the same workshop at $297)",
  "where": "Top of the OTO 2 page, after the buyer says yes or no to OTO 1.",
  "goal": "Get a yes to the $397 live workshop. Do not mention the $297 option in this video. That shows only if they click “no thanks.”",
  "versions": [
   {"name": "Version A: Meeting Myself On Paper", "angle": "Story-led. Uses Karl’s own story of reading his results for the first time (from the approved offer copy).",
    "blocks": [
     ("HOOK", "Let me tell you about the day I met myself on paper."),
     ("STORY", "The first time I read my own assessment results, it was strange. Things I’d always sensed about myself were right there in black and white. And that confirmation changed how I made decisions. I could finally see which businesses fit me, which roles to own, which opportunities to chase, and what to stay away from."),
     ("PROBLEM", "Most people never get that. They build a business that fights how they’re made. It’s like swimming upstream all day. You work hard, you get tired, and you barely move."),
     ("OFFER", "So I built a workshop called Built and Wired.\n[ON SCREEN: DISC report · Enneagram report]\nFirst, you take two assessments. Your DISC report shows how you work with people: how you talk, decide, sell, and handle pressure. Your Enneagram report shows what drives you under the surface: what you want most, what you fear, and how you act under stress.\n[ON SCREEN: The Built and Wired AI Guide]\nReports are long, and most people read them once and forget them. So you also get the Built and Wired AI Guide. You paste in both reports, and it walks you through them one question at a time, the same way I do with my private clients.\n[ON SCREEN: Live with Karl · up to 90 minutes]\nThen you join me live, for up to ninety minutes. I walk the room through what each style is built for: the kind of business that fits, the work to keep, the work to hand off, and the traps to avoid. Then I pull up some buyers’ real results and coach them live, so you can see it applied to real people."),
     ("BONUS", "You also get my Builder’s Playbook: the Prime Your Day system I’ve used for years, the Inner Corner map, two recorded coaching calls on building your network, and the 2027 Business Game Plan with AI."),
     ("DETAILS", "Sessions run once a week, on Tuesdays at 11 AM Eastern or Thursdays at 4 PM Eastern, and every session is recorded, so you get the replay either way.\n[ON SCREEN: Tue 11 AM ET / Thu 4 PM ET · replays included]"),
     ("CTA", "Built and Wired is three hundred ninety-seven dollars, one payment. Click the button below to save your seat. Let’s find out which way your current runs, so you can build with it instead of against it."),
    ]},
   {"name": "Version B: Swimming Upstream", "angle": "Problem-led. Opens with the pain of working hard on the wrong things, then shows the fix.",
    "blocks": [
     ("HOOK", "Have you ever worked really hard on your business and felt like you barely moved?"),
     ("PROBLEM", "Here’s why that happens. Most people build a business that fights how they’re made. Some tasks feel easy and others drain you, and you can’t figure out why. You keep stalling in the same spots. It’s like swimming upstream all day."),
     ("TURN", "The fix isn’t working harder. It’s knowing how you’re built and wired, and then building a business that runs on your strengths."),
     ("OFFER", "That’s what this live workshop is for. You take two assessments. Your DISC report explains how you work with people. Your Enneagram report explains what drives you, and why you stall where you stall. Then the Built and Wired AI Guide reads both reports with you, one question at a time, so you know what your results mean for your business, not just what they say.\n[ON SCREEN: what you get, 1–4]\nAnd then you join me live for up to ninety minutes. I’ll show you the kind of business that fits each style, the work to keep, the work to hand off, and the traps to avoid. I’ll even coach some buyers’ real results live."),
     ("BONUS", "As a bonus, you get my Builder’s Playbook. It’s the same tools I use myself and teach my private clients, including the Prime Your Day system and the 2027 Business Game Plan with AI."),
     ("DETAILS", "One live session a week, Tuesdays at 11 AM or Thursdays at 4 PM Eastern. Every session is recorded. Before your session, you take both assessments and email me your two reports."),
     ("CTA", "It’s three hundred ninety-seven dollars, one payment. Click the button below to save your seat. Stop swimming upstream."),
    ]},
   {"name": "Version C: Short and Punchy", "angle": "Under a minute. For buyers who skim.",
    "blocks": [
     ("HOOK", "Your superpower tells you what to build. This workshop tells you how you’re built."),
     ("OFFER", "In Built and Wired, you get your DISC report and your Enneagram report, plus an AI guide that walks you through both, one question at a time. Then you join me live for up to ninety minutes, and I show you the business that fits how you’re made: what to keep, what to hand off, and what to stay away from.\n[ON SCREEN: 2 reports · AI guide · live with Karl · Builder’s Playbook]"),
     ("BONUS", "You also get my Builder’s Playbook, and every session is recorded."),
     ("CTA", "It’s three hundred ninety-seven dollars, one payment. Click the button below to save your seat, and let’s build with your strengths, not against them."),
    ]},
  ]},
 {
  "id": "BOOKING", "title": "Book a Call With Karl", "price": "Call about the Impact to Income Accelerator",
  "where": "Top of the booking page, above the calendar. The buyer has finished the order steps.",
  "goal": "Get the buyer to pick a time on the calendar and show up ready. Do not sell the Accelerator here. The goal is a booked call.",
  "versions": [
   {"name": "Version A: Personal Welcome", "angle": "Warm and personal. Karl thanks them and invites them to talk.",
    "blocks": [
     ("HOOK", "Hey, it’s Karl. First, thank you. You took a step today that most people only think about."),
     ("WHO", "Quick bit about me, so you know who you’d be talking to. I’ve been building businesses since 1999. Before that, I spent eight years in the Army, from infantry to Black Hawk crew chief. Today I’m a dad of four, based in Sarasota, Florida, and I spend my time helping people turn what they’re good at into income."),
     ("CALL", "I’d like to hear where you are. On this call, we’ll talk about what you found in the masterclass, what you want your business to look like, and whether my Impact to Income Accelerator is a fit for you. If it is, I’ll tell you. If it isn’t, I’ll tell you that too, and you’ll still leave with a clear next step."),
     ("CTA", "Pick a time on the calendar below this video. Before the call, watch the first lessons and fill in your workbook pages, so we can make the most of our time. I look forward to meeting you."),
    ]},
   {"name": "Version B: What To Expect", "angle": "Direct and practical. Tells them exactly what the call is and how to prepare.",
    "blocks": [
     ("HOOK", "You’re one step away from talking with me directly. Here’s what that call looks like."),
     ("CALL", "[ON SCREEN: What we’ll cover]\nWe’ll cover four things. Where you are right now, and what you’ve tried. What you found in the masterclass. Where you want to go. And whether the Impact to Income Accelerator is the right way to get you there. No pressure. If it’s not a fit, you still leave with your clear next step."),
     ("PREP", "[ON SCREEN: Before your call]\nTo get the most out of it, do three things before we talk. Watch the first lessons. Fill in your workbook pages, even if they’re rough. And write down your questions."),
     ("CTA", "Pick a time on the calendar below. You’ll get a confirmation email right away. See you on the call."),
    ]},
   {"name": "Version C: Short and Punchy", "angle": "About 30 seconds.",
    "blocks": [
     ("HOOK", "You found your superpower. Now let’s talk about what to do with it."),
     ("CALL", "Book a call with me below. We’ll look at where you are, what you found in the masterclass, and whether my Impact to Income Accelerator is a fit for you."),
     ("CTA", "Pick a time on the calendar under this video. Watch the first lessons before we talk, and bring your questions. Talk soon."),
    ]},
  ]},
]

TIPS = [
 "Read each script out loud once before recording. Change any word that doesn’t sound like you. These are a guide, not a teleprompter you have to follow word for word.",
 "Look into the camera, not at the screen. Speak to one person.",
 "Lines in [ON SCREEN: …] are notes for the editor (text or images to show). Don’t read them out.",
 "Keep the client screenshots on screen with “Results vary” whenever Ted, Trevor or Yolanda are mentioned.",
 "Record the hook a few times. It’s the most important line in each video.",
 "Pick one version per video to start. We can test the others later on the same pages.",
 "Good setups from the photo folder: the studio with the plants or window, or the podcast mic setup.",
]

def words(v): return sum(len(re.sub(r"\[ON SCREEN:[^\]]*\]","",t).split()) for _,t in v["blocks"])
def mins(n):
    s=round(n/150*60/5)*5; return f"about {s//60}:{s%60:02d} min"

def para(t):
    out=[]
    for line in t.split("\n"):
        if line.startswith("[ON SCREEN:"): out.append(f'<p class="os">{html.escape(line[1:-1])}</p>')
        else: out.append(f"<p>{html.escape(line)}</p>")
    return "".join(out)

def build_html():
    css = """
@page{size:Letter;margin:0.7in 0.75in}
body{font-family:Inter,Arial,sans-serif;color:#334155;font-size:11.5pt;line-height:1.55;margin:0}
h1,h2,h3{font-family:Montserrat,Arial,sans-serif;color:#0A1020;margin:0}
.cover{height:9.4in;display:flex;flex-direction:column;justify-content:center;page-break-after:always}
.cover img{height:44px;width:auto;margin-bottom:40px;align-self:flex-start}
.cover h1{font-size:34pt;line-height:1.1}
.cover .k{color:#1E8E8E;font:800 11pt Montserrat,Arial;letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px}
.cover p{font-size:13pt;max-width:5.6in}
.toc{margin-top:28px;border-top:3px solid #2AA7A7;padding-top:16px}
.toc div{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #E5E7EB;font-size:11pt}
.vid{page-break-before:always}
.vid-h{background:#0A1020;color:#fff;border-radius:10px;padding:22px 26px;margin-bottom:18px}
.vid-h .k{color:#2AA7A7;font:800 10pt Montserrat,Arial;letter-spacing:.12em;text-transform:uppercase}
.vid-h h2{color:#fff;font-size:22pt;margin:6px 0 4px}
.vid-h p{color:#CBD5E1;margin:4px 0;font-size:10.5pt}
.ver{margin-top:22px;page-break-inside:auto}
.ver-h{display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #2AA7A7;padding-bottom:6px;margin-bottom:6px}
.ver-h h3{font-size:15pt}
.ver-h span{font:700 9.5pt Inter,Arial;color:#1E8E8E;white-space:nowrap}
.angle{font-style:italic;color:#64748B;margin:4px 0 12px;font-size:10.5pt}
.blk{display:grid;grid-template-columns:1.25in 1fr;gap:14px;padding:9px 0;border-bottom:1px solid #EEF0F3;page-break-inside:avoid}
.blk b{font:800 8.5pt Montserrat,Arial;letter-spacing:.08em;color:#1E8E8E;padding-top:3px}
.blk p{margin:0 0 6px}
.os{background:#F6F1E6;border-left:3px solid #2AA7A7;padding:4px 10px;font-size:9.5pt;color:#334155;font-style:italic}
.page-break{page-break-before:always}
.tips li{margin-bottom:8px}
.note{background:#F5F5F5;border-radius:8px;padding:12px 16px;font-size:10pt;margin-top:18px}
"""
    logo = os.path.join(HERE, "..", "assets", "logo-horizontal-blue.png")
    toc = "".join(f'<div><span><b>{v["id"]}</b> · {html.escape(v["title"])}</span><span>3 versions</span></div>' for v in VIDEOS)
    h = [f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>Video Scripts – Find Your Superpower</title><style>{css}</style></head><body>']
    h.append(f'''<div class="cover"><img src="file://{os.path.abspath(logo)}" alt="">
<div class="k">Find Your Superpower Funnel</div><h1>Video Scripts</h1>
<p>Three videos for Karl to record: OTO 1, OTO 2 and the booking page. Each video has three versions to choose from: a story version, a direct version, and a short version.</p>
<div class="toc">{toc}<div><span><b>Recording tips</b></span><span>last page</span></div></div></div>''')
    for v in VIDEOS:
        h.append(f'<div class="vid"><div class="vid-h"><div class="k">{v["id"]} video</div><h2>{html.escape(v["title"])}</h2><p><b>Offer:</b> {html.escape(v["price"])}</p><p><b>Where it plays:</b> {html.escape(v["where"])}</p><p><b>Goal:</b> {html.escape(v["goal"])}</p></div>')
        for i, ver in enumerate(v["versions"]):
            n = words(ver)
            h.append(f'<div class="ver{" page-break" if i else ""}"><div class="ver-h"><h3>{html.escape(ver["name"])}</h3><span>{n} words · {mins(n)}</span></div><p class="angle">{html.escape(ver["angle"])}</p>')
            for lab, t in ver["blocks"]:
                h.append(f'<div class="blk"><b>{html.escape(lab)}</b><div>{para(t)}</div></div>')
            h.append('</div>')
        h.append('</div>')
    h.append('<div class="vid"><div class="vid-h"><div class="k">Before you record</div><h2>Recording Tips</h2></div><ul class="tips">' + "".join(f"<li>{html.escape(t)}</li>" for t in TIPS) + '</ul>')
    h.append('<div class="note"><b>Facts used in these scripts:</b> building businesses since 1999; close to $50M in Amazon sales; built and sold a software company and two fulfillment companies; coached thousands of people; 8 years in the Army, infantry to Black Hawk crew chief; dad of four in Sarasota, Florida. Client results are quoted from the screenshots in the Drive. Please tell us if anything needs correcting.</div></div>')
    h.append('</body></html>')
    return "".join(h)

def build_md():
    m = ["# Video Scripts: Find Your Superpower Funnel\n"]
    for v in VIDEOS:
        m.append(f"\n## {v['id']}: {v['title']}\n\n**Offer:** {v['price']}  \n**Where it plays:** {v['where']}  \n**Goal:** {v['goal']}\n")
        for ver in v["versions"]:
            n = words(ver)
            m.append(f"\n### {ver['name']} ({n} words, {mins(n)})\n\n*{ver['angle']}*\n")
            for lab, t in ver["blocks"]:
                m.append(f"\n**{lab}**\n\n" + "\n\n".join(t.split("\n")) + "\n")
    m.append("\n## Recording Tips\n\n" + "\n".join(f"- {t}" for t in TIPS) + "\n")
    return "".join(m)

if __name__ == "__main__":
    open(os.path.join(HERE, "video-scripts.html"), "w", encoding="utf-8").write(build_html())
    open(os.path.join(HERE, "Karl-Video-Scripts.md"), "w", encoding="utf-8").write(build_md())
    for v in VIDEOS:
        for ver in v["versions"]: print(v["id"], ver["name"], words(ver), mins(words(ver)))
