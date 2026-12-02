import "../globals.css";
import SiteShell from "@/components/SiteShell";
import { siteMetadata } from "@/lib/seo";

/* 한국어 루트 layout — / , /product , /portfolio */
export const metadata = siteMetadata("KO");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="KO">{children}</SiteShell>;
}
