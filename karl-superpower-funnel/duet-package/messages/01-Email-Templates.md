# Email Templates: Find Your Superpower Funnel

**How to use this file**
- In GHL, go to **Marketing → Emails → Templates**. Create one template per email below, using the **template name** shown (for example `FYS A1 – Lead, no purchase (1h)`).
- **Use the designed HTML versions.** Every email below is ready as a finished, branded, mobile-friendly HTML file in `messages/emails-html/` (`FYS-A1.html`, `FYS-B1.html`, …). In GHL, create the template with the **Code / HTML editor** (not the drag-and-drop builder), then paste the whole file. Open `messages/EMAIL-PREVIEWS.html` to see every email with sample data, on desktop and mobile.
- The text below is the same copy in readable form, for reviewing and editing. If you change wording, change it in the HTML file as well.
- **Design:** dark header with Karl's white logo and a teal line, white card, teal button, Karl's photo signature, grey footer. The logo and photo load from Karl's GHL media, so nothing needs uploading.
- **Merge fields:** `{{contact.first_name}}` is the contact's first name. Fields that start with `{{custom_values.…}}` come from the custom values you create in `02-Automations-Build-Guide.md` Step 2. Fields that start with `{{appointment.…}}` come from the calendar booking. Before saving, check each one in GHL's merge field picker. If GHL names it slightly differently, use GHL's name.
- If a first name is missing, GHL leaves it blank. Set the fallback to **"there"** where GHL allows it (e.g. `{{contact.first_name | default: "there"}}`, or the fallback box in the picker).
- **From name:** Karl Jacobi. **From email:** `{{custom_values.fys_support_email}}` (confirm with Karl). **Reply-to:** the same email.
- **Footer:** every customer email already has an unsubscribe link (`{{unsubscribe_link}}`) and Karl's mailing address (`{{custom_values.fys_mailing_address}}`, required by US law). In GHL, send yourself a test and check the unsubscribe link works. If GHL uses a different unsubscribe merge tag, swap it in all 17 customer emails. [NEED FROM CLIENT: mailing address]
- Don't add countdowns, "only X spots" claims or "price goes up" claims. None of those are true for this offer.

---

## A. Lead gave their email but didn't buy (abandoned checkout)

Sent by workflow **W1**. Each email checks first, and is **skipped if the contact has the tag `fys-buyer`**.

### FYS A1 – Lead, no purchase (1h)
**Subject:** Your Find Your Superpower link
**Preview text:** Right where you left it.

Hi {{contact.first_name}},

You started your order for the Find Your Superpower Masterclass, but it didn't go through.

No problem. Here's your link to pick up where you left off:

**[Button: Finish my order →]** → `{{custom_values.fys_checkout_url}}`

It's $27, one payment. You get 15 short videos and the workbook, and you can start the minute you join.

If something went wrong at checkout, just reply to this email and we'll sort it out.

Karl

### FYS A2 – Lead, no purchase (day 1)
**Subject:** You're too close to see it
**Preview text:** That's normal. Here's why.

Hi {{contact.first_name}},

Most people I work with say one of three things:

"I've got too many ideas."
"I've got no idea where to start."
"Nobody's going to pay me for that."

Here's the thing. Everybody has a superpower. You can't see yours because you're too close to it. What comes natural to you is hard for someone else.

That's what the masterclass is for. Five steps: Look, Listen, Pick, Name, Ask. Most videos are 2 to 3 minutes, and each one ends with one page in your workbook.

By the end, you know your one thing, who it's for, and how to say it in one line.

**[Button: Get the masterclass for $27 →]** → `{{custom_values.fys_checkout_url}}`

Karl

### FYS A3 – Lead, no purchase (day 3)
**Subject:** Last note from me about this
**Preview text:** Then I'll stop asking.

Hi {{contact.first_name}},

This is the last email I'll send you about the masterclass.

In 1999, still in the Army, I started my first online business at my dining room table. Since then I've built and sold six businesses. And for years I worked 12 to 16 hour days and missed too much time with my family.

I don't want that for you. The first step is knowing what you're great at, and who will pay you for it. That's all this masterclass does.

**[Button: Find my superpower →]** → `{{custom_values.fys_checkout_url}}`

If now's not the time, no hard feelings.

Karl

---

## B. Bought the $27 masterclass (onboarding)

Sent by workflow **W3** (trigger: tag `fys-buyer` added).

### FYS B1 – Welcome (right away)
**Subject:** You're in. Here's how to start.
**Preview text:** Your login is on its way.

Hi {{contact.first_name}},

Welcome to Find Your Superpower. I'm glad you're here.

**Your login:** Kajabi sends it in a separate email. It may take a few minutes, and it sometimes lands in spam or promotions.

