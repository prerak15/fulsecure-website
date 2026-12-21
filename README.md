# FulSecure Insurance Brokers website

Website for FulSecure Insurance Brokers Private Limited (IRDAI Direct Broker, Life & General, Reg. No. 1203).
The structure follows the Equirus Raghnall site map, without the reinsurance and blog sections, and adds a POSP section.

Built with Next.js (App Router) and React. Every page is generated as static HTML at build time, and the interactive parts (dial, cover finder, menus, forms, FAQ) are hydrated with React.

## Pages (52)

- Core: home, about us, contact us, career, claim advocacy
- Private Clients hub and 16 product pages (`/private-clients/...`)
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
| Phone number and WhatsApp number | `phone`, `phoneHref`, `whatsapp` in `lib/site.js` |
| Private Clients product content | `lib/products-private.js` |
| Commercial product content | `lib/products-commercial.js` |
| Product icons and menu groupings | `lib/catalog.js` |
| Pages | `app/**/page.jsx` |
| Header, footer, dial, cover finder, forms | `components/` |
| Colours, type and layout | `app/globals.css` (tokens at the top) |
| Security headers (CSP, HSTS and others) | `next.config.mjs` |
| Where form submissions go, and who gets the alerts | `google-apps-script/Code.gs` |
| Design decisions and palette | `DESIGN.md` |

## Deploying on Vercel

Import the repository in Vercel. `vercel.json` selects the Next.js framework preset; no other build settings are needed.
Add these environment variables in Vercel under Project → Settings → Environment Variables:

- `SITE_URL`: the live domain, for example `https://www.fulsecure.in`. Used for canonical links and the sitemap.
- `FORM_ENDPOINT`: the Google Apps Script web app URL, ending in `/exec`. See "Website forms" below.
  Without it, the forms send nothing anywhere: after checking the fields they tell the visitor that online forms are not switched on yet and give the phone number.

Both are read at build time, so redeploy after changing them.

## Website forms

The enquiry and POSP forms send their data to a Google Apps Script web app. It saves each submission as a row in a Google Sheet and emails an alert to the `alertEmail` set for that form: enquiries go to consult@fulsecure.com and POSP registrations to posp@fulsecure.com.

### First-time setup

Use a Google account that belongs to FulSecure. It will own the customer data, and the alerts are sent from it.

1. Sign in to that account, create a blank Google Sheet and name it, for example, "FulSecure website leads".
2. In the Sheet, open Extensions → Apps Script. Delete the sample code, paste in all of `google-apps-script/Code.gs` and save.
3. Choose `setup` in the function list, click Run and approve the permissions. Google may warn that the app is unverified, because it is your own script: choose Advanced, then continue.
   Two tabs appear in the Sheet and a test email goes to `DEFAULT_ALERT_EMAIL`.
4. Click Deploy → New deployment → Web app. Set "Execute as" to **Me** and "Who has access" to **Anyone**, then deploy.
   "Anyone" lets website visitors submit the forms. It does not let them see the Sheet.
5. Copy the web app URL ending in `/exec`. Opening it in a private window should show "FulSecure form receiver is running."
6. In Vercel, add the URL as `FORM_ENDPOINT` and redeploy the site.
7. Submit each form once on the live site, check the Sheet and the inbox, then delete the test rows.

### Good to know

- Share the Sheet only with people who should see customer details.
- Do not rename the two tabs or move their columns. Staff can add columns to the right, such as "Status".
- A filled hidden field marks a row "Possible spam". Those rows are saved, but no alert is sent.
- A regular Gmail account can email 100 recipients a day. Past that, submissions are still saved, without an alert.
- After changing the script, use Deploy → Manage deployments → Edit → New version. That keeps the same URL.
