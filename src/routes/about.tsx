import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "../components/SectionHeading";
import facility from "../assets/facility.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Titan Fitness Pro" },
      {
        name: "description",
        content:
          "The story, philosophy and people behind Melbourne's premier performance facility. Built by athletes, for athletes.",
      },
      { property: "og:title", content: "About — Titan Fitness Pro" },
      {
        property: "og:description",
        content: "The story behind Melbourne's premier performance facility.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">About Titan</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Built by athletes.<br />For athletes.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Titan Fitness Pro was founded in 2011 by three former national-level athletes who could
          not find a Melbourne facility that matched their standards. So they built one.
        </p>
      </section>

      <section className="container-x pb-20">
        <div className="aspect-[21/9] overflow-hidden rounded-sm">
          <img src={facility} alt="Titan facility interior" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </section>

      <section className="container-x py-20 grid md:grid-cols-3 gap-12">
        {[
          {
            title: "Mission",
            body: "Make world-class coaching and recovery accessible to the people serious enough to use it.",
          },
          {
            title: "Method",
            body: "Periodised programming, capped class sizes, measurable outcomes. No vanity, no fluff.",
          },
          {
            title: "Promise",
            body: "If we don't move you forward in 90 days, we'll refund your membership. Full stop.",
          },
        ].map((v) => (
          <div key={v.title} className="border-t-2 border-primary pt-6">
            <h3 className="font-display text-3xl font-bold uppercase">{v.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{v.body}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-24 grid lg:grid-cols-2 gap-12 items-center">
          <SectionHeading
            eyebrow="Our values"
            title="Strength is earned, never bought."
            lede="We don't sell shortcuts. We sell a room, a coach, a system — and the time it takes to use them all properly."
          />
          <div className="space-y-4">
            {[
              ["Discipline over motivation", "Programs that survive the days you don't feel like it."],
              ["Coached, not corralled", "Every member knows their coach by name."],
              ["Measurement over marketing", "Quarterly assessments. The numbers don't lie."],
              ["Recovery as training", "Sleep, mobility, nutrition — programmed alongside the lift."],
            ].map(([t, d]) => (
              <div key={t} className="border-l-2 border-primary pl-5">
                <h4 className="font-display text-xl font-bold">{t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
