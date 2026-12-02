/**
 * JSON-LD 구조화 데이터 <script> — 검색엔진 전용 (화면에는 아무것도 그리지 않음).
 * 데이터는 lib/seo.ts 에서 만든다.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" 를 이스케이프해 문자열 값이 </script> 로 스크립트를 끊지 못하게 한다
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
