import Link from 'next/link';
import { SITE } from '@/lib/site';
import { HUBS, productUrl } from '@/lib/catalog';
import { WaFloat } from './WaButton';

const Phone = () => (SITE.phoneHref ? <a href={SITE.phoneHref}>{SITE.phone}</a> : <>{SITE.phone}</>);

function Top({ hub, slugs }) {
  return slugs.map((s) => (
    <li key={s}><Link href={productUrl(hub, s)}>{HUBS[hub].map[s].name}</Link></li>
  ));
}

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <img src="/fulsecure-logo.jpg" alt="FulSecure" width={440} height={149} loading="lazy" />
              <p>An IRDAI-licensed insurance broker in Jalandhar. We compare insurers, place your cover and stay with you through every claim.</p>
            </div>
            <div>
              <h3>Private Clients</h3>
              <ul>
                <Top hub="private-clients" slugs={['private-car-insurance', 'two-wheeler-insurance', 'health-insurance', 'term-life-insurance', 'travel-insurance']} />
                <li><Link href="/private-clients/">All private covers</Link></li>
              </ul>
            </div>
            <div>
              <h3>Commercial</h3>
              <ul>
                <Top hub="commercial" slugs={['industrial-all-risk-insurance', 'group-health-insurance', 'commercial-general-liability-insurance', 'cyber-crime-insurance', 'surety-bonds']} />
                <li><Link href="/commercial/">All commercial covers</Link></li>
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                <li><Link href="/about-us/">About us</Link></li>
                <li><Link href="/claim-advocacy/">Claim advocacy</Link></li>
                <li><Link href="/posp/">Become a POSP</Link></li>
                <li><Link href="/career/">Career</Link></li>
                <li><Link href="/contact-us/">Contact us</Link></li>
              </ul>
            </div>
            <div>
              <h3>Policies</h3>
              <ul>
                <li><Link href="/privacy-policy/">Privacy policy</Link></li>
                <li><Link href="/disclaimer/">Disclaimer</Link></li>
                <li><Link href="/grievance-redressal-policy/">Grievance redressal</Link></li>
                <li><a href="/sitemap.xml">Sitemap</a></li>
              </ul>
            </div>
          </div>
          <div className="foot-legal">
            <p>
              <strong>{SITE.name}</strong><br />
              {SITE.category}. IRDAI Registration No. {SITE.regNo}, granted {SITE.licenceDate}.<br />
              CIN: {SITE.cin}<br />
              Registered office: {SITE.address}<br />
              Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>&nbsp; | &nbsp;Phone: <Phone />&nbsp; | &nbsp;Grievance Officer: {SITE.grievanceOfficer}
            </p>
            <p>Insurance is the subject matter of solicitation. FulSecure is an insurance broker and does not underwrite risk or act as an insurer. Product information is a summary; read the policy wording and sales brochure carefully before concluding a sale.</p>
            <p>IRDAI is not involved in activities like selling insurance policies, announcing bonus or investment of premiums. Public receiving such phone calls are requested to lodge a police complaint.</p>
            <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <WaFloat />
    </>
  );
}
