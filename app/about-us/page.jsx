import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Licence from '@/components/Licence';

export const metadata = {
  title: 'About us',
  description: 'FulSecure Insurance Brokers Private Limited is an IRDAI-licensed direct broker (life and general), Registration No. 1203, based in Jalandhar, Punjab.',
  alternates: { canonical: '/about-us/' },
};

export default function About() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['About us']]} title="We are FulSecure, an insurance broker from Jalandhar." lead="FulSecure Insurance Brokers Private Limited is registered with IRDAI as a direct broker for life and general insurance. We advise individuals, families and businesses, and arrange their cover with the insurer that suits them best." />
      <section className="section">
        <div className="wrap split">
          <div className="measure">
            <h2>Why we started</h2>
            <p className="lead" style={{ marginTop: 16 }}>Most people in Punjab buy insurance from whoever sells it to them first: a bank, a dealer or an agent tied to one company.</p>
            <p>That often means the wrong cover, a policy nobody explains, and no one to call when a claim gets stuck. We set up FulSecure to change that. As a broker we are not tied to any insurer. Our job is to understand what you need, find the right plan in the market and stay with you for as long as you hold it.</p>
            <p>Our tagline, <strong>360° Security ka Sahi Tick</strong>, is the promise: we look at everything you need to protect, and we make sure each part is ticked off correctly.</p>
          </div>
          <div className="stack">
            <h2>What we believe</h2>
            <div className="help-grid" style={{ gridTemplateColumns: '1fr', marginTop: 22 }}>
              <div><h3>Advice before sales</h3><p>We recommend what you need, even when a smaller policy means a smaller commission for us.</p></div>
              <div><h3>Plain words</h3><p>If you cannot explain your policy to your family after talking to us, we have not done our job.</p></div>
              <div><h3>Claims are the product</h3><p>A policy is a promise to pay. We judge ourselves by how claims go, not by how many policies we sell.</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="section tint"><div className="wrap"><Licence /></div></section>
      <section className="band">
        <div className="wrap">
          <div><h2>See what we can cover for you.</h2><p>Car, health and life for families. Property, people and liability for businesses.</p></div>
          <div className="btn-row">
            <Link className="btn btn-sarson" href="/private-clients/">Private Clients</Link>
            <Link className="btn btn-ghost-light" href="/commercial/">Commercial</Link>
          </div>
        </div>
      </section>
    </>
  );
}
