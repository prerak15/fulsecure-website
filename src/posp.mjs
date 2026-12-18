// POSP (Point of Sales Person) section: /posp/ (programme) and /posp/register/ (registration form).
// Content adapted from the client's about-posp draft.
import { SITE, waLink } from './site.mjs';
import { esc, page, crumbs, ICON, field, tel, waBtn, waText } from './layout.mjs';

const STATES = ['Punjab', 'Haryana', 'Himachal Pradesh', 'Chandigarh', 'Delhi', 'Jammu and Kashmir', 'Rajasthan', 'Uttar Pradesh', 'Uttarakhand',
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'West Bengal', 'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep'];

const opts = (placeholder, list) => `<option value="">${placeholder}</option>${list.map((o) => `<option>${esc(o)}</option>`).join('')}`;

const FAQ = [
  ['Is FulSecure an insurance company?', 'No. FulSecure is an IRDAI-licensed insurance broker. We are not an insurer.'],
  ['Do I need prior insurance experience?', 'No. Prior experience is not required. The training and examination are mandatory.'],
  ['Will I get a fixed salary?', 'No. POSP income is commission-based and depends on what you sell.'],
  ['Can I sell products from more than one insurer?', 'Yes, subject to your POSP category, training, insurer empanelment and product approval.'],
  ['Is POSP a full-time job?', 'No. It is a flexible, commission-based partnership. You work at your own pace, alongside your existing work if you like.'],
  ['What documents do I need?', 'PAN card, Aadhaar card, a photograph, proof of your highest educational qualification and bank account details.'],
  ['How long does the process take?', 'The training is 15 hours, followed by the examination and appointment. Total time depends on the training batch and insurer empanelment.'],
  ['I am already an insurance agent. Can I join?', 'You can explore the broker model, subject to disclosure and the rules of your current appointment.'],
  ['Do I need to pay to apply?', 'No fee is charged to register your interest. Any training or examination fee will be explained to you before you commit.'],
  ['What happens after I register?', 'Our partner team will call you to explain the programme, check your eligibility and plan the next steps.'],
];

