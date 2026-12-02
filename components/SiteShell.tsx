import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import NoticeBanner from "@/components/NoticeBanner";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/lib/i18n";
import { NoticeProvider } from "@/lib/notice";
import { GA_MEASUREMENT_ID } from "@/lib/gtag";
import type { Lang } from "@/lib/lang";
import { organizationJsonLd } from "@/lib/seo";

/**
 * 사이트 공통 뼈대(<html> ~ </html>) — 언어별 루트 layout 이 공유한다.
 *   app/(ko)/layout.tsx → <SiteShell lang="KO">  ( / , /product , /portfolio )
 *   app/(en)/layout.tsx → <SiteShell lang="EN">  ( /en , /en/product , /en/portfolio )
 * output: 'export' 정적 배포라 언어는 URL 로만 구분하고, 각 페이지의 HTML 이
 * 해당 언어 · <html lang> 으로 빌드된다.
 */
export default function SiteShell({
  lang,
  children,
}: Readonly<{
  lang: Lang;
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang === "EN" ? "en" : "ko"}>
      <body>
        {/* 구조화 데이터(JSON-LD) — 운영사·사이트 정보 (lib/seo.ts) */}
        <JsonLd data={organizationJsonLd(lang)} />
        {/* 마우스 휠 감가속 스크롤 (components/SmoothScroll.tsx) */}
        <SmoothScroll />
        <LanguageProvider lang={lang}>
          <NoticeProvider>
            {/* 최상단 공지 배너 (관리자 ON/OFF — lib/notice.tsx) */}
            <NoticeBanner />
            {/* 전체 페이지 공통 상단 고정 네비게이션 */}
            <Navbar />
            {children}
          </NoticeProvider>
        </LanguageProvider>

        {/* Google Analytics 4 — 측정 ID는 lib/gtag.ts 에서 관리 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
