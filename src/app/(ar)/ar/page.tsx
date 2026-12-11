import { ArabicStaticPage, arabicStaticMetadata } from "@/components/arabic-pages";
import { arabicStaticPages } from "@/data/arabic-content";

export const metadata = arabicStaticMetadata("/");

export default function ArabicHomePage() {
  return <ArabicStaticPage path="/" page={arabicStaticPages["/"]} />;
}
