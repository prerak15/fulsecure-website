# FulSecure Insurance Brokers — website

Static website for FulSecure Insurance Brokers Private Limited (IRDAI Direct Broker, Life & General, Reg. No. 1203).
The structure follows the Equirus Raghnall site map, minus the reinsurance and blog sections, plus a POSP section.

## Pages (51)

- Core: home, about us, contact us, career, claim advocacy
- Private Clients hub and 15 product pages (`/private-clients/...`)
- Commercial hub and 24 product pages (`/commercial/...`)
- POSP programme (`/posp/`) and POSP registration form (`/posp/register/`)
- Privacy policy, disclaimer, grievance redressal policy
- `sitemap.xml`, `robots.txt`, `404.html`

## Working on it

Requires Node 18 or newer. No dependencies to install.

```bash
npm run build   # writes the site into ./site
npm run serve   # preview at http://localhost:4321
```

| What to change | Where |
| --- | --- |
| Company details, phone, email, address | `src/site.mjs` |
| Phone number (now `[to be added]`) and WhatsApp (buttons shown but not working) | `phone`, `phoneHref`, `whatsapp` in `src/site.mjs` |
| Security headers (CSP, HSTS and others) | `vercel.json` |
| Private Clients product content | `src/products-private.mjs` |
| Commercial product content | `src/products-commercial.mjs` |
| Home, hubs, about, contact, claims, legal pages | `src/pages.mjs` |
| POSP pages and registration form | `src/posp.mjs` |
| Header, footer, shared enquiry form | `src/layout.mjs` |
| Styles and scripts | `assets/css/site.css`, `assets/js/site.js` |

## Deploying on Vercel

Import the repository in Vercel. `vercel.json` already sets the build command and output folder.
Add these environment variables in Vercel under Project → Settings → Environment Variables:

- `SITE_URL`: the live domain, for example `https://www.fulsecure.in`. Used for canonical links and the sitemap.
- `FORM_ENDPOINT` (optional): a URL that accepts a JSON POST, such as Formspree or a Google Apps Script web app.
  Without it, the forms send nothing anywhere: after checking the fields they tell the visitor that online forms are not switched on yet and give the phone number.
