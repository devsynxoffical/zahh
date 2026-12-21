# WhatsApp Templates: Find Your Superpower Funnel

**Decide first (ask the user):** does Karl want **WhatsApp**, **SMS**, or **both**?
- Most US buyers expect SMS. WhatsApp suits international buyers.
- To avoid sending the same message twice, use **one channel per contact**: send WhatsApp if the phone number is outside the US/Canada, otherwise send SMS. Both need the tag `fys-sms-ok`, because the checkbox covers both.
- If Karl isn't on WhatsApp in GHL yet, **skip this file**. Setting up WhatsApp needs a Meta Business account and a GHL WhatsApp subscription, so the user must do it.

**How WhatsApp works in GHL**
- Business-started messages must use a **template that Meta has approved**. Create them in **Settings → WhatsApp → Templates**. Approval usually takes minutes to a day.
- Variables are written as `{{1}}`, `{{2}}`, and so on. When you use the template in a workflow, map each variable to the GHL field shown.
- Category **Utility** is for order and appointment messages. Don't put promotional wording in Utility templates, or Meta will reject or recategorize them.
- Language: English (US).

---

### 1. `fys_access_ready` (Utility)
**Body:**
Hi {{1}}, it's Karl Jacobi. You're in! Your Find Your Superpower login details are in your email. If you can't find them, check spam or promotions.
**Button (URL):** "Log in" → `{{custom_values.fys_login_url}}` (static URL)
**Variables:** {{1}} = contact first name
**Used in:** W3, right after purchase

### 2. `fys_call_confirmed` (Utility)
**Body:**
Hi {{1}}, your call with Karl Jacobi is confirmed for {{2}} at {{3}} ({{4}}). Please bring your workbook pages. Need a different time? Use the button below.
**Button (URL):** "Reschedule" → dynamic URL = `{{appointment.reschedule_link}}`
**Variables:** {{1}} first name · {{2}} appointment date · {{3}} appointment start time · {{4}} time zone
**Used in:** W7, right after booking

### 3. `fys_call_reminder_24h` (Utility)
**Body:**
Hi {{1}}, a reminder that your call with Karl Jacobi is tomorrow at {{2}} ({{3}}).
**Button (URL):** "Reschedule" → dynamic URL = `{{appointment.reschedule_link}}`
**Variables:** {{1}} first name · {{2}} start time · {{3}} time zone
**Used in:** W7, 24 hours before

### 4. `fys_call_reminder_1h` (Utility)
**Body:**
Hi {{1}}, your call with Karl Jacobi starts in 1 hour. Join here: {{2}}
**Variables:** {{1}} first name · {{2}} meeting location / join link
**Used in:** W7, 1 hour before

### 5. `fys_call_missed` (Utility)
**Body:**
Hi {{1}}, we missed you on today's call with Karl Jacobi. If you'd like to pick a new time, use the button below.
**Button (URL):** "Book a new time" → `{{custom_values.fys_booking_url}}`
**Variables:** {{1}} first name
**Used in:** W8, on no-show

### 6. `fys_workshop_seat` (Utility)
**Body:**
Hi {{1}}, your seat in Built and Wired is saved. Before your session, please take your DISC and Enneagram assessments and email both reports to Karl. All the details are in your email.
**Variables:** {{1}} first name
**Used in:** W6, right after OTO 2 purchase

> There's no WhatsApp template for the abandoned checkout reminder. That message is marketing, and WhatsApp marketing templates have extra rules and costs. Use email (and SMS for US contacts) for that step.
