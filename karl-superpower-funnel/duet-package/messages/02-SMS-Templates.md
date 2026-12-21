# SMS Templates: Find Your Superpower Funnel

**Rules (read first)**
- Send SMS **only** to contacts with the tag **`fys-sms-ok`**. They ticked the text-message box on the sales page. Every SMS step in the workflows starts with this check.
- **US numbers need A2P 10DLC registration** before GHL can send SMS. Check **Settings → Phone Numbers → Trust Center**. If it isn't approved, don't turn SMS steps on; tell the user. Registration has fees, so the user or Karl must submit it. The text to paste in is at the bottom of this file.
- The **first** SMS a contact gets must include "Reply STOP to opt out." GHL handles STOP replies automatically.
- Keep each message to 1 segment (160 characters) where possible. Plain text only, no emoji.
- Add them in GHL under **Marketing → Templates → SMS** (or **Settings → Templates**), using the names below. Each workflow then uses **"Send SMS → template"**.
- Before you save, check merge fields in GHL's picker. Links come from custom values; GHL's link shortening and tracking can stay on.

---

| Name | When | Message |
|---|---|---|
| `FYS SMS A1 – Lead, no purchase` | W1, 1 hour after lead (skip if `fys-buyer`) | Hi {{contact.first_name}}, it's Karl Jacobi. Your Find Your Superpower order didn't go through. Pick up where you left off: {{custom_values.fys_checkout_url}} Reply STOP to opt out. |
| `FYS SMS B1 – Welcome` | W3, right after purchase | Hi {{contact.first_name}}, it's Karl. You're in! Your Find Your Superpower login is in your email (check spam). Log in: {{custom_values.fys_login_url}} Reply STOP to opt out. |
| `FYS SMS E1 – Workshop` | W6, right after OTO 2 purchase | {{contact.first_name}}, your Built and Wired seat is saved. Please take your DISC and Enneagram tests, then email both reports to Karl. Details are in your email. |
| `FYS SMS F1 – Call confirmed` | W7, right after booking | Hi {{contact.first_name}}, you're booked with Karl Jacobi on {{appointment.only_start_date}} at {{appointment.only_start_time}} {{appointment.timezone}}. Reschedule: {{appointment.reschedule_link}} Reply STOP to opt out. |
| `FYS SMS F2 – Reminder 24h` | W7, 24 hours before | Reminder: your call with Karl is tomorrow at {{appointment.only_start_time}} {{appointment.timezone}}. Bring your workbook pages. Reschedule: {{appointment.reschedule_link}} |
| `FYS SMS F3 – Reminder 1h` | W7, 1 hour before | {{contact.first_name}}, your call with Karl starts in 1 hour. Join here: {{appointment.meeting_location}} |
| `FYS SMS F4 – Missed call` | W8, when the call is marked no-show | Hi {{contact.first_name}}, sorry we missed you today. Want to pick a new time? {{custom_values.fys_booking_url}} - Karl |

**Internal (to Karl or his team, if the user wants it):**

| Name | Message |
|---|---|
| `FYS SMS N1 – New sale` | New FYS sale: {{contact.first_name}} {{contact.last_name}}, {{contact.email}} |
| `FYS SMS N2 – Call booked` | Call booked: {{contact.first_name}} {{contact.last_name}}, {{appointment.only_start_date}} {{appointment.only_start_time}} |

---

## A2P 10DLC registration text (for the user to paste into the Trust Center)

**Use case:** Mixed (account notifications + customer care)

**Campaign description:**
Karl Jacobi (Success With Karl) sends text messages to people who sign up for the Find Your Superpower Masterclass and tick an optional box agreeing to texts. Messages include order and login reminders, appointment confirmations and reminders for calls they booked, and replies to their questions. Message frequency varies. Users can reply STOP to opt out at any time.

**Sample message 1:**
Hi Jane, it's Karl. You're in! Your Find Your Superpower login is in your email (check spam). Log in: https://example.com/login Reply STOP to opt out.

**Sample message 2:**
Hi Jane, you're booked with Karl Jacobi on Dec 30 at 11:00 AM ET. Reschedule: https://example.com/r Reply STOP to opt out.

**How customers opt in:**
On the order form at go.successwithkarl.com, customers enter their name, email and an optional mobile number. A separate checkbox, unticked by default, says: "Yes, text me (SMS or WhatsApp) my access details and call reminders from Karl Jacobi. Optional. Msg & data rates may apply. Reply STOP to opt out." Texts are only sent if the box is ticked. Consent is not required to buy.

**Opt-in confirmation message:**
Karl Jacobi: You're subscribed to order and call reminders. Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out.

**Help message:**
Karl Jacobi: For help, email {{support email}}. Reply STOP to opt out.

**Opt-out message:**
Karl Jacobi: You're unsubscribed and won't get more messages. Reply START to resubscribe.

**Privacy policy link:** [NEED FROM CLIENT: Privacy Policy URL. It must say that phone numbers aren't shared or sold for marketing.]
