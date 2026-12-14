import DeckPage from "@/components/pages/DeckPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("deck", "KO");

export default function Page() {
  return <DeckPage />;
}
