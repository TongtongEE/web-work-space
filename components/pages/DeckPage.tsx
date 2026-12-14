import Image from "next/image";

import DeckForm from "@/components/decksection/DeckForm";
import Footer from "@/components/Footer";
import { T } from "@/lib/i18n";

/* ============================================================
   제품소개서 다운로드 페이지 (/product-deck · /en/product-deck)
   · (좌) 이미지  /  (우) 제목 + 양식   — 모바일은 이미지 위, 양식 아래
   · 양식·개인정보 고지: components/decksection/DeckForm.tsx
   · 좌측 이미지를 바꾸려면 아래 DECK_IMAGE 경로만 교체
   ============================================================ */

const GUTTER = "px-6 sm:px-10 lg:px-20 xl:px-28";
const DECK_IMAGE = "/images/product/postme_kv_1_m.jpg";

export default function DeckPage() {
  return (
    <>
      <main className="relative pb-24 pt-32 md:pb-32 md:pt-44">
        <div
          className={`mx-auto grid max-w-[1480px] gap-10 md:grid-cols-2 md:gap-12 lg:gap-20 ${GUTTER}`}
        >
          {/* 좌: 이미지 — 데스크톱에서는 스크롤해도 화면에 머문다 */}
          <div className="md:sticky md:top-36 md:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-black md:aspect-[3/4] md:max-h-[calc(100vh-11rem)] md:w-full">
              <Image
                src={DECK_IMAGE}
                alt=""
                aria-hidden="true"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* 우: 제목 + 양식 */}
          <div className="mx-auto w-full max-w-[560px] md:mx-0 md:py-4">
            <h1 className="text-3xl font-semibold leading-tight text-ink md:text-4xl lg:text-5xl">
              <T ko="제품소개서 다운로드" en="Product Deck Download" />
            </h1>
            <p className="body-sm mt-4 text-ink-soft">
              <T
                ko="아래의 정보를 입력하신 후 제품소개서를 다운로드 하실 수 있습니다."
                en="Fill in the information below to download the product deck."
              />
            </p>
            <div className="mt-8">
              <DeckForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
