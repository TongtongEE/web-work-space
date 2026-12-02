"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import { switchLangPath, type Lang } from "@/lib/lang";

/* ============================================================
   다국어(KO/EN) — 전역 언어 값 + <T> 헬퍼
   ------------------------------------------------------------
   · 언어는 URL 로 결정된다: 한국어 = / , /product …  /  영어 = /en , /en/product …
     (검색엔진이 두 언어를 각각 색인할 수 있도록 URL 을 분리 — lib/seo.ts 의 hreflang 참고)
   · 각 언어의 루트 layout(app/(ko), app/(en))이 자기 언어를 LanguageProvider 에 넘긴다.
     → 빌드된 HTML 자체가 해당 언어로 만들어지고 <html lang> 도 정적으로 들어간다.
   · 언어 전환(KO|EN 버튼)은 같은 페이지의 다른 언어 URL 로 이동한다.
   · 서버 컴포넌트는 <T ko en /> 만 심으면 되고, 클라이언트 컴포넌트는
     useLang() 으로 문자열(alt/aria 등)을 직접 고른다.
   ============================================================ */

export type { Lang } from "@/lib/lang";

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({
  lang,
  children,
}: {
  /** 이 페이지의 언어 (루트 layout 이 지정) */
  lang: Lang;
  children: ReactNode;
}) {
  const setLang = useCallback(
    (l: Lang) => {
      if (l === lang) return;
      // 언어별 루트 layout 이 달라 어차피 전체 로드가 일어나므로 직접 이동한다.
      // 보던 섹션(#앵커)은 유지.
      const { pathname, hash } = window.location;
      window.location.assign(switchLangPath(pathname, l) + hash);
    },
    [lang],
  );
  const toggle = useCallback(
    () => setLang(lang === "KO" ? "EN" : "KO"),
    [lang, setLang],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggle }),
    [lang, setLang, toggle],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used within <LanguageProvider>");
  }
  return ctx;
}

/** 언어에 따라 ko/en 중 하나를 렌더. 서버 컴포넌트 안에서도 사용 가능(클라이언트 리프). */
export function T({ ko, en }: { ko: ReactNode; en: ReactNode }) {
  const { lang } = useLang();
  return <>{lang === "EN" ? en : ko}</>;
}
