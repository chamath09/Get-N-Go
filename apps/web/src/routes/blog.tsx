import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { blogPosts } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Get N Go" },
      { name: "description", content: "Stories, itineraries and guides for traveling Sri Lanka in style." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const cats = ["All", "Itineraries", "Wildlife", "Beaches", "Culture"] as const;

function BlogPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const featured = blogPosts[0];
  const rest = (cat === "All" ? blogPosts.slice(1) : blogPosts.filter(p => p.category === cat));
  return (
    <>
      <PageHero eyebrow="Journal" title="Stories from the island" subtitle="Field notes, itineraries and travel inspiration from our local writers." image={blogPosts[0].image} />
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-10 items-center mb-16">
            <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-luxury">
              <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-accent">{featured.category} · {featured.date}</div>
              <h2 className="font-display text-4xl mt-3">{featured.title}</h2>
              <p className="text-muted-foreground mt-4 text-lg">{featured.excerpt}</p>
              <a className="mt-6 inline-flex text-primary font-medium" href="#">Read article →</a>
            </div>
          </motion.article>

          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 h-10 rounded-full text-sm transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"}`}>{c}</button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p, i) => (
              <motion.article key={p.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-3xl overflow-hidden shadow-luxury group">
                <div className="h-52 overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
                <div className="p-6">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-accent">{p.category} · {p.date}</div>
                  <h3 className="font-display text-xl mt-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{p.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
