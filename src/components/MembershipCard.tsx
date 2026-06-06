import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Link } from "@tanstack/react-router";

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  features: string[];
  featured?: boolean;
};

export function MembershipCard({ plan, index = 0 }: { plan: Plan; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={
        "relative flex flex-col rounded-sm border p-8 transition-all " +
        (plan.featured
          ? "border-primary bg-card shadow-[var(--shadow-glow)]"
          : "border-border bg-card hover:border-foreground/40")
      }
    >
      {plan.featured && (
        <div className="absolute -top-3 left-8 inline-flex items-center rounded-sm bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
          Most chosen
        </div>
      )}
      <h3 className="font-display text-3xl font-bold uppercase tracking-tight">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-5xl font-bold">${plan.price}</span>
        <span className="text-sm text-muted-foreground">/ {plan.cadence}</span>
      </div>
      <ul className="mt-8 space-y-3 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3">
            <Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/booking"
        className={
          "mt-8 inline-flex items-center justify-center rounded-sm px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors " +
          (plan.featured
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border text-foreground hover:bg-accent")
        }
      >
        Choose {plan.name}
      </Link>
    </motion.div>
  );
}
