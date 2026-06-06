import { motion } from "motion/react";
import { Clock, Flame } from "lucide-react";

export type ClassItem = {
  name: string;
  description: string;
  duration: string;
  intensity: "Low" | "Moderate" | "High" | "Extreme";
  category: string;
};

const intensityDots = (level: ClassItem["intensity"]) => {
  const map = { Low: 1, Moderate: 2, High: 3, Extreme: 4 } as const;
  const n = map[level];
  return (
    <span className="flex gap-1">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={
            "h-1.5 w-1.5 rounded-full " + (i < n ? "bg-primary" : "bg-border")
          }
        />
      ))}
    </span>
  );
};

export function ClassCard({ item, index = 0 }: { item: ClassItem; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group relative flex flex-col rounded-sm border border-border bg-card p-6 transition-colors hover:border-primary"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
          {item.category}
        </span>
        {intensityDots(item.intensity)}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">{item.name}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
      <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-4">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" /> {item.duration}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Flame className="h-3.5 w-3.5" /> {item.intensity}
        </span>
      </div>
    </motion.div>
  );
}
