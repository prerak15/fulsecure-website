// Company facts used on every page. Source: FulSecure letterhead and IRDAI registration details.
// Change a value here and run `npm run build` to update the whole site.

export const SITE = {
  // Set SITE_URL when building for the live domain, e.g. SITE_URL=https://www.fulsecure.in npm run build
  url: (process.env.SITE_URL || 'https://www.example.com').replace(/\/$/, ''),

  name: 'FulSecure Insurance Brokers Private Limited',
  short: 'FulSecure',
  tagline: '360° Security ka Sahi Tick',
  category: 'Direct Broker (Life & General)',
  regNo: '1203',
  licenceDate: '6 November 2026',
  cin: 'U66220PB2026PTC066747',
  address: 'Property ID: PT-1013-768711, (BII-365/SL), New Sodal Nagar, Jalandhar, Punjab 144001',
  addressLines: ['BII-365/SL, New Sodal Nagar', 'Jalandhar, Punjab 144001'],
  email: 'fulsecureinsurancebrokers@gmail.com',
  // Phone is a placeholder until the client confirms the number. Set phoneHref (e.g. 'tel:+91XXXXXXXXXX')
  // to make it a clickable call link again.
  phone: '[to be added]',
  phoneHref: '',
  // WhatsApp buttons and links appear only when this holds a number, e.g. '91XXXXXXXXXX'. Empty = no WhatsApp anywhere.
  whatsapp: '',
  grievanceOfficer: 'Sumit Bhandari',

  // Where enquiry and POSP forms are sent. Leave empty and the forms send nothing: they only tell the visitor to call.
  // Works with any endpoint that accepts a JSON POST (Formspree, Google Apps Script, your CRM).
  formEndpoint: process.env.FORM_ENDPOINT || '',
};

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
