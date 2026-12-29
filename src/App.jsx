import { createContext, useContext, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import CheckPage from "./pages/CheckPage.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import LearnPage from "./pages/LearnPage.jsx";
import { messages } from "./i18n.js";

export const LanguageContext = createContext(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageContext.Provider");
  return context;
}

export default function App() {
  const [language, setLanguage] = useState("en");
  const value = {
    language,
    setLanguage,
    t: (key) => messages[language][key] ?? messages.en[key] ?? key,
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = messages[language].pageTitle;
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      <BrowserRouter>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/check" replace />} />
            <Route path="/check" element={<CheckPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="*" element={<Navigate to="/check" replace />} />
          </Routes>
        </SiteLayout>
      </BrowserRouter>
    </LanguageContext.Provider>
  );
}
