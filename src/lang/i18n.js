import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import vi from './locales/vi.json';
const user = JSON.parse(localStorage.getItem('user') || '{}');
const lng = user.language || 'en';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      vi: { translation: vi }
    },
    lng,
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;