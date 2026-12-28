import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { PostCard } from "@/components/site/cards";
import { PageHead, Section } from "@/components/site/ui";
import { postTile, posts } from "@/lib/content.server";
import { pageMeta } from "@/lib/seo";

const load = createServerFn().handler(async () => ({
  lead: postTile(posts.find((p) => p.featured) ?? posts[0]!),
  posts: posts.map(postTile),
}));

export const Route = createFileRoute("/blog/")({
  head: () => pageMeta({ title: "Blog | Graphland", description: "Guides on selling online, cash on delivery, payments, messaging, hotel systems and software design, written by the Graphland team.", path: "/blog" }),
  loader: () => load(),
  component: Blog,
});

function Blog() {
  const { lead, posts } = Route.useLoaderData();
  return (
    <>
      <PageHead title="Notes from the shop floor and the server room" lead="Guides for owners and for engineers. Facts link to their sources." scene="blog" />
      <Section>
        <PostCard post={lead} large />
        <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">{posts.filter((p) => p.slug !== lead.slug).map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </Section>
    </>
  );
}
