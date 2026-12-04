import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FACILITIES } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

export const FacilitiesPage: React.FC = () => {
  const { lang, t } = useLanguage();

  useDocumentMeta({
    title: { en: 'Campus Facilities', hi: 'परिसर सुविधाएं' },
    description: {
      en: 'Explore the three-storey academic building, classrooms, interactive smart-board room, assembly courtyard, and entrance security at Vidya Vihar Inter College.',
      hi: 'विद्या विहार इण्टर कॉलेज के तीन-मंजिला शैक्षणिक भवन, कक्षा-कक्ष, स्मार्ट बोर्ड कक्ष, प्रांगण और प्रवेश द्वार की सुविधाएं।',
    },
  });

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Campus Infrastructure', hi: 'विद्यालय आधारभूत संरचना' }}
        title={{ en: 'Facilities & Infrastructure', hi: 'परिसर सुविधाएं एवं व्यवस्था' }}
        subtitle={{
          en: 'Authentic learning spaces designed for daily focus, safety, and collaborative activities.',
          hi: 'नियमित अध्ययन, सुरक्षा और सह-पाठ्यक्रम गतिविधियों के लिए सुव्यवस्थित परिसर।',
        }}
        breadcrumbCurrent={{ en: 'Facilities', hi: 'सुविधाएं' }}
      />

      <section className="py-14 bg-[#FFF9E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACILITIES.map((facility) => (
                <article
                  key={facility.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#E6DEC8] flex flex-col"
                >
                  {facility.photoSrc && (
                    <div className="h-56 bg-[#F5EEDB] overflow-hidden border-b border-[#E6DEC8]">
                      <SafeSchoolImage
                        src={facility.photoSrc}
                        alt={t(facility.title)}
                        className="w-full h-full"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#176B45] mb-2">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t(facility.verifiedNote)}</span>
                      </div>
                      <h2 className="font-heading font-bold text-lg text-[#8B1E2D]">
                        {t(facility.title)}
                      </h2>
                      <p className="text-sm text-[#292929]/85 mt-2 leading-relaxed">
                        {t(facility.description)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 bg-white rounded-2xl border border-[#E6DEC8] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#292929]">
                  {lang === 'hi'
                    ? 'विद्यालय परिसर का प्रत्यक्ष अवलोकन करें'
                    : 'Schedule a Campus Visit'}
                </h3>
                <p className="text-sm text-[#292929]/80 mt-1">
                  {lang === 'hi'
                    ? 'अभिभावक कार्य दिवसों में कार्यालय समय के दौरान विद्यालय आकर कक्षाओं एवं सुविधाओं को देख सकते हैं।'
                    : 'Parents and prospective students may visit the Salharpur campus during office hours to view classrooms and meet staff.'}
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold hover:bg-[#6D1521] whitespace-nowrap shrink-0"
              >
                <span>{lang === 'hi' ? 'संपर्क करें' : 'Contact Office'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
