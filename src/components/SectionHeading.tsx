import { motion } from "motion/react";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
        {title}
      </h2>
      {lede && <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">{lede}</p>}
    </motion.div>
  );
}
