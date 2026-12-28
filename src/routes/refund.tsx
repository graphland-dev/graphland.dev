import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { loadPolicy, policyMeta } from "@/lib/policy";

export const Route = createFileRoute("/refund")({
  loader: () => loadPolicy({ data: "refund" }),
  head: ({ loaderData }) => policyMeta(loaderData),
  component: Refund,
});

function Refund() {
  return <LegalPage page={Route.useLoaderData()} />;
}
