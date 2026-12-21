// Company facts used on every page. Source: FulSecure letterhead and IRDAI registration details.

export const SITE = {
  // Set SITE_URL in Vercel (e.g. https://www.fulsecure.in) so canonical links and the sitemap are correct.
  url: (process.env.SITE_URL || 'https://www.example.com').replace(/\/$/, ''),

  name: 'FulSecure Insurance Brokers Private Limited',
  short: 'FulSecure',
  tagline: '360° Security ka Sahi Tick',
  category: 'Direct Broker (Life & General)',
  regNo: '1203',
  licenceDate: '6 November 2026',
  cin: 'U66220PB2026PTC066747',
  address: 'Property ID: PT-1013-768711, (BII-365/SL), New Sodal Nagar, Jalandhar, Punjab 144001',
  addressShort: 'BII-365/SL, New Sodal Nagar, Jalandhar, Punjab 144001',
  email: 'Consult@fulsecure.com',
  // Addresses for specific pages. Everything else uses `email` above.
  careerEmail: 'Career@fulsecure.com',
  privacyEmail: 'Privacy@fulsecure.com',
  grievanceEmail: 'po.gro@fulsecure.com',
  pospEmail: 'posp@fulsecure.com',

  // phone is the number as shown; phoneHref is the call link. Empty phoneHref = plain text, no link.
  phone: '+91-7837830174',
  phoneHref: 'tel:+917837830174',

  // WhatsApp number with country code, digits only. Empty = WhatsApp buttons still show but do nothing when clicked.
  whatsapp: '917837830174',

  // The same person holds both posts.
  grievanceOfficer: 'Sumit Bhandari',
  grievanceTitle: 'Grievance Officer / Principal Officer',
};

// Where the enquiry and POSP forms send their data (the Google Apps Script web app URL, see README).
// Empty = the forms send nothing and tell the visitor how to reach FulSecure instead.
export const FORM_ENDPOINT = process.env.FORM_ENDPOINT || '';

export const contactHint = SITE.phoneHref ? `call ${SITE.phone}` : `email ${SITE.email}`;

export const waHref = (text) =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '';
