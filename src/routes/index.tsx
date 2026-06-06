import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Hero } from "../components/Hero";
import { StatsCounter } from "../components/StatsCounter";
import { SectionHeading } from "../components/SectionHeading";
import { ClassCard } from "../components/ClassCard";
import { TrainerCard } from "../components/TrainerCard";
import { MembershipCard } from "../components/MembershipCard";
import { TestimonialCard } from "../components/TestimonialCard";
import { classes, trainers, plans, testimonials } from "../components/site-data";
import equipment from "../assets/equipment.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Titan Fitness Pro — Premium Performance Gym Melbourne" },
      {
        name: "description",
        content:
          "Members-only performance gym in Melbourne. World-class coaching, recovery suite, 24/7 access. Book your free trial today.",
      },
      { property: "og:title", content: "Titan Fitness Pro" },
      {
        property: "og:description",
        content: "Premium performance gym in Melbourne. Train with intent. Recover with science.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="border-y border-border bg-surface">
        <div className="container-x py-16 md:py-24">
          <StatsCounter />
        </div>
      </section>

      {/* Classes */}
      <section className="container-x py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Programming"
            title="Classes built like training blocks."
            lede="Every session is periodised, coached, and capped. No filler — every minute is engineered for adaptation."
          />
          <Link
            to="/classes"
            className="self-start inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"
          >
            All classes <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {classes.slice(0, 6).map((c, i) => (
            <ClassCard key={c.name} item={c} index={i} />
          ))}
        </div>
      </section>

      {/* Split feature */}
      <section className="border-y border-border bg-surface">
        <div className="container-x py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="aspect-[4/5] overflow-hidden rounded-sm"
          >
            <img
              src={equipment}
              alt="Premium dumbbell rack detail"
              loading="lazy"
              className="h-full w-full object-cover grayscale"
            />
          </motion.div>
          <div>
            <SectionHeading
              eyebrow="The Facility"
              title="Engineered for the work."
              lede="Eleos racks, Concept2 fleet, Rogue platforms, dual-zone recovery suite with sauna and ice baths. Built once, built right."
            />
            <ul className="mt-8 space-y-4">
              {[
                "4,200 sqm performance floor",
                "Dedicated Olympic lifting platforms",
                "Combat zone with regulation ring",
                "Recovery suite — sauna, ice, normatec",
                "Body composition & VO2 lab",
              ].map((line) => (
                <li
                  key={line}
                  className="flex gap-3 border-b border-border pb-4 text-sm md:text-base"
                >
                  <span className="font-display font-bold text-primary">—</span>
                  <span className="text-foreground/90">{line}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors"
            >
              Tour the facility <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="The Coaches"
          title="Coached by specialists."
          lede="Every trainer holds a national-level credential and a specialty. No generalists. No upsells."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((t, i) => (
            <TrainerCard key={t.name} trainer={t} index={i} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/trainers"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"
          >
            Meet the full roster <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Membership */}
      <section className="border-y border-border bg-surface">
        <div className="container-x py-24 md:py-32">
          <SectionHeading
            align="center"
            eyebrow="Membership"
            title="Three tiers. No contracts."
            lede="Monthly billing. Cancel anytime. Switch tiers freely."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((p, i) => (
              <MembershipCard key={p.name} plan={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="Members"
          title="Built different. By design."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-32">
        <div className="relative overflow-hidden rounded-sm border border-border bg-card p-10 md:p-20 text-center">
          <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
          <p className="eyebrow">Start today</p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-balance">
            Your first session is on us.
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            Walk the floor, meet a coach, try one class. Zero obligation, zero pressure.
          </p>
          <Link
            to="/booking"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground hover:shadow-[var(--shadow-glow)] transition-all"
          >
            Book a free trial <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
