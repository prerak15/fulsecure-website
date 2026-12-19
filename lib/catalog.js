import { PRIVATE_GROUPS, PRIVATE_PRODUCTS } from './products-private';
import { COMMERCIAL_GROUPS, COMMERCIAL_PRODUCTS } from './products-commercial';

const bySlug = (list) => Object.fromEntries(list.map((p) => [p.slug, p]));

export const HUBS = {
  'private-clients': {
    key: 'private-clients',
    name: 'Private Clients',
    audience: 'Individuals',
    groups: PRIVATE_GROUPS,
    products: PRIVATE_PRODUCTS,
    map: bySlug(PRIVATE_PRODUCTS),
    title: 'Insurance for you and your family',
    lead: 'Car, bike, health, life, travel and the things that matter most at home. We compare plans across insurers and explain the fine print before you buy.',
    help: [
      ['We compare, you choose', 'We put plans from several insurers side by side, so you see the difference in cover, not just in price.'],
      ['Fine print in plain words', 'Waiting periods, sub-limits and exclusions explained before you pay, not after you claim.'],
      ['On your side at claim time', 'We file and follow up your claim with the insurer, and push back when a claim is short-paid.'],
    ],
  },
  commercial: {
    key: 'commercial',
    name: 'Commercial',
    audience: 'Businesses',
    groups: COMMERCIAL_GROUPS,
    products: COMMERCIAL_PRODUCTS,
    map: bySlug(COMMERCIAL_PRODUCTS),
    title: 'Insurance for businesses of every size',
    lead: 'Property, engineering, employee benefits, liability, cyber and specialty covers for shops, factories, contractors and corporates. We map your risks, then take them to the market.',
    help: [
      ['Risk mapping first', 'We visit, understand how your business runs and list what could go wrong before we ask insurers for quotes.'],
      ['Market placement', 'We take your risk to several insurers, negotiate terms and wordings, and recommend the best fit, not the first quote.'],
      ['Claims managed for you', 'From surveyor visits to final settlement, we prepare documents and argue your case with the insurer.'],
    ],
  },
};

export const productUrl = (hub, slug) => `/${hub}/${slug}/`;

// Icon name (lucide-react) for each product page.
export const ICONS = {
  'private-car-insurance': 'Car',
  'two-wheeler-insurance': 'Bike',
  'electric-vehicle-insurance': 'Zap',
  'commercial-vehicle-fleet-insurance': 'Truck',
  'health-insurance': 'HeartPulse',
  'super-top-up-insurance': 'Layers',
  'critical-illness-insurance': 'Activity',
  'global-health-covers': 'Globe',
  'travel-insurance': 'Plane',
  'term-life-insurance': 'Umbrella',
  'retirement-pension-plans': 'PiggyBank',
  'keyman-insurance': 'KeyRound',
  'employer-employee-insurance': 'Briefcase',
  'ulip-traditional-plans': 'TrendingUp',
  'high-net-worth-solutions': 'Gem',
  'private-client-group': 'Users',
  'industrial-all-risk-insurance': 'Factory',
  'property-all-risk-insurance': 'Building2',
  'small-commercial-insurance': 'Store',
  'miscellaneous-insurance': 'Package',
  'contractors-all-risk-insurance': 'HardHat',
  'erection-all-risk-insurance': 'Cog',
  'contractors-plant-machinery-insurance': 'Forklift',
  'machinery-breakdown-insurance': 'Settings',
  'electronic-equipment-insurance': 'Cpu',
  'group-health-insurance': 'Stethoscope',
  'group-term-life-insurance': 'UsersRound',
  'group-personal-accident-insurance': 'Ambulance',
  'group-gratuity-superannuation': 'Wallet',
  'commercial-general-liability-insurance': 'Scale',
  'professional-indemnity-insurance': 'GraduationCap',
  'directors-officers-liability-insurance': 'Gavel',
  'employers-liability-insurance': 'Hammer',
  'cyber-crime-insurance': 'ShieldAlert',
  'corporate-cyber-insurance': 'Server',
  'personal-cyber-insurance': 'Smartphone',
  'surety-bonds': 'FileCheck',
  'trade-credit-insurance': 'Receipt',
  'marine-hull-aviation-insurance': 'Ship',
  'affinity-partnership-insurance': 'Handshake',
};

// Flat list used by the cover finder: plain data only, so it can be passed to client components.
export const ALL_COVERS = Object.values(HUBS).flatMap((h) =>
  h.groups.flatMap((g) =>
    g.slugs.map((slug) => ({
      slug,
      hub: h.key,
      audience: h.audience,
      group: g.title,
      name: h.map[slug].name,
      short: h.map[slug].short,
      icon: ICONS[slug],
      href: productUrl(h.key, slug),
    })),
  ),
);

export const COVER_NAMES = {
  'Private Clients': HUBS['private-clients'].groups.flatMap((g) => g.slugs.map((s) => HUBS['private-clients'].map[s].name)),
  Commercial: HUBS.commercial.groups.flatMap((g) => g.slugs.map((s) => HUBS.commercial.map[s].name)),
};
