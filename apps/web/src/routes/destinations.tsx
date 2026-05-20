import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { destinations } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations — Get N Go" },
      { name: "description", content: "Explore Sri Lanka's most cinematic destinations — beaches, mountains, wildlife and culture." },
      { property: "og:title", content: "Destinations — Get N Go" },
      { property: "og:description", content: "Explore Sri Lanka's most cinematic destinations." },
      { property: "og:url", content: "/destinations" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Destinations" title="The island, curated" subtitle="Six unmissable corners of Sri Lanka — every one of them worth the journey." image={destinations[0].image} />
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d, i) => (
            <motion.div key={d.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="group relative h-[420px] rounded-3xl overflow-hidden shadow-luxury">
              <img src={d.image} alt={d.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs text-white">{d.region}</div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-display text-3xl">{d.name}</h3>
                <p className="text-white/75 text-sm mt-1">{d.tagline}</p>
                <Link to="/tours" className="mt-4 inline-flex items-center text-accent text-sm">Find tours <ChevronRight className="ml-1 h-4 w-4" /></Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  ),
});
