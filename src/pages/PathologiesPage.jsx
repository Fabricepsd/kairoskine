import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { NAP } from '@/config/nap';
import { PageHero, Section, SectionHeading, Card, Dot, PrimaryButton, SecondaryButton, DirectAccessSection } from '@/components/ui/PageParts';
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

      <div className="bg-deep-black text-off-white">
        <PageHero
          crumb="Douleurs traitées"
          eyebrow="Spécialisation"
          title="Douleurs prises en charge"
          accent="au cabinet"
          intro="Je reçois à Lyon 7 et à Saint-Genis-Laval pour des douleurs musculo-squelettiques du dos, de la nuque, de l’épaule et des membres, avec la thérapie manuelle, les exercices et, quand il est indiqué, le dry needling."
          chips={['Lyon 7', 'Saint-Genis-Laval', 'Accès direct, sans ordonnance']}
        >
          <PrimaryButton href={NAP.doctolibUrl}>Prendre rendez-vous</PrimaryButton>
          <SecondaryButton href={`tel:${NAP.phoneRaw}`}>{NAP.phoneDisplay}</SecondaryButton>
        </PageHero>

        <Section>
          <p className="text-off-white/45 font-light text-sm max-w-3xl mb-10">
            Les informations de cette page sont générales et ne remplacent pas un avis médical. Chaque situation est évaluée lors du bilan,
            et je vous réoriente vers votre médecin quand c’est nécessaire.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((i) => (
              <Link key={i.slug} to={`/blog/${i.slug}`} className="group block h-full">
                <Card className="p-7 h-full flex flex-col group-hover:border-gold/30">
                  <Dot />
                  <h2 className="text-off-white font-semibold uppercase tracking-wider text-sm mb-3 group-hover:text-gold transition-colors duration-300">
                    {i.name}
                  </h2>
                  <p className="text-off-white/50 text-sm leading-relaxed font-light mb-6">{i.text}</p>
                  <span className="mt-auto text-gold text-sm">Lire le guide complet →</span>
                </Card>
              </Link>
            ))}
          </div>
        </Section>

        <Section alt>
          <SectionHeading eyebrow="Les soins" sub="Les mêmes séances individuelles de 30 minutes dans les deux cabinets.">
            Thérapie manuelle et dry needling
          </SectionHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-8">
              <h3 className="font-display text-3xl text-off-white mb-4">Thérapie manuelle</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/therapie-manuelle-lyon" className="text-gold hover:text-gold-light">Lyon 7 →</Link></li>
                <li><Link to="/therapie-manuelle-saint-genis-laval" className="text-gold hover:text-gold-light">Saint-Genis-Laval →</Link></li>
              </ul>
            </Card>
            <Card className="p-8">
              <h3 className="font-display text-3xl text-off-white mb-4">Dry needling</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/dry-needling-lyon" className="text-gold hover:text-gold-light">Lyon 7 →</Link></li>
                <li><Link to="/dry-needling-saint-genis-laval" className="text-gold hover:text-gold-light">Saint-Genis-Laval →</Link></li>
              </ul>
            </Card>
          </div>
        </Section>
        <DirectAccessSection />
      </div>
    </>
  );
};

export default PathologiesPage;
