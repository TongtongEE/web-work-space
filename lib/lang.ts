/* 언어 상수/타입 — 서버·클라이언트 공용 (일반 모듈: "use client" 아님).
   ※ 서버 컴포넌트가 "use client" 모듈에서 값을 import하면 실제 값이 아니라
     클라이언트 참조를 받으므로, 공용 값·순수 함수는 여기서 관리한다. */

export type Lang = "KO" | "EN";

/** 영어 페이지 URL 접두사 — 한국어는 접두사 없음( / , /product … ), 영어는 /en … */
export const EN_PREFIX = "/en";

/**
 * 사이트 내부 경로를 언어에 맞게 변환.
 * 예) ("/product#ai", "EN") → "/en/product#ai" · ("/", "EN") → "/en"
 * 외부 주소(https://…)나 # 앵커만 있는 값은 그대로 돌려준다.
 */
export function localizeHref(href: string, lang: Lang): string {
  if (lang !== "EN" || !href.startsWith("/")) return href;
  return href === "/" ? EN_PREFIX : `${EN_PREFIX}${href}`;
}

/** 현재 경로(pathname)에 대응하는 다른 언어의 경로. 예) ("/en/product", "KO") → "/product" */
export function switchLangPath(pathname: string, to: Lang): string {
  const base = pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/+$/, "") || "/";
  return localizeHref(base, to);
}

/**
 * 문구가 그려진 이미지의 영문판 경로 — 국문 파일명 뒤에 `_en` 을 붙인 규칙.
 * 예) /images/product/postme_ai.png → /images/product/postme_ai_en.png
 */
export function enImageSrc(src: string): string {
  return src.replace(/(\.[^./]+)$/, "_en$1");
}

/** 현재 언어에 맞는 이미지 경로 (EN 이면 _en 버전) */
export function langImageSrc(src: string, lang: Lang): string {
  return lang === "EN" ? enImageSrc(src) : src;
}
