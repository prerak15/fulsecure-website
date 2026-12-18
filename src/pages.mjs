import { SITE, waLink } from './site.mjs';
import { esc, page, crumbs, ICON, PRIVATE, COMMERCIAL, productUrl, enquiryForm } from './layout.mjs';
import { PRIVATE_GROUPS, PRIVATE_PRODUCTS } from './products-private.mjs';
import { COMMERCIAL_GROUPS, COMMERCIAL_PRODUCTS } from './products-commercial.mjs';

const HUBS = {
  'private-clients': {
    name: 'Private Clients', groups: PRIVATE_GROUPS, map: PRIVATE,
    title: 'Insurance for you and your family',
    lead: 'Car, bike, health, life, travel and the things that matter most at home. We compare plans across insurers and explain the fine print before you buy.',
    help: [
      ['We compare, you choose', 'We put plans from several insurers side by side, so you see the difference in cover, not just in price.'],
      ['Fine print in plain words', 'Waiting periods, sub-limits and exclusions explained before you pay, not after you claim.'],
      ['On your side at claim time', 'We file and follow up your claim with the insurer, and push back when a claim is short-paid.'],
    ],
  },
  commercial: {
    name: 'Commercial', groups: COMMERCIAL_GROUPS, map: COMMERCIAL,
    title: 'Insurance for businesses of every size',
    lead: 'Property, engineering, employee benefits, liability, cyber and specialty covers for shops, factories, contractors and corporates. We map your risks, then take them to the market.',
    help: [
      ['Risk mapping first', 'We visit, understand how your business runs and list what could go wrong before we ask insurers for quotes.'],
      ['Market placement', 'We take your risk to several insurers, negotiate terms and wordings, and recommend the best fit, not the first quote.'],
      ['Claims managed for you', 'From surveyor visits to final settlement, we prepare documents and argue your case with the insurer.'],
    ],
  },
};

/* ======================= HOME ======================= */
const DIAL = [
  ['Car', 'private-clients', 'private-car-insurance'],
  ['Bike', 'private-clients', 'two-wheeler-insurance'],
  ['Health', 'private-clients', 'health-insurance'],
  ['Life', 'private-clients', 'term-life-insurance'],
  ['Travel', 'private-clients', 'travel-insurance'],
  ['Shop & office', 'commercial', 'small-commercial-insurance'],
  ['Factory', 'commercial', 'industrial-all-risk-insurance'],
  ['Staff', 'commercial', 'group-health-insurance'],
  ['Cyber', 'commercial', 'cyber-crime-insurance'],
];

