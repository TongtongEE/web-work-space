import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import NoticeBanner from "@/components/NoticeBanner";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/lib/i18n";
import { NoticeProvider } from "@/lib/notice";
import { GA_MEASUREMENT_ID } from "@/lib/gtag";

export const metadata: Metadata = {
  title: "POST ME",
  description: "POST ME — 크리에이티브 스튜디오",
  // iOS Safari 자동 감지(전화/주소/날짜/이메일)로 인한 DOM 변형 → 하이드레이션 불일치 방지
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // output: 'export' 이므로 프리렌더는 항상 KO로 고정하고,
  // 저장된 언어(localStorage/쿠키) 반영은 LanguageProvider가 클라이언트에서 처리한다.
  return (
    <html lang="ko">
      <body>
        {/* 마우스 휠 감가속 스크롤 (components/SmoothScroll.tsx) */}
        <SmoothScroll />
        <LanguageProvider>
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
