import { createFileRoute } from "@tanstack/react-router";
import { BlogCard } from "../components/BlogCard";
import { posts } from "../components/site-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — Titan Fitness Pro" },
      { name: "description", content: "Training science, recovery research, programming principles — written by Titan coaches." },
      { property: "og:title", content: "Journal — Titan Fitness Pro" },
      { property: "og:description", content: "Training science and programming principles." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">The Journal</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Science, written<br />by coaches.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Performance research, programming principles and recovery science — translated into
          things you can actually use on Monday.
        </p>
      </section>
      <section className="container-x pb-32">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <BlogCard key={p.title} post={p} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