function dial() {
  const ticks = [];
  for (let d = 0; d < 360; d += 3) {
    const major = d % 30 === 0;
    const r1 = major ? 266 : 272, r2 = major ? 294 : 286;
    const a = (d * Math.PI) / 180;
    const p = (r) => [(300 + r * Math.sin(a)).toFixed(1), (300 - r * Math.cos(a)).toFixed(1)];
    const [x1, y1] = p(r1), [x2, y2] = p(r2);
    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${major ? ' class="major"' : ''}/>`);
  }
  const step = 360 / DIAL.length;
  const labels = DIAL.map(([label, hub, slug], i) => {
    const a = Math.round(i * step);
    return `<a class="dial-label" href="${productUrl(hub, slug)}" style="--a:${a}deg" data-angle="${a}">${esc(label)}</a>`;
  }).join('\n      ');
  return `
    <div class="dial" aria-label="Insurance we arrange">
      <svg class="dial-svg" viewBox="0 0 600 600" aria-hidden="true">
        <g class="dial-ticks">${ticks.join('')}</g>
        <circle class="dial-ring" cx="300" cy="300" r="196"/>
        <g class="dial-needle"><line x1="300" y1="300" x2="300" y2="112"/><circle cx="300" cy="112" r="6"/></g>
      </svg>
      <div class="dial-core">
        <div>
          <svg viewBox="0 0 120 90" aria-hidden="true">
            <defs><linearGradient id="tickGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7DA3C"/><stop offset=".55" stop-color="#3E9B35"/><stop offset="1" stop-color="#1A5EA8"/></linearGradient></defs>
            <path class="tick-path" d="M14 48 L44 76 L106 12"/>
          </svg>
          <span class="deg">360°</span>
          <span class="cap">Security ka Sahi Tick</span>
        </div>
      </div>
      ${labels}
    </div>`;
}

function doorGroups(hub) {
  const h = HUBS[hub];
  return h.groups.map((g) => `<div><h3>${esc(g.title)}</h3><ul>${g.slugs.map((s) => `<li><a href="${productUrl(hub, s)}">${esc(h.map[s].name)}</a></li>`).join('')}</ul></div>`).join('');
}

export function home() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>Every side of your life and business, covered right.</h1>
      <p class="lead">FulSecure is an IRDAI-licensed insurance broker based in Jalandhar. We compare plans from several insurers, place the cover that fits, and stand with you when you claim.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</a>
        <a class="btn btn-wa" href="${waLink('Hi FulSecure, I would like a quote.')}" target="_blank" rel="noopener">${ICON.wa} Chat on WhatsApp</a>
      </div>
      <div class="hero-facts">
        <div><strong>Life and general</strong>Direct broker licence</div>
        <div><strong>Reg. No. ${SITE.regNo}</strong>Registered with IRDAI</div>
        <div><strong>39 covers</strong>For families and businesses</div>
      </div>
    </div>
    ${dial()}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      <h2>A broker works for you, not for the insurer.</h2>
      <p class="lead">An agent represents one insurance company. As a broker, we represent you and can place your cover with any insurer we work with.</p>
    </div>
    <ol class="flow">
      <li><h3>We compare</h3><p>We understand what you need to protect and compare plans across insurers on cover, exclusions, claim record and price.</p></li>
      <li><h3>We place</h3><p>We recommend one plan and tell you why. Once you agree, we handle the proposal, inspection and policy issue.</p></li>
      <li><h3>We stand by you</h3><p>When you claim, we file it, chase the insurer and contest short settlements. Renewals and changes come through us too.</p></li>
    </ol>
  </div>
</section>

<section class="section tint">
  <div class="wrap">
    <div class="doors">
      <div class="door">
        <h2>Private Clients</h2>
        <p>Cover for you, your family, your vehicles and your home.</p>
        <div class="door-groups">${doorGroups('private-clients')}</div>
        <a class="btn btn-line" href="/private-clients/">All private covers</a>
      </div>
      <div class="door commercial">
        <h2>Commercial</h2>
        <p>Cover for your premises, projects, people and liabilities.</p>
        <div class="door-groups">${doorGroups('commercial')}</div>
        <a class="btn btn-light" href="/commercial/">All commercial covers</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split center">
    <div>
      <h2>Claim time is when a broker earns its keep.</h2>
      <p class="lead" style="margin-top:16px">Most people meet their insurer only when something has gone wrong. Our claims team prepares your documents, meets the surveyor with you and follows the claim until it is settled.</p>
      <div class="btn-row" style="margin-top:26px"><a class="btn btn-primary" href="/claim-advocacy/">How we handle claims</a></div>
    </div>
    <ul class="ticks">
      <li>Help with the first intimation to the insurer, the same day</li>
      <li>A checklist of exactly which documents the claim needs</li>
      <li>A FulSecure person at the surveyor's visit for large claims</li>
      <li>Follow-up until payment, with updates you don't have to chase</li>
      <li>A written challenge when a claim is rejected or cut without good reason</li>
    </ul>
  </div>
</section>

<section class="section tint">
  <div class="wrap split center">
    <div>
      <h2>Check our licence before you trust us.</h2>
      <p class="lead" style="margin-top:16px">Every insurance broker in India must be registered with the Insurance Regulatory and Development Authority of India. These are our details as issued.</p>
    </div>
    <div class="licence">
      <dl>
        <dt>Company</dt><dd>${esc(SITE.name)}</dd>
        <dt>Licence</dt><dd>${esc(SITE.category)}</dd>
        <dt>IRDAI Reg. No.</dt><dd>${SITE.regNo}</dd>
        <dt>Granted on</dt><dd>${SITE.licenceDate}</dd>
        <dt>CIN</dt><dd>${SITE.cin}</dd>
        <dt>Office</dt><dd>${esc(SITE.addressLines.join(', '))}</dd>
      </dl>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div>
      <h2>Sell insurance with a licensed broker behind you.</h2>
      <p>Join FulSecure as a Point of Sales Person (POSP). Get trained, certified and offer plans from several insurers, on your own time.</p>
    </div>
    <div class="btn-row">
      <a class="btn btn-light" href="/posp/">How POSP works</a>
      <a class="btn btn-line" style="color:#fff;border-color:#fff" href="/posp/register/">Register as POSP</a>
    </div>
  </div>
</section>`;
  return page({
    path: '/', title: 'Home',
    description: 'FulSecure Insurance Brokers is an IRDAI-licensed direct broker (life and general) in Jalandhar, Punjab. Compare car, health, life, travel and business insurance across insurers.',
    body,
  });
}

/* ======================= HUBS ======================= */
export function hub(key) {
  const h = HUBS[key];
  const groups = h.groups.map((g) => `
    <div class="group">
      <h2>${esc(g.title)}</h2>
      <ul class="plist">${g.slugs.map((s) => `<li><a href="${productUrl(key, s)}"><strong>${esc(h.map[s].name)}</strong><span>${esc(h.map[s].short)}</span>${ICON.arrow}</a></li>`).join('')}</ul>
    </div>`).join('');
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], [h.name]])}
    <h1>${esc(h.title)}</h1>
    <p class="lead">${esc(h.lead)}</p>
    <div class="btn-row"><a class="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</a><a class="btn btn-wa" href="${waLink(`Hi FulSecure, I need help with ${h.name.toLowerCase()} insurance.`)}" target="_blank" rel="noopener">${ICON.wa} Chat on WhatsApp</a></div>
  </div>
