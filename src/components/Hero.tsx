import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import heroImg from "../assets/hero.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-background">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Athlete mid-deadlift in luxury gym"
          className="h-full w-full object-cover opacity-40"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-grain opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Animated red bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-[3px] bg-primary origin-left"
      />

      <div className="container-x relative z-10 pb-20 md:pb-28 pt-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="eyebrow"
        >
          Premium Performance · Melbourne
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-5xl sm:text-7xl lg:text-[8rem] font-bold uppercase leading-[0.9] tracking-tight text-balance max-w-5xl"
        >
          Forge a body<br />
          built to <span className="text-primary">last</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          A members-only performance facility where coaching, recovery and equipment
          meet at the highest standard. Train with intent. Recover with science.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Link
            to="/booking"
            className="group inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)]"
          >
            Book Free Trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/40 backdrop-blur px-7 py-4 text-sm font-bold uppercase tracking-widest text-foreground transition-colors hover:bg-accent"
          >
            <Play className="h-4 w-4" />
            View Plans
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
