# FulSecure Insurance Brokers website

Website for FulSecure Insurance Brokers Private Limited (IRDAI Direct Broker, Life & General, Reg. No. 1203).
The structure follows the Equirus Raghnall site map, without the reinsurance and blog sections, and adds a POSP section.

Built with Next.js (App Router) and React. Every page is generated as static HTML at build time, and the interactive parts (dial, cover finder, menus, forms, FAQ) are hydrated with React.

## Pages (51)

- Core: home, about us, contact us, career, claim advocacy
- Private Clients hub and 15 product pages (`/private-clients/...`)
- Commercial hub and 24 product pages (`/commercial/...`)
- POSP programme (`/posp/`) and POSP registration form, in three steps (`/posp/register/`)
- Privacy policy, disclaimer, grievance redressal policy
- `sitemap.xml`, `robots.txt` and a 404 page

## Working on it

Requires Node 20.9 or newer.

```bash
npm install
npm run dev     # development server with hot reload, http://localhost:3000
npm run build   # production build
npm run start   # serve the production build, http://localhost:4321
```

| What to change | Where |
| --- | --- |
| Company details, email, address | `lib/site.js` |
| Phone number (now `[to be added]`) and WhatsApp (buttons shown but not working) | `phone`, `phoneHref`, `whatsapp` in `lib/site.js` |
| Private Clients product content | `lib/products-private.js` |
| Commercial product content | `lib/products-commercial.js` |
| Product icons and menu groupings | `lib/catalog.js` |
| Pages | `app/**/page.jsx` |
| Header, footer, dial, cover finder, forms | `components/` |
| Colours, type and layout | `app/globals.css` (tokens at the top) |
| Security headers (CSP, HSTS and others) | `next.config.mjs` |
| Design decisions and palette | `DESIGN.md` |

## Deploying on Vercel

Import the repository in Vercel. `vercel.json` selects the Next.js framework preset; no other build settings are needed.
Add these environment variables in Vercel under Project → Settings → Environment Variables:

- `SITE_URL`: the live domain, for example `https://www.fulsecure.in`. Used for canonical links and the sitemap.
- `FORM_ENDPOINT` (optional): a URL that accepts a JSON POST, such as Formspree or a Google Apps Script web app.
  Without it, the forms send nothing anywhere: after checking the fields they tell the visitor that online forms are not switched on yet and give the email address.

Both are read at build time, so redeploy after changing them.