</section>
<section class="section"><div class="wrap">${groups}</div></section>
<section class="section tint">
  <div class="wrap">
    <div class="sec-head"><h2>How we work with you</h2></div>
    <div class="help-grid">${h.help.map(([t, p]) => `<div><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>`;
  return page({ path: `/${key}/`, title: `${h.name} Insurance`, description: h.lead, body });
}

/* ======================= PRODUCT ======================= */
export function product(key, p) {
  const h = HUBS[key];
  const group = h.groups.find((g) => g.slugs.includes(p.slug));
  const related = group.slugs.filter((s) => s !== p.slug);
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], [h.name, `/${key}/`], [p.name]])}
    <h1>${esc(p.name)}</h1>
    <p class="lead">${esc(p.short)}</p>
    <div class="btn-row"><a class="btn btn-primary" href="#quote">Get a quote</a><a class="btn btn-wa" href="${waLink(`Hi FulSecure, I would like a quote for ${p.name}.`)}" target="_blank" rel="noopener">${ICON.wa} Ask on WhatsApp</a></div>
  </div>
</section>
<section class="section">
  <div class="wrap product-body">
    <div>
      <div class="block measure"><p class="lead" style="color:var(--text)">${esc(p.intro)}</p></div>
      <div class="block"><h2>What it covers</h2><ul class="ticks">${p.covers.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="block"><h2>Who it is for</h2><ul class="ticks">${p.forWho.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="block"><h2>What is usually not covered</h2><ul class="crosses">${p.notCovered.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      ${p.note ? `<div class="block note"><p>${esc(p.note)}</p></div>` : ''}
      <div class="block"><h2>How FulSecure helps</h2><div class="help-grid">${h.help.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div>
      <div class="block"><h2>Related covers</h2><ul class="related">${related.map((s) => `<li><a href="${productUrl(key, s)}">${esc(h.map[s].name)}</a></li>`).join('')}<li><a href="/${key}/">All ${esc(h.name)} covers</a></li></ul></div>
      <p class="fineprint">Cover, exclusions, waiting periods and premiums differ between insurers and plans. This page is a summary to help you understand the product. Read the policy wording and sales brochure before you buy.</p>
    </div>
    <aside>${enquiryForm({ id: 'quote', heading: `Get a quote for ${p.name}`, intro: 'Share a few details and an advisor will call you with options from several insurers.', product: p.name, oneCol: true })}</aside>
  </div>
</section>`;
  return page({ path: productUrl(key, p.slug), title: p.name, description: `${p.short} Compare ${p.name.toLowerCase()} across insurers with FulSecure Insurance Brokers, Jalandhar.`, body });
}

/* ======================= ABOUT ======================= */
export function about() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], ['About us']])}
    <h1>We are FulSecure, an insurance broker from Jalandhar.</h1>
    <p class="lead">FulSecure Insurance Brokers Private Limited is registered with IRDAI as a direct broker for life and general insurance. We advise individuals, families and businesses, and arrange their cover with the insurer that suits them best.</p>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div class="measure">
      <h2>Why we started</h2>
      <p class="lead" style="margin-top:16px">Most people in Punjab buy insurance from whoever sells it to them first: a bank, a dealer or an agent tied to one company.</p>
      <p>That often means the wrong cover, a policy nobody explains, and no one to call when a claim gets stuck. We set up FulSecure to change that. As a broker we are not tied to any insurer. Our job is to understand what you need, find the right plan in the market and stay with you for as long as you hold it.</p>
      <p>Our tagline, <strong>360° Security ka Sahi Tick</strong>, is the promise: we look at everything you need to protect, and we make sure each part is ticked off correctly.</p>
    </div>
    <div class="licence">
      <dl>
        <dt>Company</dt><dd>${esc(SITE.name)}</dd>
        <dt>Licence</dt><dd>${esc(SITE.category)}</dd>
        <dt>IRDAI Reg. No.</dt><dd>${SITE.regNo}</dd>
        <dt>Granted on</dt><dd>${SITE.licenceDate}</dd>
        <dt>CIN</dt><dd>${SITE.cin}</dd>
        <dt>Registered office</dt><dd>${esc(SITE.address)}</dd>
      </dl>
    </div>
  </div>
</section>
<section class="section tint">
  <div class="wrap">
    <div class="sec-head"><h2>What we believe</h2></div>
    <div class="help-grid">
      <div><h3>Advice before sales</h3><p>We recommend what you need, even when a smaller policy means a smaller commission for us.</p></div>
      <div><h3>Plain words</h3><p>If you cannot explain your policy to your family after talking to us, we have not done our job.</p></div>
      <div><h3>Claims are the product</h3><p>A policy is a promise to pay. We judge ourselves by how claims go, not by how many policies we sell.</p></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="sec-head"><h2>What we do</h2><p class="lead">Two practices, one team.</p></div>
    <div class="doors">
      <div class="door"><h2>Private Clients</h2><p>Motor, health, life, travel and wealth protection for individuals and families.</p><a class="btn btn-line" href="/private-clients/">Explore Private Clients</a></div>
      <div class="door commercial"><h2>Commercial</h2><p>Property, engineering, employee benefits, liability, cyber and specialty risks for businesses.</p><a class="btn btn-light" href="/commercial/">Explore Commercial</a></div>
    </div>
  </div>
</section>`;
  return page({ path: '/about-us/', title: 'About us', description: 'FulSecure Insurance Brokers Private Limited is an IRDAI-licensed direct broker (life and general), Registration No. 1203, based in Jalandhar, Punjab.', body });
}

/* ======================= CONTACT ======================= */
export function contact() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], ['Contact us']])}
    <h1>Talk to an advisor</h1>
    <p class="lead">Call, WhatsApp or send the form. We reply within one working day, Monday to Saturday.</p>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div>
      <ul class="contact-list">
        <li><h3>Phone</h3><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li><h3>WhatsApp</h3><a href="${waLink('Hi FulSecure, I would like help with insurance.')}" target="_blank" rel="noopener">Chat with us on WhatsApp</a></li>
        <li><h3>Email</h3><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><h3>Office</h3><p>${esc(SITE.address)}</p><p class="small" style="margin-top:6px"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('New Sodal Nagar, Jalandhar, Punjab 144001')}" target="_blank" rel="noopener">Open in Google Maps</a></p></li>
        <li><h3>Complaints</h3><p style="font-weight:400;font-size:17px">Not happy with our service? Write to our Grievance Officer, ${esc(SITE.grievanceOfficer)}. <a href="/grievance-redressal-policy/">How we handle complaints</a></p></li>
        <li><h3>Want to work with us as a POSP?</h3><p style="font-weight:400;font-size:17px">Use the separate <a href="/posp/register/">POSP registration form</a> so it reaches our partner team.</p></li>
      </ul>
    </div>
    ${enquiryForm({ id: 'enquiry' })}
  </div>
