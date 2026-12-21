# Automations Build Guide: Find Your Superpower (GHL + Kajabi)

This file sets up everything behind the pages: contacts, tags, pipeline, the Kajabi connection, the calendar, the email, SMS and WhatsApp sequences, tracking and the final test. All message text is in the `messages/` folder.

Do the steps **in order**. After each step, tell the user what you did and get an OK before you move on. The ground rules in `START-HERE.md` apply here too.

---

## Step 0: TEST MODE (read this first; it applies to every step)

**This job is a test build, not a production launch.** Everything must actually work: real emails delivered, real SMS, real Kajabi checkout, real webhooks, the real calendar. But only for test contacts, on a temporary link, and never for Karl's real customers.

1. **Temporary link.** The GHL funnel runs on a temporary address, not on Karl's live domain or the live `/superpower` page. Ask the user which to use:
   - **(a)** a test subdomain the user controls and connects in GHL (e.g. `test.<agency domain>`); the user does any DNS changes, or
   - **(b)** each funnel step's GHL **Preview** link (Step → Preview → copy URL).

   Write the full temporary link of every page into a table for the user. Every "next page" link, Kajabi redirect and custom value uses these temporary links for now. If GHL has an option to hide the funnel from search engines, turn it on.
2. **Test contacts only.** Before you build any workflow, create the test contacts the user gives you (their own email and phone, 1–3 of them) and give each one the tag **`fys-test`**.
3. **Test gate in every workflow.** In W1 to W9, put this right after the trigger (in W1 and W2, right after the Create/Update Contact step): **If/Else → contact has tag `fys-test`** → continue. **Otherwise → End** (no messages, no tags, no pipeline changes). With the gate in place, you can **publish** the workflows so they really run, and real customers still can't get a test message.
4. **Kajabi in test mode.** Ask the user whether the 4 offers are already selling to real customers.
   - If **yes**, don't touch them. Ask the user to duplicate each one as a **hidden test offer** named `TEST – …`. Point their redirects at the temporary links, and their webhooks at GHL.
   - If **no** (new offers), you may use them directly. Real purchases are still gated by `fys-test`.
   - Test purchases use a **100%-off coupon** that the user creates and keeps private. No real card charges.
5. **Calendar.** Use Karl's real call calendar only if the user says so. Otherwise ask the user to duplicate it as `TEST – Call with Karl` and use that copy.
6. **Done means tested.** A step only counts as done when a test contact has gone through it and the user has seen it work (email in their inbox, SMS on their phone, tag on the contact, opportunity in the right stage). "It should work" isn't done.
7. **No go-live.** Don't switch to Karl's live domain, don't remove the test gates, and don't point anything at the real `/superpower` page. Go-live is a separate job the user starts later with the checklist in Step 14.

---

## Step 1: Check the account (read only, change nothing)

Look, then report to the user:
1. **Email sending:** under **Settings → Email Services**, is there a dedicated sending domain (e.g. `mail.successwithkarl.com`), and is it verified? If not, setting one up needs DNS changes on Karl's domain. **The user or Karl does that**; you only tell them the records GHL shows.
2. **Phone / SMS:** under **Settings → Phone Numbers**, does the account have a number? Under **Trust Center**, is **A2P 10DLC** registered and approved? If not, the user must submit it (it has fees). The registration text is at the bottom of `messages/02-SMS-Templates.md`.
3. **WhatsApp:** under **Settings → WhatsApp**, is it connected? If not, skip WhatsApp (see `messages/03-WhatsApp-Templates.md`).
4. **Calendar:** which calendar is Karl's call calendar? (Ask.) Note its meeting location (Zoom or Google Meet) and its time zone.
5. **Kajabi:** ask the user how Kajabi purchases should reach GHL (see Step 6) and whether the 4 Kajabi offers exist yet.

## Step 2: Custom values (Settings → Custom Values)

Create a folder **"Find Your Superpower"** and add these. GHL turns each name into a merge key. The key must match the one shown, because the templates use it.

