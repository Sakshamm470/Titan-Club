import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export type Post = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
};

export function BlogCard({ post, index = 0 }: { post: Post; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group flex flex-col rounded-sm border border-border bg-card overflow-hidden hover:border-primary transition-colors"
    >
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
          <span className="text-primary font-bold">{post.category}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight leading-tight">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
        <a
          href="#"
          className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"
        >
          Read article <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}
