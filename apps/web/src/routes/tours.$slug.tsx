import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock, MapPin } from "lucide-react";
import { getTour } from "@/lib/data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/tours/$slug")({
  loader: ({ params }) => {
    const tour = getTour(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.tour.name} — Get N Go` },
      { name: "description", content: `${loaderData.tour.days}-day curated Sri Lanka tour: ${loaderData.tour.highlights.join(", ")}.` },
      { property: "og:title", content: `${loaderData.tour.name} — Get N Go` },
      { property: "og:image", content: loaderData.tour.image },
      { property: "og:type", content: "product" },
    ] : [],
  }),
  component: TourDetail,
  notFoundComponent: () => <div className="pt-40 text-center">Tour not found.</div>,
});

function TourDetail() {
  const { tour } = Route.useLoaderData();
  return (
    <>
      <section className="relative pt-32 pb-24 px-6 text-white overflow-hidden">
        <img src={tour.image} alt={tour.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-[11px] uppercase tracking-[0.3em] text-accent">Tour package</div>
          <h1 className="font-display text-5xl md:text-6xl mt-3 max-w-3xl">{tour.name}</h1>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="glass rounded-full px-4 py-1.5 flex items-center gap-2"><Clock className="h-4 w-4 text-accent" />{tour.days} days</span>
            <span className="glass rounded-full px-4 py-1.5 flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" />Multi-region</span>
            <span className="glass rounded-full px-4 py-1.5">From <b className="text-accent">${tour.price}</b> /pp</span>
          </div>
        </div>
      </section>
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="font-display text-3xl mb-4">Highlights</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {tour.highlights.map((h: string) => (
                  <li key={h} className="flex items-start gap-2 bg-card border border-border rounded-xl px-4 py-3">
                    <Check className="h-4 w-4 text-accent mt-0.5" /><span className="text-sm">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl mb-4">What's included</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {tour.includes.map((h: string) => (
                  <li key={h} className="flex items-start gap-2"><Check className="h-4 w-4 text-accent mt-0.5" /><span className="text-sm">{h}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="bg-card border border-border rounded-3xl p-7 h-fit shadow-luxury sticky top-28">
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">From</div>
            <div className="font-display text-4xl text-primary">${tour.price}<span className="text-base text-muted-foreground"> /pp</span></div>
            <Button asChild className="mt-5 w-full rounded-full bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] border-0 text-primary-foreground"><Link to="/contact">Book Now</Link></Button>
            <p className="text-xs text-muted-foreground mt-3">Free changes up to 7 days before departure.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
