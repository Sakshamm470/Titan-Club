import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SectionHeading } from "../components/SectionHeading";
import { Dumbbell, Users, Apple, HeartPulse, Award, Activity } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Titan Fitness Pro" },
      {
        name: "description",
        content: "Personal training, group classes, nutrition coaching and recovery services at Titan Melbourne.",
      },
      { property: "og:title", content: "Services — Titan Fitness Pro" },
      { property: "og:description", content: "Personal training, group classes, nutrition and recovery." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Dumbbell, title: "Personal Training", body: "1:1 coaching periodised to your goals. Strength, hypertrophy, sport-specific, return-to-train." },
  { icon: Users, title: "Group Programming", body: "Capped six-to-twelve athlete classes. Iron Forge, HIIT, Combat, Mobility, Olympic Lift Lab." },
  { icon: Apple, title: "Nutrition Coaching", body: "Macro frameworks tuned to training load. Lab-tested supplementation. No fads." },
  { icon: HeartPulse, title: "Recovery Suite", body: "Sauna, ice, normatec, percussion. Sleep and HRV consultations." },
  { icon: Award, title: "Performance Testing", body: "InBody composition, VO2 max, force plates, movement screen. Re-tested quarterly." },
  { icon: Activity, title: "Corporate Wellness", body: "Group programs for teams of ten or more. On-site coaching, monthly reporting." },
];

function ServicesPage() {
  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">Services</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          One facility. <span className="text-primary">Six</span> disciplines.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Everything you need to train, recover and measure under one roof — delivered by coaches
          who specialise, not generalise.
        </p>
      </section>

      <section className="container-x pb-32">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-sm border border-border bg-card p-8 hover:border-primary transition-colors"
              >
                <Icon className="h-8 w-8 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-x py-24 text-center">
          <SectionHeading
            align="center"
            eyebrow="Get started"
            title="Not sure which fits?"
            lede="Book a free 30-minute consultation. A coach will walk you through the facility and recommend a starting point."
          />
        </div>
      </section>
    </>
  );
}
