import { createFileRoute } from "@tanstack/react-router";
import { MembershipCard } from "../components/MembershipCard";
import { SectionHeading } from "../components/SectionHeading";
import { plans } from "../components/site-data";
import { Check, X } from "lucide-react";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — Titan Fitness Pro" },
      { name: "description", content: "Three membership tiers. Monthly billing. No contracts. From $59/mo." },
      { property: "og:title", content: "Membership — Titan Fitness Pro" },
      { property: "og:description", content: "Three tiers from $59/mo. No contracts. Cancel anytime." },
      { property: "og:url", content: "/membership" },
    ],
    links: [{ rel: "canonical", href: "/membership" }],
  }),
  component: MembershipPage,
});

const compare = [
  ["Floor access", true, true, true],
  ["Group classes", false, true, true],
  ["Recovery suite", false, true, true],
  ["Quarterly assessment", false, true, true],
  ["Personal training", false, false, true],
  ["Custom nutrition", false, false, true],
  ["VO2 max testing", false, false, true],
  ["Guest passes / mo", "1", "2", "∞"],
] as const;

function MembershipPage() {
  return (
    <>
      <section className="container-x pt-20 pb-12 text-center">
        <p className="eyebrow">Membership</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl mx-auto">
          Three tiers.<br />No contracts.
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-lg text-muted-foreground leading-relaxed">
          Monthly billing. Cancel anytime. Switch tiers freely. First trial session always free.
        </p>
      </section>

      <section className="container-x pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <MembershipCard key={p.name} plan={p} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-24">
          <SectionHeading align="center" eyebrow="Compare" title="What's in each tier." />
          <div className="mt-10 overflow-x-auto rounded-sm border border-border">
            <table className="w-full text-sm">
              <thead className="bg-card">
                <tr>
                  <th className="px-5 py-4 text-left font-display text-xs uppercase tracking-widest">Feature</th>
                  {plans.map((p) => (
                    <th key={p.name} className="px-5 py-4 text-center font-display text-xs uppercase tracking-widest">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row[0]} className="border-t border-border">
                    <td className="px-5 py-4 text-foreground/90">{row[0]}</td>
                    {row.slice(1).map((v, i) => (
                      <td key={i} className="px-5 py-4 text-center">
                        {typeof v === "boolean" ? (
                          v ? <Check className="inline h-4 w-4 text-primary" /> : <X className="inline h-4 w-4 text-muted-foreground/50" />
                        ) : (
                          <span className="font-display font-bold">{v}</span>
                        )}
                      </td>
                    ))}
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
