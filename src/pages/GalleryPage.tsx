import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GALLERY_PHOTOS, PhotoAsset } from '../data/schoolData';
import { LightboxModal, PageBanner, SafeSchoolImage } from '../components/SchoolPrimitives';

type FilterType = 'all' | PhotoAsset['category'];

export const GalleryPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterType>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useDocumentMeta({
    title: { en: 'Photo Gallery', hi: 'फोटो गैलरी' },
    description: {
      en: 'Authentic campus photographs of Vidya Vihar Inter College, Salharpur, Varanasi — morning assembly, classrooms, smart board quiz contest, and entrance gate.',
      hi: 'विद्या विहार इण्टर कॉलेज, सलारपुर, वाराणसी की वास्तविक तस्वीरें — प्रार्थना सभा, कक्षाएं, स्मार्ट बोर्ड प्रतियोगिता एवं मुख्य प्रवेश द्वार।',
    },
  });

  const filters: { id: FilterType; label: { en: string; hi: string } }[] = [
    { id: 'all', label: { en: 'All Photos', hi: 'सभी तस्वीरें' } },
    { id: 'campus', label: { en: 'Campus & Gate', hi: 'परिसर एवं द्वार' } },
    { id: 'academics', label: { en: 'Classrooms', hi: 'कक्षाएं' } },
    { id: 'events', label: { en: 'Assemblies & Quizzes', hi: 'सभा एवं कार्यक्रम' } },
    { id: 'identity', label: { en: 'School Emblem', hi: 'प्रतीक चिह्न' } },
  ];

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Campus Photography', hi: 'विद्यालय छायाचित्र' }}
        title={{ en: 'Photo Gallery', hi: 'विद्यालय फोटो गैलरी' }}
        subtitle={{
          en: 'Explore real moments from morning assemblies, classroom instruction, and campus events.',
          hi: 'प्रातःकालीन प्रार्थना सभा, कक्षा शिक्षण एवं विद्यालयी कार्यक्रमों की वास्तविक झलकियां।',
        }}
        breadcrumbCurrent={{ en: 'Gallery', hi: 'गैलरी' }}
      />

      <section className="py-12 bg-[#FFF9E9] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E6DEC8] rounded-xl"
              role="tablist"
              aria-label={lang === 'hi' ? 'गैलरी श्रेणी चुनें' : 'Gallery Categories'}
            >
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  onClick={() => {
                    setFilter(item.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    filter === item.id
                      ? 'bg-[#8B1E2D] text-white'
                      : 'text-[#292929] hover:bg-[#FFF9E9]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              ))}
            </div>

            <p className="text-xs sm:text-sm font-semibold text-[#292929]/75 tabular-nums">
              {lang === 'hi'
                ? `${visiblePhotos.length} वास्तविक छायाचित्र`
                : `${visiblePhotos.length} Campus Photographs`}
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-[#E6DEC8] hover:border-[#8B1E2D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B1E2D] flex flex-col"
              >
                <div className="relative h-64 w-full bg-[#F5EEDB] overflow-hidden">
                  <SafeSchoolImage
                    src={photo.src}
                    alt={t(photo.title)}
                    objectFit={photo.id === 'school-crest' ? 'contain' : 'cover'}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                      photo.id === 'school-crest' ? 'p-4 bg-white' : ''
                    }`}
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5 flex-1">
                  <h2 className="font-heading font-bold text-base text-[#8B1E2D]">
                    {t(photo.title)}
                  </h2>
                  <p className="text-sm text-[#292929]/80 mt-1.5 leading-relaxed">
                    {t(photo.caption)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        photos={visiblePhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
