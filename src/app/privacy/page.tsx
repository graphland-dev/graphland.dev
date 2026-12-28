import { LegalPage, legalMeta } from "@/components/site/LegalPage";

export const metadata = legalMeta("privacy");
export default function Page() {
  return <LegalPage slug="privacy" />;
}
