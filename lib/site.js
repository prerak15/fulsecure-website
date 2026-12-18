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
  email: 'fulsecureinsurancebrokers@gmail.com',

  // Phone is a placeholder until the client confirms the number.
  // Set phoneHref (e.g. 'tel:+91XXXXXXXXXX') to make it a clickable call link.
  phone: '[to be added]',
  phoneHref: '',

  // WhatsApp number, e.g. '91XXXXXXXXXX'. Empty = WhatsApp buttons still show but do nothing when clicked.
  whatsapp: '',

  grievanceOfficer: 'Sumit Bhandari',
};

// Where the enquiry and POSP forms send their data (a URL that accepts a JSON POST).
// Empty = the forms send nothing and tell the visitor how to reach FulSecure instead.
export const FORM_ENDPOINT = process.env.FORM_ENDPOINT || '';

export const contactHint = SITE.phoneHref ? `call ${SITE.phone}` : `email ${SITE.email}`;

export const waHref = (text) =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '';
