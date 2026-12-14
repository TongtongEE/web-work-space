"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CONTACT_URL, DECK_PAGE } from "@/lib/links";
import { useLang } from "@/lib/i18n";
import { localizeHref } from "@/lib/lang";
import { useNotice } from "@/lib/notice";

/** 우측 내부 라우팅 메뉴 (href 는 한국어 기준 — 영어 페이지에서는 /en 이 붙는다) */
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Portfolio", href: "/portfolio" },
] as const;

/** 글래스모피즘 배경 (네비 바 · 모바일 드로어 공용) */
const GLASS =
  "bg-[#282828]/50 shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-md backdrop-contrast-120 backdrop-saturate-500 border-[image:linear-gradient(to_right,rgba(255,255,255,1),rgba(255,255,255,0.2),rgba(255,255,255,0.1))_1]";

/**
 * 상단 고정 네비게이션 바
 * - 데스크톱(md↑): 로고 + Home·Product·Portfolio·Product Deck·Contact·KO/EN 한 줄
 * - 모바일(md↓): 로고 + 햄버거 → 탭 시 드로어 펼침
 */
export default function Navbar() {
  const { lang, toggle } = useLang();
  const { visible: noticeVisible, height: noticeHeight } = useNotice();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  /** 현재 언어의 홈 · 메뉴 경로 (영어면 /en , /en/product …) */
  const homeHref = localizeHref("/", lang);
  const navLinks = NAV_LINKS.map((link) => ({
    label: link.label,
    href: localizeHref(link.href, lang),
  }));

  /** 메뉴 클릭: 이미 해당 페이지면 라우팅 대신 최상단으로 스크롤 (다른 페이지면 기본 이동) */
  const handleNavClick =
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (pathname !== href) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

  // 새로고침 시 브라우저의 스크롤 위치 복원을 끄고 항상 최상단(hero)에서 시작.
  // 단, 주소에 #앵커가 있으면(예: /product#ai — 공지 배너 링크) 해당 섹션으로 가야 하므로
  // 최상단 이동을 건너뛰고 대상 요소로 맞춰준다. (scroll-mt 값이 반영되어 네비에 안 가림)
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const hash = window.location.hash.slice(1);
    if (hash) {
      document.getElementById(hash)?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, []);

  const langToggle = (
    <button
      type="button"
      onClick={toggle}
      aria-label="언어 전환 (한국어/영어)"
      className="flex items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 text-sm"
    >
      <span
        className={`transition-colors duration-300 ${
          lang === "KO"
            ? "font-semibold text-green-400"
            : "hover:text-brand text-white/40"
        }`}
      >
        KO
      </span>
      <span className="text-white/25">|</span>
      <span
        className={`transition-colors duration-300 ${
          lang === "EN"
            ? "font-semibold text-green-400"
            : "hover:text-brand text-white/40"
        }`}
      >
        EN
      </span>
    </button>
  );

  return (
    // 공지 배너가 켜져 있으면 배너 높이만큼 아래로 내려온다 (배너는 sticky, 네비는 fixed)
    <header
      style={{ top: (noticeVisible ? noticeHeight : 0) + 24 }}
      className="fixed left-1/2 z-50 w-[1487px] max-w-[calc(100vw-2rem)] -translate-x-1/2 transition-[top] duration-300"
    >
      <nav
        className={`flex h-[68px] items-center justify-between rounded-2xl px-6 md:h-[78px] md:px-8 lg:px-14 xl:px-20 ${GLASS}`}
      >
        {/* 로고 → 메인 홈(hero). 클릭 시 전체 새로고침으로 항상 최상단에서 시작
            (⌘/Ctrl/새 탭 클릭 등은 기본 동작 유지) */}
        <Link
          href={homeHref}
          aria-label="POST ME 홈으로 이동 (새로고침)"
          className="shrink-0 transition-opacity hover:opacity-80"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            window.location.assign(homeHref);
          }}
        >
          <Image
            src="/postme-logo.svg"
            alt="POST ME"
            width={130}
            height={32}
            priority
            className="h-6 w-auto lg:h-7"
          />
        </Link>

        {/* 데스크톱 메뉴 (md↑) */}
        {/* 태블릿 폭(md~lg)은 Product Deck 이 추가되어 좁으므로 간격·pill 여백·글자(14px)·로고를 줄인다 */}
        <div className="hidden items-center gap-2.5 md:flex lg:gap-7 max-lg:[&>a]:text-[14px]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick(link.href)}
              className="body-sm font-medium text-white/85 transition-colors duration-300 hover:text-brand"
            >
              {link.label}
            </Link>
          ))}

          {/* Product Deck — Contact 와 같은 pill, 색만 화이트. 클릭 시 제품소개서 다운로드 페이지로 이동 */}
          <Link
            href={localizeHref(DECK_PAGE, lang)}
            className="body-sm whitespace-nowrap rounded-full border border-white bg-transparent px-3 py-1 lg:px-4 text-white transition-colors duration-300 hover:bg-white hover:text-ink"
          >
            Product Deck
          </Link>

          {/* Contact — 강조 pill, 외부 문의 페이지(cineticmotion.com) 새 탭 연결
              · lg:-ml-4 = Product Deck 과의 간격만 좁힘 (메뉴 간격 28px → 12px). 숫자를 키우면 더 붙는다 */}
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="body-sm rounded-full border border-brand bg-transparent px-3 py-1 lg:px-4 lg:-ml-4 text-white transition-colors duration-300 hover:bg-brand hover:text-ink"
          >
            Contact
          </a>

          {langToggle}
        </div>

        {/* 모바일 햄버거 (md↓) */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-current transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* 모바일 드로어 (md↓) */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? "mt-2 max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className={`flex flex-col gap-1 rounded-2xl p-4 ${GLASS}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setOpen(false);
                handleNavClick(link.href)(e);
              }}
              className="rounded-xl px-4 py-3 font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-brand"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href={localizeHref(DECK_PAGE, lang)}
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl border border-white px-4 py-3 text-center font-medium text-white transition-colors hover:bg-white hover:text-ink"
          >
            Product Deck
          </Link>

          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl border border-brand px-4 py-3 text-center font-medium text-white transition-colors hover:bg-brand hover:text-ink"
          >
            Contact
          </a>

          <div className="mt-2 flex justify-center">{langToggle}</div>
        </div>
      </div>
    </header>
  );
}
