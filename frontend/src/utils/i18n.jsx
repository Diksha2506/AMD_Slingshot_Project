import { useState, createContext, useContext } from 'react';

const translations = {
  en: {
    welcome: "Welcome back",
    snapFood: "Snap Food",
    search: "Search",
    streak: "5 Day Streak",
    nudges: "Nudges",
    home: "Home",
    plan: "Plan",
    health: "Health",
    give: "Give",
    log: "Log"
  },
  hi: {
    welcome: "वापस स्वागत है",
    snapFood: "खाना स्नैप करें",
    search: "खोजें",
    streak: "5 दिन का स्ट्रिक",
    nudges: "सुझाव",
    home: "होम",
    plan: "योजना",
    health: "स्वास्थ्य",
    give: "दान करें",
    log: "लॉग"
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  
  const t = (key) => translations[lang][key] || key;
  
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => useContext(LanguageContext);
