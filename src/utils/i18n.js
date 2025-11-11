import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../locales/en/enTranslation.json";
import uz from "../locales/uz/uzTranslation.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      uz: { translation: uz },
    },
    lng: "en", // default til
    fallbackLng: "uz",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
