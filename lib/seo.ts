import type { Metadata } from "next";

import { localizeHref, type Lang } from "@/lib/lang";

/* ============================================================
   SEO 설정 — 메타데이터 · hreflang · JSON-LD 를 한 곳에서 관리
   ------------------------------------------------------------
   · 문구(title / description / keywords)는 아래 PAGE_SEO 만 고치면 됩니다.
   · 화면에 보이는 카피와는 무관 — <head> 메타 태그와 구조화 데이터에만 쓰입니다.
   · URL 구조: 한국어 = / , /product , /portfolio
               영어   = /en , /en/product , /en/portfolio
   ============================================================ */

export const SITE_URL = "https://www.postme.co.kr";
export const SITE_NAME = "POSTME";

/** 공유 미리보기(OG/Twitter) 이미지 — 1200x630 전용 이미지가 생기면 경로만 교체 */
const OG_IMAGE = {
  url: "/images/product/postme_kv_1.jpg",
  width: 1920,
  height: 956,
};

export type PageKey = "home" | "product" | "portfolio" | "deck";

/** 각 페이지의 한국어 기준 경로 */
export const PAGE_PATH: Record<PageKey, string> = {
  home: "/",
  product: "/product",
  portfolio: "/portfolio",
  deck: "/product-deck",
};

const KEYWORDS: Record<Lang, string[]> = {
  KO: [
    "포스트미",
    "POSTME",
    "로봇 포토부스",
    "로봇암 카메라 렌탈",
    "AI 포토부스",
    "팝업스토어 포토부스",
    "기업행사 포토부스 대여",
    "하이앵글 포토부스",
    "무인 포토부스 도입",
    "맞춤형 포토프레임",
    "Robotic Photo Booth",
    "AI Photo Booth Rental",
  ],
  EN: [
    "POSTME",
    "Robotic Photo Booth",
    "AI Photo Booth Rental",
    "GlamBot Photo Booth",
    "Pop-up Store Event Activation",
    "High-Angle Photo Booth",
    "Robot Arm Camera Rental",
    "Brand Event Photo Booth",
  ],
};

const PAGE_SEO: Record<
  PageKey,
  Record<Lang, { title: string; description: string }>
> = {
  home: {
    KO: {
      title:
        "포스트미 | 로봇 포토부스·AI 포토부스 렌탈 및 팝업스토어 이벤트",
      description:
        "포스트미는 로봇암 카메라와 AI 인물 트래킹으로 촬영하는 로봇 포토부스입니다. 팝업스토어 포토부스, 기업행사 포토부스 대여부터 무인 포토부스 도입, 맞춤형 포토프레임 제작까지 제공합니다.",
    },
    EN: {
      title:
        "POST-ME | Robotic & AI Photo Booth Rental for Pop-up Stores & Brand Events",
      description:
        "POST-ME is a robotic photo booth powered by a robot-arm camera and AI subject tracking. AI photo booth rental for pop-up stores, brand events and corporate activations, with custom photo frames and unmanned operation.",
    },
  },
  product: {
    KO: {
      title:
        "제품 소개 | 로봇암 카메라 렌탈·하이앵글 AI 포토부스 — 포스트미",
      description:
        "Kiosk 분리형·일체형과 커스텀 OEM 라인업, 최대 3m 하이앵글 포토부스 촬영, AI 피사체 오토 트래킹, AI 이미지 생성·보정, 맞춤형 포토프레임까지. 포스트미(POSTME) 로봇 포토부스의 제품 구성을 확인하세요.",
    },
    EN: {
      title:
        "Product | Robot-Arm Camera, High-Angle & AI Photo Booth — POSTME",
      description:
        "Explore the POSTME robotic photo booth lineup: split and all-in-one kiosks, custom OEM builds, GlamBot-style high-angle shots from up to 3m, AI subject auto-tracking, AI image generation and custom photo frames.",
    },
  },
  portfolio: {
    KO: {
      title:
        "포트폴리오 | 팝업스토어·기업행사 포토부스 도입 사례 — 포스트미",
      description:
        "글로벌 기업부터 공공·교육기관까지, 포스트미 로봇 포토부스와 함께한 고객사와 팝업스토어·기업행사 포토부스 운영 사례를 소개합니다.",
    },
    EN: {
      title:
        "Portfolio | Pop-up Store & Brand Event Activations — POSTME Robotic Photo Booth",
      description:
        "From global enterprises to public and educational institutions — see the clients and pop-up store event activations powered by the POSTME robotic and AI photo booth.",
    },
  },
  deck: {
    KO: {
      title: "제품소개서 다운로드 | 로봇 포토부스·AI 포토부스 — 포스트미",
      description:
        "포스트미 로봇 포토부스 제품소개서를 받아보세요. 간단한 정보를 입력하신 후 제품 구성과 도입 사례가 담긴 소개서를 바로 다운로드하실 수 있습니다.",
    },
    EN: {
      title: "Product Deck Download | Robotic & AI Photo Booth — POSTME",
      description:
        "Get the POSTME robotic photo booth product deck. Fill in a few details and download the deck covering the product lineup and activation cases right away.",
    },
  },
};

