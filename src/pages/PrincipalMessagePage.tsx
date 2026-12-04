import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';
import { PageBanner, Reveal } from '../components/SchoolPrimitives';

export const PrincipalMessagePage: React.FC = () => {
  const { lang, t } = useLanguage();

  useDocumentMeta({
    title: { en: "Principal's Message", hi: 'प्रधानाचार्य का संदेश' },
    description: {
      en: "Message from the Office of the Principal at Vidya Vihar Inter College, Salharpur, Rasoolabad, Varanasi.",
      hi: 'विद्या विहार इण्टर कॉलेज, सलारपुर, रसूलगढ़, वाराणसी के प्रधानाचार्य कार्यालय से संदेश।',
    },
  });

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Academic Leadership', hi: 'शैक्षणिक नेतृत्व' }}
        title={{ en: "Principal's Message", hi: 'प्रधानाचार्य का संदेश' }}
        subtitle={{
          en: 'Guiding students toward knowledge, discipline, and responsible citizenship.',
          hi: 'विद्यार्थियों को ज्ञान, अनुशासन एवं उत्तरदायी नागरिक बनने की दिशा में मार्गदर्शन।',
        }}
        breadcrumbCurrent={{ en: "Principal's Message", hi: 'प्रधानाचार्य संदेश' }}
      />

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#FFF9E9] rounded-2xl border border-[#E6DEC8] p-6 sm:p-10">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-[#E6DEC8]">
                <img
                  src={SCHOOL_ASSETS.logo}
                  alt="Vidya Vihar Inter College Emblem"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 object-contain rounded-full bg-white p-1 border-2 border-[#F4C542] shrink-0"
                />
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold text-[#176B45]">
                    {lang === 'hi' ? 'प्रधानाचार्य कार्यालय' : 'Office of the Principal'}
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-[#8B1E2D] mt-1">
                    {lang === 'hi'
                      ? '[प्रधानाचार्य का नाम — आधिकारिक अद्यतन हेतु आरक्षित]'
                      : '[Principal Name — Official Record Placeholder]'}
                  </h2>
                  <p className="text-sm text-[#292929]/75 mt-1">
                    {t(SCHOOL_IDENTITY.name)} · {t(SCHOOL_IDENTITY.address)}
                  </p>
                </div>
              </div>

              <div className="pt-8 space-y-5 text-[#292929]/90 leading-relaxed max-w-3xl">
                <p className="font-heading text-xl font-semibold text-[#8B1E2D]">
                  {lang === 'hi'
                    ? 'प्रिय विद्यार्थियों, आदरणीय अभिभावकों एवं शिक्षकगण,'
                    : 'Dear Students, Respected Parents, and Dedicated Faculty,'}
                </p>

                <p>
                  {lang === 'hi'
                    ? 'विद्या विहार इण्टर कॉलेज में हमारा दृढ़ विश्वास है कि विद्यालय केवल परीक्षा उत्तीर्ण करने का स्थान नहीं है, बल्कि यह चरित्र निर्माण, जिज्ञासा और सामाजिक उत्तरदायित्व की आधारशिला है। हमारे विद्यालय का ध्येय वाक्य "विद्या ददाति विनयम्" प्रत्येक विद्यार्थी को सिखाता है कि सच्चा ज्ञान सदैव विनम्रता और सद्भाव के साथ प्रकट होता है।'
                    : 'At Vidya Vihar Inter College, we believe that a school is far more than a place for passing examinations—it is the foundation of character, curiosity, and civic responsibility. Our institutional motto, “Vidya Dadati Vinayam”, reminds us that genuine knowledge always manifests through humility and respectful conduct.'}
                </p>

                <p>
                  {lang === 'hi'
                    ? 'प्रातःकालीन प्रार्थना सभा से लेकर कक्षा शिक्षण और डिजिटल स्मार्ट बोर्ड प्रतियोगिताओं तक, हमारा प्रत्येक प्रयास विद्यार्थियों में नियमित अध्ययन की आदत, स्पष्ट विचार और आत्मविश्वास विकसित करने पर केंद्रित रहता है।'
                    : 'From our disciplined morning assembly in the main courtyard to focused classroom instruction and interactive smart-board activities, every aspect of campus life is planned to build steady study habits, clarity of thought, and self-assurance.'}
                </p>

                <p>
                  {lang === 'hi'
                    ? 'हम अभिभावकों के सहयोग के लिए आभारी हैं, जिनके विश्वास और सहभागिता से विद्यालय निरंतर प्रगति के पथ पर अग्रसर है। आइए, हम सब मिलकर आज की शिक्षा से कल की सफलता का मार्ग प्रशस्त करें।'
                    : 'We value the ongoing partnership of parents and families across Varanasi whose trust inspires our educators every day. Together, let us uphold our commitment: Education Today, Success Tomorrow.'}
                </p>

                <div className="pt-6 border-t border-[#E6DEC8] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-heading font-bold text-[#292929]">
                      {lang === 'hi' ? 'प्रधानाचार्य' : 'Principal'}
                    </p>
                    <p className="text-sm text-[#292929]/75">{t(SCHOOL_IDENTITY.name)}</p>
                  </div>
                  <Link
                    to="/admissions"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold hover:bg-[#6D1521]"
                  >
                    <span>{lang === 'hi' ? 'प्रवेश जानकारी देखें' : 'Admissions Information'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
