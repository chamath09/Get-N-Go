import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Globe2, HeartHandshake, Leaf } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { destinations, stats } from "@/lib/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Get N Go" },
      { name: "description", content: "We're a Sri Lankan-born, locally rooted luxury travel company designing premium island journeys for discerning travelers." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="About us" title="Born here. Built for travelers." subtitle="Get N Go is a homegrown Sri Lankan travel studio designing premium, deeply local journeys." image={destinations[3].image} />
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.img initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            src={destinations[5].image} alt="" className="rounded-3xl shadow-luxury h-[460px] object-cover" />
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="text-[11px] uppercase tracking-[0.3em] text-accent">Our story</div>
            <h2 className="font-display text-4xl mt-3">A love letter to the pearl of the Indian Ocean</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Get N Go was founded by a small team of Sri Lankan travel obsessives who got tired of seeing the island reduced to the same tired itineraries. We build journeys that feel personal — slow mornings, hidden viewpoints, dinners with families, and the kind of guides who become friends.
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Today we host travelers from over 40 countries, with private chauffeurs, vetted boutique hotels, and a 24/7 concierge that picks up the WhatsApp at 3am.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 bg-secondary/40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">
          {[
            { icon: Award, t: "Awarded operator", d: "Top-rated Sri Lanka tour operator 2024 & 2025." },
            { icon: Leaf, t: "Sustainable travel", d: "Carbon-conscious itineraries with local partners." },
            { icon: HeartHandshake, t: "Local first", d: "100% Sri Lankan team, drivers and guides." },
            { icon: Globe2, t: "Global travelers", d: "Hosting visitors from 40+ countries." },
          ].map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-3xl p-7">
              <v.icon className="h-7 w-7 text-accent" />
              <h3 className="mt-4 font-display text-xl">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="font-display text-5xl text-accent">{s.value.toLocaleString()}{s.suffix}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] mt-2 text-primary-foreground/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  ),
});
