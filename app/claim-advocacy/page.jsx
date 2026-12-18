import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import { WaButton } from '@/components/WaButton';
import { COVER_NAMES } from '@/lib/catalog';
import { SITE, FORM_ENDPOINT, contactHint } from '@/lib/site';

export const metadata = {
  title: 'Claim advocacy',
  description: 'FulSecure handles your insurance claim from intimation to settlement: documents, surveyor visits and follow-up with the insurer.',
  alternates: { canonical: '/claim-advocacy/' },
};

export default function Claims() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Claim advocacy']]} title="When you claim, we sit on your side of the table." lead="A claim is where insurance proves its worth. As your broker, we prepare it, present it and follow it until you are paid fairly.">
        <div className="btn-row">
          {SITE.phoneHref
            ? <a className="btn btn-primary" href={SITE.phoneHref}>Call {SITE.phone}</a>
            : <a className="btn btn-primary" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Claim support')}`}>Email us about a claim</a>}
          <WaButton message="Hi FulSecure, I need help with a claim.">Report a claim on WhatsApp</WaButton>
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2>What happens when you report a claim</h2></div>
          <ol className="flow">
            <li><h3>Intimation</h3><p>Tell us as soon as something happens. We notify the insurer the same day and give you a claim number.</p></li>
            <li><h3>Documents and survey</h3><p>You get a checklist of exactly what is needed. For large losses, we attend the surveyor's visit with you.</p></li>
            <li><h3>Settlement</h3><p>We review the insurer's assessment line by line, challenge deductions the policy does not support and follow up until payment.</p></li>
          </ol>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap split">
          <div><h2>Before you contact us, keep these ready</h2><p className="lead" style={{ marginTop: 16 }}>It speeds up every claim. We'll tell you if anything else is needed for your policy.</p></div>
          <ul className="ticks">
            <li>Policy number or a copy of the policy</li>
            <li>Date, time and place of the incident, and what happened</li>
            <li>Photos of the damage, before any repairs</li>
            <li>FIR copy for theft, accidents with injury or third-party damage</li>
            <li>Hospital admission note and bills for health claims</li>
            <li>Cancelled cheque or bank details for payment</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div><h2>Already have a claim stuck elsewhere?</h2><p className="lead" style={{ marginTop: 16 }}>If your policy was not placed through us, we can still review a rejected or delayed claim and tell you honestly whether it is worth contesting.</p></div>
          <EnquiryForm id="claim-help" endpoint={FORM_ENDPOINT} hint={contactHint} coverNames={COVER_NAMES} heading="Ask for claim help" intro="Tell us about the claim and an advisor will call you." product="Help with a claim" oneCol />
        </div>
      </section>
    </>
  );
}
