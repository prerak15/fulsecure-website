import { SITE, waLink } from './site.mjs';

// Phone: a call link when a number is set, otherwise plain placeholder text.
export const tel = () => (SITE.phoneHref ? `<a href="${SITE.phoneHref}">${esc(SITE.phone)}</a>` : esc(SITE.phone));
// WhatsApp: always shown. With SITE.whatsapp empty the buttons have no link and do nothing when clicked.
export const waAttrs = (msg) =>
  SITE.whatsapp ? `href="${waLink(msg)}" target="_blank" rel="noopener"` : 'role="link" aria-disabled="true" title="WhatsApp coming soon"';
export const waBtn = (msg, label, cls = 'btn btn-wa') => `<a class="${cls}" ${waAttrs(msg)}>${ICON.wa} ${label}</a>`;
export const waText = (msg, label) => `<a ${waAttrs(msg)}>${label}</a>`;
// What the forms tell visitors as the way to reach FulSecure directly.
export const contactHint = () => (SITE.phoneHref ? `call ${SITE.phone}` : `email ${SITE.email}`);
import { PRIVATE_GROUPS, PRIVATE_PRODUCTS } from './products-private.mjs';
import { COMMERCIAL_GROUPS, COMMERCIAL_PRODUCTS } from './products-commercial.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const bySlug = (list) => Object.fromEntries(list.map((p) => [p.slug, p]));
export const PRIVATE = bySlug(PRIVATE_PRODUCTS);
export const COMMERCIAL = bySlug(COMMERCIAL_PRODUCTS);
export const productUrl = (hub, slug) => `/${hub}/${slug}/`;

export const ICON = {
  chev: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.68-1.42 1.32-1.96 1.37-.5.05-.97.23-3.27-.68-2.76-1.09-4.5-3.92-4.64-4.1-.13-.18-1.1-1.47-1.1-2.8 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.55.8 1.9.87 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.56.16.27.72 1.18 1.54 1.92 1.06.94 1.95 1.24 2.23 1.38.27.13.43.11.59-.07.16-.18.68-.8.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.33z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
};

function megaPanel(hub, groups, map, label) {
  const cols = groups.map((g) => `
        <div><h4>${esc(g.title)}</h4><ul>${g.slugs.map((s) => `<li><a href="${productUrl(hub, s)}">${esc(map[s].name)}</a></li>`).join('')}</ul></div>`).join('');
  return `<div class="mega" id="mega-${hub}"><div class="mega-grid">${cols}
      </div><p class="mega-foot"><a href="/${hub}/">See all ${esc(label)}</a></p></div>`;
}

function header(path) {
  const cur = (p) => (path === p ? ' aria-current="page"' : '');
  const inHub = (hub) => (path.startsWith(`/${hub}/`) ? ' current' : '');
  return `
<a class="skip" href="#main">Skip to content</a>
<div class="regbar"><div class="wrap">
  <span>IRDAI ${esc(SITE.category)} — Registration No. ${SITE.regNo}</span>
  <span class="contacts">${SITE.phoneHref ? tel() : ""}<a href="mailto:${SITE.email}">${SITE.email}</a></span>
</div></div>
<header class="header">
  <div class="wrap header-in">
    <a class="logo" href="/" aria-label="FulSecure Insurance Brokers home"><img src="/assets/img/fulsecure-logo.jpg" alt="FulSecure — 360° Security ka Sahi Tick" width="440" height="149"></a>
    <button class="burger" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span></span></button>
    <nav class="nav" id="site-nav" aria-label="Main">
      <div class="nav-item${inHub('private-clients')}">
        <button type="button" aria-expanded="false" aria-controls="mega-private-clients">Private Clients ${ICON.chev}</button>
        ${megaPanel('private-clients', PRIVATE_GROUPS, PRIVATE, 'Private Clients covers')}
      </div>
      <div class="nav-item${inHub('commercial')}">
        <button type="button" aria-expanded="false" aria-controls="mega-commercial">Commercial ${ICON.chev}</button>
        ${megaPanel('commercial', COMMERCIAL_GROUPS, COMMERCIAL, 'Commercial covers')}
      </div>
      <div class="nav-item"><a href="/claim-advocacy/"${cur('/claim-advocacy/')}>Claims</a></div>
      <div class="nav-item"><a href="/posp/"${cur('/posp/')}>Become a POSP</a></div>
      <div class="nav-item"><a href="/about-us/"${cur('/about-us/')}>About</a></div>
      <div class="nav-item"><a href="/contact-us/"${cur('/contact-us/')}>Contact</a></div>
      <div class="mobile-cta">
        <a class="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</a>
        <a class="btn btn-line" href="/posp/register/">Register as POSP</a>
      </div>
    </nav>
    <div class="header-cta">
      <a class="btn btn-line" href="/posp/register/">Register as POSP</a>
      <a class="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</a>
    </div>
  </div>
</header>`;
}

