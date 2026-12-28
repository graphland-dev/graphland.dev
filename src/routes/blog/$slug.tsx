import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Article } from "@/components/blocks/Article";
import { Cover } from "@/components/site/Cover";
import { Closing, PostCard } from "@/components/site/cards";
import { Faqs, Heading, More, PageHead, Section } from "@/components/site/ui";
import { postArt } from "@/lib/art";
import { longDate, type Post } from "@/lib/content";
import { getPost, pickProducts, pickServices, postTile, posts, productTile, serviceTile } from "@/lib/content.server";
import { JsonLd, articleLd, crumbsLd, faqLd, pageMeta } from "@/lib/seo";

const load = createServerFn().validator((slug: string) => slug).handler(async ({ data: slug }) => {
  const p = getPost(slug);
  if (!p) return null;
  const score = (x: Post) => (x.category === p.category ? 2 : 0) + x.service_slugs.filter((s) => p.service_slugs.includes(s)).length;
  return {
    p,
    products: pickProducts(p.product_slugs).map(productTile),
    services: pickServices(p.service_slugs).map(serviceTile),
    near: posts.filter((x) => x !== p).sort((a, b) => score(b) - score(a)).slice(0, 3).map(postTile),
  };
});

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => (await load({ data: params.slug })) ?? Promise.reject(notFound()),
  head: ({ loaderData }) => (loaderData ? pageMeta({ title: loaderData.p.seo_title, description: loaderData.p.seo_description, path: `/blog/${loaderData.p.slug}`, image: `/og/blog-${loaderData.p.slug}.png`, type: "article", published: loaderData.p.published_at }) : {}),
  component: PostPage,
});

function PostPage() {
  const { p, products, services, near } = Route.useLoaderData();
  const trail = [{ label: "Blog", href: "/blog" }];
  return (
    <>
      <JsonLd data={articleLd({ title: p.title, description: p.seo_description, path: `/blog/${p.slug}`, date: p.published_at, image: `/og/blog-${p.slug}.png`, words: p.words })} />
      <JsonLd data={faqLd(p.faqs)} />
      <JsonLd data={crumbsLd([...trail, { label: p.title, href: `/blog/${p.slug}` }])} />
      <PageHead trail={trail} lead={p.excerpt} title={<span className="block max-w-[22ch] text-[clamp(2rem,3.3vw,3rem)]">{p.title}</span>} aside={<div className="w-full"><Cover art={postArt(p.slug, p.category)} className="rounded-[24px]" /></div>}>
        <p className="text-[14px] text-gray-600">By the Graphland team, <time dateTime={p.published_at}>{longDate(p.published_at)}</time>. {p.minutes} minute read.</p>
      </PageHead>
      <Article body={p.body}>
        <h2 className="t-sub mb-6 mt-16">Questions</h2>
        <Faqs items={p.faqs} />
        <aside className="glass-mist mt-12 rounded-[24px] p-6 sm:p-8"><h2 className="t-card">How we can help</h2><div className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
          {products.map((x) => <More key={x.slug} href={`/products/${x.slug}`}>{x.name}</More>)}
          {services.map((x) => <More key={x.slug} href={`/services/${x.slug}`}>{x.title}</More>)}
        </div></aside>
      </Article>
      <Section className="!pt-0"><Heading title="Read next" action={<More href="/blog">All posts</More>} /><div className="grid gap-x-4 gap-y-10 md:grid-cols-3">{near.map((x) => <PostCard key={x.slug} post={x} />)}</div></Section>
      <Closing />
    </>
  );
}
