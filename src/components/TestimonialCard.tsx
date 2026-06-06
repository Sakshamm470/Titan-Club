import { motion } from "motion/react";
import { Quote } from "lucide-react";

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

export function TestimonialCard({ t, index = 0 }: { t: Testimonial; index?: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="rounded-sm border border-border bg-card p-8"
    >
      <Quote className="h-6 w-6 text-primary" />
      <blockquote className="mt-4 text-base md:text-lg leading-relaxed text-foreground/90">
        "{t.quote}"
      </blockquote>
      <figcaption className="mt-6 border-t border-border pt-4">
        <div className="font-display text-lg font-bold">{t.name}</div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{t.title}</div>
      </figcaption>
    </motion.figure>
  );
}
