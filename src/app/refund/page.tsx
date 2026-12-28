import { LegalPage, legalMeta } from "@/components/site/LegalPage";

export const metadata = legalMeta("refund");
export default function Page() {
  return <LegalPage slug="refund" />;
}