export function pospAbout() {
  const body = `
<section class="page-hero">
  <div class="wrap split center">
    <div>
      ${crumbs([['Home', '/'], ['Become a POSP']])}
      <h1>Become a POSP with FulSecure</h1>
      <p class="lead">Earn by selling simple insurance products from several insurers, with training, certification and support from a licensed broker. No fixed hours, no prior experience needed.</p>
      <div class="btn-row"><a class="btn btn-green" href="/posp/register/">Register as POSP</a>${waBtn("Hi FulSecure, I'm interested in the POSP programme.", 'Ask on WhatsApp')}</div>
    </div>
    <ul class="ticks">
      <li>Appointed by an IRDAI-licensed broker, not tied to one insurer</li>
      <li>15 hours of training on the IRDAI-prescribed POSP syllabus</li>
      <li>Motor, health, travel, home, accident and simple life products</li>
      <li>A named FulSecure partner manager for quotes, policies and claims</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="measure" style="margin-bottom:48px">
      <h2>What is a POSP?</h2>
      <p class="lead" style="margin-top:16px">A Point of Sales Person is an individual appointed by an insurer or an insurance intermediary to sell specified simple insurance products, after completing the required training and examination.</p>
      <p>POSP appointment is governed by IRDAI guidelines. A POSP is a distribution partner, not a salaried employee. At FulSecure, POSPs are appointed under our broker licence, so you can offer products from the insurers we work with, subject to your POSP category, training and insurer approval.</p>
    </div>
    <div>
      <h3 style="margin-bottom:16px">Broker POSP or insurer POSP?</h3>
      <div class="table-scroll">
        <table class="compare">
          <thead><tr><th scope="col"><span class="visually-hidden">Feature</span></th><th scope="col" class="us">FulSecure POSP</th><th scope="col">Insurer POSP</th></tr></thead>
          <tbody>
            <tr><th scope="row">Appointed by</th><td class="us">FulSecure, an IRDAI-licensed broker</td><td>One insurance company</td></tr>
            <tr><th scope="row">Products</th><td class="us">From several insurers, subject to approval</td><td>That insurer's products only</td></tr>
            <tr><th scope="row">Works for</th><td class="us">The customer</td><td>The insurer's sales channel</td></tr>
            <tr><th scope="row">Support</th><td class="us">FulSecure partner team plus insurer training</td><td>Insurer's channel team</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section class="section tint">
  <div class="wrap">
    <div class="sec-head"><h2>Who can become a POSP</h2><p class="lead">You need to be at least 18 years old and have passed Class 10. You must complete the POSP training and examination.</p></div>
    <div class="split">
      <div>
        <h3 style="margin-bottom:14px">People who do well as POSPs</h3>
        <p class="small" style="margin-bottom:16px">If you meet people every day, you already have the start of a distribution business.</p>
        <div class="pills"><span>Shopkeepers and retailers</span><span>Homemakers</span><span>Salaried professionals</span><span>Self-employed and business owners</span><span>Financial advisors</span><span>Retired persons</span><span>College students</span><span>Existing insurance agents</span></div>
      </div>
      <div>
        <h3 style="margin-bottom:14px">Documents you'll need</h3>
        <ul class="ticks"><li>PAN card</li><li>Aadhaar card</li><li>Passport-size photograph</li><li>Proof of highest educational qualification</li><li>Bank account details</li></ul>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head"><h2>Products you can offer</h2><p class="lead">Availability depends on your POSP category, training, insurer empanelment and approval.</p></div>
    <ul class="plist">
      <li><a href="/private-clients/private-car-insurance/"><strong>Motor insurance</strong><span>Private car, two-wheeler and commercial vehicle products.</span>${ICON.arrow}</a></li>
      <li><a href="/private-clients/health-insurance/"><strong>Health insurance</strong><span>Individual, family and senior citizen plans.</span>${ICON.arrow}</a></li>
      <li><a href="/private-clients/travel-insurance/"><strong>Travel insurance</strong><span>Domestic and international travel cover.</span>${ICON.arrow}</a></li>
      <li><a href="/commercial/small-commercial-insurance/"><strong>Home and shop insurance</strong><span>Structure, contents and valuables.</span>${ICON.arrow}</a></li>
      <li><a href="/commercial/group-personal-accident-insurance/"><strong>Personal accident</strong><span>Cover for accidental death and disability.</span>${ICON.arrow}</a></li>
      <li><a href="/private-clients/term-life-insurance/"><strong>Simple life insurance</strong><span>Subject to POSP-Life appointment and training.</span>${ICON.arrow}</a></li>
    </ul>
  </div>
</section>

<section class="section ink">
  <div class="wrap">
    <div class="sec-head"><h2>From registration to your first policy</h2><p class="lead">Six steps, with our partner team guiding each one.</p></div>
    <ol class="steps">
      <li><h3>Register</h3><p>Fill in the POSP registration form. Our partner team calls you to understand your background.</p></li>
      <li><h3>Eligibility and KYC</h3><p>We check the eligibility criteria and collect your documents.</p></li>
      <li><h3>Training and exam</h3><p>Complete 15 hours of training on the IRDAI-prescribed syllabus, then take the examination.</p></li>
      <li><h3>Appointment</h3><p>On passing, you receive your appointment letter and POSP code, subject to insurer empanelment.</p></li>
      <li><h3>Start selling</h3><p>Meet customers and offer suitable products from the insurers we work with.</p></li>
      <li><h3>Ongoing support</h3><p>Quotes, policy issuance, product updates and claims help from your partner manager.</p></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head"><h2>How much can you earn?</h2><p class="lead">POSP income is commission-based. There is no fixed salary. What you earn depends on what you sell, the insurer's commission and how consistently you work.</p></div>
    <div class="earn">
      <div><strong>₹10,000+</strong><span>a month, an illustration for a newly active POSP</span></div>
      <div><strong>₹50,000+</strong><span>a month, an illustration for a consistently active POSP</span></div>
      <div><strong>No fixed salary</strong><span>POSP is a commission-based partnership</span></div>
    </div>
    <p class="note">These figures are illustrations, not a promise of income. Actual earnings depend on sales, product mix, commission terms and policy renewals. The commission structure is shared with you during onboarding.</p>
  </div>
</section>

<section class="section tint">
  <div class="wrap split">
    <div><h2>Questions people ask</h2><p class="lead" style="margin-top:16px">Something else on your mind? ${SITE.whatsapp ? waText("Hi FulSecure, I have a question about the POSP programme.", 'Ask us on WhatsApp') : `Email us at <a href="mailto:${SITE.email}">${SITE.email}</a>`}.</p></div>
    <div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><div>${esc(a)}</div></details>`).join('')}</div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div><h2>Ready to start?</h2><p>Registering takes two minutes. Our partner team will call you about eligibility, training and next steps.</p></div>
    <a class="btn btn-light" href="/posp/register/">Register as POSP</a>
  </div>
