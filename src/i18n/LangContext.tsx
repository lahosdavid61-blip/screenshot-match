import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, langs, type Lang } from "./dict";
import { allowsPreference, rememberPreference } from "@/lib/consent";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (typeof dict)["sr"] }>({
  lang: "sr",
  setLang: () => {},
  t: dict.sr,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("sr");
  useEffect(() => {
    try {
      const s = allowsPreference("dot-lang") ? localStorage.getItem("dot-lang") as Lang | null : null;
      if (s && langs.includes(s)) setLangState(s);
    } catch { /* Storage unavailable; use the default language. */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "sr" ? "sr-Latn" : lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    rememberPreference("dot-lang", l);
  };
  return <Ctx.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
