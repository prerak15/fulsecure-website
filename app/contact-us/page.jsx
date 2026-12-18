import Link from 'next/link';
import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import { WaText } from '@/components/WaButton';
import { COVER_NAMES } from '@/lib/catalog';
import { SITE, FORM_ENDPOINT, contactHint } from '@/lib/site';

export const metadata = {
  title: 'Contact us',
  description: 'Contact FulSecure Insurance Brokers, Jalandhar, for a free insurance quote or help with a claim.',
  alternates: { canonical: '/contact-us/' },
};

export default function Contact() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('New Sodal Nagar, Jalandhar, Punjab 144001')}`;
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Contact us']]} title="Talk to an advisor" lead="Email us or visit our office in Jalandhar. We reply within one working day, Monday to Saturday." />
      <section className="section">
        <div className="wrap split">
          <ul className="contact-list">
            <li><h3>Phone</h3><p className="big">{SITE.phoneHref ? <a href={SITE.phoneHref}>{SITE.phone}</a> : SITE.phone}</p></li>
            <li><h3>WhatsApp</h3><p className="big"><WaText message="Hi FulSecure, I would like help with insurance.">Chat with us on WhatsApp</WaText></p></li>
            <li><h3>Email</h3><p className="big"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></li>
            <li><h3>Office</h3><p className="big">{SITE.address}</p><p className="small" style={{ marginTop: 6 }}><a href={maps} target="_blank" rel="noopener">Open in Google Maps</a></p></li>
            <li><h3>Complaints</h3><p>Not happy with our service? Write to our Grievance Officer, {SITE.grievanceOfficer}. <Link href="/grievance-redressal-policy/">How we handle complaints</Link></p></li>
            <li><h3>Want to work with us as a POSP?</h3><p>Use the separate <Link href="/posp/register/">POSP registration form</Link> so it reaches our partner team.</p></li>
          </ul>
          <EnquiryForm id="enquiry" endpoint={FORM_ENDPOINT} hint={contactHint} coverNames={COVER_NAMES} />
        </div>
      </section>
    </>
  );
}
