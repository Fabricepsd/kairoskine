import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { NAP } from '@/config/nap';
import { absoluteUrl, businessGraph, OG_IMAGE, SITE_URL } from '@/lib/seo';

const title = 'Douleurs traitées : dos, nuque, épaule, sciatique — Kiné Lyon 7 & Saint-Genis-Laval | KAIROS KINÉ';
const description =
  'Lombalgie, cervicalgie, névralgie cervico-brachiale, sciatique, tendinopathie de l’épaule, douleurs du trapèze : les douleurs prises en charge en thérapie manuelle et dry needling à Lyon 7 et Saint-Genis-Laval.';

const items = [
  {
    name: 'Mal de dos et lombalgie',
    text: 'Douleur lombaire aiguë ou persistante, lumbago. Bilan, mobilisations, exercices et conseils pour reprendre les activités.',
    slug: 'lombalgie-mal-de-dos-kine-lyon',
  },
  {
    name: 'Cervicalgie et torticolis',
    text: 'Douleur de nuque, raideur cervicale, torticolis. Thérapie manuelle, travail musculaire et dry needling si indiqué.',
    slug: 'cervicalgie-torticolis-kine-lyon',
  },
  {
    name: 'Névralgie cervico-brachiale (NCB)',
    text: 'Douleur de la nuque irradiant dans le bras, parfois avec fourmillements. Évaluation pour distinguer l’origine de la douleur.',
    slug: 'nevralgie-cervico-brachiale-ncb-kine-lyon',
  },
  {
    name: 'Sciatique',
    text: 'Douleur dans la fesse ou la jambe. Prise en charge selon l’origine, avec réorientation médicale si nécessaire.',
    slug: 'sciatique-traitement-kine-lyon',
  },
  {
    name: 'Sciatalgie et douleur projetée',
    text: 'Comprendre la différence entre une vraie sciatique et une douleur projetée d’origine musculaire.',
    slug: 'sciatalgie-vs-sciatique-douleur-projetee-kine-lyon',
  },
  {
    name: 'Tendinopathie de l’épaule',
    text: 'Douleur de la coiffe des rotateurs, du supra-épineux. Exercices progressifs et thérapie manuelle.',
    slug: 'tendinopathie-supra-epineux-epaule-kine-lyon',
  },
  {
    name: 'Douleur du trapèze et points trigger',
    text: 'Contractures et points douloureux du haut du dos et des épaules, souvent liés au travail sur écran ou au stress.',
    slug: 'douleur-trapeze-point-trigger-kine-lyon',
  },
];

const PathologiesPage = () => {
  const url = absoluteUrl('/pathologies-traitees');
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      ...businessGraph()['@graph'],
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: 'Douleurs prises en charge',
        inLanguage: 'fr-FR',
        isPartOf: { '@type': 'WebSite', url: SITE_URL, name: NAP.brandName },
        hasPart: items.map((i) => ({ '@type': 'WebPage', name: i.name, url: absoluteUrl(`/blog/${i.slug}`) })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Douleurs traitées', item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="KAIROS KINÉ" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:locale" content="fr_FR" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Helmet>

      <article className="bg-deep-black text-off-white pt-32 pb-20 md:pt-40">
        <div className="container mx-auto px-6 md:px-8 max-w-3xl">
          <nav aria-label="Fil d’Ariane" className="text-xs text-off-white/40 mb-8">
            <Link to="/" className="hover:text-gold transition-colors">Accueil</Link> / <span>Douleurs traitées</span>
          </nav>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            Douleurs prises en charge <span className="gold-gradient-text">au cabinet</span>
          </h1>
          <p className="text-off-white/70 text-lg font-light leading-relaxed mb-4">
            Je reçois à Lyon 7 et à Saint-Genis-Laval pour des douleurs musculo-squelettiques du dos, de la nuque, de l’épaule et des
            membres, avec la thérapie manuelle, les exercices et, quand il est indiqué, le dry needling.
          </p>
          <p className="text-off-white/70 font-light leading-relaxed mb-12">
            Les informations de cette page sont générales et ne remplacent pas un avis médical. Chaque situation est évaluée lors du bilan,
            et je vous réoriente vers votre médecin quand c’est nécessaire.
          </p>

          <ul className="space-y-8 mb-14">
            {items.map((i) => (
              <li key={i.slug}>
                <h2 className="font-display text-2xl font-bold mb-1">{i.name}</h2>
                <p className="text-off-white/65 font-light leading-relaxed mb-2">{i.text}</p>
                <Link to={`/blog/${i.slug}`} className="text-gold hover:text-gold-light text-sm">
                  Lire le guide complet
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="font-display text-3xl font-bold mb-4">Les soins proposés</h2>
          <ul className="list-disc pl-6 space-y-2 text-off-white/65 font-light mb-12">
            <li>
              Thérapie manuelle : <Link to="/therapie-manuelle-lyon" className="text-gold hover:text-gold-light">Lyon 7</Link>
              {' · '}
              <Link to="/therapie-manuelle-saint-genis-laval" className="text-gold hover:text-gold-light">Saint-Genis-Laval</Link>
            </li>
            <li>
              Dry needling : <Link to="/dry-needling-lyon" className="text-gold hover:text-gold-light">Lyon 7</Link>
              {' · '}
              <Link to="/dry-needling-saint-genis-laval" className="text-gold hover:text-gold-light">Saint-Genis-Laval</Link>
            </li>
          </ul>

          <div className="flex flex-wrap gap-4">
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
        </div>
      </article>
    </>
  );
};

export default PathologiesPage;
