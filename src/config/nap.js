/**
 * NAP — Name, Address, Phone
 * Source unique de vérité pour les données du cabinet.
 *
 * Pour changer l'adresse, modifiez UNIQUEMENT ce fichier.
 *
 * ⚠️  Exception : src/data/blogArticles.js mentionne l'ancienne adresse dans le
 *     corps d'un article existant. Ce fichier est figé (contenu éditorial validé) ;
 *     mettre à jour manuellement l'occurrence si nécessaire après une relocalisation.
 */

export const NAP = {
  // Identité
  brandName: 'KAIROS KINÉ',
  practitionerName: 'Fabrice PONSODA',
  practitionerTitle: 'Kinésithérapeute',

  // Adresse
  streetAddress: '50 avenue Chanoine Cartellier',
  postalCode: '69230',
  city: 'Saint-Genis-Laval',
  country: 'FR',
  region: 'Auvergne-Rhône-Alpes',

  // Coordonnées géographiques (Saint-Genis-Laval)
  geoLat: 45.6936,
  geoLng: 4.7896,

  // Contact
  phoneRaw: '+33695703906',       // format E.164 (tel: href, JSON-LD)
  phoneDisplay: '06 95 70 39 06', // format affiché
  email: 'ponsoda.fabrice@gmail.com',

  // Web
  siteUrl: 'https://kairoskine.fr',
  doctolibUrl: 'https://www.doctolib.fr/masseur-kinesitherapeute/lyon/fabrice-ponsoda',
  instagramHandle: '@kairos.kine',
  instagramUrl: 'https://www.instagram.com/kairos.kine?igsh=anh5ejNkZDQ2NjM%3D&utm_source=qr',

  // Tarifs
  conventionFee: '~17 €',
  overrunFee: '30 €',
  totalFee: '~47-50 €',
};

/**
 * Lieux d'exercice (2 cabinets). Chaque lieu a sa page « dry needling ».
 * Lyon 7 : cabinet Chevreul Santé (adresse à confirmer si elle change).
 */
export const LOCATIONS = {
  saintGenis: {
    key: 'saint-genis-laval',
    name: 'KAIROS KINÉ — Saint-Genis-Laval',
    shortName: 'Saint-Genis-Laval',
    streetAddress: NAP.streetAddress,
    postalCode: NAP.postalCode,
    city: NAP.city,
    geoLat: NAP.geoLat,
    geoLng: NAP.geoLng,
    path: '/dry-needling-saint-genis-laval',
  },
  lyon7: {
    key: 'lyon-7',
    name: 'KAIROS KINÉ — Lyon 7 (Chevreul Santé)',
    shortName: 'Lyon 7',
    streetAddress: '84 rue Chevreul',
    postalCode: '69007',
    city: 'Lyon',
    geoLat: null, // à renseigner (coordonnées exactes du 84 rue Chevreul)
    geoLng: null,
    path: '/dry-needling-lyon',
  },
};

/** Adresse complète sur une ligne (UI + aria-label) */
export const NAP_ADDRESS_INLINE = `${NAP.streetAddress}, ${NAP.postalCode} ${NAP.city}`;

/** Objet PostalAddress pour JSON-LD */
export const NAP_POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: NAP.streetAddress,
  addressLocality: NAP.city,
  postalCode: NAP.postalCode,
  addressCountry: NAP.country,
  addressRegion: NAP.region,
};

/** Adresse PostalAddress pour un lieu (JSON-LD) */
export const postalAddressOf = (loc) => ({
  '@type': 'PostalAddress',
  streetAddress: loc.streetAddress,
  addressLocality: loc.city,
  postalCode: loc.postalCode,
  addressCountry: NAP.country,
  addressRegion: NAP.region,
});

/** Identifiant de profil Doctolib / réseaux — pour sameAs */
export const SAME_AS = [NAP.doctolibUrl, NAP.instagramUrl];

/** Horaires d'ouverture, identiques sur les deux cabinets (fiche Google). */
export const OPENING_HOURS = [
  { days: ['Monday'], label: 'Lundi', opens: '09:00', closes: '17:30' },
  { days: ['Tuesday'], label: 'Mardi', opens: '13:00', closes: '19:30' },
  { days: ['Wednesday'], label: 'Mercredi', opens: '09:00', closes: '18:00' },
  { days: ['Thursday'], label: 'Jeudi', opens: '13:00', closes: '19:00' },
  { days: ['Friday'], label: 'Vendredi', opens: '09:00', closes: '12:30' },
];
