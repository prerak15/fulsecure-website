import Link from 'next/link';
import PageHero from './PageHero';
import CoverFinder from './CoverFinder';
import { WaButton } from './WaButton';
import { ALL_COVERS, HUBS } from '@/lib/catalog';

export function hubMetadata(key) {
  const h = HUBS[key];
  return { title: `${h.name} Insurance`, description: h.lead, alternates: { canonical: `/${key}/` } };
}

export default function HubPage({ hubKey }) {
  const h = HUBS[hubKey];
  const other = hubKey === 'commercial' ? HUBS['private-clients'] : HUBS.commercial;
  return (
    <>
      <PageHero crumbs={[['Home', '/'], [h.name]]} title={h.title} lead={h.lead}>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/contact-us/#enquiry">Get a free quote</Link>
          <WaButton message={`Hi FulSecure, I need help with ${h.name.toLowerCase()} insurance.`}>Chat on WhatsApp</WaButton>
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <CoverFinder covers={ALL_COVERS.filter((c) => c.hub === hubKey)} audienceFilter={false} headingLevel="h2" />
          <p className="small" style={{ marginTop: 32 }}>Looking for something else? See <Link href={`/${other.key}/`}>{other.name} covers</Link>.</p>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <div className="sec-head"><h2>How we work with you</h2></div>
          <div className="help-grid">
            {h.help.map(([t, p]) => <div key={t}><h3>{t}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
