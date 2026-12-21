# Prompt to paste into Claude Duet

Copy everything in the box below into Claude Duet, together with the unzipped package folder.

```
You're helping me build a complete sales funnel for my client, Karl Jacobi ("Find Your Superpower" masterclass). The pages are built in GoHighLevel, and checkout plus course delivery are in Kajabi.

Everything is already written and coded in the folder I'm giving you. Start by reading START-HERE.md fully, then 02-Automations-Build-Guide.md, then the files in messages/ and checkout/. Don't start clicking until you've read them.

Then work through it in the build order in START-HERE.md:
1. Check the GHL account (read only) and tell me what's set up and what's missing.
2. Build the 7 GHL funnel pages from the code/ folder (one Custom JS/HTML element per page) and fill in their settings.
3. Set up the Kajabi checkout and offers, and connect every button and redirect.
4. Build the custom values, tags, custom fields, pipeline, Kajabi-to-GHL connection, calendar setup, and workflows W1–W9 with all email, SMS and WhatsApp templates.
5. Run the full test plan with me, then give me the final report.

This is a TEST build, not a production launch:
- Everything must really work end to end (pages, Kajabi checkout, webhooks, emails, SMS/WhatsApp, booking), but only on a temporary link and only for test contacts tagged fys-test. Follow Step 0 in 02-Automations-Build-Guide.md exactly.
- Never use Karl's live domain or his live /superpower page, and never let a real customer get a test message.
- A step is only done when a test contact has gone through it and I've seen it work. Don't guess or assume; test it.
- Use the designed HTML emails in messages/emails-html/ (paste into GHL's code editor), and send me a test of each one before moving on.
- Don't do the go-live checklist (Step 14). That's a separate job.

Rules:
- Ask me before you save, publish, delete, rename or overwrite anything, and before you turn on anything that costs money.
- Never publish pages or workflows without my OK. Don't change domains, billing, payment settings or account settings. Never type passwords or card details; I'll do logins.
- Don't touch Karl's existing live page at /superpower.
- Only edit the settings block at the top of each page's code. Don't rewrite the code or the copy.
- Never mention Claude, Duet, AI assistants or who built this anywhere the client can see.
- Don't invent anything marked [NEED FROM CLIENT]. Collect those into a list for me.
- Work one step at a time. After each step, tell me what you did and what's next.
```
