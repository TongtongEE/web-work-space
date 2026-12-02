import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// output: 'export' 정적 배포 — 빌드 때 robots.txt 파일로 생성
export const dynamic = "force-static";

/** 모든 검색엔진에 전체 페이지 수집 허용 + sitemap 위치 안내 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
