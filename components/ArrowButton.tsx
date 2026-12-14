import LangLink from "@/components/LangLink";
import type { ReactNode } from "react";

/**
 * 화살표 pill 버튼 — 섹션 공용.
 * 호버 시 버튼이 살짝 커지고(scale) 글자·화살표가 우측으로 이동.
 * - tone: dark(기본, 검정) / brand(브랜드 그린) / outline(투명 채우기 + 화이트 스트로크)
 *         / outline-dark(흰색 70% 채우기 + 블랙 스트로크 + 그림자 — 밝은 배경용.
 *           채우기 투명도는 bg-white/70 의 숫자로 조절: 100 = 불투명, 0 = 완전 투명)
 * - external: 외부 링크(새 탭)
 * - download: 파일 내려받기 버튼 — 모양은 같고, 클릭 시 href 의 파일을 내려받는다
 * - 내부 경로("/product")는 한국어 기준으로 쓰면 영어 페이지에서 "/en/product" 로 연결된다 (LangLink)
 */
export default function ArrowButton({
  href,
  children,
  tone = "dark",
  external = false,
  download = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "brand" | "outline" | "outline-dark";
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  const toneCls =
    tone === "brand"
      ? "bg-brand text-ink hover:bg-brand/90 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
      : tone === "outline"
        ? "border border-white/80 text-white hover:bg-white/10"
        : tone === "outline-dark"
          ? "border border-ink/80 bg-white/0 text-ink hover:bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
          : "bg-ink text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]";

  const cls = `group inline-flex items-center gap-2.5 rounded-full ${toneCls} px-12 py-4 body-sm font-medium transition-transform duration-300 ease-out hover:scale-105 ${className}`;

  const content = (
    <>
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 ease-out group-hover:translate-x-2"
      >
        →
      </span>
    </>
  );

  // 파일 내려받기 — 언어별 경로 변환(/en)을 타면 안 되므로 일반 <a> 로 연결
  if (download) {
    return (
      <a href={href} download className={cls}>
        {content}
      </a>
    );
  }

  const externalProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <LangLink href={href} {...externalProps} className={cls}>
      {content}
    </LangLink>
  );
}

/**
 * 버튼 두 개(제품소개서 · 문의하기)를 모바일에서도 한 줄에 나란히 두기 위한 축소 클래스.
 * 모바일(md↓)에서만 좌우 여백과 글자 크기를 줄인다 — ArrowButton 의 className 으로 넘긴다.
 */
export const PAIR_BUTTON_CLS =
  "whitespace-nowrap max-md:px-5 max-md:text-[14px]";
