import { useEffect, useState } from "react";
import { readPreference, savePreference } from "../preferences";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  createLanguageValue,
} from "./languageContext";

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    readPreference(LANGUAGE_STORAGE_KEY, LANGUAGES, DEFAULT_LANGUAGE),
  );
  const value = createLanguageValue(language, setLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = value.t.documentTitle;
    savePreference(LANGUAGE_STORAGE_KEY, language);
  }, [language, value.t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
