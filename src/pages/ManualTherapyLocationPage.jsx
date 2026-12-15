import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { NAP, LOCATIONS } from '@/config/nap';
import { absoluteUrl, locationNode, OG_IMAGE, SITE_URL } from '@/lib/seo';

/**
 * Page « Thérapie manuelle » par lieu d'exercice.
 * Contenu informatif : aucune promesse de résultat.
 */
const PAGES = {
  'saint-genis-laval': {
    loc: LOCATIONS.saintGenis,
    path: '/therapie-manuelle-saint-genis-laval',
    h1: 'Thérapie manuelle à Saint-Genis-Laval',
    title: 'Thérapie manuelle à Saint-Genis-Laval — Kinésithérapeute | KAIROS KINÉ',
    description:
      'Thérapie manuelle orthopédique à Saint-Genis-Laval : mobilisations, manipulations et exercices pour dos, nuque, épaule et articulations. Kinésithérapeute titulaire d’un Master en thérapie manuelle. Conventionné, RDV en ligne.',
    intro:
      'À Saint-Genis-Laval, je reçois en séances individuelles de 30 minutes les patients d’Oullins, de Pierre-Bénite, d’Irigny, de Brignais et des communes voisines pour des douleurs du dos, de la nuque, de l’épaule ou des articulations.',
    accessTitle: 'Cabinet de Saint-Genis-Laval',
    access: 'Cabinet au 1er étage, accessible uniquement par escalier (pas d’ascenseur).',
    other: { path: '/therapie-manuelle-lyon', label: 'Thérapie manuelle à Lyon 7' },
    dn: { path: '/dry-needling-saint-genis-laval', label: 'Dry needling à Saint-Genis-Laval' },
  },
  lyon: {
    loc: LOCATIONS.lyon7,
    path: '/therapie-manuelle-lyon',
    h1: 'Thérapie manuelle à Lyon 7',
    title: 'Thérapie manuelle à Lyon 7 — Kinésithérapeute | KAIROS KINÉ',
    description:
      'Thérapie manuelle orthopédique à Lyon 7 (Chevreul Santé) : mobilisations, manipulations et exercices pour dos, nuque, épaule et articulations. Kinésithérapeute titulaire d’un Master en thérapie manuelle. Conventionné, RDV en ligne.',
    intro:
      'À Lyon 7, au sein de Chevreul Santé, je reçois les patients de la Guillotière, de Jean Macé, de Gerland et des 3e et 8e arrondissements, notamment des personnes actives et des sportifs, pour des douleurs musculo-squelettiques.',
    accessTitle: 'Cabinet de Lyon 7',
    access: 'Chevreul Santé, 84 rue Chevreul, 69007 Lyon.',
    other: { path: '/therapie-manuelle-saint-genis-laval', label: 'Thérapie manuelle à Saint-Genis-Laval' },
    dn: { path: '/dry-needling-lyon', label: 'Dry needling à Lyon 7' },
  },
};

const techniques = [
  'Mobilisations articulaires douces, adaptées à la douleur et à la raideur',
  'Manipulations articulaires (techniques dites « thrust »), uniquement lorsqu’elles sont indiquées et acceptées',
  'Techniques sur les tissus mous : muscles, fascias, points trigger',
  'Exercices ciblés et conseils pour que la prise en charge se poursuive entre les séances',
];

const indications = [
  'Lombalgie, mal de dos, lumbago',
  'Cervicalgie, torticolis, névralgie cervico-brachiale (NCB)',
  'Douleur d’épaule et tendinopathie de la coiffe des rotateurs',
  'Sciatalgie et douleurs fessières d’origine musculo-squelettique',
  'Raideurs articulaires et douleurs de la personne active ou du sportif',
];

const faq = (placeLabel) => [
  {
    q: 'Qu’est-ce que la thérapie manuelle ?',
    a: 'C’est une approche de kinésithérapie qui utilise les mains pour évaluer et traiter les articulations, les muscles et les tissus mous, associée à des exercices. Elle fait partie d’une prise en charge globale, pas d’un geste isolé.',
  },
  {
    q: 'Les manipulations sont-elles systématiques ?',
    a: 'Non. Une manipulation n’est proposée qu’après un bilan, si elle est indiquée, que vous êtes d’accord et sans signe d’alerte. Beaucoup de séances reposent sur des mobilisations et des exercices.',
  },
  {
    q: 'Est-ce douloureux ?',
    a: 'Les techniques sont adaptées à votre tolérance. Une gêne passagère ou une courbature après la séance est possible. Dites-moi à tout moment si quelque chose est désagréable.',
  },
  {
    q: 'La thérapie manuelle est-elle remboursée ?',
    a: `La séance est remboursée par l’Assurance Maladie pour la part conventionnée (environ ${NAP.conventionFee}) selon votre prise en charge. Le dépassement de ${NAP.overrunFee} (hors nomenclature) est remboursé en tout ou partie selon votre mutuelle.`,
  },
  {
    q: 'Quelle différence avec l’ostéopathie ?',
    a: 'Je suis kinésithérapeute : un diplôme d’État, une prise en charge sur ordonnance et un parcours centré sur l’évaluation, la rééducation et l’exercice. Le comparatif détaillé est dans l’article « Kiné ou ostéopathe ».',
  },
  {
    q: `Comment prendre rendez-vous à ${placeLabel} ?`,
    a: 'Via Doctolib, en ligne, ou par téléphone. Une ordonnance de votre médecin est nécessaire pour être pris en charge.',
  },
];

