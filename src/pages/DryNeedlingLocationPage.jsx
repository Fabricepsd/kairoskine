import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { NAP, LOCATIONS, OPENING_HOURS } from '@/config/nap';
import { PageHero, Section, SectionHeading, Card, Dot, Steps, Faq, RelatedLinks, PrimaryButton, SecondaryButton, DirectAccessSection } from '@/components/ui/PageParts';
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
    a: 'Via Doctolib, en ligne, ou par téléphone. Vous pouvez venir avec ou sans ordonnance (accès direct, voir la section dédiée).',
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

      <div className="bg-deep-black text-off-white">
        <PageHero
          crumb={page.h1}
          eyebrow="Puncture sèche"
          title={page.h1.split(' à ')[0]}
          accent={`à ${page.h1.split(' à ').slice(1).join(' à ')}`}
          intro={page.intro}
          chips={['Séances de 30 minutes', 'Un patient à la fois', 'Cabinet conventionné']}
        >
          <PrimaryButton href={NAP.doctolibUrl}>Prendre rendez-vous</PrimaryButton>
          <SecondaryButton href={`tel:${NAP.phoneRaw}`}>{NAP.phoneDisplay}</SecondaryButton>
        </PageHero>

        <Section>
          <SectionHeading eyebrow="La technique">Qu’est-ce que le dry needling ?</SectionHeading>
          <p className="text-off-white/65 font-light leading-relaxed text-lg max-w-3xl mb-5">
            Le dry needling, ou puncture sèche, consiste à insérer une aiguille fine, sans produit injecté, dans un point trigger myofascial
            (une zone musculaire contractée et douloureuse). L’objectif est de diminuer la douleur et la tension locale et de retrouver de
            l’amplitude. Il est utilisé en complément de la thérapie manuelle et des exercices, jamais seul.
          </p>
          <p className="text-off-white/50 font-light leading-relaxed max-w-3xl">
            Je suis kinésithérapeute (Master en Thérapie Manuelle Orthopédique, UCLouvain) et j’associe thérapie manuelle et dry needling
            dans des séances individuelles de 30 minutes.
          </p>
        </Section>

        <Section alt>
          <SectionHeading eyebrow="Indications">Pour quelles douleurs ?</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {indications.map((i) => (
              <Card key={i} className="p-7">
                <Dot />
                <p className="text-off-white/75 font-light leading-relaxed">{i}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading eyebrow="En pratique">Déroulé d’une séance</SectionHeading>
          <Steps
            items={[
              'Bilan : interrogatoire, examen clinique ciblé, recherche des points trigger.',
              'Choix du traitement : le dry needling n’est proposé que s’il est indiqué et que vous êtes d’accord.',
              'Séance de 30 minutes en individuel : aiguilles à usage unique, thérapie manuelle associée, conseils et exercices.',
              'Réévaluation en cours de protocole (3 à 6 séances en général) et réorientation si l’amélioration est insuffisante.',
            ]}
          />
        </Section>

        <DirectAccessSection alt />

        <Section>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-8">
              <h2 className="font-display text-3xl font-bold text-off-white mb-4">Tarifs et remboursement</h2>
              <p className="text-off-white/60 font-light leading-relaxed">
                Cabinet conventionné : part Assurance Maladie d’environ {NAP.conventionFee} et dépassement hors nomenclature de {NAP.overrunFee}, soit
                environ {NAP.totalFee} par séance. Le dry needling est inclus dans la séance. Les informations tarifaires vous sont données
                avant la première séance.
              </p>
            </Card>
            <Card className="p-8">
              <h2 className="font-display text-3xl font-bold text-off-white mb-4">{page.accessTitle}</h2>
              <address className="not-italic text-off-white/85 mb-4">
                {loc.streetAddress}, {loc.postalCode} {loc.city}
              </address>
              <ul className="space-y-2 text-off-white/60 font-light text-sm leading-relaxed">
                {page.access.map((a) => <li key={a}>{a}</li>)}
              </ul>
              <ul className="mt-5 pt-5 border-t border-white/5 space-y-1 text-off-white/55 font-light text-sm">
                {OPENING_HOURS.map((h) => (
                  <li key={h.label} className="flex justify-between max-w-[16rem]"><span>{h.label}</span><span>{h.opens.replace(':', 'h')} – {h.closes.replace(':', 'h')}</span></li>
                ))}
              </ul>
            </Card>
          </div>
        </Section>

        <Section alt>
          <SectionHeading eyebrow="FAQ">Questions fréquentes</SectionHeading>
          <Faq items={questions} />
        </Section>

        <Section>
          <RelatedLinks
            links={[
              { to: page.other.path, label: page.otherLabel },
              { to: page.manual.path, label: page.manual.label },
              { to: '/pathologies-traitees', label: 'Douleurs prises en charge' },
              { to: '/blog/dry-needling-kinesitherapie-lyon', label: 'Dry needling : mécanisme et preuves' },
            ]}
          />
        </Section>
      </div>
    </>
  );
};

export default DryNeedlingLocationPage;
