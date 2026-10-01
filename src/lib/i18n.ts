import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';

const savedLang = (localStorage.getItem('safeclick-lang') as 'en' | 'hi') || 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
  },
  lng: savedLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  defaultVariables: {
      count: 0,
      title: '',
      group: '',
      rating: 0,
    },
  },
});

export type Language = 'en' | 'hi';

export default i18n;
