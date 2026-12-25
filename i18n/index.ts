// locales/index.ts - Main i18n configuration
// ============================================================================
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { arTranslations } from "./locales/ar/index"; // You'd create similar structure for Arabic
import { enTranslations } from "./locales/en/index";

const resources = {
  en: {
    translation: enTranslations,
  },
  ar: {
    translation: arTranslations,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },

  // Enable namespace support if needed
  defaultNS: "translation",

  // Debug mode for development
  debug: __DEV__,
});

export default i18n;
