import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SectionHeading } from "../components/SectionHeading";
import { ClassCard } from "../components/ClassCard";
import { classes, schedule } from "../components/site-data";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Classes & Schedule — Titan Fitness Pro" },
      { name: "description", content: "Strength, conditioning, combat and recovery classes. Capped sizes, coach-led. Full weekly schedule." },
      { property: "og:title", content: "Classes & Schedule — Titan Fitness Pro" },
      { property: "og:description", content: "Strength, conditioning, combat and recovery classes." },
      { property: "og:url", content: "/classes" },
    ],
    links: [{ rel: "canonical", href: "/classes" }],
  }),
  component: ClassesPage,
});

const categories = ["All", "Strength", "Conditioning", "Boxing", "Recovery"];

function ClassesPage() {
  const [cat, setCat] = useState<string>("All");
  const filtered = cat === "All" ? classes : classes.filter((c) => c.category === cat);

  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">Classes</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Coached. Capped.<br />Periodised.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Twelve-week training blocks, six-to-twelve athletes per coach, every session logged. No
          freelance choreography — just programs that work.
        </p>
      </section>

      <section className="container-x pb-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={
                "rounded-sm border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors " +
                (cat === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:text-foreground")
              }
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <ClassCard key={c.name} item={c} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-24">
          <SectionHeading eyebrow="Weekly schedule" title="This week on the floor." />
          <div className="mt-10 overflow-hidden rounded-sm border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-card">
                <tr>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-widest">Day</th>
                  <th className="px-5 py-4 font-display text-xs uppercase tracking-widest">Sessions</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.day} className="border-t border-border">
                    <td className="px-5 py-5 font-display font-bold uppercase tracking-widest text-sm">{row.day}</td>
                    <td className="px-5 py-5 text-muted-foreground">
                      <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {row.entries.map((e) => (
                          <span key={e} className="whitespace-nowrap">
                            <span className="text-primary font-bold">{e.split(" ")[0]}</span>{" "}
                            {e.split(" ").slice(1).join(" ")}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
