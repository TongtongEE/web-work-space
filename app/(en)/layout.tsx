import "../globals.css";
import SiteShell from "@/components/SiteShell";
import { siteMetadata } from "@/lib/seo";

/* 영어 루트 layout — /en , /en/product , /en/portfolio */
export const metadata = siteMetadata("EN");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="EN">{children}</SiteShell>;
}
