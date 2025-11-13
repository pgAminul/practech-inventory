// src/context/LanguageContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';
const LanguageContext = createContext();
export const useLang = () => useContext(LanguageContext);
export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('pratech-lang') || 'en';
  });
  useEffect(() => {
    localStorage.setItem('pratech-lang', lang);
  }, [lang]);
  const t = (key) => translations[lang][key] || key;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};