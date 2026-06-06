import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { galleryImages } from "../components/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Titan Fitness Pro" },
      { name: "description", content: "Inside Titan. Equipment, training, recovery and members at work." },
      { property: "og:title", content: "Gallery — Titan Fitness Pro" },
      { property: "og:description", content: "Inside the Titan facility." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <section className="container-x pt-20 pb-12">
        <p className="eyebrow">The Facility</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-balance max-w-4xl">
          Inside the floor.
        </h1>
      </section>

      <section className="container-x pb-32">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 auto-rows-[280px]">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className={
                "overflow-hidden rounded-sm bg-muted " +
                (i % 5 === 0 ? "md:row-span-2" : "")
              }
            >
              <img
                src={src}
                alt="Titan facility"
                loading="lazy"
                className="h-full w-full object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
              />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
