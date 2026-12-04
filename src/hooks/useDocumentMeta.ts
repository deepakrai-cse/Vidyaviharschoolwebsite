import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface DocumentMetaOptions {
  title: { en: string; hi: string };
  description: { en: string; hi: string };
}

export function useDocumentMeta({ title, description }: DocumentMetaOptions) {
  const { lang } = useLanguage();

  useEffect(() => {
    const suffix =
      lang === 'hi'
        ? 'विद्या विहार इण्टर कॉलेज, वाराणसी'
        : 'Vidya Vihar Inter College, Varanasi';

    document.title = `${title[lang]} | ${suffix}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description[lang]);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `${title[lang]} | ${suffix}`);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description[lang]);
    }
  }, [lang, title, description]);
}
