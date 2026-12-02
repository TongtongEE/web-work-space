import JsonLd from "@/components/JsonLd";
import ProductPage from "@/components/pages/ProductPage";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata("product", "EN");

export default function Page() {
  return (
    <>
      {/* 구조화 데이터(JSON-LD) — POSTME 서비스 정보 */}
      <JsonLd data={serviceJsonLd("EN")} />
      <ProductPage />
    </>
  );
}
