import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

export const ContactPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useDocumentMeta({
    title: { en: 'Contact Us', hi: 'संपर्क करें' },
    description: {
      en: 'Contact Vidya Vihar Inter College, Salharpur, Rasoolabad, Varanasi, Uttar Pradesh – 221007.',
      hi: 'विद्या विहार इण्टर कॉलेज, सलारपुर, रसूलगढ़, वाराणसी, उत्तर प्रदेश – 221007 से संपर्क करें।',
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phoneOrEmail.trim().length < 5 || message.trim().length < 6) {
      setError(
        lang === 'hi'
          ? 'कृपया नाम, संपर्क सूत्र तथा अपना संदेश पूरा लिखें।'
          : 'Please complete your name, phone/email, and message before submitting.'
      );
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Reach the College Office', hi: 'विद्यालय कार्यालय संपर्क' }}
        title={{ en: 'Contact Us', hi: 'संपर्क करें' }}
        subtitle={{
          en: 'Visit our campus in Salharpur, Rasoolabad, Varanasi or send a message to the school office.',
          hi: 'सलारपुर, रसूलगढ़, वाराणसी स्थित परिसर में पधारें अथवा कार्यालय को संदेश भेजें।',
        }}
        breadcrumbCurrent={{ en: 'Contact Us', hi: 'संपर्क' }}
      />

      <section className="py-14 bg-[#FFF9E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E6DEC8] p-6 space-y-5">
              <h2 className="font-heading text-xl font-bold text-[#8B1E2D]">
                {t(SCHOOL_IDENTITY.name)}
              </h2>

              <div className="space-y-4 text-sm text-[#292929]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292929]">
                      {lang === 'hi' ? 'विद्यालय पता' : 'Campus Address'}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{t(SCHOOL_IDENTITY.address)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292929]">
                      {lang === 'hi' ? 'कार्यालय दूरभाष' : 'Office Phone'}
                    </p>
                    <a
                      href={SCHOOL_IDENTITY.phoneHref}
                      className="mt-0.5 inline-block tabular-nums text-[#8B1E2D] font-semibold hover:underline"
                    >
                      {SCHOOL_IDENTITY.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292929]">
                      {lang === 'hi' ? 'ईमेल' : 'Official Email'}
                    </p>
                    <p className="mt-0.5 break-all">{SCHOOL_IDENTITY.emailPlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#176B45] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#292929]">
                      {lang === 'hi' ? 'कार्यालय समय' : 'Office Hours'}
                    </p>
                    <p className="mt-0.5">{t(SCHOOL_IDENTITY.officeHours)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-white">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.campusCourtyard}
                alt={lang === 'hi' ? 'विद्यालय परिसर दृश्य' : 'Vidya Vihar Inter College campus'}
                className="w-full h-56"
              />
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="bg-white rounded-2xl border border-[#E6DEC8] p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-[#8B1E2D]">
                  {lang === 'hi' ? 'कार्यालय को संदेश भेजें' : 'Send a Message'}
                </h2>
                <p className="text-sm text-[#292929]/75 mt-1">
                  {lang === 'hi'
                    ? 'प्रवेश, अभिलेख, टीसी अथवा अन्य सामान्य जानकारी हेतु संदेश लिखें।'
                    : 'Write to the school administration regarding admissions, records, or campus visits.'}
                </p>

                {sent ? (
                  <div className="mt-6 p-6 rounded-xl bg-[#FFF9E9] border border-[#176B45] space-y-3">
                    <div className="flex items-center gap-2 text-[#176B45] font-heading font-bold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>
                        {lang === 'hi' ? 'आपका संदेश दर्ज कर लिया गया है' : 'Message Recorded'}
                      </span>
                    </div>
                    <p className="text-sm text-[#292929]/85">
                      {lang === 'hi'
                        ? `धन्यवाद, ${name}। शीघ्र उत्तर हेतु कृपया विद्यालय कार्य समय में कार्यालय में संपर्क करें।`
                        : `Thank you, ${name}. Your note has been recorded. For urgent matters, please visit the college office during working hours.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhoneOrEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="px-4 py-2 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold cursor-pointer"
                    >
                      {lang === 'hi' ? 'नया संदेश लिखें' : 'Send Another Message'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    {error && (
                      <div className="p-3 rounded-lg bg-[#FFF9E9] border border-[#8B1E2D] text-xs sm:text-sm text-[#8B1E2D] flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contactName"
                          className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                        >
                          {lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                        </label>
                        <input
                          id="contactName"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9E9]/50 border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contactChannel"
                          className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                        >
                          {lang === 'hi' ? 'मोबाइल नंबर या ईमेल *' : 'Phone or Email *'}
                        </label>
                        <input
                          id="contactChannel"
                          type="text"
                          value={phoneOrEmail}
                          onChange={(e) => setPhoneOrEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9E9]/50 border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contactSubject"
                        className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                      >
                        {lang === 'hi' ? 'विषय' : 'Subject'}
                      </label>
                      <input
                        id="contactSubject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9E9]/50 border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contactMessage"
                        className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                      >
                        {lang === 'hi' ? 'संदेश *' : 'Message *'}
                      </label>
                      <textarea
                        id="contactMessage"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9E9]/50 border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg bg-[#8B1E2D] text-white font-bold text-sm sm:text-base hover:bg-[#6D1521] transition-colors cursor-pointer"
                    >
                      {lang === 'hi' ? 'संदेश भेजें' : 'Submit Message'}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
