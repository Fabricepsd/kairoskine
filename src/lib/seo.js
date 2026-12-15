import { NAP, LOCATIONS, postalAddressOf, SAME_AS, OPENING_HOURS } from '@/config/nap';

export const SITE_URL = NAP.siteUrl;
export const OG_IMAGE = `${SITE_URL}/favicon-512.png`;

/** URL absolue canonique (domaine unique, sans www). */
export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`;

const practitioner = {
  '@type': 'Person',
  name: NAP.practitionerName,
  jobTitle: 'Kinésithérapeute — Thérapie manuelle & Dry needling',
  description:
    'Kinésithérapeute diplômé, Master en Thérapie Manuelle Orthopédique (UCLouvain). Spécialisé en dry needling et thérapie manuelle.',
  knowsAbout: [
    'kinésithérapie',
    'thérapie manuelle orthopédique',
    'dry needling',
    'puncture sèche',
    'cervicalgie',
    'sciatique',
    'lombalgie',
    'tendinopathie',
    'NCB',
  ],
};

/** Un nœud schema.org par lieu d'exercice. */
export const locationNode = (loc) => ({
  '@type': ['Physiotherapy', 'LocalBusiness'],
  '@id': `${SITE_URL}/#${loc.key}`,
  name: loc.name,
  url: absoluteUrl(loc.path),
  image: OG_IMAGE,
  telephone: NAP.phoneRaw,
  priceRange: '€€',
  address: postalAddressOf(loc),
  ...(loc.geoLat && loc.geoLng
    ? { geo: { '@type': 'GeoCoordinates', latitude: loc.geoLat, longitude: loc.geoLng } }
    : {}),
  openingHoursSpecification: OPENING_HOURS.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  sameAs: SAME_AS,
  employee: practitioner,
  medicalSpecialty: 'PhysicalTherapy',
});

/** Balisage unique (page d'accueil) : les deux cabinets. */
export const businessGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [locationNode(LOCATIONS.saintGenis), locationNode(LOCATIONS.lyon7)],
});
