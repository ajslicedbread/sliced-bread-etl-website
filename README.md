# Sliced Bread ETL website

Static website for Sliced Bread ETL, the data migration tool for Salesforce. It is built from the "Sliced Bread ETL website v2" design canvas.

Plain HTML, CSS and a small script. No build step and no dependencies.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `how-it-works.html` | How it works |
| `consultants.html` | For Salesforce consultants |
| `admins.html` | For Salesforce admins |
| `audit-trail.html` | Audit trail |
| `pricing.html` | Pricing |
| `trial.html` | Request a trial org |
| `demo.html` | Book a demo |

## Structure

```
assets/css/site.css   shared styles for every page
assets/js/site.js     "For who" menu, capability tabs and review carousel on the home page
assets/img/           logo, product screenshots and illustrations
```

All links are relative, so the site works from any folder or subpath.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Upload the repository root to any static host, such as GitHub Pages, Netlify, Vercel or Cloudflare Pages. No build command is needed. The publish directory is the root.

## Still placeholders in the design

These parts came over from the design as placeholders and need real content before launch:

- Request a trial org: the form has fields but no submit button and does not send anywhere yet. Connect it to your form or CRM tool.
- Book a demo: a booking calendar slot and a product walkthrough screenshot slot. Embed your scheduling tool.
- Audit trail: one image placeholder.

## Cookies and consent

Checked 28 December 2026. The site sets no cookies and runs no analytics, tag manager, visitor tracking or embeds, so no consent banner is in place. The only third-party request is Google Fonts (Poppins) in the `<head>` of every page.

A banner (Accept, Deny, privacy link, a way to change the choice later, optional scripts blocked until opt-in) is needed as soon as any of these is added:

- Google Analytics, Tag Manager or any visitor tracking
- The Calendly embed on the demo page
- The HubSpot form on the trial page
- Any other embed that sets cookies

Booking and trial requests must keep working after a visitor denies consent.
