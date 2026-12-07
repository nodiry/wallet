import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DICT } from "./dict";
import { detectLang, saveLang, type Lang } from "./lang";

let current: Lang = detectLang();

export function tr(text: string, vars?: Record<string, string | number>): string {
  const out = current === "en" ? text : DICT[text]?.[current] ?? text;
  return vars ? out.replace(/\{(\w+)\}/g, (_: string, k: string) => String(vars[k] ?? "")) : out;
}

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: current,
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState(current);
  const setLang = (next: Lang) => {
    current = next;
    saveLang(next);
    setState(next);
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function useT() {
  useContext(LangContext);
  return tr;
}
