import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { aldenUITranslations, registerAldenUITranslations } from '@alden-scientific/ui';
import en from './locales/en';

export const defaultNS = 'translations';
export const resources = {
  en: {
    ...en,
    ui: aldenUITranslations.en,
  },
} as const;

i18next.use(LanguageDetector).use(initReactI18next).init({
  fallbackLng: 'en',
  defaultNS,
  returnNull: false,
  resources,
});

registerAldenUITranslations(i18next);

export default i18next;
