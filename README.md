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
assets/js/site.js     "For who" menu and the capability tabs on the home page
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

- Home: four customer logo slots and the customer review card.
- Request a trial org: the form has fields but no submit button and does not send anywhere yet. Connect it to your form or CRM tool.
- Book a demo: a booking calendar slot and a product walkthrough screenshot slot. Embed your scheduling tool.
- Audit trail: one image placeholder.