function footer() {
  const top = (hub, map, slugs) => slugs.map((s) => `<li><a href="${productUrl(hub, s)}">${esc(map[s].name)}</a></li>`).join('');
  return `
<footer class="footer">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="/assets/img/fulsecure-logo.jpg" alt="FulSecure" width="440" height="149" loading="lazy">
        <p>An IRDAI-licensed insurance broker in Jalandhar. We compare insurers, place your cover and stay with you through every claim.</p>
      </div>
      <div><h3>Private Clients</h3><ul>${top('private-clients', PRIVATE, ['private-car-insurance', 'two-wheeler-insurance', 'health-insurance', 'term-life-insurance', 'travel-insurance'])}<li><a href="/private-clients/">All private covers</a></li></ul></div>
      <div><h3>Commercial</h3><ul>${top('commercial', COMMERCIAL, ['industrial-all-risk-insurance', 'group-health-insurance', 'commercial-general-liability-insurance', 'cyber-crime-insurance', 'surety-bonds'])}<li><a href="/commercial/">All commercial covers</a></li></ul></div>
      <div><h3>Company</h3><ul>
        <li><a href="/about-us/">About us</a></li>
        <li><a href="/claim-advocacy/">Claim advocacy</a></li>
        <li><a href="/posp/">Become a POSP</a></li>
        <li><a href="/career/">Career</a></li>
        <li><a href="/contact-us/">Contact us</a></li>
      </ul></div>
      <div><h3>Policies</h3><ul>
        <li><a href="/privacy-policy/">Privacy policy</a></li>
        <li><a href="/disclaimer/">Disclaimer</a></li>
        <li><a href="/grievance-redressal-policy/">Grievance redressal</a></li>
        <li><a href="/sitemap.xml">Sitemap</a></li>
      </ul></div>
    </div>
    <div class="foot-legal">
      <p><strong>${esc(SITE.name)}</strong><br>
      ${esc(SITE.category)} — IRDAI Registration No. ${SITE.regNo}, granted ${SITE.licenceDate}<br>
      CIN: ${SITE.cin}<br>
      Registered office: ${esc(SITE.address)}<br>
      Email: <a href="mailto:${SITE.email}">${SITE.email}</a> &nbsp;|&nbsp; Phone: ${tel()} &nbsp;|&nbsp; Grievance Officer: ${esc(SITE.grievanceOfficer)}</p>
      <p>Insurance is the subject matter of solicitation. FulSecure is an insurance broker and does not underwrite risk or act as an insurer. Product information is a summary; read the policy wording and sales brochure carefully before concluding a sale.</p>
      <p>IRDAI is not involved in activities like selling insurance policies, announcing bonus or investment of premiums. Public receiving such phone calls are requested to lodge a police complaint.</p>
      <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(SITE.name)}. All rights reserved.</p>
    </div>
  </div>
</footer>
<a class="wa-float" ${waAttrs('Hi FulSecure, I would like help with insurance.')}>${ICON.wa}<span>WhatsApp us</span></a>`;
}

