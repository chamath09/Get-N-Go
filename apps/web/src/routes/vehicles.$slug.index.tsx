import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Briefcase, Cog, Users, CheckCircle2 } from "lucide-react";
import { getCategory } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/vehicles/$slug/")({
  loader: ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.cat.name} — Get N Go Vehicles` },
      { name: "description", content: loaderData.cat.description },
      { property: "og:title", content: `${loaderData.cat.name} — Get N Go` },
      { property: "og:image", content: loaderData.cat.image },
    ] : [],
  }),
  component: CategoryDetail,
  notFoundComponent: () => <div className="pt-40 text-center">Category not found.</div>,
});

function CategoryDetail() {
  const { cat } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Vehicles" title={cat.name} subtitle={cat.description} image={cat.image} />
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cat.vehicles.map((v: any, i: number) => (
            <motion.div key={v.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-card rounded-3xl overflow-hidden shadow-luxury group">
              <div className="relative h-56 overflow-hidden">
                <img src={v.image} alt={v.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] uppercase tracking-wider ${v.available ? "bg-tropical/90 text-primary" : "bg-destructive/90 text-white"}`}>
                  {v.available ? "Available" : "Booked"}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl">{v.name}</h3>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                  <Spec icon={<Users className="h-3.5 w-3.5" />} v={`${v.passengers}`} l="seats" />
                  <Spec icon={<Briefcase className="h-3.5 w-3.5" />} v={`${v.luggage}`} l="bags" />
                  <Spec icon={<Cog className="h-3.5 w-3.5" />} v={v.transmission} l="trans." />
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {v.features.slice(0, 3).map((f: string) => (
                    <span key={f} className="text-[10px] bg-secondary text-secondary-foreground rounded-full px-2.5 py-1 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-accent" />{f}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">From</div>
                    <div className="font-display text-2xl text-primary">${v.price}<span className="text-xs text-muted-foreground"> /day</span></div>
                  </div>
                  <Button asChild size="sm" className="rounded-full">
                    <Link to="/vehicles/$slug/$vehicle/book" params={{ slug: cat.slug, vehicle: v.slug }}>Book Now</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
function Spec({ icon, v, l }: { icon: React.ReactNode; v: string; l: string }) {
  return (
    <div className="bg-secondary/60 rounded-lg px-2.5 py-2">
      <div className="flex items-center gap-1">{icon}<span className="font-medium text-foreground">{v}</span></div>
      <div className="text-[10px]">{l}</div>
    </div>
  );
}
