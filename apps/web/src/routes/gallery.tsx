import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import { galleryItems } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Get N Go" },
      { name: "description", content: "Cinematic photos from Sri Lanka — beaches, wildlife, culture, adventure and luxury travel." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const cats = ["All", "Beaches", "Wildlife", "Culture", "Adventure", "Luxury", "Vehicles"] as const;

function GalleryPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [light, setLight] = useState<string | null>(null);
  const items = cat === "All" ? galleryItems : galleryItems.filter(g => g.category === cat);

  return (
    <>
      <PageHero eyebrow="Gallery" title="Sri Lanka, frame by frame" image={galleryItems[0].src} />
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 h-10 rounded-full text-sm transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"}`}>{c}</button>
            ))}
          </div>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
            {items.map((g, i) => (
              <motion.button
                key={g.title + i}
                layout
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                onClick={() => setLight(g.src)}
                className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl group shadow-luxury"
              >
                <img src={g.src} alt={g.title} loading="lazy" className="w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {light && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLight(null)}
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-6">
            <button onClick={() => setLight(null)} className="absolute top-5 right-5 text-white"><X /></button>
            <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} src={light} className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-luxury" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