export function page({ path, title, description, body, schema }) {
  const canonical = SITE.url + path;
  const fullTitle = path === '/' ? `${SITE.short} Insurance Brokers | ${SITE.tagline}` : `${title} | FulSecure Insurance Brokers`;
  const org = {
    '@context': 'https://schema.org', '@type': 'InsuranceAgency', name: SITE.name, url: SITE.url + '/',
    logo: SITE.url + '/assets/img/fulsecure-logo.jpg', email: SITE.email, ...(SITE.phoneHref ? { telephone: SITE.phoneHref.replace('tel:', '') } : {}),
    address: { '@type': 'PostalAddress', streetAddress: 'BII-365/SL, New Sodal Nagar', addressLocality: 'Jalandhar', addressRegion: 'Punjab', postalCode: '144001', addressCountry: 'IN' },
  };
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/fulsecure-logo.jpg">
<meta name="theme-color" content="#0C2F57">
<meta name="form-endpoint" content="${esc(SITE.formEndpoint)}">
<meta name="contact-hint" content="${esc(contactHint())}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css">
<script type="application/ld+json">${JSON.stringify(schema || org)}</script>
</head>
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}

export function crumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map(([label, href]) => (href ? `<li><a href="${href}">${esc(label)}</a></li>` : `<li aria-current="page">${esc(label)}</li>`))
    .join('')}</ol></nav>`;
}

/* ---------- Customer enquiry form (shared by contact and product pages) ---------- */
export function enquiryOptions(selected = '') {
  const grp = (label, hub, groups, map) =>
    `<optgroup label="${esc(label)}">${groups.flatMap((g) => g.slugs).map((s) => `<option${map[s].name === selected ? ' selected' : ''}>${esc(map[s].name)}</option>`).join('')}</optgroup>`;
  return `<option value="">Choose a cover</option>${grp('Private Clients', 'private-clients', PRIVATE_GROUPS, PRIVATE)}${grp('Commercial', 'commercial', COMMERCIAL_GROUPS, COMMERCIAL)}<optgroup label="Other"><option${selected === 'Help with a claim' ? ' selected' : ''}>Help with a claim</option><option>Review my existing policies</option><option>Something else</option></optgroup>`;
}

const field = (id, label, input, { full = false, optional = false, err = '' } = {}) =>
  `<div class="field${full ? ' full' : ''}"><label for="${id}">${label}${optional ? ' <span class="opt">(optional)</span>' : ''}</label>${input}${err ? `<p class="err" id="${id}-err">${err}</p>` : ''}</div>`;

export function enquiryForm({ id = 'enquiry', heading = 'Get a free quote', intro = 'Tell us what you need. A FulSecure advisor will call you within one working day.', product = '', oneCol = false } = {}) {
  const p = `${id}-`;
  return `
<div class="form-panel${oneCol ? ' one-col' : ''}" id="${id}">
  <form data-form="Customer enquiry" novalidate>
    <h2>${esc(heading)}</h2>
    <p>${esc(intro)}</p>
    <div class="fgrid">
      ${field(p + 'name', 'Full name', `<input id="${p}name" name="Name" autocomplete="name" required aria-describedby="${p}name-err">`, { full: true, err: 'Enter your name.' })}
      ${field(p + 'mobile', 'Mobile number', `<input id="${p}mobile" name="Mobile" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel-national" required data-mobile aria-describedby="${p}mobile-err">`, { err: 'Enter a 10-digit mobile number.' })}
      ${field(p + 'city', 'City', `<input id="${p}city" name="City" autocomplete="address-level2" required aria-describedby="${p}city-err">`, { err: 'Enter your city.' })}
      ${field(p + 'email', 'Email', `<input id="${p}email" name="Email" type="email" autocomplete="email" aria-describedby="${p}email-err">`, { full: true, optional: true, err: 'Enter a valid email address, or leave this blank.' })}
      ${field(p + 'cover', 'What do you need?', `<select id="${p}cover" name="Cover" required aria-describedby="${p}cover-err">${enquiryOptions(product)}</select>`, { full: true, err: 'Choose a cover.' })}
      ${field(p + 'msg', 'Anything we should know?', `<textarea id="${p}msg" name="Message" rows="3"></textarea>`, { full: true, optional: true })}
    </div>
    <label class="consent"><input type="checkbox" name="Consent" value="Yes" required> I agree that FulSecure Insurance Brokers may contact me by call, SMS, WhatsApp or email about my enquiry, even if my number is on the DND registry.</label>
    <button class="btn btn-primary" type="submit">Request a call back</button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>
  <div class="form-done" hidden tabindex="-1">
    <div class="big-tick"></div>
    <h3>Request sent</h3>
    <p data-done-msg>Thank you. A FulSecure advisor will call you within one working day.</p>
  </div>
</div>`;
}

export { field };
