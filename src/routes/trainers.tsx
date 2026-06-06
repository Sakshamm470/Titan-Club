import { createFileRoute } from "@tanstack/react-router";
import { TrainerCard } from "../components/TrainerCard";
import { trainers } from "../components/site-data";

export const Route = createFileRoute("/trainers")({
  head: () => ({
    meta: [
      { title: "Trainers — Titan Fitness Pro" },
      { name: "description", content: "Meet the Titan coaching roster. National-level credentials. Specialty-driven coaching." },
      { property: "og:title", content: "Trainers — Titan Fitness Pro" },
      { property: "og:description", content: "Specialist coaches with national-level credentials." },
      { property: "og:url", content: "/trainers" },
    ],
    links: [{ rel: "canonical", href: "/trainers" }],
  }),
  component: TrainersPage,
});

function TrainersPage() {
  // duplicate to render six cards
  const roster = [...trainers, ...trainers].map((t, i) => ({ ...t, name: i > 2 ? t.name + " Jr." : t.name }));
  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">The Roster</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Specialists,<br />not generalists.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Every coach on staff holds an internationally recognised credential and a deep specialty.
          You're not handed off — you're matched.
        </p>
      </section>
      <section className="container-x pb-32">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roster.map((t, i) => (
            <TrainerCard key={t.name + i} trainer={t} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
