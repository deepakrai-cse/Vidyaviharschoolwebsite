import React, { useState } from 'react';
import { CheckCircle2, FileText, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';
import { PageBanner, Reveal, SafeSchoolImage } from '../components/SchoolPrimitives';

interface FormState {
  studentName: string;
  guardianName: string;
  phone: string;
  targetClass: string;
  previousSchool: string;
  notes: string;
}

export const AdmissionsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState<FormState>({
    studentName: '',
    guardianName: '',
    phone: '',
    targetClass: 'Class 9',
    previousSchool: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useDocumentMeta({
    title: { en: 'Admissions & Enquiry', hi: 'प्रवेश जानकारी एवं पूछताछ' },
    description: {
      en: 'Apply or enquire for admissions at Vidya Vihar Inter College, Salharpur, Rasoolabad, Varanasi – 221007.',
      hi: 'विद्या विहार इण्टर कॉलेज, सलारपुर, रसूलगढ़, वाराणसी में प्रवेश प्रक्रिया एवं ऑनलाइन पूछताछ फॉर्म।',
    },
  });

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName =
        lang === 'hi' ? 'कृपया विद्यार्थी का पूरा नाम दर्ज करें।' : 'Please enter student full name.';
    }
    if (form.guardianName.trim().length < 2) {
      nextErrors.guardianName =
        lang === 'hi'
          ? 'कृपया अभिभावक का नाम दर्ज करें।'
          : 'Please enter parent or guardian name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone =
        lang === 'hi'
          ? 'कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = `VVIC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const requiredDocs = [
    {
      en: 'Transfer Certificate (T.C.) from previous recognized school',
      hi: 'पूर्व मान्यता प्राप्त विद्यालय से स्थानांतरण प्रमाणपत्र (T.C.)',
    },
    {
      en: 'Previous class marksheet / progress report',
      hi: 'पिछली कक्षा की अंकतालिका / प्रगति पत्र',
    },
    {
      en: 'Aadhaar Card copy of Student & Parent/Guardian',
      hi: 'विद्यार्थी एवं अभिभावक के आधार कार्ड की छायाप्रति',
    },
    {
      en: 'Recent passport-size colour photographs',
      hi: 'नवीनतम पासपोर्ट आकार के रंगीन छायाचित्र',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker={{ en: 'Admission Information', hi: 'प्रवेश सूचना' }}
        title={{ en: 'Admissions & Online Enquiry', hi: 'प्रवेश प्रक्रिया एवं ऑनलाइन पूछताछ' }}
        subtitle={{
          en: 'Admission enquiries and registration information for Classes 8, 9, 11 and other applicable grades.',
          hi: 'कक्षा 8, 9, 11 एवं अन्य कक्षाओं में प्रवेश हेतु पंजीकरण व पूछताछ जानकारी।',
        }}
        breadcrumbCurrent={{ en: 'Admissions', hi: 'प्रवेश' }}
      />

      <section className="py-14 bg-white border-b border-[#E6DEC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Real Gate Admission Banner Photo & Documents */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#FFF9E9]">
              <SafeSchoolImage
                src={SCHOOL_ASSETS.entranceGate}
                alt={
                  lang === 'hi'
                    ? 'विद्यालय प्रवेश द्वार पर प्रवेश सूचना पट्ट'
                    : 'Admission notice displayed on Vidya Vihar Inter College main gate'
                }
                className="w-full h-72"
              />
              <div className="p-4 text-xs sm:text-sm text-[#292929]/85 border-t border-[#E6DEC8] leading-relaxed">
                {lang === 'hi'
                  ? 'मुख्य प्रवेश द्वार पर प्रदर्शित "प्रवेश प्रारम्भ" सूचना — आवेदन पत्र विद्यालय कार्यालय में कार्य दिवसों में प्राप्त व जमा किए जा सकते हैं।'
                  : 'Main entrance gate displaying official admission announcement — prospectuses and forms are issued at the college office.'}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF9E9] border border-[#E6DEC8] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8B1E2D]">
                <FileText className="w-4 h-4" />
                <span>{lang === 'hi' ? 'आवश्यक दस्तावेज' : 'Required Documents Checklist'}</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#292929]/90">
                {requiredDocs.map((doc) => (
                  <li key={doc.en} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#176B45] shrink-0 mt-0.5" />
                    <span>{t(doc)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#292929]/70 pt-2 border-t border-[#E6DEC8]">
                {lang === 'hi'
                  ? 'नोट: शुल्क विवरण एवं प्रवेश तिथि की आधिकारिक पुष्टि कार्यालय समय में की जाती है।'
                  : 'Note: Exact fee schedule and admission dates are confirmed at the school administrative office.'}
              </p>
            </div>
          </div>

          {/* Right: Interactive Admission Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="bg-[#FFF9E9] rounded-2xl border border-[#E6DEC8] p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-[#8B1E2D]">
                  {lang === 'hi' ? 'प्रवेश पूछताछ फॉर्म' : 'Admission Enquiry Form'}
                </h2>
                <p className="text-sm text-[#292929]/80 mt-1.5">
                  {lang === 'hi'
                    ? 'नीचे विवरण भरें। हमारा कार्यालय आपसे संपर्क करने एवं प्रवेश प्रक्रिया समझाने के लिए मार्गदर्शन प्रदान करेगा।'
                    : 'Fill in the details below to record an admission enquiry for Vidya Vihar Inter College.'}
                </p>

                {submittedRef ? (
                  <div className="mt-6 bg-white rounded-xl border border-[#176B45] p-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-[#176B45]">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <h3 className="font-heading font-bold text-lg">
                        {lang === 'hi'
                          ? 'प्रवेश पूछताछ सफलतापूर्वक दर्ज हुई'
                          : 'Admission Enquiry Recorded'}
                      </h3>
                    </div>
                    <p className="text-sm text-[#292929]/85 leading-relaxed">
                      {lang === 'hi'
                        ? `धन्यवाद, ${form.guardianName}। विद्यार्थी ${form.studentName} (${form.targetClass}) हेतु आपका विवरण तैयार है। कृपया विद्यालय कार्यालय (${t(SCHOOL_IDENTITY.address)}) में पधारते समय यह संदर्भ संख्या प्रस्तुत करें।`
                        : `Thank you, ${form.guardianName}. Your enquiry for ${form.studentName} (${form.targetClass}) has been logged. Please mention this reference code when visiting the college office at Salharpur, Rasoolabad, Varanasi.`}
                    </p>
                    <div className="p-3.5 rounded-lg bg-[#FFF9E9] border border-[#E6DEC8] flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#292929]">
                        {lang === 'hi' ? 'संदर्भ संख्या:' : 'Reference Code:'}
                      </span>
                      <span className="font-heading font-bold text-[#8B1E2D] tabular-nums">
                        {submittedRef}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({
                          studentName: '',
                          guardianName: '',
                          phone: '',
                          targetClass: 'Class 9',
                          previousSchool: '',
                          notes: '',
                        });
                      }}
                      className="px-4 py-2 rounded-lg bg-[#8B1E2D] text-white text-sm font-semibold hover:bg-[#6D1521] cursor-pointer"
                    >
                      {lang === 'hi' ? 'नई पूछताछ दर्ज करें' : 'Submit Another Enquiry'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="studentName"
                          className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                        >
                          {lang === 'hi' ? 'विद्यार्थी का पूरा नाम *' : 'Student Full Name *'}
                        </label>
                        <input
                          id="studentName"
                          type="text"
                          value={form.studentName}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, studentName: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                          placeholder={lang === 'hi' ? 'उदा. आलोक कुमार' : 'e.g. Alok Kumar'}
                        />
                        {errors.studentName && (
                          <p className="mt-1 text-xs text-[#8B1E2D] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.studentName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="guardianName"
                          className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                        >
                          {lang === 'hi' ? 'अभिभावक का नाम *' : 'Parent / Guardian Name *'}
                        </label>
                        <input
                          id="guardianName"
                          type="text"
                          value={form.guardianName}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, guardianName: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                          placeholder={lang === 'hi' ? 'पिता / माता का नाम' : 'Parent / Guardian'}
                        />
                        {errors.guardianName && (
                          <p className="mt-1 text-xs text-[#8B1E2D] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.guardianName}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                        >
                          {lang === 'hi' ? 'मोबाइल नंबर (10 अंक) *' : 'Mobile Number (10 digits) *'}
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D] tabular-nums"
                          placeholder="98XXXXXXXX"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-[#8B1E2D] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="targetClass"
                          className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                        >
                          {lang === 'hi' ? 'प्रवेश हेतु कक्षा' : 'Admission Seeking for Class'}
                        </label>
                        <select
                          id="targetClass"
                          value={form.targetClass}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, targetClass: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                        >
                          <option value="Class 6">Class 6 / कक्षा 6</option>
                          <option value="Class 7">Class 7 / कक्षा 7</option>
                          <option value="Class 8">Class 8 / कक्षा 8</option>
                          <option value="Class 9">Class 9 / कक्षा 9</option>
                          <option value="Class 11">Class 11 / कक्षा 11</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="previousSchool"
                        className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                      >
                        {lang === 'hi' ? 'पिछला विद्यालय (यदि लागू हो)' : 'Previous School Name (Optional)'}
                      </label>
                      <input
                        id="previousSchool"
                        type="text"
                        value={form.previousSchool}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, previousSchool: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                        placeholder={
                          lang === 'hi'
                            ? 'पूर्व विद्यालय का नाम एवं स्थान'
                            : 'Name and town of previous school'
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="notes"
                        className="block text-xs sm:text-sm font-semibold text-[#292929] mb-1.5"
                      >
                        {lang === 'hi' ? 'अतिरिक्त प्रश्न या संदेश' : 'Additional Questions / Notes'}
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6DEC8] rounded-lg focus:outline-2 focus:outline-[#8B1E2D]"
                        placeholder={
                          lang === 'hi'
                            ? 'विषय वर्ग, दस्तावेज अथवा समय संबंधी कोई प्रश्न...'
                            : 'Any question regarding stream, subjects, or office visit...'
                        }
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#8B1E2D] text-white font-bold text-sm sm:text-base hover:bg-[#6D1521] transition-colors cursor-pointer"
                    >
                      {lang === 'hi' ? 'प्रवेश पूछताछ जमा करें' : 'Submit Admission Enquiry'}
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