</section>`;
  return page({ path: '/contact-us/', title: 'Contact us', description: `Contact FulSecure Insurance Brokers, Jalandhar. Call ${SITE.phone}, WhatsApp or send an enquiry for a free insurance quote.`, body });
}

/* ======================= CAREER ======================= */
export function career() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], ['Career']])}
    <h1>Build a career in insurance broking</h1>
    <p class="lead">We are a young broking firm in Jalandhar, growing our team in sales, servicing and claims. If you like solving problems for people, we would like to hear from you.</p>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div>
      <h2>Teams we hire for</h2>
      <ul class="ticks" style="margin-top:22px">
        <li><strong>Relationship managers</strong> for retail and SME clients in Punjab</li>
        <li><strong>Corporate sales</strong> for property, engineering, liability and employee benefits</li>
        <li><strong>Policy servicing</strong> for endorsements, renewals and documentation</li>
        <li><strong>Claims</strong> for motor, health and commercial claims support</li>
        <li><strong>Operations and compliance</strong></li>
      </ul>
    </div>
    <div class="form-panel">
      <h2>How to apply</h2>
      <p>Email your CV to <a href="mailto:${SITE.email}?subject=${encodeURIComponent('Job application: [role]')}">${SITE.email}</a> with the role you are applying for in the subject line. We reply to every application we can take forward.</p>
      <p class="small" style="margin-top:14px">Looking to sell insurance part-time instead of a job? See the <a href="/posp/">POSP programme</a>.</p>
      <p class="small" style="margin-top:14px">FulSecure never asks candidates for money at any stage of hiring. Report any such request to us.</p>
    </div>
  </div>
</section>`;
  return page({ path: '/career/', title: 'Career', description: 'Careers at FulSecure Insurance Brokers, Jalandhar: relationship managers, corporate sales, policy servicing and claims roles.', body });
}

