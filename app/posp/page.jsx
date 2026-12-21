import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import Icon from '@/components/Icon';
import { WaButton, WaText } from '@/components/WaButton';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Become a POSP',
  description: 'Join FulSecure Insurance Brokers as a Point of Sales Person (POSP). Get trained, certified and sell insurance from several insurers with a licensed broker.',
  alternates: { canonical: '/posp/' },
};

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

const PRODUCTS = [
  ['Car', 'Motor insurance', 'Private car, two-wheeler and commercial vehicle products.', '/private-clients/private-car-insurance/'],
  ['HeartPulse', 'Health insurance', 'Individual, family and senior citizen plans.', '/private-clients/health-insurance/'],
  ['Plane', 'Travel insurance', 'Domestic and international travel cover.', '/private-clients/travel-insurance/'],
  ['Store', 'Home and shop insurance', 'Structure, contents and valuables.', '/commercial/small-commercial-insurance/'],
  ['Ambulance', 'Personal accident', 'Cover for accidental death and disability.', '/commercial/group-personal-accident-insurance/'],
  ['Umbrella', 'Simple life insurance', 'Subject to POSP-Life appointment and training.', '/private-clients/term-life-insurance/'],
];

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

export default function Posp() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Become a POSP']]} title="Become a POSP with FulSecure" lead="Earn by selling simple insurance products from several insurers, with training, certification and support from a licensed broker. No fixed hours, no prior experience needed.">
        <div className="btn-row">
          <Link className="btn btn-primary" href="/posp/register/">Register as POSP</Link>
          <WaButton message="Hi FulSecure, I'm interested in the POSP programme.">Ask on WhatsApp</WaButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div className="measure">
            <h2>What is a POSP?</h2>
            <p className="lead" style={{ marginTop: 16 }}>A Point of Sales Person is an individual appointed by an insurer or an insurance intermediary to sell specified simple insurance products, after completing the required training and examination.</p>
            <p>POSP appointment is governed by IRDAI guidelines. A POSP is a distribution partner, not a salaried employee. At FulSecure, POSPs are appointed under our broker licence, so you can offer products from the insurers we work with, subject to your POSP category, training and insurer approval.</p>
          </div>
          <ul className="ticks" style={{ alignSelf: 'center' }}>
            <li>Appointed by an IRDAI-licensed broker, not tied to one insurer</li>
            <li>15 hours of training on the IRDAI-prescribed POSP syllabus</li>
            <li>Motor, health, travel, home, accident and simple life products</li>
            <li>A named FulSecure partner manager for quotes, policies and claims</li>
          </ul>
        </div>
        <div className="wrap" style={{ marginTop: 56 }}>
          <h3 style={{ marginBottom: 16 }}>Broker POSP or Insurer POSP?</h3>
          <div className="table-scroll">
            <table className="compare">
              <thead><tr><th scope="col"><span className="vh">Feature</span></th><th scope="col" className="us">FulSecure POSP</th><th scope="col">Insurer POSP</th></tr></thead>
              <tbody>
                <tr><th scope="row">Appointed by</th><td className="us">FulSecure, an IRDAI-licensed broker</td><td>One insurance company</td></tr>
                <tr><th scope="row">Products</th><td className="us">From several insurers, subject to approval</td><td>That insurer's products only</td></tr>
                <tr><th scope="row">Works for</th><td className="us">The customer</td><td>The insurer's sales channel</td></tr>
                <tr><th scope="row">Support</th><td className="us">FulSecure partner team plus insurer training</td><td>Insurer's channel team</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="sec-head"><h2>Who can become a POSP</h2><p className="lead">You need to be at least 18 years old and have passed Class 10. You must complete the POSP training and examination.</p></div>
          <div className="split">
            <div>
              <h3 style={{ marginBottom: 14 }}>People who do well as POSPs</h3>
              <p className="small" style={{ marginBottom: 16 }}>If you meet people every day, you already have the start of a distribution business.</p>
              <div className="pills"><span>Shopkeepers and retailers</span><span>Homemakers</span><span>Salaried professionals</span><span>Self-employed and business owners</span><span>Financial advisors</span><span>Retired persons</span><span>College students</span><span>Existing insurance agents</span></div>
            </div>
            <div>
              <h3 style={{ marginBottom: 14 }}>Documents you'll need</h3>
              <ul className="ticks"><li>PAN card</li><li>Aadhaar card</li><li>Passport-size photograph</li><li>Proof of highest educational qualification</li><li>Bank account details</li></ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2>Products you can offer</h2><p className="lead">Availability depends on your POSP category, training, insurer empanelment and approval.</p></div>
          <ul className="covers">
            {PRODUCTS.map(([icon, name, short, href]) => (
              <li key={name}><Link className="cover-row" href={href}><span className="ic"><Icon name={icon} /></span><strong>{name}</strong><span>{short}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section ink">
        <div className="wrap">
          <div className="sec-head"><h2>From registration to your first policy</h2><p className="lead">Six steps, with our partner team guiding each one.</p></div>
          <ol className="steps">
            <li><h3>Register</h3><p>Fill in the POSP registration form. Our partner team calls you to understand your background.</p></li>
            <li><h3>Eligibility and KYC</h3><p>We check the eligibility criteria and collect your documents.</p></li>
            <li><h3>Training and exam</h3><p>Complete 15 hours of training on the IRDAI-prescribed syllabus, then take the examination.</p></li>
            <li><h3>Appointment</h3><p>On passing, you receive your appointment letter and POSP code, subject to insurer empanelment.</p></li>
            <li><h3>Start selling</h3><p>Meet customers and offer suitable products from the insurers we work with.</p></li>
            <li><h3>Ongoing support</h3><p>Quotes, policy issuance, product updates and claims help from your partner manager.</p></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2>How much can you earn?</h2><p className="lead">POSP income is commission-based. There is no fixed salary. What you earn depends on what you sell, the insurer's commission and how consistently you work.</p></div>
          <div className="earn">
            <div><strong>₹10,000+</strong><span>a month, an illustration for a newly active POSP</span></div>
            <div><strong>₹50,000+</strong><span>a month, an illustration for a consistently active POSP</span></div>
            <div><strong>No fixed salary</strong><span>POSP is a commission-based partnership</span></div>
          </div>
          <p className="note">These figures are illustrations, not a promise of income. Actual earnings depend on sales, product mix, commission terms and policy renewals. The commission structure is shared with you during onboarding.</p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div>
            <h2>Questions people ask</h2>
            <p className="lead" style={{ marginTop: 16 }}>Something else on your mind? <WaText message="Hi FulSecure, I have a question about the POSP programme.">Ask us on WhatsApp</WaText> or email <a href={`mailto:${SITE.pospEmail}`}>{SITE.pospEmail}</a>.</p>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div><h2>Ready to start?</h2><p>Registering takes two minutes. Our partner team will call you about eligibility, training and next steps.</p></div>
          <Link className="btn btn-sarson" href="/posp/register/">Register as POSP</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
