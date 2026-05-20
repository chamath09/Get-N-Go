import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Search, MapPin, Calendar, Users, Star,
  ShieldCheck, Sparkles, Headphones, Car, ChevronRight, Quote, Plus, Minus,
} from "lucide-react";
import { useEffect, useState } from "react";
import hero from "@/assets/hero-1.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/site/SectionHeader";
import {
  destinations, tours, vehicleCategories, testimonials, stats, galleryItems, faqs, CONTACT,
} from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Get N Go — Luxury Sri Lanka Travel & Tours" },
      { name: "description", content: "Cinematic Sri Lanka journeys, private chauffeurs, and curated tours. Book your premium island escape with Get N Go." },
      { property: "og:title", content: "Get N Go — Luxury Sri Lanka Travel & Tours" },
      { property: "og:description", content: "Cinematic Sri Lanka journeys, private chauffeurs, and curated tours." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <SearchBar />
      <FeaturedDestinations />
      <PopularTours />
      <VehicleCategoriesSection />
      <Experiences />
      <WhyChooseUs />
      <Stats />
      <Testimonials />
      <GalleryStrip />
      <FAQ />
      <WhatsAppCTA />
    </>
  );
}

/* HERO */
function Hero() {
  const slides = [destinations[2].image, destinations[0].image, destinations[4].image];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden text-white">
      <img src={hero} alt="Sri Lanka coastline" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.13_0.05_252)]/85 via-[oklch(0.18_0.06_252)]/70 to-[oklch(0.32_0.12_252)]/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,oklch(0.78_0.17_60_/_0.25),transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-20 grid lg:grid-cols-2 gap-12 items-center min-h-[100svh]">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" /> Luxury Sri Lanka Travel
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05]"
          >
            Wander the <span className="text-gradient italic">pearl</span><br />
            of the Indian Ocean
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed"
          >
            Cinematic tours, private chauffeurs and tailor-made journeys across Sri Lanka's beaches, mountains and ancient cities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] hover:opacity-90 text-primary-foreground border-0 shadow-glow h-12 px-7">
              <Link to="/tours">Book Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full glass border-white/30 text-white hover:bg-white/10 h-12 px-7">
              <Link to="/destinations">Explore destinations</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            className="mt-12 flex items-center gap-6 text-sm text-white/75"
          >
            <div className="flex -space-x-2">
              {[47, 12, 49, 33].map((n) => (
                <img key={n} src={`https://i.pravatar.cc/40?img=${n}`} alt="" className="h-8 w-8 rounded-full ring-2 ring-white/40" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-accent">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-accent" />)}
              </div>
              <div className="text-xs">8,500+ travelers · 9.8 rating</div>
            </div>
          </motion.div>
        </div>

        {/* Right: layered glass cards */}
        <div className="relative h-[520px] hidden lg:block">
          {/* main slider card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute top-4 right-4 w-[78%] h-[80%] rounded-3xl overflow-hidden shadow-luxury"
          >
            {slides.map((s, idx) => (
              <motion.img
                key={idx} src={s} alt=""
                animate={{ opacity: i === idx ? 1 : 0, scale: i === idx ? 1 : 1.06 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 to-transparent">
              <div className="text-xs uppercase tracking-[0.2em] text-accent">Featured</div>
              <div className="font-display text-2xl">{destinations[i % destinations.length].name}</div>
              <div className="text-xs text-white/70">{destinations[i % destinations.length].tagline}</div>
            </div>
            <div className="absolute top-4 left-4 flex gap-1.5">
              {slides.map((_, idx) => (
                <span key={idx} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-accent" : "w-1.5 bg-white/50"}`} />
              ))}
            </div>
          </motion.div>

          {/* booking widget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="absolute -bottom-2 left-0 w-[60%] glass-dark rounded-2xl p-5 shadow-luxury animate-float"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-accent mb-3">Quick booking</div>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /><span>Anywhere in Sri Lanka</span></div>
              <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-accent" /><span>Flexible dates</span></div>
              <div className="flex items-center gap-2"><Users className="h-4 w-4 text-accent" /><span>2 travelers</span></div>
            </div>
            <Button asChild size="sm" className="mt-4 w-full rounded-full bg-accent text-primary-foreground hover:opacity-90 border-0">
              <Link to="/contact">Check availability</Link>
            </Button>
          </motion.div>

          {/* stat card */}
          <motion.div
            initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
            className="absolute top-0 right-0 glass-dark rounded-2xl px-5 py-4 shadow-luxury animate-float-slow"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent to-[oklch(0.78_0.17_60)] flex items-center justify-center"><Star className="h-5 w-5 text-primary" /></div>
              <div>
                <div className="font-display text-xl leading-none">9.8</div>
                <div className="text-[10px] text-white/70">From 2,400 reviews</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-[10px] uppercase tracking-[0.3em] flex flex-col items-center gap-2"
      >
        Scroll
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="h-8 w-px bg-white/40" />
      </motion.div>
    </section>
  );
}

