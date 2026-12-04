import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLanguage();

  useDocumentMeta({
    title: { en: 'About Us', hi: 'विद्यालय परिचय' },
    description: {
      en: 'Learn about Vidya Vihar Inter College, Salharpur, Rasoolabad, Varanasi – 221007, our guiding motto Vidya Dadati Vinayam, and institutional ethos.',
      hi: 'विद्या विहार इण्टर कॉलेज, सलारपुर, रसूलगढ़, वाराणसी – 221007 का परिचय, आदर्श वाक्य एवं शैक्षणिक मूल्य।',
    },
  });

  const pillars = [
    {
      icon: BookOpen,
      title: { en: 'Academic Discipline', hi: 'शैक्षणिक अनुशासन' },
      body: {
        en: 'Consistent classroom instruction, regular notebook evaluation, and clear board exam preparation across middle, secondary, and intermediate levels.',
        hi: 'नियमित कक्षा शिक्षण, अभ्यास पुस्तिका जांच तथा माध्यमिक व इण्टरमीडिएट परीक्षाओं हेतु व्यवस्थित तैयारी।',
      },
    },
    {
      icon: Compass,
      title: { en: 'Character & Humility', hi: 'चरित्र निर्माण एवं विनम्रता' },
      body: {
        en: 'Guided by “Vidya Dadati Vinayam”, students learn mutual respect, punctuality during morning assemblies, and civic responsibility.',
        hi: '“विद्या ददाति विनयम्” के आदर्श के अनुरूप विद्यार्थियों में विनम्रता, समयबद्धता और नागरिक कर्तव्यबोध का विकास।',
      },
    },
    {
      icon: ShieldCheck,
      title: { en: 'Community Trust', hi: 'अभिभावक एवं समाज का विश्वास' },
      body: {
        en: 'Serving Salharpur, Rasoolabad, and neighboring Varanasi communities with transparent communication and accessible education.',
        hi: 'सलारपुर, रसूलगढ़ एवं आसपास के वाराणसी क्षेत्र के परिवारों को सुलभ, विश्वसनीय एवं संस्कारयुक्त शिक्षा प्रदान करना।',
      },
    },
  ];

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Institution Profile', hi: 'संस्थागत परिचय' }}
        title={{
          en: 'About Vidya Vihar Inter College',
          hi: 'विद्या विहार इण्टर कॉलेज का परिचय',
        }}
        subtitle={{
          en: 'An educational institution in Salharpur, Rasoolabad, Varanasi dedicated to grounded learning, discipline, and student growth.',
          hi: 'सलारपुर, रसूलगढ़, वाराणसी में ज्ञान, अनुशासन और संस्कारपूर्ण विकास को समर्पित शिक्षण संस्थान।',
        }}
        breadcrumbCurrent={{ en: 'About Us', hi: 'परिचय' }}
      />

      <section className="py-14 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-bold text-[#176B45]">
              {lang === 'hi' ? 'हमारा उद्देश्य एवं पहचान' : 'Our Identity & Ethos'}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] text-balance">
              {t(SCHOOL_IDENTITY.tagline)}
            </h2>
            <p className="text-[#292929]/85 leading-relaxed">
              {lang === 'hi'
                ? 'सन् 1977 में स्थापित विद्या विहार इण्टर कॉलेज (सलारपुर / रसूलगढ़, चिरईगाँव ब्लॉक, वाराणसी) उत्तर प्रदेश माध्यमिक शिक्षा परिषद से संबद्ध एक सह-शिक्षा, सहायता प्राप्त विद्यालय है। यहाँ कक्षा 6 से 12 तक हिंदी मुख्य माध्यम में विद्यार्थियों को शांत, सुरक्षित एवं संस्कारयुक्त शैक्षणिक वातावरण प्रदान किया जाता है।'
                : 'Established in 1977 in Salarpur / Rasoolgarh (Chiraigaon Block), Varanasi, Vidya Vihar Inter College is a co-educational, government-aided / private-aided institution affiliated with the Uttar Pradesh Board of School Education. Offering Grades 6–12 with Hindi as the primary medium of instruction, the college upholds its emblem motto “Vidya Dadati Vinayam” in daily campus life.'}
            </p>

            {/* Verified Institutional Record Table */}
            <dl className="divide-y divide-[#E6DEC8] border border-[#E6DEC8] rounded-xl bg-[#FFF9E9]">
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <dt className="font-semibold text-[#8B1E2D]">
                  {lang === 'hi' ? 'विद्यालय का नाम' : 'Institution Name'}
                </dt>
                <dd className="text-[#292929] font-medium">{t(SCHOOL_IDENTITY.name)}</dd>
              </div>
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <dt className="font-semibold text-[#8B1E2D]">
                  {lang === 'hi' ? 'स्थापना वर्ष' : 'Established Year'}
                </dt>
                <dd className="text-[#292929] font-semibold tabular-nums">
                  {SCHOOL_IDENTITY.establishedYear}
                </dd>
              </div>
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <dt className="font-semibold text-[#8B1E2D]">
                  {lang === 'hi' ? 'UDISE कोड' : 'UDISE Code'}
                </dt>
                <dd className="text-[#292929] font-semibold tabular-nums">
                  {SCHOOL_IDENTITY.udiseCode}
                </dd>
              </div>
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <dt className="font-semibold text-[#8B1E2D]">
                  {lang === 'hi' ? 'प्रकार एवं बोर्ड' : 'Type & Board'}
                </dt>
                <dd className="text-[#292929] sm:text-right">{t(SCHOOL_IDENTITY.schoolType)}</dd>
              </div>
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <dt className="font-semibold text-[#8B1E2D]">
                  {lang === 'hi' ? 'कक्षाएं एवं माध्यम' : 'Classes & Medium'}
                </dt>
                <dd className="text-[#292929] sm:text-right">
                  {t(SCHOOL_IDENTITY.classesAndMedium)}
                </dd>
              </div>
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                <dt className="font-semibold text-[#8B1E2D]">
                  {lang === 'hi' ? 'पता' : 'Campus Address'}
                </dt>
                <dd className="text-[#292929] sm:text-right">{t(SCHOOL_IDENTITY.address)}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.founderPavilion}
                alt={lang === 'hi' ? 'संस्थापक स्मृति मंडप' : 'Founder Memorial Pavilion'}
                className="w-full h-64"
              />
              <p className="p-3 text-xs text-[#292929]/80">
                {lang === 'hi' ? 'संस्थापक स्मृति मंडप' : 'Founder Memorial Pavilion'}
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.campusCourtyard}
                alt={lang === 'hi' ? 'मुख्य विद्यालय भवन एवं प्रांगण' : 'Main Campus Building'}
                className="w-full h-64"
              />
              <p className="p-3 text-xs text-[#292929]/80">
                {lang === 'hi' ? 'तीन-मंजिला शैक्षणिक भवन' : 'Three-Storey Campus Building'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-14 bg-[#FFF9E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] mb-8">
              {lang === 'hi' ? 'हमारी शिक्षण आधारशिलाएं' : 'Our Guiding Pillars'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title.en}
                    className="bg-white rounded-xl border border-[#E6DEC8] p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#FFF9E9] border border-[#E6DEC8] flex items-center justify-center text-[#8B1E2D]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#292929]">
                      {t(item.title)}
                    </h3>
                    <p className="text-sm text-[#292929]/80 leading-relaxed">{t(item.body)}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/principal-message"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold hover:bg-[#6D1521]"
              >
                <span>{lang === 'hi' ? 'प्रधानाचार्य का संदेश' : "Read Principal's Message"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#E6DEC8] text-[#292929] text-sm font-semibold hover:bg-[#F5EEDB]"
              >
                <span>{lang === 'hi' ? 'परिसर सुविधाएं देखें' : 'View Campus Facilities'}</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
