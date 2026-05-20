import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Car } from "lucide-react";
import { vehicleCategories } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/vehicles/")({
  head: () => ({
    meta: [
      { title: "Vehicles — Get N Go" },
      { name: "description", content: "Rent or charter vehicles across Sri Lanka — tuk tuks, vans, SUVs and luxury chauffeur cars." },
      { property: "og:url", content: "/vehicles" },
    ],
    links: [{ rel: "canonical", href: "/vehicles" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Vehicles" title="Choose your ride" subtitle="From iconic tuk tuks to chauffeur-driven Mercedes — premium vehicles for every kind of journey." image={vehicleCategories[2].image} />
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicleCategories.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to="/vehicles/$slug" params={{ slug: c.slug }} className="group block bg-card rounded-3xl overflow-hidden shadow-luxury">
                <div className="relative h-56 overflow-hidden">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 right-3 h-9 w-9 rounded-full glass-dark flex items-center justify-center"><Car className="h-4 w-4 text-white" /></div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{c.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm">From <span className="font-display text-lg text-primary">${c.from}</span>/day</div>
                    <span className="text-accent text-sm">View →</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  ),
});
