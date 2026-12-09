import { createContext, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import { en } from './translations/en';
import { fr } from './translations/fr';
import type { Language } from '../types';
import { routeHref, useRouter } from '../router/RouterContext';

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof en;
} | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { language, currentPath } = useRouter();
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(lang: Language) {
    if (lang === language) return;
    const params = new URLSearchParams(window.location.search);
    params.delete('lang');
    const query = params.toString();
    window.location.assign(routeHref(currentPath + (query ? '?' + query : '') + window.location.hash, lang));
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: language === 'fr' ? fr : en }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
