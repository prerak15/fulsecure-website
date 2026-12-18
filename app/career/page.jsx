import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Career',
  description: 'Careers at FulSecure Insurance Brokers, Jalandhar: relationship managers, corporate sales, policy servicing and claims roles.',
  alternates: { canonical: '/career/' },
};

export default function Career() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Career']]} title="Build a career in insurance broking" lead="We are a young broking firm in Jalandhar, growing our team in sales, servicing and claims. If you like solving problems for people, we would like to hear from you." />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Teams we hire for</h2>
            <ul className="ticks" style={{ marginTop: 22 }}>
              <li><strong>Relationship managers</strong> for retail and SME clients in Punjab</li>
              <li><strong>Corporate sales</strong> for property, engineering, liability and employee benefits</li>
              <li><strong>Policy servicing</strong> for endorsements, renewals and documentation</li>
              <li><strong>Claims</strong> for motor, health and commercial claims support</li>
              <li><strong>Operations and compliance</strong></li>
            </ul>
          </div>
          <div className="form-panel">
            <h2>How to apply</h2>
            <p className="intro">Email your CV to <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Job application: [role]')}`}>{SITE.email}</a> with the role you are applying for in the subject line. We reply to every application we can take forward.</p>
            <p className="small">Looking to sell insurance part-time instead of a job? See the <Link href="/posp/">POSP programme</Link>.</p>
            <p className="small" style={{ marginTop: 12 }}>FulSecure never asks candidates for money at any stage of hiring. Report any such request to us.</p>
          </div>
        </div>
      </section>
    </>
  );
}
