import type { MetadataRoute } from "next";

import {
  PAGE_PATH,
  SITE_URL,
  pageLanguages,
  pagePath,
  type PageKey,
} from "@/lib/seo";

// output: 'export' 정적 배포 — 빌드 때 sitemap.xml 파일로 생성
export const dynamic = "force-static";

const PRIORITY: Record<PageKey, number> = {
  home: 1,
  product: 0.9,
  portfolio: 0.8,
  deck: 0.6,
};

/** 한국어·영어 전 페이지 + 서로의 언어 버전(hreflang) 연결 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.keys(PAGE_PATH) as PageKey[];
  const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

  return (["KO", "EN"] as const).flatMap((lang) =>
    pages.map((page) => ({
      url: abs(pagePath(page, lang)),
      // 포트폴리오는 인스타 피드가 매일 다시 빌드되어 갱신된다
      changeFrequency: page === "portfolio" ? ("daily" as const) : ("monthly" as const),
      priority: lang === "KO" ? PRIORITY[page] : PRIORITY[page] - 0.1,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(pageLanguages(page)).map(([k, v]) => [k, abs(v)]),
        ),
      },
    })),
  );
}
