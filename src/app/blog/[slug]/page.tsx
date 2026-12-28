import { notFound } from "next/navigation";
import { Article } from "@/components/blocks/Article";
import { Closing, PostCard } from "@/components/site/cards";
import { Cover } from "@/components/site/Cover";
import { Faqs, Heading, More, PageHead, Section } from "@/components/site/ui";
import { postArt } from "@/lib/art";
import { getPost, longDate, pickProducts, pickServices, posts } from "@/lib/content";
import { JsonLd, articleLd, crumbsLd, faqLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = getPost((await params).slug);
  return p ? pageMeta({ title: p.seo_title, description: p.seo_description, path: `/blog/${p.slug}`, image: `/og/blog-${p.slug}.png`, type: "article", published: p.published_at }) : {};
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const trail = [{ label: "Blog", href: "/blog" }];
  const near = posts.filter((x) => x.slug !== p.slug).sort((a, b) => score(b) - score(a)).slice(0, 3);
  function score(x: typeof posts[number]) { return (x.category === p!.category ? 2 : 0) + x.service_slugs.filter((s) => p!.service_slugs.includes(s)).length; }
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
          {pickProducts(p.product_slugs).map((x) => <More key={x.slug} href={`/products/${x.slug}`}>{x.name}</More>)}
          {pickServices(p.service_slugs).map((x) => <More key={x.slug} href={`/services/${x.slug}`}>{x.title}</More>)}
        </div></aside>
      </Article>
      <Section className="!pt-0"><Heading title="Read next" action={<More href="/blog">All posts</More>} /><div className="grid gap-x-4 gap-y-10 md:grid-cols-3">{near.map((x) => <PostCard key={x.slug} post={x} />)}</div></Section>
      <Closing />
    </>
  );
}
