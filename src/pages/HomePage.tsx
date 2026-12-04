import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Phone,
  Users,
  Award,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  ACADEMIC_WINGS,
  GALLERY_PHOTOS,
  NOTICES,
  SCHOOL_ASSETS,
  SCHOOL_IDENTITY,
} from '../data/schoolData';
import {
  AnimatedCounter,
  LightboxModal,
  Reveal,
  SafeSchoolImage,
} from '../components/SchoolPrimitives';

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useDocumentMeta({
    title: {
      en: 'Home — Education Today, Success Tomorrow',
      hi: 'मुख्य पृष्ठ — आज की शिक्षा, कल की सफलता',
    },
    description: {
      en: 'Official website of Vidya Vihar Inter College, Salharpur, Rasoolabad, Varanasi, Uttar Pradesh – 221007.',
      hi: 'विद्या विहार इण्टर कॉलेज, सलारपुर, रसूलगढ़, वाराणसी, उत्तर प्रदेश – 221007 का आधिकारिक वेब पोर्टल।',
    },
  });

  const previewPhotos = GALLERY_PHOTOS.slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#FFF9E9] border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#176B45] mb-3">
                <span>{t(SCHOOL_IDENTITY.welcome)}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'hi' ? 'स्थापना 1977' : 'Est. 1977'}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'hi' ? 'चिरईगाँव ब्लॉक, वाराणसी' : 'Chiraigaon Block, Varanasi'}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-[#8B1E2D] leading-[1.15] tracking-tight text-balance">
                {t(SCHOOL_IDENTITY.tagline)}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#292929]/90 leading-relaxed max-w-xl">
                {lang === 'hi'
                  ? 'सन् 1977 में स्थापित, सलारपुर / रसूलगढ़ (चिरईगाँव ब्लॉक), वाराणसी स्थित विद्या विहार इण्टर कॉलेज उत्तर प्रदेश माध्यमिक शिक्षा परिषद से संबद्ध एक सह-शिक्षा विद्यालय है, जो कक्षा 6 से 12 तक हिंदी माध्यम से संस्कारयुक्त एवं गुणवत्तापूर्ण शिक्षा प्रदान करता है।'
                  : 'Established in 1977 at Salarpur / Rasoolgarh (Chiraigaon Block), Varanasi, Vidya Vihar Inter College is a co-educational UP Board affiliated institution offering structured education for Grades 6–12 with Hindi as the primary medium.'}
              </p>

              {/* Motto Callout Strip */}
              <div className="mt-6 py-3 px-4 bg-white border border-[#E6DEC8] rounded-xl inline-flex items-center gap-3 self-start">
                <img
                  src={SCHOOL_ASSETS.logo}
                  alt="College Motto Emblem"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-contain rounded-full shrink-0"
                />
                <div className="text-sm">
                  <span className="font-hindi font-bold text-[#8B1E2D] block">
                    {SCHOOL_IDENTITY.mottoSanskrit}
                  </span>
                  <span className="text-xs text-[#292929]/75">
                    {t(SCHOOL_IDENTITY.mottoMeaning)}
                  </span>
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#8B1E2D] text-white font-semibold text-sm sm:text-base hover:bg-[#6D1521] transition-colors shadow-xs whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? 'प्रवेश पूछताछ' : 'Admission Enquiry'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#8B1E2D]/30 text-[#8B1E2D] font-semibold text-sm sm:text-base hover:bg-[#F5EEDB] transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? 'विद्यालय के बारे में' : 'Explore Our School'}</span>
                </Link>
              </div>
            </div>

            {/* Hero Authentic Campus Photo Grid */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4 min-h-[340px] sm:min-h-[420px]">
              <div className="col-span-7 relative rounded-2xl overflow-hidden border border-[#E6DEC8] bg-white shadow-sm">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.campusCourtyard}
                  alt={
                    lang === 'hi'
                      ? 'विद्या विहार इण्टर कॉलेज परिसर और प्रांगण'
                      : 'Vidya Vihar Inter College three-storey campus building and courtyard'
                  }
                  className="w-full h-full min-h-[300px]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <p className="text-xs font-semibold text-[#F4C542]">
                    {lang === 'hi' ? 'मुख्य विद्यालय परिसर' : 'Main College Campus'}
                  </p>
                  <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                    {lang === 'hi'
                      ? 'सलारपुर / रसूलगढ़, वाराणसी'
                      : 'Salarpur / Rasoolgarh, Varanasi'}
                  </p>
                </div>
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-3 sm:gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-[#E6DEC8] bg-white shadow-sm">
                  <SafeSchoolImage
                    src={SCHOOL_ASSETS.assemblyAerial}
                    alt={
                      lang === 'hi'
                        ? 'प्रातःकालीन प्रार्थना सभा'
                        : 'Morning prayer assembly at Vidya Vihar Inter College'
                    }
                    className="w-full h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                    <p className="text-xs text-white font-semibold">
                      {lang === 'hi' ? 'प्रातःकालीन सभा' : 'Morning Assembly'}
                    </p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-[#E6DEC8] bg-white shadow-sm">
                  <SafeSchoolImage
                    src={SCHOOL_ASSETS.entranceGate}
                    alt={
                      lang === 'hi'
                        ? 'विद्यालय का मुख्य प्रवेश द्वार'
                        : 'Main entrance gate of Vidya Vihar Inter College'
                    }
                    className="w-full h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                    <p className="text-xs text-white font-semibold">
                      {lang === 'hi' ? 'मुख्य प्रवेश द्वार' : 'College Entrance'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Verified School Fact Strip Below Hero */}
          <div className="mt-10 pt-8 border-t border-[#E6DEC8] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E6DEC8]">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-[#8B1E2D] tabular-nums">
                <AnimatedCounter target={1977} />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#292929] mt-1">
                {lang === 'hi' ? 'स्थापना वर्ष · यूपी बोर्ड' : 'Established · UP Board Affiliated'}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E6DEC8]">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-[#176B45] tabular-nums">
                <AnimatedCounter target={6} />–<AnimatedCounter target={12} />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#292929] mt-1">
                {lang === 'hi' ? 'कक्षाएं · हिंदी मुख्य माध्यम' : 'Grades · Hindi Primary Medium'}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E6DEC8]">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-[#8B1E2D] tabular-nums">
                <AnimatedCounter target={3} />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#292929] mt-1">
                {lang === 'hi' ? 'मंजिला मुख्य भवन · सह-शिक्षा' : 'Storey Campus · Co-Educational'}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E6DEC8]">
              <p className="text-lg sm:text-2xl font-heading font-bold text-[#176B45] tabular-nums">
                09670711701
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#292929] mt-1">
                {lang === 'hi' ? 'UDISE कोड · पिन 221007 / 221112' : 'UDISE Code · PIN 221007 / 221112'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT OUR SCHOOL */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] shadow-sm bg-[#FFF9E9]">
                  <SafeSchoolImage
                    src={SCHOOL_ASSETS.founderPavilion}
                    alt={
                      lang === 'hi'
                        ? 'संस्थापक स्मृति मंडप'
                        : 'Founder memorial pavilion at Vidya Vihar Inter College'
                    }
                    className="w-full h-72 sm:h-80"
                  />
                  <div className="px-4 py-3 text-xs text-[#292929]/75 border-t border-[#E6DEC8]">
                    {lang === 'hi'
                      ? 'विद्यालय प्रांगण स्थित संस्थापक स्मृति मंडप'
                      : 'Founder Memorial Pavilion inside the college courtyard'}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs sm:text-sm font-bold text-[#176B45] tracking-wide">
                  {lang === 'hi' ? 'हमारा परिचय' : 'About Our School'}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] text-balance">
                  {lang === 'hi'
                    ? 'संस्कार, अनुशासन और आधुनिक शिक्षण का संगम'
                    : 'Rooted in Values, Structured for Modern Academic Growth'}
                </h2>
                <p className="text-[#292929]/85 leading-relaxed">
                  {lang === 'hi'
                    ? 'सन् 1977 में स्थापित विद्या विहार इण्टर कॉलेज (सलारपुर / रसूलगढ़, चिरईगाँव ब्लॉक, वाराणसी) कक्षा 6 से 12 तक हिंदी मुख्य माध्यम में उत्तर प्रदेश बोर्ड से संबद्ध सह-शिक्षा संस्थान है। "विद्या ददाति विनयम्" हमारा मूल आदर्श है।'
                    : 'Established in 1977, Vidya Vihar Inter College (Salarpur / Rasoolgarh, Chiraigaon Block, Varanasi) is a co-educational UP Board affiliated school offering Grades 6–12 with Hindi as the primary medium, guided by “Vidya Dadati Vinayam”.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#FFF9E9] border border-[#E6DEC8]">
                    <h3 className="font-heading font-semibold text-sm text-[#8B1E2D]">
                      {lang === 'hi' ? 'अनुशासित परिसर संस्कृति' : 'Disciplined Campus Culture'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#292929]/80 mt-1.5 leading-relaxed">
                      {lang === 'hi'
                        ? 'प्रातःकालीन प्रार्थना सभा, नियमित उपस्थिति तथा स्वच्छ विद्यालय वातावरण।'
                        : 'Daily morning prayer assembly, punctuality, and respectful student conduct.'}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FFF9E9] border border-[#E6DEC8]">
                    <h3 className="font-heading font-semibold text-sm text-[#176B45]">
                      {lang === 'hi' ? 'सक्रिय सह-पाठ्यक्रम गतिविधि' : 'Interactive & Cultural Learning'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#292929]/80 mt-1.5 leading-relaxed">
                      {lang === 'hi'
                        ? 'डिजिटल स्मार्ट बोर्ड कक्षाएं एवं प्रश्नोत्तरी प्रतियोगिताओं में सहभागिता।'
                        : 'Digital smart-board classrooms and inter-student quiz and cultural events.'}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E2D] hover:text-[#6D1521]"
                  >
                    <span>
                      {lang === 'hi'
                        ? 'संस्थान का विस्तृत परिचय पढ़ें'
                        : 'Read Full Institutional Profile'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. PRINCIPAL'S MESSAGE PREVIEW */}
      <section className="bg-[#FFF9E9] py-14 sm:py-16 border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white rounded-2xl border border-[#E6DEC8] p-6 sm:p-10 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 flex flex-col items-center text-center p-6 rounded-xl bg-[#FFF9E9] border border-[#E6DEC8]">
                  <img
                    src={SCHOOL_ASSETS.logo}
                    alt="Principal Office Emblem"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 object-contain rounded-full bg-white p-1 border-2 border-[#F4C542]"
                  />
                  <h3 className="mt-4 font-heading font-bold text-lg text-[#8B1E2D]">
                    {lang === 'hi' ? 'प्रधानाचार्य कार्यालय' : 'Office of the Principal'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#292929]/75 mt-1">
                    {lang === 'hi'
                      ? '[प्रधानाचार्य का नाम — कार्यालय द्वारा अद्यतनीय]'
                      : '[Principal Name — Official Update Pending]'}
                  </p>
                  <p className="text-xs text-[#176B45] font-semibold mt-2">
                    {t(SCHOOL_IDENTITY.name)}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-xs sm:text-sm font-bold text-[#176B45] tracking-wide">
                    {lang === 'hi' ? 'प्रधानाचार्य की कलम से' : "Principal's Message"}
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] text-balance">
                    {lang === 'hi'
                      ? '“सच्ची शिक्षा ज्ञान के साथ विनम्रता और कर्तव्यनिष्ठा सिखाती है।”'
                      : '“True education pairs intellectual clarity with humility and lifelong purpose.”'}
                  </h2>
                  <p className="text-[#292929]/85 leading-relaxed">
                    {lang === 'hi'
                      ? 'प्रिय अभिभावकों एवं विद्यार्थियों, विद्या विहार इण्टर कॉलेज में हमारा प्रयास प्रत्येक छात्र को एक सुरक्षित, अनुशासित एवं प्रेरणादायक शैक्षणिक वातावरण प्रदान करना है, जहाँ परंपरागत मूल्यों और आधुनिक शिक्षण पद्धति का संतुलित समन्वय हो।'
                      : 'Dear Parents and Students, at Vidya Vihar Inter College, our commitment is to provide every learner with an attentive classroom atmosphere where foundational concepts, regular practice, and moral values go hand in hand.'}
                  </p>
                  <Link
                    to="/principal-message"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E2D] hover:text-[#6D1521] pt-1"
                  >
                    <span>
                      {lang === 'hi' ? 'पूरा संदेश पढ़ें' : "Read Complete Principal's Message"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. ACADEMIC INFORMATION */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#176B45]">
                  {lang === 'hi' ? 'शैक्षणिक संरचना' : 'Academic Structure'}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] mt-1">
                  {lang === 'hi'
                    ? 'माध्यमिक एवं इण्टरमीडिएट शिक्षा'
                    : 'Curriculum & Academic Wings'}
                </h2>
              </div>
              <Link
                to="/academics"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B1E2D] hover:underline whitespace-nowrap"
              >
                <span>{lang === 'hi' ? 'संपूर्ण पाठ्यक्रम देखें' : 'View Full Academics'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9] flex flex-col">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.classroom}
                  alt={
                    lang === 'hi'
                      ? 'कक्षा में शिक्षण कार्य'
                      : 'Students attending classroom lecture at Vidya Vihar Inter College'
                  }
                  className="w-full h-64 lg:flex-1"
                />
                <div className="p-5 bg-white border-t border-[#E6DEC8]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8B1E2D]">
                    <BookOpen className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'नियमित कक्षा शिक्षण' : 'Focused Classroom Teaching'}</span>
                  </div>
                  <p className="text-sm text-[#292929]/80 mt-2 leading-relaxed">
                    {t(SCHOOL_IDENTITY.affiliationBoard)} · {t(SCHOOL_IDENTITY.classesAndMedium)}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                {ACADEMIC_WINGS.map((wing, index) => (
                  <div
                    key={wing.id}
                    className="p-5 sm:p-6 rounded-xl bg-[#FFF9E9] border border-[#E6DEC8] hover:border-[#8B1E2D]/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading font-bold text-lg text-[#8B1E2D]">
                        0{index + 1}. {t(wing.level)}
                      </h3>
                      <span className="text-xs font-bold text-[#176B45]">
                        {t(wing.classes)}
                      </span>
                    </div>
                    <p className="text-sm text-[#292929]/85 mt-2 leading-relaxed">
                      {t(wing.focus)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. FACILITIES & FACULTY HIGHLIGHTS */}
      <section className="bg-[#FFF9E9] py-14 sm:py-16 border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Campus Facilities */}
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#176B45]">
                  {lang === 'hi' ? 'परिसर एवं आधारभूत संरचना' : 'Campus & Infrastructure'}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] mt-1">
                  {lang === 'hi'
                    ? 'विद्यालय की प्रमुख सुविधाएं'
                    : 'Facilities Supporting Every Learner'}
                </h2>
              </div>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B1E2D] hover:underline whitespace-nowrap"
              >
                <span>{lang === 'hi' ? 'सभी सुविधाएं देखें' : 'Explore All Facilities'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl overflow-hidden border border-[#E6DEC8] flex flex-col">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.quizSmartClass}
                  alt={lang === 'hi' ? 'डिजिटल स्मार्ट बोर्ड कक्ष' : 'Interactive Smart Board Classroom'}
                  className="w-full h-52"
                />
                <div className="p-5 flex-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#176B45] mb-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'आधुनिक शिक्षण' : 'Smart Learning'}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#292929]">
                    {lang === 'hi' ? 'इंटरैक्टिव स्मार्ट बोर्ड कक्ष' : 'Interactive Smart Board Room'}
                  </h3>
                  <p className="text-sm text-[#292929]/80 mt-2 leading-relaxed">
                    {lang === 'hi'
                      ? 'प्रश्नोत्तरी प्रतियोगिताओं और डिजिटल शिक्षण सामग्री हेतु सुसज्जित स्मार्ट बोर्ड।'
                      : 'Large digital interactive panel supporting visual instruction and academic quiz contests.'}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl overflow-hidden border border-[#E6DEC8] flex flex-col">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.assemblyAerial}
                  alt={lang === 'hi' ? 'प्रातःकालीन प्रार्थना सभा प्रांगण' : 'Campus assembly courtyard'}
                  className="w-full h-52"
                />
                <div className="p-5 flex-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#176B45] mb-1.5">
                    <Building2 className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'विशाल प्रांगण' : 'Spacious Courtyard'}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#292929]">
                    {lang === 'hi' ? 'तीन-मंजिला भवन एवं प्रांगण' : 'Multi-Storey Building & Grounds'}
                  </h3>
                  <p className="text-sm text-[#292929]/80 mt-2 leading-relaxed">
                    {lang === 'hi'
                      ? 'छायादार वृक्षों से युक्त खुला प्रांगण एवं तीन-मंजिला शैक्षणिक परिसर।'
                      : 'Shaded courtyard for morning assemblies, ceremonies, and safe student movement.'}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl overflow-hidden border border-[#E6DEC8] flex flex-col">
                <SafeSchoolImage
                  src={SCHOOL_ASSETS.entranceGate}
                  alt={lang === 'hi' ? 'सुरक्षित मुख्य प्रवेश द्वार' : 'Secured college entrance gate'}
                  className="w-full h-52"
                />
                <div className="p-5 flex-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#176B45] mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === 'hi' ? 'सुरक्षित परिसर' : 'Secured Campus'}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#292929]">
                    {lang === 'hi' ? 'मुख्य प्रवेश द्वार एवं कार्यालय' : 'Main Entrance & Admin Desk'}
                  </h3>
                  <p className="text-sm text-[#292929]/80 mt-2 leading-relaxed">
                    {lang === 'hi'
                      ? 'मजबूत लौह द्वार, परिसर चारदीवारी तथा अभिभावकों के लिए प्रवेश सहायता केंद्र।'
                      : 'Gated perimeter entry with clear notice display and dedicated administrative office.'}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Faculty Overview Strip */}
          <Reveal>
            <div className="bg-white rounded-2xl border border-[#E6DEC8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#176B45]">
                  <Users className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'शिक्षक एवं मार्गदर्शन' : 'Teachers & Faculty'}</span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#292929]">
                  {lang === 'hi'
                    ? 'समर्पित शिक्षकगण एवं विषय विशेषज्ञ'
                    : 'Dedicated Faculty Committed to Student Guidance'}
                </h2>
                <p className="text-sm sm:text-base text-[#292929]/85 leading-relaxed">
                  {lang === 'hi'
                    ? 'हमारे शिक्षक भाषा, विज्ञान, गणित एवं सामाजिक विज्ञान में विद्यार्थियों का नियमित मार्गदर्शन करते हैं तथा सह-पाठ्यक्रम प्रतियोगिताओं में प्रोत्साहन देते हैं।'
                    : 'Our faculty across Languages, Sciences, Mathematics, and Humanities guide students through classroom instruction, board exam readiness, and campus competitions.'}
                </p>
                <div className="pt-2">
                  <Link
                    to="/faculty"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#176B45] text-white text-sm font-semibold hover:bg-[#104E32] transition-colors"
                  >
                    <span>{lang === 'hi' ? 'शिक्षक विभाग देखें' : 'Meet Academic Departments'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden border border-[#E6DEC8]">
                  <SafeSchoolImage
                    src={SCHOOL_ASSETS.quizSmartClass}
                    alt={
                      lang === 'hi'
                        ? 'विद्या विहार इण्टर कॉलेज के शिक्षक एवं छात्र'
                        : 'Faculty members and students at Vidya Vihar Inter College'
                    }
                    className="w-full h-56"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. ACHIEVEMENTS & LATEST NOTICES SPLIT */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Achievements & Activities */}
            <Reveal className="lg:col-span-5 flex flex-col justify-between bg-[#FFF9E9] rounded-2xl border border-[#E6DEC8] p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#8B1E2D] mb-2">
                  <Award className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'गतिविधियां एवं उपलब्धियां' : 'Activities & Achievements'}</span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#292929]">
                  {lang === 'hi'
                    ? 'आकाशवाणी 90 वर्ष प्रश्नोत्तरी एवं छात्र सहभागिता'
                    : 'Akashvani 90 Years Quiz & Student Engagement'}
                </h2>
                <p className="text-sm text-[#292929]/85 mt-3 leading-relaxed">
                  {lang === 'hi'
                    ? 'विद्या विहार इण्टर कॉलेज में विद्यार्थी आकाशवाणी प्रश्नोत्तरी प्रतियोगिता, प्रातःकालीन सभा एवं शैक्षणिक आयोजनों में उत्साहपूर्वक भाग लेते हैं।'
                    : 'Students actively participate in general knowledge quiz contests such as the Akashvani 90 Years Quiz Contest alongside daily assembly leadership.'}
                </p>

                <div className="mt-5 rounded-xl overflow-hidden border border-[#E6DEC8] bg-white">
                  <SafeSchoolImage
                    src={SCHOOL_ASSETS.campusCourtyard}
                    alt={lang === 'hi' ? 'विद्यालय प्रांगण कार्यक्रम' : 'Students seated in campus courtyard event'}
                    className="w-full h-48"
                  />
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/achievements"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E2D] hover:underline"
                >
                  <span>{lang === 'hi' ? 'गतिविधियां एवं उपलब्धियां देखें' : 'View Student Achievements'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            {/* Latest Notices & Events */}
            <Reveal className="lg:col-span-7 flex flex-col">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#176B45]">
                    {lang === 'hi' ? 'सूचना पट्ट' : 'Notice Board'}
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-[#292929] mt-1">
                    {lang === 'hi' ? 'नवीनतम सूचनाएं एवं कार्यक्रम' : 'Latest Announcements & Events'}
                  </h2>
                </div>
                <Link
                  to="/notices"
                  className="text-sm font-bold text-[#8B1E2D] hover:underline whitespace-nowrap"
                >
                  {lang === 'hi' ? 'सभी देखें' : 'All Notices'}
                </Link>
              </div>

              <div className="divide-y divide-[#E6DEC8] border border-[#E6DEC8] rounded-2xl bg-white overflow-hidden">
                {NOTICES.map((notice) => (
                  <article
                    key={notice.id}
                    className={`p-5 transition-colors hover:bg-[#FFF9E9]/70 ${
                      notice.isHighlighted ? 'bg-[#FFF9E9]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#176B45] font-semibold">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(notice.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8B1E2D]">{t(notice.category)}</span>
                    </div>
                    <h3 className="font-heading font-bold text-base text-[#292929] mt-1.5">
                      {t(notice.title)}
                    </h3>
                    <p className="text-sm text-[#292929]/80 mt-1.5 leading-relaxed">
                      {t(notice.summary)}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. PHOTO GALLERY PREVIEW */}
      <section className="bg-[#FFF9E9] py-14 sm:py-16 border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#176B45]">
                  {lang === 'hi' ? 'वास्तविक परिसर झलकियां' : 'Authentic Campus Glimpses'}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#292929] mt-1">
                  {lang === 'hi' ? 'विद्यालय फोटो गैलरी' : 'Campus Photo Gallery'}
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8B1E2D] hover:underline whitespace-nowrap"
              >
                <span>{lang === 'hi' ? 'पूरी गैलरी खोलें' : 'Open Full Gallery'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {previewPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-left bg-white rounded-xl overflow-hidden border border-[#E6DEC8] hover:border-[#8B1E2D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B1E2D]"
                >
                  <div className="relative h-56 overflow-hidden bg-[#F5EEDB]">
                    <SafeSchoolImage
                      src={photo.src}
                      alt={t(photo.title)}
                      className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-semibold text-sm text-[#292929] line-clamp-1">
                      {t(photo.title)}
                    </h3>
                    <p className="text-xs text-[#292929]/75 mt-1 line-clamp-2 leading-relaxed">
                      {t(photo.caption)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. ADMISSION ENQUIRY CTA & CAMPUS LOCATION */}
      <section className="bg-[#8B1E2D] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs sm:text-sm font-bold text-[#F4C542]">
                {lang === 'hi' ? 'प्रवेश प्रारंभ — कक्षा 8, 9 एवं 11' : 'Admissions Open — Classes 8, 9 & 11'}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-balance">
                {lang === 'hi'
                  ? 'अपने बच्चे के उज्ज्वल भविष्य की शुरुआत आज करें'
                  : 'Begin Your Admission Enquiry at Vidya Vihar Inter College'}
              </h2>
              <p className="text-[#FFF9E9]/90 leading-relaxed max-w-2xl">
                {lang === 'hi'
                  ? 'प्रवेश प्रक्रिया, आवश्यक दस्तावेज एवं कक्षा पात्रता की जानकारी हेतु ऑनलाइन पूछताछ फॉर्म भरें अथवा विद्यालय कार्यालय में पधारें।'
                  : 'Submit an online admission enquiry or visit our campus office at Salharpur, Rasoolabad, Varanasi during school hours.'}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F4C542] text-[#292929] font-bold text-sm sm:text-base hover:bg-[#D9A923] transition-colors"
                >
                  <span>{lang === 'hi' ? 'प्रवेश फॉर्म भरें' : 'Submit Admission Enquiry'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/35 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors"
                >
                  <span>{lang === 'hi' ? 'संपर्क जानकारी' : 'Contact Office'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 border border-white/20 rounded-2xl p-6 space-y-4">
              <h3 className="font-heading font-bold text-lg text-[#F4C542]">
                {lang === 'hi' ? 'विद्यालय पता एवं समय' : 'Campus Address & Office Hours'}
              </h3>
              <div className="space-y-3 text-sm text-[#FFF9E9]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F4C542] shrink-0 mt-1" />
                  <span>{t(SCHOOL_IDENTITY.address)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F4C542] shrink-0" />
                  <a
                    href={SCHOOL_IDENTITY.phoneHref}
                    className="tabular-nums hover:text-[#F4C542] transition-colors font-semibold"
                  >
                    {SCHOOL_IDENTITY.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#F4C542] shrink-0 mt-1" />
                  <span>{t(SCHOOL_IDENTITY.officeHours)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={previewPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
