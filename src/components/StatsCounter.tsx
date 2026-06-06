import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  const items = [
    { value: 5000, suffix: "+", label: "Active Members" },
    { value: 50, suffix: "+", label: "Elite Trainers" },
    { value: 120, suffix: "", label: "Weekly Classes" },
    { value: 15, suffix: "yr", label: "Industry Leading" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
      {items.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="border-l-2 border-primary pl-4 md:pl-6"
        >
          <div className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            <Counter to={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {s.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