/* ======================= CLAIM ADVOCACY ======================= */
export function claims() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], ['Claim advocacy']])}
    <h1>When you claim, we sit on your side of the table.</h1>
    <p class="lead">A claim is where insurance proves its worth. As your broker, we prepare it, present it and follow it until you are paid fairly.</p>
    <div class="btn-row"><a class="btn btn-primary" href="${SITE.phoneHref}">${ICON.phone} Call ${SITE.phone}</a><a class="btn btn-wa" href="${waLink('Hi FulSecure, I need help with a claim.')}" target="_blank" rel="noopener">${ICON.wa} Report a claim on WhatsApp</a></div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="sec-head"><h2>What happens when you call us</h2></div>
    <ol class="flow">
      <li><h3>Intimation</h3><p>Tell us as soon as something happens. We notify the insurer the same day and give you a claim number.</p></li>
      <li><h3>Documents and survey</h3><p>You get a checklist of exactly what is needed. For large losses, we attend the surveyor's visit with you.</p></li>
      <li><h3>Settlement</h3><p>We review the insurer's assessment line by line, challenge deductions that the policy does not support and follow up until payment.</p></li>
    </ol>
  </div>
</section>
<section class="section tint">
  <div class="wrap split">
    <div><h2>Before you call, keep these ready</h2><p class="lead" style="margin-top:16px">It speeds up every claim. We'll tell you if anything else is needed for your policy.</p></div>
    <ul class="ticks">
      <li>Policy number or a copy of the policy</li>
      <li>Date, time and place of the incident, and what happened</li>
      <li>Photos of the damage, before any repairs</li>
      <li>FIR copy for theft, accidents with injury or third-party damage</li>
      <li>Hospital admission note and bills for health claims</li>
      <li>Cancelled cheque or bank details for payment</li>
    </ul>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div><h2>Already have a claim stuck elsewhere?</h2><p class="lead" style="margin-top:16px">If your policy was not placed through us, we can still review a rejected or delayed claim and tell you honestly whether it is worth contesting.</p></div>
    ${enquiryForm({ id: 'claim-help', heading: 'Ask for claim help', intro: 'Tell us about the claim and an advisor will call you.', product: 'Help with a claim', oneCol: true })}
  </div>