**[Button: Log in to the masterclass →]** → `{{custom_values.fys_login_url}}`

Use the same email you ordered with. You can also watch on your phone in the Kajabi app: `{{custom_values.fys_app_url}}`

**Start here:**
1. Print your workbook, and grab a pen.
2. Open Video 0 and send your three texts.
3. Watch a little, write a little, then take the next step.

Most videos are 2 to 3 minutes. Knock the whole thing out in one afternoon, or take your time. It's up to you.

Can't find your login? Reply to this email.

Karl

### FYS B2 – Did you send your 3 texts? (day 1)
**Subject:** Did you send your 3 texts?
**Preview text:** This is the step most people skip.

Hi {{contact.first_name}},

Quick check: did you send your three texts from Video 0?

Here's why it matters. The people around you already see your superpower. You don't, because you're too close to it. In Step 2 (Listen), their answers show you what you always get asked for.

It takes two minutes. Send them now, while you think of it.

**[Button: Open the masterclass →]** → `{{custom_values.fys_login_url}}`

Karl

### FYS B3 – Pick one (day 3)
**Subject:** Too many ideas? Pick one.
**Preview text:** The 3 filters make it easy.

Hi {{contact.first_name}},

If you're the "too many ideas" type, Step 3 is for you.

Run your idea through 3 filters:
1. People already pay to fix that problem.
2. It fits in 15 hours a week.
3. It gives you energy.

The idea that makes it through all three is the one. The others can wait.

**[Button: Go to Step 3 →]** → `{{custom_values.fys_login_url}}`

Karl

### FYS B4 – Your one line (day 5)
**Subject:** What do you do?
**Preview text:** Can you answer in one line?

Hi {{contact.first_name}},

Somebody asks, "So what do you do?"

After Step 4 (Name), you know what to say. Who you help, and what you help them do. In one line, and it sounds like you.

Then Step 5 (Ask): you talk to 5 people about the problem you want to fix, before you spend a dollar.

**[Button: Keep going →]** → `{{custom_values.fys_login_url}}`

Reply and send me your one line. I read these.

Karl

### FYS B5 – Book a call (day 7, skip if tag `fys-booked`)
**Subject:** Want to talk it through?
**Preview text:** A call with me about your next step.

Hi {{contact.first_name}},

Once you know your one thing, the next question is: how do you turn it into income?

That's what my Impact to Income Accelerator is for. If you want to see whether it's a fit, book a call with me. We'll talk about where you are, what you found in the masterclass, and your clear next step.

**[Button: Book my call →]** → `{{custom_values.fys_booking_url}}`

Karl

---

## C. Added the order bump (Superpower Finder + Ikigai Lesson)

Sent by workflow **W4** (trigger: tag `fys-bump` added).

### FYS C1 – Your Superpower Finder
**Subject:** How to use your Superpower Finder
**Preview text:** Paste it in and go.

Hi {{contact.first_name}},

You added the Superpower Finder and the Ikigai Lesson. Here's how to use them.

**The Superpower Finder** is your guide for the course. Paste it into the AI tool you already use, and it walks you through every step, one question at a time. When you get stuck, it digs.

**The Ikigai Lesson** shows you who your superpower is for and how it gets paid, so you leave with one line and a plan.

You'll find both inside your masterclass:

**[Button: Open my masterclass →]** → `{{custom_values.fys_login_url}}`

Karl

