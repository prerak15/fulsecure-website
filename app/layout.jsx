import { Archivo } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';
import { HUBS, productUrl } from '@/lib/catalog';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `FulSecure Insurance Brokers | ${SITE.tagline}`, template: '%s | FulSecure Insurance Brokers' },
  description: 'FulSecure Insurance Brokers is an IRDAI-licensed direct broker (life and general) in Jalandhar, Punjab. Compare car, health, life, travel and business insurance across insurers.',
  openGraph: { type: 'website', siteName: 'FulSecure Insurance Brokers', images: ['/fulsecure-logo.jpg'] },
};

export const viewport = { themeColor: '#0F3340' };

// Menu data for the header: plain objects so they can cross into the client component.
const menus = Object.values(HUBS).map((h) => ({
  key: h.key,
  name: h.name,
  groups: h.groups.map((g) => ({ title: g.title, items: g.slugs.map((s) => ({ name: h.map[s].name, href: productUrl(h.key, s) })) })),
}));

const org = {
  '@context': 'https://schema.org',
  '@type': 'InsuranceAgency',
  name: SITE.name,
  url: SITE.url + '/',
  logo: SITE.url + '/fulsecure-logo.jpg',
  email: SITE.email,
  ...(SITE.phoneHref ? { telephone: SITE.phoneHref.replace('tel:', '') } : {}),
  address: { '@type': 'PostalAddress', streetAddress: 'BII-365/SL, New Sodal Nagar', addressLocality: 'Jalandhar', addressRegion: 'Punjab', postalCode: '144001', addressCountry: 'IN' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={archivo.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="regbar">
          <div className="wrap">
            <span>IRDAI Reg. No. <strong>{SITE.regNo}</strong></span>
            <span className="cat">{SITE.category}</span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>
        <Header menus={menus} />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
