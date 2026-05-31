"use client";
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { t, type Lang } from "./translations";

type Tr = typeof t.sk;

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: Tr;
}

const Ctx = createContext<LangCtx>({ lang: "sk", setLang: () => {}, tr: t.sk });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("sk");

  useEffect(() => {
    const saved = localStorage.getItem("victoria-lang") as Lang | null;
    if (saved && (saved === "sk" || saved === "en" || saved === "fr")) setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("victoria-lang", l);
  };

  return <Ctx.Provider value={{ lang, setLang, tr: t[lang] as Tr }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
