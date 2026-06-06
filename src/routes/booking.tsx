import { createFileRoute } from "@tanstack/react-router";
import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { trainers } from "../components/site-data";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book a Session — Titan Fitness Pro" },
      { name: "description", content: "Book personal training, a fitness consultation or a free trial session at Titan Melbourne." },
      { property: "og:title", content: "Book a Session — Titan Fitness Pro" },
      { property: "og:description", content: "Personal training, consultation or free trial — book online." },
      { property: "og:url", content: "/booking" },
    ],
    links: [{ rel: "canonical", href: "/booking" }],
  }),
  component: BookingPage,
});

const types = [
  { id: "trial", label: "Free Trial Session", desc: "60 min on the floor with a coach. Zero obligation." },
  { id: "pt", label: "Personal Training", desc: "1:1 session tailored to your goals." },
  { id: "consult", label: "Fitness Consultation", desc: "30 min movement screen and goal mapping." },
];

function BookingPage() {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    type: "trial",
    name: "",
    email: "",
    phone: "",
    date: today,
    time: "09:00",
    trainer: trainers[0].name,
    notes: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email.includes("@") || !form.phone) {
      toast.error("Please complete name, email and phone.");
      return;
    }
    toast.success(`Booked — see you ${form.date} at ${form.time}.`);
  };

  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">Booking</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Lock in a<br />session.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Pick a session type, a date and a coach. We'll confirm within the hour.
        </p>
      </section>

      <section className="container-x pb-32">
        <form onSubmit={onSubmit} className="rounded-sm border border-border bg-card p-8 md:p-10 max-w-3xl">
          <p className="eyebrow">Session type</p>
          <div className="mt-3 grid sm:grid-cols-3 gap-3">
            {types.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setForm({ ...form, type: t.id })}
                className={
                  "text-left rounded-sm border p-4 transition-colors " +
                  (form.type === t.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-foreground/40")
                }
              >
                <div className="font-display font-bold text-sm uppercase tracking-widest">{t.label}</div>
                <div className="mt-1 text-xs text-muted-foreground">{t.desc}</div>
              </button>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            <Field label="Phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <div>
              <label className="eyebrow">Preferred coach</label>
              <select
                value={form.trainer}
                onChange={(e) => setForm({ ...form, trainer: e.target.value })}
                className="mt-2 w-full rounded-sm border border-border bg-input px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              >
                {trainers.map((t) => (
                  <option key={t.name} value={t.name}>{t.name} — {t.role}</option>
                ))}
              </select>
            </div>
            <Field label="Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
            <Field label="Time" type="time" value={form.time} onChange={(v) => setForm({ ...form, time: v })} />
          </div>

          <div className="mt-4">
            <label className="eyebrow">Notes (optional)</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="mt-2 w-full rounded-sm border border-border bg-input px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none"
              placeholder="Injuries, goals, anything we should know."
            />
          </div>

          <button
            type="submit"
            className="mt-8 w-full inline-flex items-center justify-center rounded-sm bg-primary px-5 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground hover:shadow-[var(--shadow-glow)] transition-all"
          >
            Confirm booking
          </button>
        </form>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="eyebrow">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-sm border border-border bg-input px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
      />
    </div>
  );
}
