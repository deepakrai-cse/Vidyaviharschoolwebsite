import React from 'react';
import { Users, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FACULTY_ROLES, SCHOOL_ASSETS } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

export const FacultyPage: React.FC = () => {
  const { lang, t } = useLanguage();

  useDocumentMeta({
    title: { en: 'Faculty & Departments', hi: 'शिक्षक एवं विभाग' },
    description: {
      en: 'Academic departments and teaching faculty structure at Vidya Vihar Inter College, Varanasi.',
      hi: 'विद्या विहार इण्टर कॉलेज, वाराणसी के शैक्षणिक संकाय एवं शिक्षक विभाग।',
    },
  });

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Educators & Mentors', hi: 'शिक्षक एवं मार्गदर्शक' }}
        title={{ en: 'Faculty & Departments', hi: 'शिक्षकगण एवं शैक्षणिक विभाग' }}
        subtitle={{
          en: 'Subject specialists across Languages, Sciences, Mathematics, and Humanities guiding students each day.',
          hi: 'भाषा, विज्ञान, गणित एवं मानविकी विषयों में विद्यार्थियों का मार्गदर्शन करने वाले समर्पित शिक्षकगण।',
        }}
        breadcrumbCurrent={{ en: 'Faculty', hi: 'शिक्षकगण' }}
      />

      <section className="py-14 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.quizSmartClass}
                alt={
                  lang === 'hi'
                    ? 'स्मार्ट बोर्ड कक्ष में शिक्षकगण एवं विद्यार्थी'
                    : 'Faculty members and students during smart-board quiz event'
                }
                className="w-full h-80"
              />
              <div className="px-4 py-3 text-xs text-[#292929]/80 border-t border-[#E6DEC8]">
                {lang === 'hi'
                  ? 'अकादमिक एवं सह-पाठ्यक्रम सत्र के दौरान शिक्षकगण तथा विद्यार्थी'
                  : 'Faculty members and students during an interactive academic quiz session'}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs sm:text-sm font-bold text-[#176B45]">
              {lang === 'hi' ? 'शिक्षण संस्कृति' : 'Teaching Culture'}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929]">
              {lang === 'hi'
                ? 'अनुभव, अनुशासन और व्यक्तिगत मार्गदर्शन'
                : 'Guided Instruction & Student Mentorship'}
            </h2>
            <p className="text-[#292929]/85 leading-relaxed">
              {lang === 'hi'
                ? 'विद्या विहार इण्टर कॉलेज के शिक्षक कक्षा में विषय की स्पष्ट समझ, नियमित अभ्यास और विद्यार्थियों में अनुशासन की भावना विकसित करने के लिए समर्पित रहते हैं। शिक्षकों की आधिकारिक नाम-सूची विद्यालय कार्यालय द्वारा अद्यतन की जाती है।'
                : 'Faculty members at Vidya Vihar Inter College focus on clear classroom explanations, regular evaluation, and active mentoring in co-curricular quizzes and assemblies. The complete verified faculty roster is maintained and updated by the college administrative office.'}
            </p>
            <div className="p-4 rounded-xl bg-[#FFF9E9] border border-[#E6DEC8] text-xs sm:text-sm text-[#292929]/80">
              {lang === 'hi'
                ? 'नोट: गोपनीयता और सटीकता हेतु अस्थायी रूप से विभागवार पद प्रदर्शित किए गए हैं; व्यक्तिगत शिक्षक नाम कार्यालय अभिलेख के अनुसार जोड़े जाएंगे।'
                : 'Note: Departmental roles are shown below using official placeholders until the school administration publishes the current session faculty directory.'}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FFF9E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] mb-8">
              {lang === 'hi' ? 'विभागवार शिक्षक संरचना' : 'Departmental Structure'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACULTY_ROLES.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-xl border border-[#E6DEC8] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#176B45]">
                      <Users className="w-4 h-4" />
                      <span>{t(item.department)}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#8B1E2D] mt-2">
                      {t(item.roleTitle)}
                    </h3>
                    <p className="text-xs font-semibold text-[#292929]/70 mt-1">
                      {t(item.qualificationPlaceholder)}
                    </p>
                    <p className="text-sm text-[#292929]/85 mt-3 leading-relaxed">
                      {t(item.note)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E6DEC8] flex items-start gap-2 text-xs text-[#292929]/75">
                    <BookOpen className="w-4 h-4 text-[#8B1E2D] shrink-0 mt-0.5" />
                    <span>{t(item.namePlaceholder)}</span>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
