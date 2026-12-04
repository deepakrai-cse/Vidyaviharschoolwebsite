/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PrincipalMessagePage } from './pages/PrincipalMessagePage';
import { AcademicsPage } from './pages/AcademicsPage';
import { FacultyPage } from './pages/FacultyPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { NoticesPage } from './pages/NoticesPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';

function NotFoundPage() {
  const { lang } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
      <p className="text-sm font-bold text-[#176B45]">404</p>
      <h1 className="font-heading text-3xl font-bold text-[#8B1E2D]">
        {lang === 'hi' ? 'यह पृष्ठ उपलब्ध नहीं है' : 'Page Not Found'}
      </h1>
      <p className="text-sm text-[#292929]/80">
        {lang === 'hi'
          ? 'कृपया मुख्य पृष्ठ पर लौटें या नेविगेशन से वांछित अनुभाग चुनें।'
          : 'Please return to the home page or choose a section from the navigation bar.'}
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold"
      >
        {lang === 'hi' ? 'मुख्य पृष्ठ पर जाएं' : 'Back to Home'}
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/principal-message" element={<PrincipalMessagePage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/notices" element={<NoticesPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}
