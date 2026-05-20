import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Check, MapPin, Users } from "lucide-react";
import { getVehicle, getCategory, CONTACT } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/vehicles/$slug/$vehicle/book")({
  loader: ({ params }) => {
    const cat = getCategory(params.slug);
    const v = getVehicle(params.slug, params.vehicle);
    if (!cat || !v) throw notFound();
    return { cat, v };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `Book ${loaderData.v.name} — Get N Go` },
      { name: "description", content: `Reserve the ${loaderData.v.name} from $${loaderData.v.price}/day with Get N Go.` },
    ] : [],
  }),
  component: BookPage,
  notFoundComponent: () => <div className="pt-40 text-center">Vehicle not found.</div>,
});

function BookPage() {
  const { v, cat } = Route.useLoaderData();
  const [days, setDays] = useState(3);
  const [done, setDone] = useState(false);
  const total = days * v.price;

  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/vehicles/$slug" params={{ slug: cat.slug }} className="text-sm text-muted-foreground hover:text-primary">← Back to {cat.name}</Link>
        <h1 className="font-display text-4xl md:text-5xl mt-3">Book {v.name}</h1>

        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-card border border-border rounded-3xl overflow-hidden shadow-luxury">
            <img src={v.image} alt={v.name} className="w-full h-72 object-cover" />
            <div className="p-7">
              <div className="grid grid-cols-3 gap-3 text-sm">
                <Stat label="Seats" value={String(v.passengers)} />
                <Stat label="Luggage" value={String(v.luggage)} />
                <Stat label="Transmission" value={v.transmission} />
              </div>
              <h3 className="mt-6 font-display text-xl">Features</h3>
              <ul className="mt-3 grid sm:grid-cols-2 gap-2">
                {v.features.map((f: string) => <li key={f} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-accent" />{f}</li>)}
              </ul>
            </div>
          </div>

          <aside className="bg-card border border-border rounded-3xl p-7 h-fit shadow-luxury">
            {done ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                <div className="mx-auto h-14 w-14 rounded-full bg-tropical/20 flex items-center justify-center"><Check className="h-7 w-7 text-tropical" /></div>
                <h3 className="font-display text-2xl mt-4">Request received</h3>
                <p className="text-sm text-muted-foreground mt-2">We'll confirm your booking on WhatsApp within 2 hours.</p>
                <Button asChild className="mt-5 rounded-full w-full"><a href={`https://wa.me/${CONTACT.whatsapp}?text=Hi!%20I%20just%20requested%20${v.name}`} target="_blank" rel="noreferrer">Open WhatsApp</a></Button>
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Booking</div>
                <div>
                  <Label className="text-xs"><MapPin className="inline h-3.5 w-3.5 mr-1" /> Pickup location</Label>
                  <Input required defaultValue="Colombo Airport (CMB)" className="mt-1.5 rounded-xl" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs"><Calendar className="inline h-3.5 w-3.5 mr-1" /> Start date</Label>
                    <Input required type="date" className="mt-1.5 rounded-xl" />
                  </div>
                  <div>
                    <Label className="text-xs">Days</Label>
                    <Input required type="number" min={1} max={60} value={days} onChange={e => setDays(Math.max(1, +e.target.value || 1))} className="mt-1.5 rounded-xl" />
                  </div>
                </div>
                <div>
                  <Label className="text-xs"><Users className="inline h-3.5 w-3.5 mr-1" /> Your name</Label>
                  <Input required placeholder="Full name" className="mt-1.5 rounded-xl" />
                </div>
                <div>
                  <Label className="text-xs">Email or phone</Label>
                  <Input required placeholder="you@email.com" className="mt-1.5 rounded-xl" />
                </div>
                <div className="pt-3 border-t border-border flex items-end justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">${v.price} × {days} days</div>
                    <div className="font-display text-3xl text-primary">${total}</div>
                  </div>
                </div>
                <Button type="submit" className="w-full rounded-full h-12 bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] text-primary-foreground border-0">Request booking</Button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-secondary/60 rounded-xl px-3 py-2.5 text-center">
      <div className="font-display text-lg">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
