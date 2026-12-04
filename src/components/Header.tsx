import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, Bell } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SCHOOL_ASSETS, SCHOOL_IDENTITY } from '../data/schoolData';

export const Header: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const primaryLinks = [
    { to: '/', label: { en: 'Home', hi: 'मुख्य पृष्ठ' } },
    { to: '/about', label: { en: 'About Us', hi: 'परिचय' } },
    { to: '/academics', label: { en: 'Academics', hi: 'शिक्षण' } },
    { to: '/faculty', label: { en: 'Faculty', hi: 'शिक्षकगण' } },
    { to: '/facilities', label: { en: 'Facilities', hi: 'सुविधाएं' } },
    { to: '/gallery', label: { en: 'Gallery', hi: 'गैलरी' } },
    { to: '/achievements', label: { en: 'Achievements', hi: 'उपलब्धियां' } },
    { to: '/notices', label: { en: 'Events & Notices', hi: 'सूचनाएं' } },
    { to: '/contact', label: { en: 'Contact Us', hi: 'संपर्क' } },
  ];

  const compactDesktopLinks = [
    { to: '/', label: { en: 'Home', hi: 'मुख्य पृष्ठ' } },
    { to: '/about', label: { en: 'About Us', hi: 'परिचय' } },
    { to: '/academics', label: { en: 'Academics', hi: 'शिक्षण' } },
    { to: '/gallery', label: { en: 'Gallery', hi: 'गैलरी' } },
    { to: '/notices', label: { en: 'Notices', hi: 'सूचनाएं' } },
  ];

  const moreDropdownLinks = [
    { to: '/principal-message', label: { en: "Principal's Message", hi: 'प्रधानाचार्य संदेश' } },
    { to: '/faculty', label: { en: 'Faculty & Staff', hi: 'शिक्षक एवं कर्मचारी' } },
    { to: '/facilities', label: { en: 'Campus Facilities', hi: 'विद्यालय सुविधाएं' } },
    { to: '/achievements', label: { en: 'Achievements', hi: 'उपलब्धियां' } },
    { to: '/contact', label: { en: 'Contact Us', hi: 'संपर्क सूत्र' } },
  ];

  const allMobileLinks = [
    { to: '/', label: { en: 'Home', hi: 'मुख्य पृष्ठ' } },
    { to: '/about', label: { en: 'About Us', hi: 'विद्यालय परिचय' } },
    { to: '/principal-message', label: { en: "Principal's Message", hi: 'प्रधानाचार्य संदेश' } },
    { to: '/academics', label: { en: 'Academics', hi: 'शैक्षणिक व्यवस्था' } },
    { to: '/faculty', label: { en: 'Faculty', hi: 'शिक्षकगण' } },
    { to: '/facilities', label: { en: 'Facilities', hi: 'परिसर सुविधाएं' } },
    { to: '/gallery', label: { en: 'Gallery', hi: 'फोटो गैलरी' } },
    { to: '/achievements', label: { en: 'Achievements', hi: 'उपलब्धियां' } },
    { to: '/notices', label: { en: 'Events & Notices', hi: 'कार्यक्रम एवं सूचनाएं' } },
    { to: '/admissions', label: { en: 'Admissions', hi: 'प्रवेश जानकारी' } },
    { to: '/contact', label: { en: 'Contact Us', hi: 'संपर्क करें' } },
  ];

  return (
    <>
      {/* Top Announcement Bar (scrolls naturally so sticky header remains compact on mobile) */}
      <div className="bg-[#8B1E2D] text-white text-xs sm:text-sm border-b border-[#F4C542]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Bell className="w-3.5 h-3.5 text-[#F4C542] shrink-0" aria-hidden="true" />
            <p className="truncate font-medium">
              {lang === 'hi'
                ? 'प्रवेश सूचना: कक्षा 8, 9 एवं 11 हेतु प्रवेश पूछताछ एवं आवेदन कार्यालय में प्रारंभ।'
                : 'Admission Notice: Enquiries & registrations open for Classes 8, 9 & 11 at the College Office.'}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0 text-xs">
            <Link
              to="/notices"
              className="text-[#F4C542] hover:underline font-semibold whitespace-nowrap"
            >
              {lang === 'hi' ? 'सभी सूचनाएं देखें' : 'View Notices'}
            </Link>
            <span className="hidden sm:inline text-white/40" aria-hidden="true">
              |
            </span>
            <a
              href={SCHOOL_IDENTITY.phoneHref}
              className="hidden sm:inline text-white/90 hover:text-[#F4C542] transition-colors whitespace-nowrap tabular-nums font-semibold"
            >
              {SCHOOL_IDENTITY.phone}
            </a>
            <span className="hidden md:inline text-white/40" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline text-white/85 whitespace-nowrap">
              {lang === 'hi' ? 'सलारपुर / रसूलगढ़, वाराणसी' : 'Salarpur / Rasoolgarh, Varanasi'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6DEC8] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16 sm:h-[72px]">
            {/* Brand: Actual Logo + Bilingual Name */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E2D] rounded-lg"
            >
              <img
                src={SCHOOL_ASSETS.logo}
                alt="Vidya Vihar Inter College Logo"
                referrerPolicy="no-referrer"
                className="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full bg-white p-0.5 border border-[#F4C542] shrink-0"
              />
              <div className="leading-tight">
                <span className="block font-heading font-bold text-sm sm:text-base text-[#8B1E2D] group-hover:text-[#6D1521] transition-colors whitespace-nowrap">
                  {SCHOOL_IDENTITY.name.en}
                </span>
                <span className="block font-hindi font-semibold text-xs sm:text-[13px] text-[#176B45] whitespace-nowrap">
                  {SCHOOL_IDENTITY.name.hi}
                </span>
              </div>
            </Link>

            {/* Full Desktop Navigation (2xl/xl screens) */}
            <nav
              aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Main Navigation'}
              className="hidden xl:flex items-center gap-1"
            >
              {primaryLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#8B1E2D] bg-[#FFF9E9] underline decoration-[#F4C542] decoration-2 underline-offset-4'
                        : 'text-[#292929] hover:text-[#8B1E2D] hover:bg-[#FFF9E9]/70'
                    }`
                  }
                >
                  {item.label[lang]}
                </NavLink>
              ))}
            </nav>

            {/* Medium Desktop Navigation (lg to xl) */}
            <nav
              aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Main Navigation'}
              className="hidden lg:flex xl:hidden items-center gap-1"
            >
              {compactDesktopLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#8B1E2D] bg-[#FFF9E9] underline decoration-[#F4C542] decoration-2 underline-offset-4'
                        : 'text-[#292929] hover:text-[#8B1E2D] hover:bg-[#FFF9E9]/70'
                    }`
                  }
                >
                  {item.label[lang]}
                </NavLink>
              ))}

              <div className="relative" ref={moreRef}>
                <button
                  type="button"
                  onClick={() => setMoreOpen((v) => !v)}
                  aria-expanded={moreOpen}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-sm font-semibold text-[#292929] hover:text-[#8B1E2D] rounded-md cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'hi' ? 'अन्य पृष्ठ' : 'More'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
                </button>

                {moreOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-[#E6DEC8] shadow-lg py-2 z-50">
                    {moreDropdownLinks.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm font-medium transition-colors ${
                            isActive
                              ? 'text-[#8B1E2D] bg-[#FFF9E9] font-semibold'
                              : 'text-[#292929] hover:bg-[#FFF9E9] hover:text-[#8B1E2D]'
                          }`
                        }
                      >
                        {item.label[lang]}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Right Controls: Language Switcher + Admissions CTA + Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {/* Language Switcher */}
              <div
                className="inline-flex items-center bg-[#FFF9E9] border border-[#E6DEC8] rounded-lg p-0.5"
                role="group"
                aria-label="Language Switcher"
              >
                <Globe className="w-3.5 h-3.5 text-[#176B45] ml-1.5 mr-1 hidden sm:block" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === 'en'
                      ? 'bg-[#8B1E2D] text-white'
                      : 'text-[#292929] hover:text-[#8B1E2D]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('hi')}
                  className={`px-2 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === 'hi'
                      ? 'bg-[#8B1E2D] text-white'
                      : 'text-[#292929] hover:text-[#8B1E2D]'
                  }`}
                >
                  हिं
                </button>
              </div>

              {/* Primary CTA */}
              <Link
                to="/admissions"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#F4C542] text-[#292929] hover:bg-[#D9A923] transition-colors shadow-xs whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'प्रवेश' : 'Admissions'}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-label={lang === 'hi' ? 'मेनू खोलें' : 'Toggle navigation menu'}
                className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6DEC8] text-[#292929] hover:bg-[#FFF9E9] cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#E6DEC8] bg-white max-h-[80vh] overflow-y-auto">
            <nav
              aria-label={lang === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile Navigation'}
              className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            >
              {allMobileLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#8B1E2D] text-white'
                        : 'text-[#292929] hover:bg-[#FFF9E9] hover:text-[#8B1E2D]'
                    }`
                  }
                >
                  {item.label[lang]}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