| Name | Key the templates use | Value |
|---|---|---|
| FYS Checkout URL | `{{custom_values.fys_checkout_url}}` | Kajabi $27 checkout link |
| FYS Login URL | `{{custom_values.fys_login_url}}` | Kajabi login link (ask the user) |
| FYS App URL | `{{custom_values.fys_app_url}}` | Kajabi app link (or the login link if there isn't one) |
| FYS Booking URL | `{{custom_values.fys_booking_url}}` | full link of the GHL booking page `/superpower-book` |
| FYS Support Email | `{{custom_values.fys_support_email}}` | `karl@successwithkarl.com` (confirm with Karl) |
| FYS Call Length | `{{custom_values.fys_call_length}}` | e.g. `30 minutes` [NEED FROM CLIENT] |
| FYS DISC Link | `{{custom_values.fys_disc_link}}` | link to the DISC assessment [NEED FROM CLIENT] |
| FYS Enneagram Link | `{{custom_values.fys_enneagram_link}}` | link to the Enneagram assessment [NEED FROM CLIENT] |
| FYS Mailing Address | `{{custom_values.fys_mailing_address}}` | Karl's business postal address, shown in the email footer [NEED FROM CLIENT] |
| FYS Workshop Join Info | `{{custom_values.fys_workshop_join_info}}` | one sentence on how buyers join the live sessions (Zoom link or "you'll get the link by email before each session") [NEED FROM CLIENT] |

If GHL creates a slightly different key, use GHL's key and update every template that uses it.

## Step 3: Tags (Contacts → Tags)

Create these, all starting with `fys-`:

| Tag | Means |
|---|---|
| `fys-test` | test contact. **Only contacts with this tag get any workflow messages during the test phase.** |
| `fys-lead` | gave their name and email on the sales page |
| `fys-sms-ok` | ticked the SMS/WhatsApp consent box and gave a phone number |
| `fys-buyer` | bought the $27 masterclass |
| `fys-bump` | added the Superpower Finder + Ikigai Lesson |
| `fys-oto1` | bought the First Offer & Launch Kit ($197) |
| `fys-oto2` | bought Built and Wired ($397 or $297) |
| `fys-oto2-ds` | bought Built and Wired at the downsell price ($297) |
| `fys-booked` | booked a call with Karl |
| `fys-showed` | attended the call |
| `fys-no-show` | missed the call |

## Step 4: Custom fields (Settings → Custom Fields)

Create a group **"Find Your Superpower"**:

| Field | Type |
|---|---|
| FYS SMS Consent | Single option: Yes / No |
| FYS SMS Consent Date | Date |
| FYS Lead Source | Single line text |

## Step 5: Pipeline (Opportunities → Pipelines)

Create the pipeline **"Find Your Superpower"** with these stages, in order:
1. Lead
2. Bought Masterclass
3. Bought Upsell
4. Call Booked
5. Call Showed
6. No-Show
7. Accelerator: Won
8. Accelerator: Lost

The workflows move the opportunity automatically. Karl's team moves stages 7 and 8 by hand after the call.

## Step 6: Connect Kajabi purchases to GHL

GHL has to know who bought what. Ask the user which route to use:

**Route A (preferred): Kajabi webhook → GHL.**
1. Build workflow **W2** (Step 8) and add the trigger **Inbound Webhook**. GHL shows a webhook URL. Copy it. (Inbound Webhook is a premium trigger that may cost a small amount per run. Tell the user.)
2. In Kajabi, find the outbound webhook setting for purchases. Depending on the Kajabi plan it's under **Settings → Webhooks**, or in each **Offer → Automations / Webhooks**. Ask the user to open it if you can't find it.
3. Add a webhook for **purchases** of each of the 4 offers, pointing to the GHL URL.
4. Ask the user to make a test purchase with a 100%-off coupon, or use Kajabi's "send test" if there is one. In GHL, click **Fetch sample request** so you can see the fields (email, name, phone, offer name or ID).

**Route B: Zapier or Make.** Use this if Kajabi has no outbound webhook on their plan. Zap: **Kajabi – New Purchase** → **LeadConnector – Create/Update Contact** (email, name, phone) → **LeadConnector – Add Tag** (tag by offer, as in W2). The user connects both accounts themselves.

Kajabi still delivers the course and sends the login email. GHL only does the follow-up.

## Step 7: Connect the sales page form (2-step order)

The sales page has an optional "Step 1" form: first name, email, an optional mobile number, and an SMS/WhatsApp consent box. When it's on, those details go to GHL **before** the buyer reaches Kajabi, so GHL can follow up if they don't finish.

1. Build workflow **W1** with the trigger **Inbound Webhook**, then copy its URL.
2. In the Main Lander v2 code, paste that URL into `LEAD_WEBHOOK_URL: ""`.
3. Open the page preview, fill in the form with a test name and email, tick the box, and click. In the W1 trigger, click **Fetch sample request**. You should see `first_name`, `email`, `phone`, `sms_consent` (true or false) and `source`.
4. Check that the button then goes on to the Kajabi checkout.

## Step 8: Workflows (Automation → Workflows)

Create a folder **"Find Your Superpower"**. Build each workflow, keep it in **Draft**, and ask the user before you **Publish** it. In each workflow's settings, turn on **"Allow re-entry"** only where it says so.

### W1: Lead captured (sales page form)
- **Trigger:** Inbound Webhook (the URL from Step 7).
- **Actions:**
  1. **Create/Update Contact.** Map `first_name`, `email` and `phone`. Set *FYS Lead Source* = `source`.
  2. **Add tag** `fys-lead`.
  3. **If/Else:** `sms_consent` is `true` AND phone is not empty →
     - Yes: **Add tag** `fys-sms-ok`. Set *FYS SMS Consent* = Yes and *FYS SMS Consent Date* = today. Then **Send SMS** with this opt-in message: "Karl Jacobi: You're subscribed to order and call reminders. Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out."
     - No: set *FYS SMS Consent* = No.
  4. **Create/Update Opportunity** in the pipeline "Find Your Superpower", stage **Lead**.
  5. **Goal:** "Tag added: `fys-buyer`". When it's met, the contact leaves this workflow.
  6. **Wait 1 hour.** Send email `FYS A1`. If tag `fys-sms-ok`: Send SMS `FYS SMS A1`.
  7. **Wait 1 day.** Send email `FYS A2`.
  8. **Wait 2 days.** Send email `FYS A3`.
- If the 2-step form isn't used (`LEAD_WEBHOOK_URL` left empty), W1 never runs. That's fine.

### W2: Kajabi purchase router
- **Trigger:** Inbound Webhook from Kajabi (Route A), **or** none if you're using Route B (Zapier adds the tags directly, so skip W2).
- **Allow re-entry:** ON (one contact can buy several offers).
- **Actions:**
  1. **Create/Update Contact** from the webhook (email, first name, last name, phone).
  2. **If/Else on the offer** (name or ID from the sample request):
     - Masterclass ($27) → **Add tag** `fys-buyer`
     - Superpower Finder + Ikigai (bump) → **Add tag** `fys-bump`. If Kajabi sends the bump inside the masterclass purchase instead of separately, check the order items or the total, and ask the user.
     - First Offer & Launch Kit ($197) → **Add tag** `fys-oto1`
     - Built and Wired ($397) → **Add tag** `fys-oto2`
     - Built and Wired downsell ($297) → **Add tags** `fys-oto2` and `fys-oto2-ds`
  3. Don't send any messages here. Each tag starts its own workflow.

### W3: Masterclass onboarding
- **Trigger:** Contact tag added = `fys-buyer`.
- **Actions:**
  1. **Update Opportunity** → stage **Bought Masterclass** (create it if missing).
  2. **Remove from workflow** W1. (The goal already does this. This is a safety net.)
  3. Send email `FYS B1`. If tag `fys-sms-ok`: Send SMS `FYS SMS B1` (or WhatsApp `fys_access_ready`; see the WhatsApp file for which channel).
  4. **Wait 1 day** → email `FYS B2`.
  5. **Wait 2 days** → email `FYS B3`.
  6. **Wait 2 days** → email `FYS B4`.
  7. **Wait 2 days** → **If** the contact has tag `fys-booked`: end. **Else:** email `FYS B5`.

### W4: Order bump
- **Trigger:** Contact tag added = `fys-bump`.
- **Actions:** **Wait 10 minutes** (so it arrives after the welcome email) → email `FYS C1`.

### W5: First Offer & Launch Kit
- **Trigger:** Contact tag added = `fys-oto1`.
- **Actions:**
  1. **Update Opportunity** → **Bought Upsell**.
  2. Wait 15 minutes → email `FYS D1`.
  3. Wait 3 days → email `FYS D2`.

### W6: Built and Wired workshop
- **Trigger:** Contact tag added = `fys-oto2`.
- **Actions:**
  1. **Update Opportunity** → **Bought Upsell**.
  2. Wait 15 minutes → email `FYS E1`. If tag `fys-sms-ok`: SMS `FYS SMS E1` (or WhatsApp `fys_workshop_seat`).
  3. Wait 3 days → email `FYS E2`.
- **Ask the user:** how do buyers sign up for a specific live session? If Karl uses a GHL calendar for the workshop sessions, set up reminders for it the same way as W7.

### W7: Call booked + reminders
- **Trigger:** **Customer Booked Appointment**, filtered to Karl's call calendar.
- **Actions:**
  1. **Add tag** `fys-booked`. **Update Opportunity** → **Call Booked**.
  2. Email `FYS F1`. If tag `fys-sms-ok`: SMS `FYS SMS F1` (or WhatsApp `fys_call_confirmed`).
  3. **Wait until 24 hours before the appointment** (use GHL's appointment-time wait). Then email `FYS F2`, plus SMS `FYS SMS F2` or WhatsApp `fys_call_reminder_24h` if `fys-sms-ok`.
  4. **Wait until 1 hour before the appointment.** If `fys-sms-ok`: SMS `FYS SMS F3` or WhatsApp `fys_call_reminder_1h`.
- **Check:** the calendar's own built-in notifications. If the calendar already sends confirmation and reminder emails, ask the user which to keep, so buyers don't get two of each.
- **Calendar settings:** ask the user whether to set the **redirect after booking** to the booking-confirmed page `/superpower-booked`.

### W8: Call outcome
- **Trigger:** **Appointment Status** changed, filtered to Karl's call calendar.
- **Allow re-entry:** ON.
- **Branches:**
  - Status = **No-show** → **Add tag** `fys-no-show` → **Update Opportunity** → **No-Show** → email `FYS F3`, plus SMS `FYS SMS F4` or WhatsApp `fys_call_missed` if `fys-sms-ok`.
  - Status = **Showed** → **Add tag** `fys-showed` → **Update Opportunity** → **Call Showed** → wait 2 hours → email `FYS F4`.
  - Status = **Cancelled** → **Remove tag** `fys-booked`.
- Someone must mark each call **Showed** or **No-show** in the calendar after it happens. Tell the user so Karl's team knows.

### W9: Team notifications
- **Trigger 1:** Tag added `fys-buyer`, `fys-oto1` or `fys-oto2` → **Internal notification** email `FYS N1` (and SMS `FYS SMS N1` if wanted).
- **Trigger 2:** Customer Booked Appointment (Karl's calendar) → **Internal notification** `FYS N2`.
- Ask the user who receives these.

## Step 9: Email templates, SMS and WhatsApp

1. Create every email as a GHL email template, using the exact names given in `messages/01-Email-Templates.md`. Paste the matching designed file from `messages/emails-html/` into the **Code / HTML** editor. Set the subject and preview text from the `.md` file.
2. Create every SMS in `messages/02-SMS-Templates.md` as a GHL SMS template, or paste the text straight into the workflow's SMS action.
3. If the user wants WhatsApp: submit every template in `messages/03-WhatsApp-Templates.md` to Meta for approval. Use them only once they're approved.
4. Send each email template to the **user's own test email** (GHL's "Send test"), and ask them to check it on their phone **and** desktop:
   - the logo and photo show
   - the button works
   - the merge fields fill in (no `{{…}}` left showing)
   - nothing is cut off
   - it isn't in spam

   Fix any problem before you move on.

## Step 10: Page settings that link to these

Fill these in on the pages (see `START-HERE.md` Part 4):
- **Main Lander v2:** `LEAD_WEBHOOK_URL` = W1 webhook URL.
- **All pages:** `PRIVACY_URL`, `TERMS_URL` and `DISCLAIMER_URL` = Karl's legal pages (ask the user for the links; Karl may already have them on successwithkarl.com). `CONTACT_URL` is already set to email Karl.
- **Booking page:** `CALENDAR_EMBED_URL` = Karl's call calendar.

## Step 11: Tracking (optional; ask the user)

- **Meta Pixel / Google Analytics:** if Karl runs ads, ask for the Pixel ID and GA4 ID. Add the code under **Funnel → Settings → Tracking code (Head)**, once for the whole funnel. The sales page then sends `Lead` (2-step form) and `InitiateCheckout` (button click) by itself.
- **Purchase events:** add the same Pixel ID and GA4 ID in **Kajabi's** analytics settings, so the purchase is counted on Kajabi's checkout.

## Step 12: Full test (with the user)

Use a test contact (the user's own email and phone). **No real card payments.** Purchases are tested with a 100%-off Kajabi coupon, made by the user.

| # | Test | Expected |
|---|---|---|
| 1 | Fill in the sales page Step 1 form, tick the box, stop at checkout | Contact created with tags `fys-lead` + `fys-sms-ok`, opt-in SMS received, opportunity at **Lead** |
| 2 | Wait 1 hour (or temporarily set the wait to 1 minute, then set it back) | Email A1 + SMS A1 received |
| 3 | Complete the $27 order (coupon) with the bump | Tags `fys-buyer` + `fys-bump`; emails B1 + C1; SMS B1; W1 stopped |
| 4 | Click NO on OTO 1, YES on OTO 2 (coupon) | Tag `fys-oto2`; email E1; opportunity at **Bought Upsell** |
| 5 | Book a call on the booking page | Lands on the booking-confirmed page; F1 email + SMS; tag `fys-booked`; team notified |
| 6 | Mark the appointment No-show | F3 email + F4 SMS; tag `fys-no-show` |
| 7 | Reply STOP to an SMS | Contact set to DND for SMS; no more texts |
| 8 | Click every link in every email | Each goes to the right page |
| 9 | Click Privacy, Terms, Disclaimer and Contact in each page footer | Each opens the right page |

Run every test on the **temporary links**, with the **`fys-test`** contacts. Record the result of each row (pass/fail, with a screenshot or the user's confirmation). Set any shortened waits back to their real times. **Keep** the test contacts until the user says the test phase is over.

## Step 13: Report to the user

List:
- every workflow, and whether it's Draft or Published
- every template created
- the Kajabi connection route used, and whether the test passed
- A2P, email domain and WhatsApp status
- every `[NEED FROM CLIENT]` item still open
- the test results table from Step 12, and the temporary link of every page

---

## Step 14: Go-live checklist (DON'T DO THIS NOW; only when the user starts the go-live job)

For later, so nothing is missed when Karl approves the switch:
1. Connect Karl's real domain to the funnel, and decide with Karl whether v2 replaces the current `/superpower` page.
2. Update every link from temporary to real:
   - page settings (`NO_URL`, `BOOKING_URL`, `CHECKOUT_URL`, `YES_URL`)
   - custom values (`fys_booking_url`, `fys_checkout_url`)
   - Kajabi redirects
   - the calendar's after-booking redirect
3. Switch from the `TEST –` Kajabi offers and calendar to the real ones (and their webhooks).
4. Remove the `fys-test` gate from W1–W9.
5. Make sure A2P 10DLC and the email sending domain are approved.
6. Run Step 12 once more on the live links with one real (refunded) purchase, and only with Karl's OK.