/* SEARCH */
function SearchBar() {
  return (
    <section className="relative -mt-20 z-10 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="max-w-5xl mx-auto glass-dark rounded-2xl p-4 shadow-luxury text-white"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Field icon={<MapPin className="h-4 w-4" />} label="Destination" value="All Sri Lanka" />
          <Field icon={<Calendar className="h-4 w-4" />} label="Dates" value="Pick your dates" />
          <Field icon={<Users className="h-4 w-4" />} label="Travelers" value="2 adults" />
          <Button asChild className="h-full rounded-xl bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] text-primary-foreground hover:opacity-90 border-0">
            <Link to="/tours"><Search className="h-4 w-4 mr-2" /> Search tours</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
function Field({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-white/5 rounded-xl px-4 py-3 border border-white/10">
      <div className="text-[10px] uppercase tracking-[0.2em] text-white/60 flex items-center gap-2">{icon}{label}</div>
      <div className="text-sm mt-0.5">{value}</div>
    </div>
  );
}

/* DESTINATIONS */
function FeaturedDestinations() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Featured destinations" title="Where the island calls you" subtitle="From misty hill country to turquoise southern beaches — handpicked corners of Sri Lanka worth losing yourself in." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to="/destinations" className="group block relative h-[420px] rounded-3xl overflow-hidden shadow-luxury">
                <img src={d.image} alt={d.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs text-white">{d.region}</div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-3xl">{d.name}</h3>
                  <p className="text-white/75 text-sm mt-1">{d.tagline}</p>
                  <div className="mt-4 inline-flex items-center text-accent text-sm">
                    Explore <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* TOURS */
function PopularTours() {
  return (
    <section className="py-28 px-6 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Tour packages" title="Crafted journeys, your way" subtitle="Curated multi-day experiences with private guides, premium stays and the kind of moments that linger long after the flight home." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tours.slice(0, 6).map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-3xl overflow-hidden shadow-luxury group"
            >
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
                  <Button asChild size="sm" className="rounded-full">
                    <Link to="/tours/$slug" params={{ slug: t.slug }}>View tour</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/tours">See all tours <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

/* VEHICLE CATEGORIES */
function VehicleCategoriesSection() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Move in style" title="Vehicles for every journey" subtitle="From iconic tuk tuks to chauffeur-driven Mercedes — pick your ride and we'll handle the rest." />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {vehicleCategories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Link to="/vehicles/$slug" params={{ slug: c.slug }} className="group block relative h-56 rounded-2xl overflow-hidden shadow-luxury">
                <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="font-display text-lg">{c.name}</div>
                  <div className="text-xs text-white/70">From ${c.from}/day</div>
                </div>
                <div className="absolute top-3 right-3 h-9 w-9 rounded-full glass flex items-center justify-center group-hover:bg-accent transition">
                  <Car className="h-4 w-4 text-white" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* EXPERIENCES */
function Experiences() {
  const items = [
    { title: "Private safari sunrise", img: destinations[4].image, tag: "Wildlife" },
    { title: "Tea country rail journey", img: destinations[3].image, tag: "Scenic" },
    { title: "Sunset whale cruise", img: destinations[2].image, tag: "Coastal" },
  ];
  return (
    <section className="relative py-28 px-6 text-white overflow-hidden">
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(0.78_0.17_60_/_0.3),transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader eyebrow="Signature experiences" title="Moments that move you" subtitle="Beyond sightseeing — handpicked encounters that make Sri Lanka unforgettable." />
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="relative h-[420px] rounded-3xl overflow-hidden group">
              <img src={it.img} alt={it.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-accent">{it.tag}</div>
                <h3 className="font-display text-2xl mt-1">{it.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* WHY */
function WhyChooseUs() {
  const items = [
    { icon: ShieldCheck, title: "Trusted & insured", text: "Licensed operator with comprehensive insurance on every journey." },
    { icon: Sparkles, title: "Curated luxury", text: "Hand-picked stays, chauffeurs and experiences — never templated." },
    { icon: Headphones, title: "24/7 concierge", text: "A real human at the end of every WhatsApp message, day or night." },
    { icon: Star, title: "9.8 / 10 rated", text: "Two thousand five-star reviews from travelers in 40+ countries." },
  ];
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Why Get N Go" title="A different kind of travel company" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-3xl p-7 hover:shadow-luxury transition-shadow">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-accent/20 to-[oklch(0.78_0.17_60)]/20 flex items-center justify-center text-primary">
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* STATS */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const dur = 1400;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      setN(Math.floor(to * (0.2 + 0.8 * (1 - Math.pow(1 - p, 3)))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [to]);
  return <>{n.toLocaleString()}{suffix}</>;
}
function Stats() {
  return (
    <section className="py-20 px-6 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <div className="font-display text-5xl text-accent"><Counter to={s.value} suffix={s.suffix} /></div>
            <div className="mt-2 text-sm text-primary-foreground/70 uppercase tracking-[0.2em]">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* TESTIMONIALS */
function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="py-28 px-6 bg-secondary/40">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow="Travelers" title="Stories worth telling" />
        <div className="relative h-[280px] sm:h-[230px]">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={false}
              animate={{ opacity: i === idx ? 1 : 0, y: i === idx ? 0 : 10 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-card rounded-3xl p-8 sm:p-10 shadow-luxury"
              style={{ pointerEvents: i === idx ? "auto" : "none" }}
            >
              <Quote className="h-8 w-8 text-accent/60" />
              <p className="mt-4 text-lg sm:text-xl font-display text-foreground leading-snug">{t.text}</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.country}</div>
                </div>
                <div className="ml-auto flex items-center gap-0.5 text-accent">
                  {[...Array(t.rating)].map((_, k) => <Star key={k} className="h-4 w-4 fill-accent" />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-1.5">
          {testimonials.map((_, idx) => (
            <button key={idx} aria-label={`Testimonial ${idx + 1}`} onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-1.5 bg-border"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* GALLERY */
function GalleryStrip() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader eyebrow="Through the lens" title="Snapshots from the island" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {galleryItems.slice(0, 8).map((g, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className={`relative overflow-hidden rounded-2xl group ${i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}>
              <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute bottom-3 left-3 text-white text-xs opacity-0 group-hover:opacity-100 transition">{g.title}</div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" className="rounded-full"><Link to="/gallery">Open full gallery <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </div>
      </div>
    </section>
  );
}

/* FAQ */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 px-6 bg-secondary/40">
      <div className="max-w-3xl mx-auto">
        <SectionHeader eyebrow="FAQ" title="Quick answers" />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full px-6 py-5 flex items-center justify-between text-left">
                <span className="font-display text-lg">{f.q}</span>
                {open === i ? <Minus className="h-4 w-4 text-accent" /> : <Plus className="h-4 w-4 text-accent" />}
              </button>
              <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} className="overflow-hidden">
                <p className="px-6 pb-6 text-sm text-muted-foreground">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* WHATSAPP CTA */
function WhatsAppCTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden gradient-hero text-white p-10 sm:p-16 shadow-luxury">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,oklch(0.78_0.17_60_/_0.4),transparent_55%)]" />
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-[11px] uppercase tracking-[0.3em] text-accent mb-3">Talk to a human</div>
            <h2 className="font-display text-4xl sm:text-5xl">Ready when you are.</h2>
            <p className="mt-4 text-white/80">Message us on WhatsApp and we'll design your perfect Sri Lanka itinerary — usually within 2 hours.</p>
          </div>
          <div className="flex flex-col sm:flex-row md:justify-end gap-3">
            <Button asChild size="lg" className="rounded-full bg-[#25D366] hover:bg-[#25D366]/90 text-white border-0 h-12 px-7">
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" className="h-5 w-5 mr-2" fill="currentColor"><path d="M20 3.5A11 11 0 0 0 3.4 18l-1.4 5 5.1-1.3A11 11 0 1 0 20 3.5Z"/></svg>
                Chat on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full glass border-white/30 text-white hover:bg-white/10 h-12 px-7">
              <a href={`tel:${CONTACT.phoneRaw}`}>Call {CONTACT.phone}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
