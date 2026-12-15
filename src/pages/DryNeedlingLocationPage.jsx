import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { NAP, LOCATIONS } from '@/config/nap';
import { absoluteUrl, locationNode, OG_IMAGE, SITE_URL } from '@/lib/seo';

/**
 * Page « Dry needling » par lieu d'exercice.
 * Le contenu général est partagé ; l'introduction, l'accès et les zones
 * desservies sont propres à chaque lieu (pas de contenu dupliqué).
 */
const PAGES = {
  'saint-genis-laval': {
    loc: LOCATIONS.saintGenis,
    h1: 'Dry needling à Saint-Genis-Laval',
    title: 'Dry needling (puncture sèche) à Saint-Genis-Laval — Kinésithérapeute | KAIROS KINÉ',
    description:
      'Dry needling (puncture sèche) à Saint-Genis-Laval par un kinésithérapeute spécialisé en thérapie manuelle : douleurs musculaires, points trigger, tendinopathies. Séances de 30 min, conventionné. RDV en ligne.',
    intro:
      'Mon cabinet de Saint-Genis-Laval, au sud de Lyon, accueille les patients d’Oullins, de Pierre-Bénite, d’Irigny, de Brignais et des communes voisines pour des douleurs musculo-squelettiques qui durent ou qui résistent aux soins habituels.',
    accessTitle: 'Venir au cabinet de Saint-Genis-Laval',
    access: [
      'Cabinet situé au 1er étage, accessible uniquement par escalier (pas d’ascenseur).',
      'Patients d’Oullins, Pierre-Bénite, Irigny, Brignais, Vourles, Francheville et alentours.',
    ],
    other: LOCATIONS.lyon7,
    otherLabel: 'Dry needling à Lyon 7 (Chevreul Santé)',
    manual: { path: '/therapie-manuelle-saint-genis-laval', label: 'Thérapie manuelle à Saint-Genis-Laval' },
  },
  lyon: {
    loc: LOCATIONS.lyon7,
    h1: 'Dry needling à Lyon 7',
    title: 'Dry needling (puncture sèche) à Lyon 7 — Kinésithérapeute | KAIROS KINÉ',
    description:
      'Dry needling (puncture sèche) à Lyon 7 (Chevreul Santé) par un kinésithérapeute spécialisé en thérapie manuelle : douleurs musculaires, points trigger, tendinopathies. Séances de 30 min, conventionné. RDV en ligne.',
    intro:
      'Je reçois à Lyon 7, au sein de Chevreul Santé, les patients de la Guillotière, de Jean Macé, de Gerland et des 3e et 8e arrondissements pour des douleurs musculo-squelettiques, notamment chez les personnes actives et les sportifs.',
    accessTitle: 'Venir au cabinet de Lyon 7',
    access: [
      'Chevreul Santé, 84 rue Chevreul, 69007 Lyon.',
      'Arrêts de bus à proximité : Domer – Chevreul, Jean Macé – Chevreul, Lamothe – Madeleine.',
    ],
    other: LOCATIONS.saintGenis,
    otherLabel: 'Dry needling à Saint-Genis-Laval',
    manual: { path: '/therapie-manuelle-lyon', label: 'Thérapie manuelle à Lyon 7' },
  },
};

const indications = [
  'Points trigger et contractures du trapèze, de la nuque ou du dos',
  'Cervicalgies, torticolis et névralgies cervico-brachiales (NCB)',
  'Tendinopathies de l’épaule, du coude, de la hanche ou du genou',
  'Douleurs fessières et sciatalgies d’origine musculaire',
  'Douleurs du sportif et de la personne active',
];

const faq = (placeLabel) => [
  {
    q: 'Le dry needling est-il remboursé ?',
    a: `Oui pour la part conventionnée de la séance (environ ${NAP.conventionFee}), remboursée par l’Assurance Maladie selon votre prise en charge. Le dépassement de ${NAP.overrunFee} (hors nomenclature) est remboursé en tout ou partie selon votre mutuelle. Le dry needling est intégré à la séance, sans supplément.`,
  },
  {
    q: 'Quelle différence avec l’acupuncture ?',
    a: 'Le dry needling vise directement les structures musculaires en dysfonction (points trigger) selon une logique anatomique et neurophysiologique. L’acupuncture repose sur une approche énergétique différente. Ce sont deux pratiques distinctes.',
  },
  {
    q: 'Est-ce douloureux ?',
    a: 'Les aiguilles sont très fines. Une sensation de crampe ou de contraction brève est fréquente quand le point trigger est touché. Une courbature de 24 à 48 h est possible. Le geste est réalisé avec du matériel à usage unique.',
  },
  {
    q: 'Combien de séances faut-il ?',
    a: 'Cela dépend de la situation. Mon protocole habituel est de 3 à 6 séances avec une réévaluation en cours de route. Si l’amélioration est insuffisante, je vous réoriente (imagerie, avis médical).',
  },
  {
    q: `Comment prendre rendez-vous à ${placeLabel} ?`,
    a: 'Via Doctolib, en ligne, ou par téléphone. Une ordonnance de votre médecin est nécessaire pour être pris en charge.',
  },
  {
    q: 'Y a-t-il des contre-indications ?',
    a: 'Oui : infection locale, troubles de la coagulation ou traitement anticoagulant important, grossesse selon la zone, peur des aiguilles, certaines situations médicales. Un bilan préalable permet de vérifier que la technique est adaptée.',
  },
];

