import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Check } from "lucide-react";
import { useState } from "react";
import { CONTACT, destinations } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Get N Go" },
      { name: "description", content: "Get in touch with Get N Go Travel & Tours — WhatsApp, call or email us to plan your Sri Lanka journey." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [done, setDone] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's plan your journey" subtitle="Tell us your dream and our concierge will reply within 2 hours." image={destinations[1].image} />
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <ContactCard icon={<Phone />} label="Call or WhatsApp" value={CONTACT.phone} href={`tel:${CONTACT.phoneRaw}`} />
            <ContactCard icon={<Mail />} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
            <ContactCard icon={<MapPin />} label="Location" value={CONTACT.address} href={CONTACT.location} />
            <a href={CONTACT.location} target="_blank" rel="noreferrer" className="block rounded-3xl overflow-hidden shadow-luxury h-72">
              <iframe
                title="Map"
                className="w-full h-full"
                loading="lazy"
                src="https://www.google.com/maps?q=Colombo,Sri+Lanka&output=embed"
              />
            </a>
          </div>
          <motion.form
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="bg-card border border-border rounded-3xl p-8 shadow-luxury space-y-4 h-fit"
          >
            {done ? (
              <div className="text-center py-10">
                <div className="mx-auto h-14 w-14 rounded-full bg-tropical/20 flex items-center justify-center"><Check className="h-7 w-7 text-tropical" /></div>
                <h3 className="font-display text-2xl mt-4">Message sent</h3>
                <p className="text-sm text-muted-foreground mt-2">We'll be in touch shortly — usually within 2 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="font-display text-2xl">Tell us about your trip</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div><Label className="text-xs">Name</Label><Input required className="mt-1.5 rounded-xl" /></div>
                  <div><Label className="text-xs">Email</Label><Input required type="email" className="mt-1.5 rounded-xl" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div><Label className="text-xs">Travelers</Label><Input type="number" min={1} defaultValue={2} className="mt-1.5 rounded-xl" /></div>
                  <div><Label className="text-xs">Travel month</Label><Input placeholder="June 2026" className="mt-1.5 rounded-xl" /></div>
                </div>
                <div><Label className="text-xs">Your message</Label><Textarea required rows={5} placeholder="What kind of trip are you dreaming of?" className="mt-1.5 rounded-xl" /></div>
                <Button type="submit" className="w-full h-12 rounded-full bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] text-primary-foreground border-0">
                  <Send className="h-4 w-4 mr-2" /> Send message
                </Button>
              </>
            )}
          </motion.form>
        </div>
      </section>
    </>
  );
}

function ContactCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5 hover:shadow-luxury transition-shadow">
      <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-accent/20 to-[oklch(0.78_0.17_60)]/20 flex items-center justify-center text-primary">{icon}</div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </a>
  );
}
