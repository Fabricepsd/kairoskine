import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { NAP, LOCATIONS, OPENING_HOURS } from '@/config/nap';
import { PageHero, Section, SectionHeading, Card, Dot, Steps, Faq, RelatedLinks, PrimaryButton, SecondaryButton, DirectAccessSection } from '@/components/ui/PageParts';
import { DIRECT_ACCESS_ANSWER } from '@/data/directAccess';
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
    q: 'Faut-il une ordonnance ?',
    a: DIRECT_ACCESS_ANSWER,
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
    a: 'Je suis kinésithérapeute : un diplôme d’État, une prise en charge avec ou sans ordonnance (accès direct) et un parcours centré sur l’évaluation, la rééducation et l’exercice. Le comparatif détaillé est dans l’article « Kiné ou ostéopathe ».',
  },
  {
    q: `Comment prendre rendez-vous à ${placeLabel} ?`,
    a: 'Via Doctolib, en ligne, ou par téléphone. Vous pouvez venir avec ou sans ordonnance (accès direct, voir la section dédiée).',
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

      <div className="bg-deep-black text-off-white">
        <PageHero
          crumb={page.h1}
          eyebrow="Kinésithérapie manuelle"
          title={page.h1.split(' à ')[0]}
          accent={`à ${page.h1.split(' à ').slice(1).join(' à ')}`}
          intro={page.intro}
          chips={['Master en thérapie manuelle', 'Séances de 30 minutes', 'Cabinet conventionné']}
        >
          <PrimaryButton href={NAP.doctolibUrl}>Prendre rendez-vous</PrimaryButton>
          <SecondaryButton href={`tel:${NAP.phoneRaw}`}>{NAP.phoneDisplay}</SecondaryButton>
        </PageHero>

        <Section>
          <SectionHeading eyebrow="Les techniques" sub="Chaque séance est individuelle, avec un seul patient à la fois.">
            Ce que comprend la thérapie manuelle
          </SectionHeading>
          <div className="grid md:grid-cols-2 gap-5">
            {techniques.map((t) => (
              <Card key={t} className="p-7">
                <Dot />
                <p className="text-off-white/75 font-light leading-relaxed">{t}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section alt>
          <SectionHeading eyebrow="Indications">Pour quelles douleurs ?</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {indications.map((i) => (
              <Card key={i} className="p-7">
                <Dot />
                <p className="text-off-white/75 font-light leading-relaxed">{i}</p>
              </Card>
            ))}
          </div>
          <p className="text-off-white/55 font-light leading-relaxed max-w-3xl">
            Le détail des situations prises en charge est sur la page{' '}
            <Link to="/pathologies-traitees" className="text-gold hover:text-gold-light">douleurs prises en charge</Link>. Le dry needling peut
            compléter la séance quand il est indiqué : <Link to={page.dn.path} className="text-gold hover:text-gold-light">{page.dn.label}</Link>.
          </p>
        </Section>

        <Section>
          <SectionHeading eyebrow="En pratique">Déroulé d’une séance</SectionHeading>
          <Steps
            items={[
              'Bilan : interrogatoire, examen clinique, recherche de signes d’alerte.',
              'Choix des techniques, expliquées avant d’être réalisées, avec votre accord.',
              'Traitement manuel et exercices, puis conseils pour les jours suivants.',
              'Réévaluation régulière, et réorientation vers votre médecin si l’évolution n’est pas satisfaisante.',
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
                environ {NAP.totalFee} par séance. Les informations tarifaires vous sont données avant la première séance.
              </p>
            </Card>
            <Card className="p-8">
              <h2 className="font-display text-3xl font-bold text-off-white mb-4">{page.accessTitle}</h2>
              <address className="not-italic text-off-white/85 mb-4">
                {loc.streetAddress}, {loc.postalCode} {loc.city}
              </address>
              <p className="text-off-white/60 font-light text-sm leading-relaxed">{page.access}</p>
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
              { to: page.other.path, label: page.other.label },
              { to: page.dn.path, label: page.dn.label },
              { to: '/blog/therapie-manuelle-kinesitherapeute-lyon', label: 'Thérapie manuelle : ce que dit la recherche' },
              { to: '/blog/kine-ou-osteopathe-difference', label: 'Kiné ou ostéopathe ?' },
            ]}
          />
        </Section>
      </div>
    </>
  );
};

export default ManualTherapyLocationPage;
