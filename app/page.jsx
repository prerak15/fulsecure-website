import Link from 'next/link';
import Dial from '@/components/Dial';
import CoverFinder from '@/components/CoverFinder';
import Licence from '@/components/Licence';
import { WaButton } from '@/components/WaButton';
import { ALL_COVERS, HUBS, ICONS, productUrl } from '@/lib/catalog';
import { SITE } from '@/lib/site';

const DIAL = [
  ['Car', 'private-clients', 'private-car-insurance'],
  ['Bike', 'private-clients', 'two-wheeler-insurance'],
  ['Health', 'private-clients', 'health-insurance'],
  ['Life', 'private-clients', 'term-life-insurance'],
  ['Travel', 'private-clients', 'travel-insurance'],
  ['Shop & office', 'commercial', 'small-commercial-insurance'],
  ['Factory', 'commercial', 'industrial-all-risk-insurance'],
  ['Staff', 'commercial', 'group-health-insurance'],
  ['Cyber', 'commercial', 'cyber-crime-insurance'],
].map(([label, hub, slug]) => ({ label, href: productUrl(hub, slug), name: HUBS[hub].map[slug].name, short: HUBS[hub].map[slug].short, icon: ICONS[slug] }));

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Every side of your life and business, covered right.</h1>
            <p className="lead">FulSecure is an IRDAI-licensed insurance broker. We compare plans from several insurers, place the cover that fits, and stand with you when you claim.</p>
            <div className="btn-row">
              <Link className="btn btn-sarson" href="/contact-us/#enquiry">Get a free quote</Link>
              <WaButton message="Hi FulSecure, I would like a quote.">Chat on WhatsApp</WaButton>
            </div>
            <p className="licensed"><strong>IRDAI Reg. No. {SITE.regNo}.</strong> Licensed as a direct broker for life and general insurance.</p>
          </div>
          <Dial items={DIAL} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>Find your cover</h2>
            <p className="lead">Many kinds of insurance for families and businesses. Search in your own words.</p>
          </div>
          <CoverFinder covers={ALL_COVERS} />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="sec-head">
            <h2>A broker works for you, not for the insurer.</h2>
            <p className="lead">An agent represents one insurance company. As a broker, we represent you and can place your cover with any insurer we work with.</p>
          </div>
          <ol className="flow">
            <li><h3>We compare</h3><p>We understand what you need to protect and compare plans across insurers on cover, exclusions, claim record and price.</p></li>
            <li><h3>We place</h3><p>We recommend one plan and tell you why. Once you agree, we handle the proposal, inspection and policy issue.</p></li>
            <li><h3>We stand by you</h3><p>When you claim, we file it, chase the insurer and contest short settlements. Renewals and changes come through us too.</p></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split center">
          <div>
            <h2>Claim time is when a broker earns its keep.</h2>
            <p className="lead" style={{ marginTop: 16 }}>Most people meet their insurer only when something has gone wrong. Our claims team prepares your documents, meets the surveyor with you and follows the claim until it is settled.</p>
            <div className="btn-row" style={{ marginTop: 26 }}><Link className="btn btn-primary" href="/claim-advocacy/">How we handle claims</Link></div>
          </div>
          <ul className="ticks">
            <li>Help with the first intimation to the insurer, the same day</li>
            <li>A checklist of exactly which documents the claim needs</li>
            <li>A FulSecure person at the surveyor's visit for large claims</li>
            <li>Follow-up until payment, with updates you don't have to chase</li>
            <li>A written challenge when a claim is rejected or cut without good reason</li>
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap"><Licence /></div>
      </section>

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Sell insurance with a licensed broker behind you.</h2>
            <p>Join FulSecure as a Point of Sales Person (POSP). Get trained, certified and offer plans from several insurers, on your own time.</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-sarson" href="/posp/">How POSP works</Link>
            <Link className="btn btn-ghost-light" href="/posp/register/">Register as POSP</Link>
          </div>
        </div>
      </section>
    </>
  );
}