</section>`;
  return page({ path: '/claim-advocacy/', title: 'Claim advocacy', description: 'FulSecure handles your insurance claim from intimation to settlement: documents, surveyor visits and follow-up with the insurer.', body });
}

/* ======================= LEGAL ======================= */
function legal(path, title, description, html) {
  const body = `
<section class="page-hero"><div class="wrap">${crumbs([['Home', '/'], [title]])}<h1>${esc(title)}</h1></div></section>
<section class="section"><div class="wrap prose">${html}</div></section>`;
  return page({ path, title, description, body });
}

export function privacy() {
  return legal('/privacy-policy/', 'Privacy policy', 'How FulSecure Insurance Brokers collects, uses and protects your personal data.', `
<p class="updated">Last updated: 19 December 2026</p>
<p>${esc(SITE.name)} ("FulSecure", "we") respects your privacy. This policy explains what personal data we collect, why we collect it and how we protect it, in line with the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000 and IRDAI regulations.</p>
<h2>What we collect</h2>
<ul>
<li>Contact details you give us: name, mobile number, email address and city.</li>
<li>Details needed to arrange insurance: age, health information, vehicle details, business information and existing policies.</li>
<li>For POSP applicants: PAN, Aadhaar, educational qualification, bank details and photograph, collected only during onboarding.</li>
<li>Basic technical data when you visit the website, such as browser type and pages visited.</li>
</ul>
<h2>Why we use it</h2>
<ul>
<li>To answer your enquiry and give you insurance quotes.</li>
<li>To share your proposal with insurers so they can underwrite and issue a policy.</li>
<li>To service your policy, handle renewals and support your claims.</li>
<li>To process POSP applications, training and appointment.</li>
<li>To meet our legal and regulatory obligations.</li>
</ul>
<h2>Who we share it with</h2>
<p>We share your data only with insurers, third-party administrators, surveyors and service providers who need it to arrange or service your insurance, and with regulators or authorities when the law requires it. We do not sell your personal data.</p>
<h2>Calls and messages</h2>
<p>When you submit a form and give consent, we may contact you by call, SMS, WhatsApp or email about your enquiry, even if your number is registered on the National Do Not Call registry. You can withdraw this consent at any time by writing to us.</p>
<h2>How long we keep it</h2>
<p>We keep policy and claim records for as long as IRDAI regulations require. Enquiries that do not lead to a policy are deleted when they are no longer needed.</p>
<h2>Your rights</h2>
<p>You can ask to see, correct or delete your personal data, or withdraw consent, by emailing <a href="mailto:${SITE.email}">${SITE.email}</a>. We will respond within the time set by law.</p>
<h2>Security</h2>
<p>We use reasonable technical and organisational measures to protect your data against loss, misuse and unauthorised access.</p>
<h2>Contact</h2>
<p>Questions about this policy: ${esc(SITE.grievanceOfficer)}, Grievance Officer, ${esc(SITE.address)}. Email <a href="mailto:${SITE.email}">${SITE.email}</a>, phone <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p>`);
}

export function disclaimer() {
  return legal('/disclaimer/', 'Disclaimer', 'Disclaimer for the FulSecure Insurance Brokers website.', `
