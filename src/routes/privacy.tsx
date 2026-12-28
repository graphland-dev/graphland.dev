import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { loadPolicy, policyMeta } from "@/lib/policy";

export const Route = createFileRoute("/privacy")({
  loader: () => loadPolicy({ data: "privacy" }),
  head: ({ loaderData }) => policyMeta(loaderData),
  component: Privacy,
});

function Privacy() {
  return <LegalPage page={Route.useLoaderData()} />;
}
