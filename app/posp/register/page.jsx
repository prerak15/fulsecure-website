import Link from 'next/link';
import PageHero from '@/components/PageHero';
import PospForm from '@/components/PospForm';
import { WaText } from '@/components/WaButton';
import { SITE, FORM_ENDPOINT, contactHint } from '@/lib/site';

export const metadata = {
  title: 'POSP registration',
  description: 'Register to become a Point of Sales Person (POSP) with FulSecure Insurance Brokers. Our partner team will call you within 2 working days.',
  alternates: { canonical: '/posp/register/' },
};

export default function Register() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Become a POSP', '/posp/'], ['Register']]} title="Register as a FulSecure POSP" lead="Tell us about yourself. Our partner team will call you within 2 working days to check eligibility and plan your training." />
      <section className="section">
        <div className="wrap product-body">
          <PospForm endpoint={FORM_ENDPOINT} hint={contactHint} />
          <aside>
            <div className="block">
              <h2>What happens next</h2>
              <ol className="ticks">
                <li>A call from our partner team within 2 working days</li>
                <li>Eligibility check and KYC with your documents</li>
                <li>15 hours of training and the POSP examination</li>
                <li>Your appointment letter and POSP code</li>
              </ol>
            </div>
            <div className="block">
              <h2>Keep these ready</h2>
              <p className="small" style={{ marginBottom: 12 }}>Don't upload them here. We'll collect them securely during KYC.</p>
              <ul className="ticks"><li>PAN card</li><li>Aadhaar card</li><li>Photograph</li><li>Qualification certificate</li><li>Bank account details</li></ul>
            </div>
            <div className="block note"><p>Looking to buy insurance rather than sell it? Use the <Link href="/contact-us/#enquiry">customer enquiry form</Link> instead.</p></div>
            <p className="small">Questions? Email <a href={`mailto:${SITE.pospEmail}`}>{SITE.pospEmail}</a>, or <WaText message="Hi FulSecure, I have a question about POSP registration.">WhatsApp us</WaText>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
