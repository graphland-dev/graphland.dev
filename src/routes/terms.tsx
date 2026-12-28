import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { loadPolicy, policyMeta } from "@/lib/policy";

export const Route = createFileRoute("/terms")({
  loader: () => loadPolicy({ data: "terms" }),
  head: ({ loaderData }) => policyMeta(loaderData),
  component: Terms,
});

function Terms() {
  return <LegalPage page={Route.useLoaderData()} />;
}