<p>${esc(SITE.name)} is an insurance broker registered with the Insurance Regulatory and Development Authority of India (IRDAI) as a ${esc(SITE.category)}, Registration No. ${SITE.regNo}, granted on ${SITE.licenceDate}. CIN: ${SITE.cin}.</p>
<h2>We are a broker, not an insurer</h2>
<p>FulSecure does not underwrite any risk or issue insurance policies. All policies are issued by insurance companies. The insurer is solely responsible for underwriting, policy terms and claim settlement.</p>
<h2>Information on this website</h2>
<p>Product descriptions on this website are summaries meant to help you understand the type of cover. They are not the policy contract. Cover, exclusions, waiting periods and premiums differ between insurers and plans. Read the policy wording, prospectus and sales brochure carefully before concluding a sale.</p>
<h2>Insurance is the subject matter of solicitation</h2>
<p>Buying insurance is a voluntary decision. Tax benefits mentioned are subject to changes in tax laws and your individual circumstances.</p>
<h2>Beware of spurious calls</h2>
<p>IRDAI is not involved in activities like selling insurance policies, announcing bonus or investment of premiums. Public receiving such phone calls are requested to lodge a police complaint.</p>
<h2>External links</h2>
<p>This website may link to other websites, such as insurer and regulator sites. We are not responsible for their content.</p>`);
}

export function grievance() {
  return legal('/grievance-redressal-policy/', 'Grievance redressal policy', 'How to raise a complaint with FulSecure Insurance Brokers and how we resolve it.', `
<p>We want every client to be treated fairly. If you are unhappy with our service, tell us and we will put it right.</p>
<h2>How to raise a complaint</h2>
<p>Write to our Grievance Officer with your name, policy number (if any) and a short description of the problem.</p>
<ul>
<li><strong>Grievance Officer:</strong> ${esc(SITE.grievanceOfficer)}</li>
<li><strong>Email:</strong> <a href="mailto:${SITE.email}">${SITE.email}</a></li>
<li><strong>Phone:</strong> <a href="${SITE.phoneHref}">${SITE.phone}</a> (Monday to Saturday, 10 am to 6 pm)</li>
<li><strong>Post:</strong> ${esc(SITE.name)}, ${esc(SITE.address)}</li>
</ul>
<h2>What we will do</h2>
<ol>
<li>Acknowledge your complaint within 3 working days and give you a reference number.</li>
<li>Investigate and, where the complaint concerns an insurer, take it up with them on your behalf.</li>
<li>Send you a written resolution within 14 days of receiving the complaint.</li>
</ol>
<h2>If you are not satisfied</h2>
<p>If you are not satisfied with our response, or do not hear from us within 14 days, you can escalate:</p>
<ul>
<li><strong>IRDAI Bima Bharosa:</strong> register your complaint at <a href="https://bimabharosa.irdai.gov.in" target="_blank" rel="noopener">bimabharosa.irdai.gov.in</a>, or call the IRDAI toll-free number 155255 or 1800 4254 732.</li>
<li><strong>Insurance Ombudsman:</strong> for complaints about claims and policy terms against an insurer, you may approach the Insurance Ombudsman. Details are at <a href="https://www.cioins.co.in" target="_blank" rel="noopener">cioins.co.in</a>.</li>
</ul>`);
}

export { PRIVATE_PRODUCTS, COMMERCIAL_PRODUCTS };
