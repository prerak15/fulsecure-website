import Link from 'next/link';
import PageHero from './PageHero';
import ProductNav from './ProductNav';
import EnquiryForm from './EnquiryForm';
import Icon from './Icon';
import { WaButton } from './WaButton';
import { HUBS, ICONS, COVER_NAMES, productUrl } from '@/lib/catalog';
import { FORM_ENDPOINT, contactHint } from '@/lib/site';

export function productParams(hubKey) {
  return HUBS[hubKey].products.map((p) => ({ slug: p.slug }));
}

export function productMetadata(hubKey, slug) {
  const p = HUBS[hubKey].map[slug];
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.short} Compare ${p.name.toLowerCase()} across insurers with FulSecure Insurance Brokers.`,
    alternates: { canonical: productUrl(hubKey, slug) },
  };
}

const SECTIONS = [
  ['covers', 'What it covers'],
  ['for-who', 'Who it is for'],
  ['not-covered', 'Not covered'],
  ['how-we-help', 'How we help'],
  ['quote', 'Get a quote'],
];

export default function ProductPage({ hubKey, slug }) {
  const h = HUBS[hubKey];
  const p = h.map[slug];
  const group = h.groups.find((g) => g.slugs.includes(slug));
  const related = group.slugs.filter((s) => s !== slug);
  return (
    <>
      <PageHero crumbs={[['Home', '/'], [h.name, `/${hubKey}/`], [p.name]]} title={p.name} lead={p.short} icon={<Icon name={ICONS[slug]} />}>
        <div className="btn-row">
          <a className="btn btn-primary" href="#quote">Get a quote</a>
          <WaButton message={`Hi FulSecure, I would like a quote for ${p.name}.`}>Ask on WhatsApp</WaButton>
        </div>
      </PageHero>
      <ProductNav sections={SECTIONS} />
      <section className="section">
        <div className="wrap product-body">
          <div>
            <div className="block measure"><p className="lead" style={{ color: 'var(--text)' }}>{p.intro}</p></div>
            <div className="block" id="covers"><h2>What it covers</h2><ul className="ticks">{p.covers.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div className="block" id="for-who"><h2>Who it is for</h2><ul className="ticks">{p.forWho.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div className="block" id="not-covered"><h2>What is usually not covered</h2><ul className="crosses">{p.notCovered.map((c) => <li key={c}>{c}</li>)}</ul></div>
            {p.note && <div className="block note"><p>{p.note}</p></div>}
            <div className="block" id="how-we-help"><h2>How FulSecure helps</h2><div className="help-grid">{h.help.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div><p style={{ marginTop: 22 }}><Link href="/claim-advocacy/">How we handle claims</Link></p></div>
            <div className="block">
              <h2>Related covers</h2>
              <ul className="related">
                {related.map((s) => <li key={s}><Link href={productUrl(hubKey, s)}>{h.map[s].name}</Link></li>)}
                <li><Link href={`/${hubKey}/`}>All {h.name} covers</Link></li>
              </ul>
            </div>
            <p className="fineprint">Cover, exclusions, waiting periods and premiums differ between insurers and plans. This page is a summary to help you understand the product. Read the policy wording and sales brochure before you buy.</p>
          </div>
          <aside id="quote">
            <div className="quote-stick">
              <EnquiryForm endpoint={FORM_ENDPOINT} hint={contactHint} coverNames={COVER_NAMES} heading={`Get a quote for ${p.name}`} intro="Share a few details and an advisor will call you with options from several insurers." product={p.name} oneCol />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
