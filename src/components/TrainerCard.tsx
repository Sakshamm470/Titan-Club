import { motion } from "motion/react";
import { Instagram } from "lucide-react";

export type Trainer = {
  name: string;
  role: string;
  image: string;
  specialties: string[];
  bio?: string;
};

export function TrainerCard({ trainer, index = 0 }: { trainer: Trainer; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-sm bg-card border border-border"
    >
      <div className="aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={trainer.image}
          alt={trainer.name}
          loading="lazy"
          className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>
      <div className="p-6">
        <p className="eyebrow">{trainer.role}</p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{trainer.name}</h3>
        {trainer.bio && <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{trainer.bio}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {trainer.specialties.map((s) => (
            <span
              key={s}
              className="rounded-sm border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
        <a
          href="#"
          aria-label={`${trainer.name} Instagram`}
          className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary hover:text-foreground transition-colors"
        >
          <Instagram className="h-3.5 w-3.5" /> Follow
        </a>
      </div>
    </motion.article>
  );
}