const ManualTherapyLocationPage = ({ slug }) => {
  const page = PAGES[slug];
  const { loc } = page;
  const questions = faq(loc.shortName);
  const url = absoluteUrl(page.path);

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
        about: { '@type': 'MedicalProcedure', name: 'Thérapie manuelle orthopédique' },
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
            {page.h1} <span className="gold-gradient-text">— kinésithérapie manuelle</span>
          </h1>
          <p className="text-off-white/70 text-lg font-light leading-relaxed mb-4">{page.intro}</p>
          <p className="text-off-white/70 font-light leading-relaxed mb-10">
            Je suis kinésithérapeute, titulaire d’un Master en Thérapie Manuelle Orthopédique (UCLouvain). Chaque séance est individuelle,
            d’une durée de 30 minutes, avec un seul patient à la fois.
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

          <h2 className="font-display text-3xl font-bold mb-4">Ce que comprend la thérapie manuelle</h2>
          <ul className="list-disc pl-6 space-y-2 text-off-white/65 font-light mb-10">
            {techniques.map((t) => <li key={t}>{t}</li>)}
          </ul>

          <h2 className="font-display text-3xl font-bold mb-4">Pour quelles douleurs ?</h2>
          <ul className="list-disc pl-6 space-y-2 text-off-white/65 font-light mb-4">
            {indications.map((i) => <li key={i}>{i}</li>)}
          </ul>
          <p className="text-off-white/65 font-light leading-relaxed mb-10">
            Le détail des situations prises en charge est sur la page{' '}
            <Link to="/pathologies-traitees" className="text-gold hover:text-gold-light">pathologies traitées</Link>.
            Le dry needling peut compléter la séance quand il est indiqué :{' '}
            <Link to={page.dn.path} className="text-gold hover:text-gold-light">{page.dn.label}</Link>.
          </p>

          <h2 className="font-display text-3xl font-bold mb-4">Déroulé d’une séance</h2>
          <ol className="list-decimal pl-6 space-y-2 text-off-white/65 font-light mb-10">
            <li>Bilan : interrogatoire, examen clinique, recherche de signes d’alerte.</li>
            <li>Choix des techniques, expliquées avant d’être réalisées, avec votre accord.</li>
            <li>Traitement manuel et exercices, puis conseils pour les jours suivants.</li>
            <li>Réévaluation régulière, et réorientation vers votre médecin si l’évolution n’est pas satisfaisante.</li>
          </ol>

          <h2 className="font-display text-3xl font-bold mb-4">Tarifs et remboursement</h2>
          <p className="text-off-white/65 font-light leading-relaxed mb-10">
            Cabinet conventionné : part Assurance Maladie d’environ {NAP.conventionFee} et dépassement hors nomenclature de {NAP.overrunFee}, soit
            environ {NAP.totalFee} par séance. Les informations tarifaires vous sont données avant la première séance.
          </p>

          <h2 className="font-display text-3xl font-bold mb-4">{page.accessTitle}</h2>
          <address className="not-italic text-off-white/80 mb-2">
            {loc.streetAddress}, {loc.postalCode} {loc.city}
          </address>
          <p className="text-off-white/65 font-light mb-10">{page.access}</p>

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
            <Link to={page.other.path} className="text-gold hover:text-gold-light">{page.other.label}</Link>
            {' · '}
            <Link to="/blog/therapie-manuelle-kinesitherapeute-lyon" className="text-gold hover:text-gold-light">Thérapie manuelle : ce que dit la recherche</Link>
            {' · '}
            <Link to="/blog/kine-ou-osteopathe-difference" className="text-gold hover:text-gold-light">Kiné ou ostéopathe ?</Link>
          </p>
        </div>
      </article>
    </>
  );
};

export default ManualTherapyLocationPage;
