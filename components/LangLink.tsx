"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { useLang } from "@/lib/i18n";
import { localizeHref } from "@/lib/lang";

/**
 * 현재 언어에 맞는 내부 경로로 연결하는 <Link>.
 * href 는 한국어 기준("/product")으로 쓰면 되고, 영어 페이지에서는 "/en/product" 로 바뀐다.
 * 외부 주소는 그대로 둔다. (<T> 처럼 서버 컴포넌트 안에서도 쓸 수 있는 클라이언트 리프)
 */
export default function LangLink({
  href,
  ...rest
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { lang } = useLang();
  return <Link href={localizeHref(href, lang)} {...rest} />;
}
