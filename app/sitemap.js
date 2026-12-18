import { SITE } from '@/lib/site';
import { HUBS, productUrl } from '@/lib/catalog';

export default function sitemap() {
  const now = new Date();
  const page = (path, priority) => ({ url: `${SITE.url}${path}`, lastModified: now, priority });
  return [
    page('/', 1.0),
    page('/posp/', 0.9), page('/posp/register/', 0.9),
    page('/private-clients/', 0.9), page('/commercial/', 0.9),
    page('/about-us/', 0.8), page('/contact-us/', 0.8), page('/claim-advocacy/', 0.8), page('/career/', 0.6),
    ...Object.values(HUBS).flatMap((h) => h.products.map((p) => page(productUrl(h.key, p.slug), 0.7))),
    page('/privacy-policy/', 0.3), page('/disclaimer/', 0.3), page('/grievance-redressal-policy/', 0.3),
  ];
}
