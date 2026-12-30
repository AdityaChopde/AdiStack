import Link from "next/link";
import { PostCard } from "@/components/cards";
import { Heading } from "@/components/sections";
import { BLOG_CATEGORIES } from "@/lib/options";
import { getPosts } from "@/server/content";

export const metadata = { title: "Blog and Resources", description: "Articles on web, Flutter, Android, iOS, AI, tutorials and software development tips.", alternates: { canonical: "/blog" } };

export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const posts = (await getPosts()).filter((p) => !category || p.category === category);
  return (
    <section className="section">
      <div className="wrap">
        <Heading as="h1" eyebrow="Blog" title="Resources and guides." />
        <nav aria-label="Categories" className="mb-8 flex flex-wrap gap-2">
          {["All", ...BLOG_CATEGORIES].map((c) => {
            const on = c === "All" ? !category : category === c;
            return <Link key={c} scroll={false} href={c === "All" ? "/blog" : `/blog?category=${encodeURIComponent(c)}`} aria-current={on ? "true" : undefined}
              className={`chip !px-4 !py-2 transition hover:text-ink ${on ? "!border-accent bg-accent !text-bg" : ""}`}>{c}</Link>;
          })}
        </nav>
        {posts.length === 0 && <p className="card text-muted">No articles in this category yet.</p>}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  );
}
