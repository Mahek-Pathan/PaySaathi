import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "../i18n/translations.js";
const LanguageContext = createContext(null);
const supported = ["en", "hi", "mr"];
export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem("paysaathi.language");
    return supported.includes(saved) ? saved : "en";
  });
  const setLanguage = useCallback((nextLanguage) => {
    if (!supported.includes(nextLanguage)) return;
    setLanguageState(nextLanguage);
    localStorage.setItem("paysaathi.language", nextLanguage);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
  }, [language]);
  const value = useMemo(() => ({ language, setLanguage, t: (key, values) => translate(language, key, values) }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider.");
  return context;
}
