import JsonLd from "@/components/JsonLd";
import HomePage from "@/components/pages/HomePage";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata("home", "EN");

export default function Page() {
  return (
    <>
      {/* 구조화 데이터(JSON-LD) — POSTME 서비스 정보 */}
      <JsonLd data={serviceJsonLd("EN")} />
      <HomePage />
    </>
  );
}
