import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NOTICES } from '../data/schoolData';
import { PageBanner, Reveal } from '../components/SchoolPrimitives';

export const NoticesPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useDocumentMeta({
    title: { en: 'Events & Notices', hi: 'कार्यक्रम एवं सूचनाएं' },
    description: {
      en: 'Official notices, circulars, admission updates, and campus events at Vidya Vihar Inter College, Varanasi.',
      hi: 'विद्या विहार इण्टर कॉलेज, वाराणसी की आधिकारिक सूचनाएं, परिपत्र, प्रवेश अद्यतन एवं कार्यक्रम।',
    },
  });

  const categories = [
    { id: 'all', label: { en: 'All Notices', hi: 'सभी सूचनाएं' } },
    { id: 'Admissions', label: { en: 'Admissions', hi: 'प्रवेश सूचना' } },
    { id: 'Academic Event', label: { en: 'Academic Events', hi: 'शैक्षणिक आयोजन' } },
    { id: 'General Circular', label: { en: 'Circulars', hi: 'परिपत्र' } },
  ];

  const filteredNotices = NOTICES.filter((item) => {
    const matchesCat =
      selectedCategory === 'all' || item.category.en === selectedCategory;
    const text = `${item.title[lang]} ${item.summary[lang]}`.toLowerCase();
    const matchesSearch = text.includes(query.trim().toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Official Notice Board', hi: 'आधिकारिक सूचना पट्ट' }}
        title={{ en: 'Events & Notices', hi: 'कार्यक्रम एवं सूचनाएं' }}
        subtitle={{
          en: 'Stay informed about admission announcements, campus events, and administrative circulars.',
          hi: 'प्रवेश सूचनाओं, विद्यालयी कार्यक्रमों तथा प्रशासनिक परिपत्रों की नवीनतम जानकारी।',
        }}
        breadcrumbCurrent={{ en: 'Events & Notices', hi: 'सूचनाएं' }}
      />

      <section className="py-12 bg-[#FFF9E9] min-h-[60vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-white border border-[#E6DEC8] rounded-xl">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-[#8B1E2D] text-white'
                      : 'text-[#292929] hover:bg-[#FFF9E9]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-[#292929]/50 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'hi' ? 'सूचना खोजें...' : 'Search notices...'}
                aria-label={lang === 'hi' ? 'सूचना खोजें' : 'Search notices'}
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
              />
            </div>
          </div>

          <Reveal>
            {filteredNotices.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E6DEC8] p-10 text-center">
                <p className="font-heading font-semibold text-[#292929]">
                  {lang === 'hi'
                    ? 'कोई संबंधित सूचना नहीं मिली।'
                    : 'No notices match your current filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-3 text-sm font-bold text-[#8B1E2D] hover:underline cursor-pointer"
                >
                  {lang === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotices.map((notice) => (
                  <article
                    key={notice.id}
                    className={`rounded-2xl border p-6 transition-colors ${
                      notice.isHighlighted
                        ? 'bg-white border-[#F4C542] shadow-xs'
                        : 'bg-white border-[#E6DEC8]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#176B45]">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t(notice.date)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8B1E2D]">{t(notice.category)}</span>
                      </div>
                      {notice.isHighlighted && (
                        <span className="text-xs font-bold text-[#8B1E2D]">
                          {lang === 'hi' ? 'महत्वपूर्ण सूचना' : 'Important Notice'}
                        </span>
                      )}
                    </div>

                    <h2 className="font-heading font-bold text-lg sm:text-xl text-[#292929] mt-2">
                      {t(notice.title)}
                    </h2>
                    <p className="text-sm sm:text-base text-[#292929]/85 mt-2 leading-relaxed">
                      {t(notice.summary)}
                    </p>

                    {notice.category.en === 'Admissions' && (
                      <div className="mt-4 pt-3 border-t border-[#E6DEC8]">
                        <Link
                          to="/admissions"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B1E2D] hover:underline"
                        >
                          <span>
                            {lang === 'hi' ? 'प्रवेश फॉर्म एवं जानकारी देखें' : 'Go to Admissions'}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
};
