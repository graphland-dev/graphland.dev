import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { EmployeeCard } from "@/components/site/EmployeeCard";
import { team } from "@/lib/content.server";
import { privateMeta } from "@/lib/seo";

/** Answers for one ID. The list itself never leaves the server. */
const check = createServerFn().validator((id: string) => String(id).trim().slice(0, 40)).handler(async ({ data: id }) => ({
  id, person: team.find((t) => t.id.toUpperCase() === id.toUpperCase()),
}));

export const Route = createFileRoute("/emp/$id")({
  head: () => privateMeta("Employee verification"),
  loader: ({ params }) => check({ data: params.id }),
  component: Employee,
});

function Employee() {
  const { id, person } = Route.useLoaderData();
  return <div className="glass-rise pt-(--header)"><div className="wrap grid min-h-[80vh] place-items-center py-14"><EmployeeCard id={id} person={person} /></div></div>;
}
