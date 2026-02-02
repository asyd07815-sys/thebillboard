import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

import en from "./locales/en.json"
import ar from "./locales/ar.json"
import es from "./locales/es.json"
import tr from "./locales/tr.json"
import ur from "./locales/ur.json"
import fr from "./locales/fr.json"
import de from "./locales/de.json"

export const RTL_LANGS = new Set(["ar", "ur"])

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      es: { translation: es },
      tr: { translation: tr },
      ur: { translation: ur },
      fr: { translation: fr },
      de: { translation: de }
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: { order: ["localStorage", "navigator"], caches: ["localStorage"] }
  })

export default i18n