> Build note (don't paste into the email): don't name AI products in this email beyond what's written. "The AI tool you already use" is intentional.

---

## D. Bought OTO 1 (First Offer & Launch Kit, $197)

Sent by workflow **W5** (trigger: tag `fys-oto1` added).

### FYS D1 – Launch Kit welcome (right away)
**Subject:** Your First Offer & Launch Kit is ready
**Preview text:** Here's where to start.

Hi {{contact.first_name}},

You've got the First Offer & Launch Kit. It's inside the same login as your masterclass.

**Here's the order I'd go in:**
1. **Find Your Superpower first.** You need your one thing before you build an offer.
2. **Part 1: Build your offer.** 4 short videos: who it's for, the promise, the price and the name.
3. **Part 2: Launch it.** Your List of 50, the opener messages, and the call scripts.
4. **Part 3: Stay on track.** The 14-Day First Offer Plan, one small task a day.

**[Button: Open the Launch Kit →]** → `{{custom_values.fys_login_url}}`

Karl

### FYS D2 – Start your 14 days (day 3)
**Subject:** Day 1 of your 14-Day First Offer Plan
**Preview text:** One small task today.

Hi {{contact.first_name}},

Have you started your 14-Day First Offer Plan?

One small task a day, from idea to offer made. Track your talks, offers and yeses in the Daily Metrics tracker.

Start with Day 1 today. It's small on purpose.

**[Button: Open my plan →]** → `{{custom_values.fys_login_url}}`

Karl

---

## E. Bought OTO 2 (Built and Wired Live Workshop, $397 or $297)

Sent by workflow **W6** (trigger: tag `fys-oto2` added).

### FYS E1 – Workshop welcome (right away)
**Subject:** Your seat in Built and Wired is saved
**Preview text:** Two things to do before your session.

Hi {{contact.first_name}},

Your seat in Built and Wired is saved.

**Before your session, do these two things:**
1. Take your DISC assessment: `{{custom_values.fys_disc_link}}`
2. Take your Enneagram assessment: `{{custom_values.fys_enneagram_link}}`

Then email both reports to me at `{{custom_values.fys_support_email}}`.

**When it happens:** one live session a week, alternating Tuesday 11 AM ET and Thursday 4 PM ET. Up to 90 minutes. Every session is recorded, and you get the replays.

**How to join:** {{custom_values.fys_workshop_join_info}}

Your Built and Wired AI Guide and the Builder's Playbook bonuses are inside your login:

**[Button: Open my workshop materials →]** → `{{custom_values.fys_login_url}}`

Karl

### FYS E2 – Reports reminder (day 3)
**Subject:** Have you taken your two assessments?
**Preview text:** You need both reports for the workshop.

Hi {{contact.first_name}},

Quick reminder: Built and Wired works best when you bring your reports.

1. DISC: `{{custom_values.fys_disc_link}}`
2. Enneagram: `{{custom_values.fys_enneagram_link}}`

Email both to `{{custom_values.fys_support_email}}` before your session. If you've already sent them, thank you. You're all set.

Karl

---

## F. Booked a call with Karl

Sent by workflows **W7** and **W8** (calendar triggers).

### FYS F1 – Call confirmed (right away)
**Subject:** You're booked: {{appointment.only_start_date}}
**Preview text:** Here's what to bring.

Hi {{contact.first_name}},

You're booked for a call with me about the Impact to Income Accelerator.

**When:** {{appointment.only_start_date}} at {{appointment.only_start_time}} ({{appointment.timezone}})
**Length:** {{custom_values.fys_call_length}}
**Where:** {{appointment.meeting_location}}

**Before the call:**
1. Watch the first lessons of the masterclass.
2. Fill in your workbook pages. Bring your list and your one line, even if it's rough.
3. Find a quiet spot, and show up on time.

Need a different time? **[Reschedule]** → `{{appointment.reschedule_link}}`

See you then.

Karl

### FYS F2 – Reminder (24 hours before)
**Subject:** Tomorrow: your call with Karl
**Preview text:** {{appointment.only_start_time}}, {{appointment.timezone}}

Hi {{contact.first_name}},

Quick reminder: we talk tomorrow.

**When:** {{appointment.only_start_date}} at {{appointment.only_start_time}} ({{appointment.timezone}})
**Where:** {{appointment.meeting_location}}

Bring your workbook pages. Rough is fine.

Can't make it? **[Reschedule]** → `{{appointment.reschedule_link}}`

Karl

### FYS F3 – Missed call (no-show)
**Subject:** We missed you
**Preview text:** Want to pick another time?

Hi {{contact.first_name}},

We had a call booked today, and I didn't see you. No worries, life happens.

If you still want to talk about your next step, pick another time here:

**[Button: Book a new time →]** → `{{custom_values.fys_booking_url}}`

Karl

### FYS F4 – After the call (call showed)
**Subject:** Thanks for the call
**Preview text:** Here's your next step.

Hi {{contact.first_name}},

Thanks for taking the time to talk today.

Keep working through your workbook, and keep talking to real people about the problem you want to fix. That's where the answers are.

If you have questions about what we discussed, just reply to this email.

Karl

---

## Internal notifications (to Karl or his team)

Sent by workflow **W9**. Ask the user who should get them (email and/or SMS).

### FYS N1 – New sale
**Subject:** New FYS sale: {{contact.first_name}} {{contact.last_name}}
New purchase in the Find Your Superpower funnel.
Name: {{contact.first_name}} {{contact.last_name}}
Email: {{contact.email}}
Phone: {{contact.phone}}
Tags: check the contact record for `fys-buyer`, `fys-bump`, `fys-oto1` and `fys-oto2`.

### FYS N2 – New call booked
**Subject:** Call booked: {{contact.first_name}} {{contact.last_name}}, {{appointment.only_start_date}}
Name: {{contact.first_name}} {{contact.last_name}}
When: {{appointment.only_start_date}} {{appointment.only_start_time}} ({{appointment.timezone}})
Email: {{contact.email}} · Phone: {{contact.phone}}
