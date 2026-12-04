import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ACADEMIC_WINGS, SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

export const AcademicsPage: React.FC = () => {
  const { lang, t } = useLanguage();

  useDocumentMeta({
    title: { en: 'Academics & Curriculum', hi: 'शैक्षणिक व्यवस्था एवं पाठ्यक्रम' },
    description: {
      en: 'Academic structure, classes offered (Middle, High School IX-X, Intermediate XI-XII), and classroom learning approach at Vidya Vihar Inter College.',
      hi: 'विद्या विहार इण्टर कॉलेज में माध्यमिक, हाईस्कूल एवं इण्टरमीडिएट स्तर की शैक्षणिक व्यवस्था और पाठ्यक्रम विवरण।',
    },
  });

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Academic Framework', hi: 'शैक्षणिक रूपरेखा' }}
        title={{ en: 'Academics & Curriculum', hi: 'शैक्षणिक व्यवस्था एवं पाठ्यक्रम' }}
        subtitle={{
          en: 'Structured classroom learning across Middle, High School, and Intermediate levels.',
          hi: 'माध्यमिक, हाईस्कूल एवं इण्टरमीडिएट स्तरों पर सुव्यवस्थित कक्षा शिक्षण।',
        }}
        breadcrumbCurrent={{ en: 'Academics', hi: 'शिक्षण' }}
      />

      <section className="py-14 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs sm:text-sm font-bold text-[#176B45]">
              {lang === 'hi' ? 'अध्ययन पद्धति' : 'Teaching Approach'}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929]">
              {lang === 'hi'
                ? 'अवधारणात्मक स्पष्टता और नियमित अभ्यास'
                : 'Conceptual Clarity & Regular Evaluation'}
            </h2>
            <p className="text-[#292929]/85 leading-relaxed">
              {t(SCHOOL_IDENTITY.affiliationBoard)} · {t(SCHOOL_IDENTITY.classesAndMedium)}
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#292929]/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
                <span>
                  {lang === 'hi'
                    ? 'प्रत्येक विषय में श्यामपट्ट शिक्षण के साथ नियमित गृहकार्य और जांच।'
                    : 'Blackboard-led classroom instruction paired with regular written homework review.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
                <span>
                  {lang === 'hi'
                    ? 'डिजिटल स्मार्ट बोर्ड के माध्यम से दृश्य-श्रव्य शैक्षणिक सत्र एवं प्रश्नोत्तरी।'
                    : 'Interactive smart-board sessions for visual learning and quiz competitions.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
                <span>
                  {lang === 'hi'
                    ? 'हाईस्कूल एवं इण्टरमीडिएट बोर्ड परीक्षाओं हेतु समयबद्ध पुनरावृत्ति।'
                    : 'Structured revision schedules ahead of High School and Intermediate board exams.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.classroom}
                alt={lang === 'hi' ? 'नियमित कक्षा शिक्षण' : 'Regular classroom session'}
                className="w-full h-56"
              />
              <p className="p-3 text-xs text-[#292929]/80">
                {lang === 'hi' ? 'कक्षा शिक्षण सत्र' : 'Classroom Learning Session'}
              </p>
            </div>
            <div className="rounded-xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.quizSmartClass}
                alt={lang === 'hi' ? 'स्मार्ट बोर्ड शिक्षण' : 'Smart board academic session'}
                className="w-full h-56"
              />
              <p className="p-3 text-xs text-[#292929]/80">
                {lang === 'hi' ? 'स्मार्ट बोर्ड सत्र' : 'Smart Board Session'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FFF9E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] mb-8">
              {lang === 'hi' ? 'शैक्षणिक संभाग' : 'Academic Divisions'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACADEMIC_WINGS.map((wing, idx) => (
                <div
                  key={wing.id}
                  className="bg-white rounded-2xl border border-[#E6DEC8] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#176B45] mb-2">
                      <BookOpen className="w-4 h-4" />
                      <span>{t(wing.classes)}</span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#8B1E2D]">
                      0{idx + 1}. {t(wing.level)}
                    </h3>
                    <p className="text-sm text-[#292929]/80 mt-3 leading-relaxed">
                      {t(wing.focus)}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E6DEC8]">
                      <h4 className="text-xs font-bold text-[#292929] mb-2.5">
                        {lang === 'hi' ? 'प्रमुख विषय' : 'Core Subjects'}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#292929]/85">
                        {wing.subjects.map((sub) => (
                          <li key={sub.en} className="flex items-start gap-2">
                            <span className="text-[#8B1E2D] font-bold">·</span>
                            <span>{t(sub)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white rounded-xl border border-[#E6DEC8] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-base text-[#292929]">
                  {lang === 'hi'
                    ? 'विषय संयोजन एवं प्रवेश पात्रता की पुष्टि'
                    : 'Subject Combinations & Stream Availability'}
                </h3>
                <p className="text-sm text-[#292929]/75 mt-1">
                  {lang === 'hi'
                    ? 'कक्षा 8, 9 एवं 11 के प्रवेश तथा विषय विकल्पों की नवीनतम सूची कॉलेज कार्यालय से प्राप्त करें।'
                    : 'Specific subject combinations for Classes 8, 9, and 11 are confirmed at the college office during admission registration.'}
                </p>
              </div>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold hover:bg-[#6D1521] whitespace-nowrap shrink-0"
              >
                <span>{lang === 'hi' ? 'प्रवेश पूछताछ' : 'Enquire Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