const DryNeedlingLocationPage = ({ slug }) => {
  const page = PAGES[slug];
  const { loc } = page;
  const questions = faq(loc.shortName);
  const url = absoluteUrl(loc.path);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      locationNode(loc),
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#page`,
        url,
        name: page.h1,
        inLanguage: 'fr-FR',
        about: { '@type': 'MedicalProcedure', name: 'Dry needling (puncture sèche)' },
        isPartOf: { '@type': 'WebSite', url: SITE_URL, name: NAP.brandName },
      },
      {
        '@type': 'FAQPage',
        mainEntity: questions.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: page.h1, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="KAIROS KINÉ" />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:locale" content="fr_FR" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Helmet>

      <article className="bg-deep-black text-off-white pt-32 pb-20 md:pt-40">
        <div className="container mx-auto px-6 md:px-8 max-w-3xl">
          <nav aria-label="Fil d’Ariane" className="text-xs text-off-white/40 mb-8">
            <Link to="/" className="hover:text-gold transition-colors">Accueil</Link> / <span>{page.h1}</span>
          </nav>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            {page.h1} <span className="gold-gradient-text">— puncture sèche</span>
          </h1>
          <p className="text-off-white/70 text-lg font-light leading-relaxed mb-4">{page.intro}</p>
          <p className="text-off-white/70 font-light leading-relaxed mb-10">
            Je suis kinésithérapeute (Master en Thérapie Manuelle Orthopédique, UCLouvain) et j’associe thérapie manuelle et dry needling
            dans des séances individuelles de 30 minutes.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href={NAP.doctolibUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-deep-black px-6 py-3 text-sm font-semibold tracking-wide hover:bg-gold-light transition-colors"
            >
              Prendre rendez-vous
            </a>
            <a
              href={`tel:${NAP.phoneRaw}`}
              className="inline-block border border-gold/40 text-gold px-6 py-3 text-sm font-semibold tracking-wide hover:border-gold transition-colors"
            >
              {NAP.phoneDisplay}
            </a>
          </div>

          <h2 className="font-display text-3xl font-bold mb-4">Qu’est-ce que le dry needling ?</h2>
          <p className="text-off-white/65 font-light leading-relaxed mb-10">
            Le dry needling, ou puncture sèche, consiste à insérer une aiguille fine, sans produit injecté, dans un point trigger myofascial
            (une zone musculaire contractée et douloureuse). L’objectif est de diminuer la douleur et la tension locale et de retrouver de
            l’amplitude. Il est utilisé en complément de la thérapie manuelle et des exercices, jamais seul.
          </p>

          <h2 className="font-display text-3xl font-bold mb-4">Pour quelles douleurs ?</h2>
          <ul className="list-disc pl-6 space-y-2 text-off-white/65 font-light mb-10">
            {indications.map((i) => <li key={i}>{i}</li>)}
          </ul>

          <h2 className="font-display text-3xl font-bold mb-4">Déroulé d’une séance</h2>
          <ol className="list-decimal pl-6 space-y-2 text-off-white/65 font-light mb-10">
            <li>Bilan : interrogatoire, examen clinique ciblé, recherche des points trigger.</li>
            <li>Choix du traitement : le dry needling n’est proposé que s’il est indiqué et que vous êtes d’accord.</li>
            <li>Séance de 30 minutes en individuel : aiguilles à usage unique, thérapie manuelle associée, conseils et exercices.</li>
            <li>Réévaluation en cours de protocole (3 à 6 séances en général) et réorientation si l’amélioration est insuffisante.</li>
          </ol>

          <h2 className="font-display text-3xl font-bold mb-4">Tarifs et remboursement</h2>
          <p className="text-off-white/65 font-light leading-relaxed mb-10">
            Cabinet conventionné : part Assurance Maladie d’environ {NAP.conventionFee} et dépassement hors nomenclature de {NAP.overrunFee}, soit
            environ {NAP.totalFee} par séance. Le dry needling est inclus dans la séance. Les informations tarifaires vous sont données
            avant la première séance.
          </p>

          <h2 className="font-display text-3xl font-bold mb-4">{page.accessTitle}</h2>
          <address className="not-italic text-off-white/80 mb-3">
            {loc.streetAddress}, {loc.postalCode} {loc.city}
          </address>
          <ul className="list-disc pl-6 space-y-2 text-off-white/65 font-light mb-10">
            {page.access.map((a) => <li key={a}>{a}</li>)}
          </ul>

          <h2 className="font-display text-3xl font-bold mb-6">Questions fréquentes</h2>
          <div className="space-y-6 mb-12">
            {questions.map((item) => (
              <div key={item.q}>
                <h3 className="text-off-white font-semibold mb-1">{item.q}</h3>
                <p className="text-off-white/60 font-light leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <p className="text-off-white/50 text-sm font-light border-t border-white/10 pt-6">
            Vous consultez aussi à proximité de l’autre cabinet ?{' '}
            <Link to={page.other.path} className="text-gold hover:text-gold-light">{page.otherLabel}</Link>
            {' · '}
            <Link to={page.manual.path} className="text-gold hover:text-gold-light">{page.manual.label}</Link>
            {' · '}
            <Link to="/pathologies-traitees" className="text-gold hover:text-gold-light">Douleurs prises en charge</Link>
            {' · '}
            <Link to="/blog/dry-needling-kinesitherapie-lyon" className="text-gold hover:text-gold-light">Dry needling : mécanisme et preuves scientifiques</Link>
          </p>
        </div>
      </article>
    </>
  );
};

export default DryNeedlingLocationPage;
