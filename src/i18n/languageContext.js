import { createContext, useContext } from "react";
import translations from "./translations";

export const LANGUAGES = ["en", "fr"];
export const DEFAULT_LANGUAGE = "fr";
export const LANGUAGE_STORAGE_KEY = "portfolio-language";

// construit la valeur exposée aux composants pour une langue donnée
export const createLanguageValue = (language, setLanguage = () => {}) => ({
  language,
  setLanguage,
  // textes de l'interface
  t: translations[language],
  // champs des données : { fr, en } ou texte identique dans les deux langues
  tr: (value) => value?.[language] ?? value,
});

export const LanguageContext = createContext(
  createLanguageValue(DEFAULT_LANGUAGE),
);

export const useLanguage = () => useContext(LanguageContext);