</section>`;
  return page({
    path: '/posp/', title: 'Become a POSP',
    description: 'Join FulSecure Insurance Brokers as a Point of Sales Person (POSP). Get trained, certified and sell insurance from several insurers with a licensed broker.',
    body,
    schema: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  });
}

export function pospRegister() {
  const p = 'posp-';
  const form = `
<div class="form-panel" id="register">
  <form data-form="POSP registration" novalidate>
    <h2>POSP registration</h2>
    <p>Fields marked optional can be skipped. Everything else is needed for our partner team to call you.</p>
    <div class="fgrid">
      ${field(p + 'name', 'Full name, as on PAN card', `<input id="${p}name" name="Name" autocomplete="name" required aria-describedby="${p}name-err">`, { full: true, err: 'Enter your full name.' })}
      ${field(p + 'mobile', 'Mobile number', `<input id="${p}mobile" name="Mobile" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel-national" required data-mobile aria-describedby="${p}mobile-err">`, { err: 'Enter a 10-digit mobile number.' })}
      ${field(p + 'email', 'Email', `<input id="${p}email" name="Email" type="email" autocomplete="email" required aria-describedby="${p}email-err">`, { err: 'Enter a valid email address.' })}
      ${field(p + 'city', 'City or town', `<input id="${p}city" name="City" autocomplete="address-level2" required aria-describedby="${p}city-err">`, { err: 'Enter your city or town.' })}
      ${field(p + 'state', 'State', `<select id="${p}state" name="State" required aria-describedby="${p}state-err">${opts('Choose your state', STATES)}</select>`, { err: 'Choose your state.' })}
      ${field(p + 'pin', 'PIN code', `<input id="${p}pin" name="PIN code" inputmode="numeric" maxlength="6" autocomplete="postal-code" data-pin aria-describedby="${p}pin-err">`, { optional: true, err: 'Enter a 6-digit PIN code.' })}
      ${field(p + 'edu', 'Highest qualification', `<select id="${p}edu" name="Qualification" required aria-describedby="${p}edu-err">${opts('Choose qualification', ['Class 10', 'Class 12', 'Graduate', 'Postgraduate', 'Professional degree'])}</select>`, { err: 'Choose your highest qualification.' })}
      ${field(p + 'occ', 'Current occupation', `<select id="${p}occ" name="Occupation" required aria-describedby="${p}occ-err">${opts('Choose occupation', ['Shopkeeper or retailer', 'Homemaker', 'Salaried professional', 'Self-employed or business owner', 'Financial advisor or consultant', 'Retired', 'College student', 'Insurance agent', 'Other'])}</select>`, { err: 'Choose your occupation.' })}
      ${field(p + 'exp', 'Insurance sales experience', `<select id="${p}exp" name="Experience" required aria-describedby="${p}exp-err">${opts('Choose experience', ['None', 'Less than 1 year', '1 to 3 years', 'More than 3 years'])}</select>`, { err: 'Choose your experience.' })}
      ${field(p + 'line', 'I want to sell', `<select id="${p}line" name="Interested in" required aria-describedby="${p}line-err">${opts('Choose a category', ['General insurance (motor, health, travel, home)', 'Life insurance', 'Both', 'Not sure yet'])}</select>`, { full: true, err: 'Choose a category.' })}
      ${field(p + 'pos', 'Are you currently a POSP or agent with any insurer or intermediary?', `<select id="${p}pos" name="Existing appointment" required aria-describedby="${p}pos-err">${opts('Choose one', ['No', 'Yes, with an insurer', 'Yes, with a broker or other intermediary'])}</select>`, { full: true, err: 'Choose one.' })}
      ${field(p + 'ref', 'Referred by', `<input id="${p}ref" name="Referred by">`, { full: true, optional: true })}
      ${field(p + 'msg', 'Anything you want us to know?', `<textarea id="${p}msg" name="Message" rows="3"></textarea>`, { full: true, optional: true })}
    </div>
    <label class="consent"><input type="checkbox" name="Eligibility" value="Confirmed" required> I am at least 18 years old and have passed Class 10.</label>
    <label class="consent" style="margin-top:-6px"><input type="checkbox" name="Consent" value="Yes" required> I agree that FulSecure Insurance Brokers may contact me by call, SMS, WhatsApp or email about the POSP programme. I understand appointment depends on eligibility, training, examination, insurer empanelment and IRDAI rules.</label>
    <button class="btn btn-green" type="submit">Submit registration</button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>
  <div class="form-done" hidden tabindex="-1">
    <div class="big-tick"></div>
    <h3>Registration submitted</h3>
    <p data-done-msg>Thank you. Our partner team will call you within 2 working days. Keep your PAN, Aadhaar and qualification certificate ready.</p>
  </div>
