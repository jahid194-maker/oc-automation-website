"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import t, { Lang, Translations } from "./translations";
import LanguageSelector from "@/components/LanguageSelector";

interface LanguageCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: Translations;
}

const LanguageContext = createContext<LanguageCtx>({
  lang: "en",
  setLang: () => {},
  tr: t.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [selected, setSelected] = useState<boolean | null>(null); // null = not yet hydrated

  useEffect(() => {
    const saved = localStorage.getItem("oc-lang") as Lang | null;
    if (saved && t[saved]) {
      setLangState(saved);
      setSelected(true);
    } else {
      setSelected(false);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    setSelected(true);
    localStorage.setItem("oc-lang", l);
  };

  // Don't render anything until we know if a language was previously saved
  if (selected === null) return null;

  if (!selected) {
    return <LanguageSelector onSelect={setLang} />;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr: t[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
