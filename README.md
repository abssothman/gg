# [Business Name] — Practical AI education in Swahili

A lightweight, bilingual English/Swahili website for practical AI education and consultancy. It uses plain HTML, CSS and JavaScript, without a framework or third-party runtime dependencies.

## Routes

- `/` Home
- `/about` About / Kuhusu Sisi
- `/learn-ai` Learn AI / Jifunze AI
- `/students` For Students / Kwa Wanafunzi
- `/organizations` For Organizations / Kwa Mashirika
- `/consultancy` Consultancy / Ushauri wa AI
- `/glossary` AI Glossary / Kamusi ya AI
- `/contact` Contact / Wasiliana Nasi

## Local development

Run `node server.js` from the project root. The server listens on `PORT` or port `3000` and serves the `public/` folder with direct-route fallback.

## Before launch

1. Replace `[Business Name]` consistently in `public/index.html`, `public/app.js`, and the page metadata.
2. Set `CONTACT_EMAIL` and `CONTACT_WHATSAPP` at the top of `public/app.js` to verified contact details. The email form uses a `mailto:` handoff and therefore requires the visitor to have an email app. To deliver directly without relying on visitor email software, connect a form-processing service and configure its endpoint securely.
3. Replace `[email address]` and `[WhatsApp number]` display placeholders after confirming those details.
4. Add only verified lesson material and glossary entries when available. `glossaryEntries` in `public/app.js` is intentionally empty; its search interface is ready for future entries.

No business claims, prices, staff, testimonials, partner logos, lesson catalog, or contact destinations have been invented.
