import { createFileRoute } from "@tanstack/react-router";
import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Titan Fitness Pro" },
      { name: "description", content: "Visit, call or email Titan Fitness Pro Melbourne. 142 Collins Street, VIC 3000." },
      { property: "og:title", content: "Contact — Titan Fitness Pro" },
      { property: "og:description", content: "Visit, call or email us." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email.includes("@") || !form.message) {
      toast.error("Please complete every field.");
      return;
    }
    toast.success("Message received. A coach will reply within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Come find us.
        </h1>
      </section>

      <section className="container-x pb-32 grid lg:grid-cols-2 gap-12">
        <div>
          <ul className="space-y-6">
            {[
              { Icon: MapPin, label: "Location", body: "142 Collins Street\nMelbourne, VIC 3000" },
              { Icon: Phone, label: "Phone", body: "+61 3 9000 1234" },
              { Icon: Mail, label: "Email", body: "hello@titanfitness.pro" },
              { Icon: Clock, label: "Hours", body: "Mon–Fri · 05:00–23:00\nSat–Sun · 07:00–21:00" },
            ].map(({ Icon, label, body }) => (
              <li key={label} className="flex gap-4 border-b border-border pb-6">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="eyebrow">{label}</p>
                  <p className="mt-1 whitespace-pre-line text-foreground/90">{body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 aspect-[4/3] overflow-hidden rounded-sm border border-border">
            <iframe
              title="Titan Melbourne location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=144.9648%2C-37.8175%2C144.9748%2C-37.8125&layer=mapnik&marker=-37.8150%2C144.9698"
              className="h-full w-full grayscale"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-sm border border-border bg-card p-8 h-fit">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight">Send a message</h2>
          <div className="mt-6 space-y-4">
            <div>
              <label className="eyebrow">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full rounded-sm border border-border bg-input px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="eyebrow">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full rounded-sm border border-border bg-input px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="eyebrow">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-2 w-full rounded-sm border border-border bg-input px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-sm bg-primary px-5 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Send message
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