/** 언어별 페이지 경로 (예: product + EN → /en/product) */
export function pagePath(page: PageKey, lang: Lang): string {
  return localizeHref(PAGE_PATH[page], lang);
}

/** hreflang 묶음 — 한국어/영어 URL 과 x-default(한국어) */
export function pageLanguages(page: PageKey) {
  return {
    ko: pagePath(page, "KO"),
    en: pagePath(page, "EN"),
    "x-default": pagePath(page, "KO"),
  };
}

/** 모든 페이지 공통 메타데이터 (각 언어의 루트 layout 에서 사용) */
export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    ...pageMetadata("home", lang),
    // iOS Safari 자동 감지(전화/주소/날짜/이메일)로 인한 DOM 변형 → 하이드레이션 불일치 방지
    formatDetection: {
      telephone: false,
      date: false,
      address: false,
      email: false,
    },
  };
}

/** 페이지별 고유 메타데이터 (title · description · canonical · hreflang · OG · Twitter) */
export function pageMetadata(page: PageKey, lang: Lang): Metadata {
  const { title, description } = PAGE_SEO[page][lang];
  const url = pagePath(page, lang);

  return {
    title,
    description,
    keywords: KEYWORDS[lang],
    alternates: {
      canonical: url,
      languages: pageLanguages(page),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: lang === "EN" ? "en_US" : "ko_KR",
      alternateLocale: lang === "EN" ? "ko_KR" : "en_US",
      images: [{ ...OG_IMAGE, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/* ============================================================
   JSON-LD 구조화 데이터
   ============================================================ */
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** 운영사(시네틱모션 주식회사) + 사이트 — 모든 페이지 공통 */
export function organizationJsonLd(lang: Lang) {
  const en = lang === "EN";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: en ? "Cinetic Motion Inc." : "시네틱모션 주식회사",
        alternateName: en
          ? ["시네틱모션 주식회사", "cinetic motion Inc."]
          : ["cinetic motion Inc.", "Cinetic Motion Inc."],
        url: "https://www.cineticmotion.com",
        logo: `${SITE_URL}/postme-logo.svg`,
        email: "info@cineticmotion.com",
        telephone: "+82-507-1389-3478",
        taxID: "581-86-03121",
        address: {
          "@type": "PostalAddress",
          streetAddress: en
            ? "1001, 11-15 Teheran-ro 77-gil, Gangnam-gu"
            : "강남구 테헤란로77길 11-15, 1001호",
          addressLocality: en ? "Seoul" : "서울특별시",
          addressCountry: "KR",
        },
        brand: {
          "@type": "Brand",
          name: SITE_NAME,
          alternateName: ["POST ME", "포스트미"],
          url: SITE_URL,
        },
        sameAs: [SITE_URL, "https://www.instagram.com/post___me/"],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: en ? "POSTME" : "포스트미",
        alternateName: ["POST ME", "포스트미"],
        inLanguage: ["ko", "en"],
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** POSTME 서비스(로봇·AI 포토부스 렌탈) — 메인 · 제품 페이지 */
export function serviceJsonLd(lang: Lang) {
  const en = lang === "EN";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/#service`,
    name: en
      ? "POSTME Robotic & AI Photo Booth Rental"
      : "포스트미 로봇 포토부스·AI 포토부스 렌탈",
    serviceType: en
      ? "Robotic photo booth rental"
      : "로봇 포토부스 렌탈",
    description: en
      ? "POSTME is a robotic photo booth that shoots with a robot-arm camera and AI subject tracking. We provide AI photo booth rental for pop-up store event activations and brand events, GlamBot-style high-angle photo booth shots from up to 3m, unmanned kiosk operation and custom photo frames."
      : "포스트미는 로봇암 카메라와 AI 인물 트래킹으로 촬영하는 로봇 포토부스입니다. 팝업스토어 포토부스와 기업행사 포토부스 대여, 로봇암 카메라 렌탈, 최대 3m 높이의 하이앵글 포토부스 촬영, AI 포토부스 이미지 생성·보정, 무인 포토부스 도입, 맞춤형 포토프레임 제작을 제공합니다.",
    url: `${SITE_URL}${pagePath("product", lang)}`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    inLanguage: en ? "en" : "ko",
    brand: { "@type": "Brand", name: SITE_NAME },
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: en ? "South Korea" : "대한민국" },
  };
}
