import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BilingualText, PhotoAsset } from '../data/schoolData';

interface SafeSchoolImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectFit?: 'cover' | 'contain';
}

export const SafeSchoolImage: React.FC<SafeSchoolImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  objectFit = 'cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F5EEDB] text-[#8B1E2D] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-8 h-8 mb-2 opacity-70" />
        <span className="text-sm font-medium text-[#292929]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`${objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  durationMs = 900,
}) => {
  const [value, setValue] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const start = performance.now();
          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

interface PageBannerProps {
  kicker: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  breadcrumbCurrent: BilingualText;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  kicker,
  title,
  subtitle,
  breadcrumbCurrent,
}) => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative bg-[#8B1E2D] text-white overflow-hidden border-b-4 border-[#F4C542]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label={lang === 'hi' ? 'ब्रेडक्रंब' : 'Breadcrumb'}
          className="flex items-center gap-2 text-xs sm:text-sm text-[#FFF9E9]/80 mb-4"
        >
          <Link to="/" className="hover:text-[#F4C542] transition-colors">
            {lang === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#F4C542] font-medium">{t(breadcrumbCurrent)}</span>
        </nav>

        <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F4C542] mb-2">
          {t(kicker)}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
          {t(title)}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#FFF9E9]/90 max-w-2xl leading-relaxed">
          {t(subtitle)}
        </p>
      </div>
    </section>
  );
};

interface LightboxModalProps {
  photos: PhotoAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const { t, lang } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {currentPhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={t(currentPhoto.title)}
          onClick={onClose}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1F1F1F] rounded-xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0 pr-4">
                <h3 className="text-sm sm:text-base font-semibold truncate">
                  {t(currentPhoto.title)}
                </h3>
                <p className="text-xs text-white/65 tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'hi' ? 'बंद करें' : 'Close viewer'}
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh] min-h-[300px]">
              <img
                src={currentPhoto.src}
                alt={t(currentPhoto.title)}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label={lang === 'hi' ? 'पिछली तस्वीर' : 'Previous photo'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-[#8B1E2D] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                    aria-label={lang === 'hi' ? 'अगली तस्वीर' : 'Next photo'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-[#8B1E2D] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 sm:px-6 py-4 bg-[#292929] text-white/90 text-sm leading-relaxed">
              {t(currentPhoto.caption)}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