</div>`;

  const body = `
<section class="page-hero">
  <div class="wrap">
    ${crumbs([['Home', '/'], ['Become a POSP', '/posp/'], ['Register']])}
    <h1>Register as a FulSecure POSP</h1>
    <p class="lead">Tell us about yourself. Our partner team will call you within 2 working days to check eligibility and plan your training.</p>
  </div>
</section>
<section class="section">
  <div class="wrap product-body">
    ${form}
    <aside>
      <div class="block">
        <h2>What happens next</h2>
        <ol class="ticks" style="list-style:none">
          <li>A call from our partner team within 2 working days</li>
          <li>Eligibility check and KYC with your documents</li>
          <li>15 hours of training and the POSP examination</li>
          <li>Your appointment letter and POSP code</li>
        </ol>
      </div>
      <div class="block">
        <h2>Keep these ready</h2>
        <p class="small" style="margin-bottom:12px">Don't upload them here. We'll collect them securely during KYC.</p>
        <ul class="ticks"><li>PAN card</li><li>Aadhaar card</li><li>Photograph</li><li>Qualification certificate</li><li>Bank account details</li></ul>
      </div>
      <div class="block note"><p>Looking to buy insurance rather than sell it? Use the <a href="/contact-us/#enquiry">customer enquiry form</a> instead.</p></div>
      <p class="small">Questions? Email <a href="mailto:${SITE.email}">${SITE.email}</a>${SITE.phoneHref ? ` or call ${tel()}` : ''}${SITE.whatsapp ? `, or ${waText("Hi FulSecure, I have a question about POSP registration.", 'WhatsApp us')}` : ''}.</p>
    </aside>
  </div>
</section>`;
  return page({ path: '/posp/register/', title: 'POSP registration', description: 'Register to become a Point of Sales Person (POSP) with FulSecure Insurance Brokers. Our partner team will call you within 2 working days.', body });
}
