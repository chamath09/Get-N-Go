import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Search } from "lucide-react";
import { tours } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/tours/")({
  head: () => ({
    meta: [
      { title: "Tour Packages — Get N Go" },
      { name: "description", content: "Multi-day curated Sri Lanka tours: cultural, coastal, wildlife and luxury journeys." },
      { property: "og:title", content: "Tour Packages — Get N Go" },
      { property: "og:url", content: "/tours" },
    ],
    links: [{ rel: "canonical", href: "/tours" }],
  }),
  component: ToursList,
});

function ToursList() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "short" | "long">("all");
  const filtered = tours.filter(t =>
    t.name.toLowerCase().includes(q.toLowerCase()) &&
    (filter === "all" || (filter === "short" ? t.days <= 5 : t.days > 5))
  );
  return (
    <>
      <PageHero eyebrow="Tour packages" title="Journeys, tailor-made" subtitle="Curated multi-day experiences across Sri Lanka." image={tours[0].image} />
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search tours..." value={q} onChange={(e) => setQ(e.target.value)} className="pl-11 h-12 rounded-full" />
          </div>
          <div className="flex gap-2">
            {([["all","All"],["short","≤ 5 days"],["long","6+ days"]] as const).map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                className={`px-5 h-12 rounded-full text-sm transition ${filter === k ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>{l}</button>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t, i) => (
            <motion.div key={t.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="bg-card rounded-3xl overflow-hidden shadow-luxury group">
              <div className="relative h-56 overflow-hidden">
                <img src={t.image} alt={t.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-3 right-3 glass-dark rounded-full px-3 py-1 text-xs text-white">{t.days} days</div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl">{t.name}</h3>
                <div className="mt-2 text-sm text-muted-foreground line-clamp-2">{t.highlights.join(" · ")}</div>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">From</div>
                    <div className="font-display text-2xl text-primary">${t.price}<span className="text-xs text-muted-foreground"> /pp</span></div>
                  </div>
                  <Button asChild size="sm" className="rounded-full"><Link to="/tours/$slug" params={{ slug: t.slug }}>View tour</Link></Button>
                </div>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && <div className="col-span-full text-center text-muted-foreground py-12">No tours match your search.</div>}
        </div>
      </section>
    </>
  );
}
