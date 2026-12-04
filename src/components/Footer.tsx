import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-[#292929] text-white border-t-4 border-[#8B1E2D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SCHOOL_ASSETS.logo}
                alt="Vidya Vihar Inter College Emblem"
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-contain rounded-full bg-white p-0.5 border-2 border-[#F4C542] shrink-0"
              />
              <div>
                <h2 className="font-heading font-bold text-base text-white">
                  {SCHOOL_IDENTITY.name.en}
                </h2>
                <p className="font-hindi text-sm text-[#F4C542] font-medium">
                  {SCHOOL_IDENTITY.name.hi}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              {t(SCHOOL_IDENTITY.tagline)}
            </p>
            <p className="text-sm font-hindi text-[#F4C542] font-medium">
              “{SCHOOL_IDENTITY.mottoSanskrit}” — {t(SCHOOL_IDENTITY.mottoMeaning)}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-[#F4C542] tracking-wide mb-4">
              {lang === 'hi' ? 'संस्थान' : 'Institution'}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'विद्यालय परिचय' : 'About Our School'}
                </Link>
              </li>
              <li>
                <Link to="/principal-message" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'प्रधानाचार्य का संदेश' : "Principal's Message"}
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'शैक्षणिक व्यवस्था' : 'Academics & Curriculum'}
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'शिक्षक एवं कर्मचारी' : 'Faculty & Staff'}
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'परिसर सुविधाएं' : 'Campus Facilities'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Campus & Admissions */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-[#F4C542] tracking-wide mb-4">
              {lang === 'hi' ? 'प्रवेश एवं गतिविधियां' : 'Campus & Admissions'}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/admissions" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'प्रवेश प्रक्रिया एवं फॉर्म' : 'Admissions & Enquiry'}
                </Link>
              </li>
              <li>
                <Link to="/notices" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'कार्यक्रम एवं सूचनाएं' : 'Events & Notices'}
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'छात्र उपलब्धियां' : 'Achievements & Activities'}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'फोटो गैलरी' : 'Photo Gallery'}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F4C542] transition-colors">
                  {lang === 'hi' ? 'संपर्क करें' : 'Contact Us'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Address & Office Details */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-[#F4C542] tracking-wide mb-4">
              {lang === 'hi' ? 'कार्यालय संपर्क' : 'Campus Contact'}
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4C542] shrink-0 mt-1" aria-hidden="true" />
                <span>{t(SCHOOL_IDENTITY.address)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F4C542] shrink-0" aria-hidden="true" />
                <a
                  href={SCHOOL_IDENTITY.phoneHref}
                  className="tabular-nums hover:text-[#F4C542] transition-colors"
                >
                  {SCHOOL_IDENTITY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F4C542] shrink-0" aria-hidden="true" />
                <span className="break-all">{SCHOOL_IDENTITY.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F4C542] shrink-0 mt-1" aria-hidden="true" />
                <span>{t(SCHOOL_IDENTITY.officeHours)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {t(SCHOOL_IDENTITY.name)} · Est. {SCHOOL_IDENTITY.establishedYear} · UDISE: {SCHOOL_IDENTITY.udiseCode} · Chiraigaon, Varanasi.{' '}
            {lang === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
          </p>
          <p className="text-white/65">
            {lang === 'hi'
              ? 'विद्या ददाति विनयम् · आज की शिक्षा, कल की सफलता'
              : 'Vidya Dadati Vinayam · Education Today, Success Tomorrow'}
          </p>
        </div>
      </div>
    </footer>
  );
};
