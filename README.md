# [Business Name] — Practical AI education in Swahili

A lightweight bilingual English/Kiswahili website for practical AI education and guidance. Visitors choose one language at a time with the header switch. The site uses plain HTML, CSS and JavaScript with no runtime framework dependencies.

## Pages

- `/` Home
- `/about` About / Kuhusu Sisi
- `/audiences` Explore by audience / Gundua kulingana na hadhira
- `/organizations` Organizations / Mashirika (Coming soon)
- `/individuals` Individuals / Watu Binafsi
- `/students` Students / Wanafunzi
- `/employees` Employees / Wafanyakazi
- `/content-creators` Content creators / Wabunifu wa maudhui
- `/other` Other / Wengine
- `/newsletter` Newsletter / Jarida
- `/contact` Contact / Wasiliana Nasi

There is no standalone Consultancy page. The homepage describes the overall combination of practical AI education and real-world guidance.

## Local development

Run `node server.js` from the project root. The server listens on `PORT` or port `3000` and serves `public/` with direct-route fallback.

## Before launch

1. Replace `[Business Name]` in `public/index.html` and page metadata.
2. Set `CONTACT_EMAIL` and `CONTACT_WHATSAPP` in `public/app.js` to verified contact details. Contact delivery uses a `mailto:` handoff and requires the visitor's email app. For direct submission, connect a form-processing service.
3. Configure `NEWSLETTER_FORM_ENDPOINT` in `public/app.js` to a real newsletter subscription endpoint. Until then the page reports that sign-up is not connected.
4. Add confirmed audience-specific lesson and training information when available. The organization page intentionally says “Coming soon.”

No testimonials, statistics, team members, partners, prices, newsletter editions, or other sample content are invented.
