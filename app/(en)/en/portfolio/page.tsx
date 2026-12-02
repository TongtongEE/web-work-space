import PortfolioPage from "@/components/pages/PortfolioPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("portfolio", "EN");

export default function Page() {
  return <PortfolioPage />;
}
