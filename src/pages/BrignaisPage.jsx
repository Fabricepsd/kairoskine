import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, businessGraph, OG_IMAGE } from '@/lib/seo';
import LocationsSection from '@/components/LocationsSection';
import BrignaisHero from '@/components/brignais/BrignaisHero';
import BrignaisAbout from '@/components/brignais/BrignaisAbout';
import BrignaisCabinet from '@/components/brignais/BrignaisCabinet';
import BrignaisTreatments from '@/components/brignais/BrignaisTreatments';
import DryNeedlingDetailedSection from '@/components/DryNeedlingDetailedSection';
import ManualTherapyDetailedSection from '@/components/ManualTherapyDetailedSection';
import BrignaisApproach from '@/components/brignais/BrignaisApproach';
import BrignaisPricing from '@/components/brignais/BrignaisPricing';
import GoogleReviews from '@/components/GoogleReviews';
import FAQ from '@/components/FAQ';
import BrignaisBooking from '@/components/brignais/BrignaisBooking';

const BrignaisPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      <Helmet>
        <title>Kinésithérapeute Lyon 7 &amp; Saint-Genis-Laval — Dry Needling &amp; Thérapie manuelle | KAIROS KINÉ</title>
        <meta
          name="description"
          content="Kinésithérapeute spécialisé à Lyon 7 et Saint-Genis-Laval : dry needling (puncture sèche) et thérapie manuelle pour cervicalgie, NCB, sciatique, tendinopathie résistante. Séances individuelles de 30 min, conventionné + dépassement HN. RDV en ligne."
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Fabrice PONSODA — KAIROS KINÉ" />
        <link rel="canonical" href={absoluteUrl('/')} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="KAIROS KINÉ" />
        <meta property="og:title" content="KAIROS KINÉ — Kinésithérapeute Lyon 7 & Saint-Genis-Laval" />
        <meta property="og:description" content="Dry needling et thérapie manuelle : cervicalgie, NCB, sciatique, tendinopathie résistante. Séances individuelles de 30 min à Lyon 7 et Saint-Genis-Laval." />
        <meta property="og:url" content={absoluteUrl('/')} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:locale" content="fr_FR" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="KAIROS KINÉ — Kinésithérapeute Lyon 7 & Saint-Genis-Laval" />
        <meta name="twitter:description" content="Dry needling et thérapie manuelle à Lyon 7 et Saint-Genis-Laval. Séances individuelles de 30 min." />
        <meta name="twitter:image" content={OG_IMAGE} />

        <script type="application/ld+json">{JSON.stringify(businessGraph())}</script>
      </Helmet>

      <BrignaisHero />
      <BrignaisAbout />
      <BrignaisCabinet />
      <LocationsSection />
      <BrignaisTreatments />
      <DryNeedlingDetailedSection />
      <ManualTherapyDetailedSection />
      <BrignaisApproach />
      <BrignaisPricing />
      <GoogleReviews />
      <FAQ />
      <BrignaisBooking />
    </>
  );
};

export default BrignaisPage;
