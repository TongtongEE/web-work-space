import DeckPage from "@/components/pages/DeckPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("deck", "EN");

export default function Page() {
  return <DeckPage />;
}
