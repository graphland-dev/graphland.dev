import { site } from "@/lib/content";
import { NotFoundView } from "./NotFoundView";

/** Any address that does not exist. React moves the three tags to the head. */
export function NotFoundPage() {
  return (
    <section className="pt-(--header)">
      <title>{`Page not found | ${site.name}`}</title>
      <meta name="description" content={site.description} />
      <meta name="robots" content="noindex" />
      <NotFoundView />
    </section>
  );
}
