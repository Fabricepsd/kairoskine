import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BrignaisPage from '@/pages/BrignaisPage';
import BlogPage from '@/pages/BlogPage';
import BlogArticlePage from '@/pages/BlogArticlePage';
import EntreprisesPage from '@/pages/EntreprisesPage';
import LegalNotices from '@/components/LegalNotices';
import PrivacyPolicy from '@/components/PrivacyPolicy';
import NotFoundPage from '@/pages/NotFoundPage';
import ManualTherapyLocationPage from '@/pages/ManualTherapyLocationPage';
import PathologiesPage from '@/pages/PathologiesPage';
import DryNeedlingLocationPage from '@/pages/DryNeedlingLocationPage';
import { Toaster } from '@/components/ui/toaster';
import CookieConsent from '@/components/CookieConsent';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-deep-black text-off-white">
        <Header />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<BrignaisPage />} />
            <Route path="/brignais" element={<Navigate to="/" replace />} />
            <Route path="/dry-needling-saint-genis-laval" element={<DryNeedlingLocationPage slug="saint-genis-laval" />} />
            <Route path="/dry-needling-lyon" element={<DryNeedlingLocationPage slug="lyon" />} />
            <Route path="/therapie-manuelle-saint-genis-laval" element={<ManualTherapyLocationPage slug="saint-genis-laval" />} />
            <Route path="/therapie-manuelle-lyon" element={<ManualTherapyLocationPage slug="lyon" />} />
            <Route path="/pathologies-traitees" element={<PathologiesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/entreprises" element={<EntreprisesPage />} />
            <Route path="/mentions-legales" element={<LegalNotices />} />
            <Route path="/confidentialite" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />

        <Toaster />
        <CookieConsent />
      </div>
    </>
  );
}

export default App;