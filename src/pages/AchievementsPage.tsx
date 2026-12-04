import React from 'react';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SCHOOL_ASSETS } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

export const AchievementsPage: React.FC = () => {
  const { lang } = useLanguage();

  useDocumentMeta({
    title: { en: 'Student Activities & Achievements', hi: 'छात्र गतिविधियां एवं उपलब्धियां' },
    description: {
      en: 'Co-curricular participation, Akashvani 90 Years Quiz Contest, morning assembly leadership, and academic honors at Vidya Vihar Inter College.',
      hi: 'विद्या विहार इण्टर कॉलेज में आकाशवाणी 90 वर्ष प्रश्नोत्तरी प्रतियोगिता, प्रार्थना सभा नेतृत्व एवं छात्र उपलब्धियां।',
    },
  });

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Co-Curricular & Academic Spirit', hi: 'सह-पाठ्यक्रम एवं शैक्षणिक गौरव' }}
        title={{ en: 'Activities & Achievements', hi: 'गतिविधियां एवं उपलब्धियां' }}
        subtitle={{
          en: 'Celebrating student participation in academic competitions, morning assemblies, and campus life.',
          hi: 'शैक्षणिक प्रतियोगिताओं, प्रातःकालीन सभा एवं परिसर गतिविधियों में विद्यार्थियों की सहभागिता।',
        }}
        breadcrumbCurrent={{ en: 'Achievements', hi: 'उपलब्धियां' }}
      />

      <section className="py-14 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#176B45]">
              <Award className="w-4 h-4" />
              <span>{lang === 'hi' ? 'प्रमुख गतिविधि' : 'Featured Academic Activity'}</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#8B1E2D]">
              {lang === 'hi'
                ? 'आकाशवाणी के 90 वर्ष — प्रश्नोत्तरी प्रतियोगिता'
                : 'Akashvani 90 Years Quiz Contest'}
            </h2>
            <p className="text-[#292929]/85 leading-relaxed">
              {lang === 'hi'
                ? 'विद्या विहार इण्टर कॉलेज के विद्यार्थियों ने विद्यालय के डिजिटल स्मार्ट बोर्ड कक्ष में आयोजित "आकाशवाणी के 90 वर्ष" प्रश्नोत्तरी प्रतियोगिता में शिक्षकों के मार्गदर्शन में सक्रिय सहभागिता की।'
                : 'Students and teachers came together in the college digital smart-board room to participate in the “90 Years of Akashvani” Quiz Contest, promoting general awareness and quick analytical thinking.'}
            </p>
            <ul className="space-y-2 text-sm text-[#292929]/85 pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
                <span>
                  {lang === 'hi'
                    ? 'सामान्य ज्ञान एवं समसामयिक विषयों में छात्रों का प्रोत्साहन।'
                    : 'Encouraging curiosity in Indian broadcasting heritage and general knowledge.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
                <span>
                  {lang === 'hi'
                    ? 'स्मार्ट बोर्ड तकनीक के माध्यम से समूह सहभागिता।'
                    : 'Collaborative team participation supported by interactive display technology.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.quizSmartClass}
                alt={
                  lang === 'hi'
                    ? 'आकाशवाणी 90 वर्ष प्रश्नोत्तरी प्रतियोगिता'
                    : 'Akashvani 90 Years Quiz Contest at Vidya Vihar Inter College'
                }
                className="w-full h-80"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FFF9E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl overflow-hidden border border-[#E6DEC8]">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.assemblyAerial}
                  alt={lang === 'hi' ? 'प्रातःकालीन प्रार्थना सभा अनुशासन' : 'Morning assembly student discipline'}
                  className="w-full h-60"
                />
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-[#8B1E2D]">
                    {lang === 'hi'
                      ? 'प्रातःकालीन प्रार्थना सभा एवं अनुशासन'
                      : 'Morning Assembly & Student Leadership'}
                  </h3>
                  <p className="text-sm text-[#292929]/85 mt-2 leading-relaxed">
                    {lang === 'hi'
                      ? 'प्रतिदिन प्रातःकालीन सभा में विद्यार्थियों द्वारा प्रार्थना, सुविचार, समाचार वाचन तथा अनुशासित पंक्तिबद्ध उपस्थिति विद्यालय की प्रमुख विशेषता है।'
                      : 'Daily morning assemblies foster collective discipline, prayer, daily thought-sharing, and student responsibility across every grade.'}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden border border-[#E6DEC8]">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.campusCourtyard}
                  alt={lang === 'hi' ? 'सांस्कृतिक एवं शैक्षणिक समागम' : 'Campus gathering and cultural event'}
                  className="w-full h-60"
                />
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-[#176B45]">
                    {lang === 'hi'
                      ? 'परिसर सांस्कृतिक कार्यक्रम एवं समारोह'
                      : 'Campus Events & Cultural Gatherings'}
                  </h3>
                  <p className="text-sm text-[#292929]/85 mt-2 leading-relaxed">
                    {lang === 'hi'
                      ? 'राष्ट्रीय पर्वों, जयंतियों और विद्यालयी समारोहों में छात्र-छात्राएं प्रांगण में एकत्र होकर सामूहिक संवाद और सांस्कृतिक प्रस्तुतियों में भाग लेते हैं।'
                      : 'National observances, memorial days, and student gatherings bring the entire college community together in the main courtyard.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Academic Records Placeholder Block (No Invented Results) */}
            <div className="mt-8 bg-white rounded-2xl border border-[#E6DEC8] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8B1E2D] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'hi' ? 'बोर्ड परीक्षा मेधा सूची' : 'Board Examination Merit Roll'}</span>
              </div>
              <h3 className="font-heading font-bold text-xl text-[#292929]">
                {lang === 'hi'
                  ? 'वार्षिक हाईस्कूल एवं इण्टरमीडिएट मेधावी छात्र सूची'
                  : 'Annual High School & Intermediate Honours Record'}
              </h3>
              <p className="text-sm text-[#292929]/80 mt-2 leading-relaxed max-w-3xl">
                {lang === 'hi'
                  ? '[आधिकारिक परीक्षा परिणाम एवं मेधावी विद्यार्थियों के नाम विद्यालय कार्यालय द्वारा वार्षिक बोर्ड परिणाम घोषित होने पर यहाँ अद्यतन किए जाते हैं।]'
                  : '[Verified board examination pass statistics, district merit positions, and topper names are published directly by the Vidya Vihar Inter College Office upon official board declaration.]'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
