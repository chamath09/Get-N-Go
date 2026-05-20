import { Link } from "@tanstack/react-router";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { CONTACT } from "@/lib/data";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M19.6 6.6a5.6 5.6 0 0 1-3.4-1.2 5.6 5.6 0 0 1-2-3.4h-3.5v13.4a2.6 2.6 0 1 1-1.8-2.5V9.2a6.1 6.1 0 1 0 5.3 6V9.6a8.9 8.9 0 0 0 5.4 1.8V7.9c0-.4 0-.9 0-1.3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-32 gradient-hero text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_10%,white,transparent_40%),radial-gradient(circle_at_80%_90%,var(--sunset),transparent_45%)]" />
      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-10 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="Get N Go" className="h-12 w-12 rounded-full ring-2 ring-white/30" />
            <div>
              <div className="font-display text-2xl">Get N Go</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-accent">Travel & Tours</div>
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            Curated luxury journeys across Sri Lanka — from misty tea country to turquoise coastlines.
          </p>
          <div className="flex gap-3 mt-6">
            <a href={CONTACT.facebook} target="_blank" rel="noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:bg-accent/30 transition">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={CONTACT.tiktok} target="_blank" rel="noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:bg-accent/30 transition">
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:bg-accent/30 transition">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M20 3.5A11 11 0 0 0 3.4 18l-1.4 5 5.1-1.3A11 11 0 1 0 20 3.5Zm-8 19.1a9 9 0 0 1-4.6-1.3l-.3-.2-3 .8.8-2.9-.2-.3A9.1 9.1 0 1 1 12 22.6Zm5-6.7c-.3-.2-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5s0-.4 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3 0-.1-.2-.2-.5-.3Z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/destinations" className="hover:text-accent">Destinations</Link></li>
            <li><Link to="/tours" className="hover:text-accent">Tour Packages</Link></li>
            <li><Link to="/vehicles" className="hover:text-accent">Vehicles</Link></li>
            <li><Link to="/gallery" className="hover:text-accent">Gallery</Link></li>
            <li><Link to="/blog" className="hover:text-accent">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
            <li><a href={CONTACT.location} target="_blank" rel="noreferrer" className="hover:text-accent">Find us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Get in touch</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-accent" /><a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a></li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-accent" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-accent" />{CONTACT.address}</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <div>© {new Date().getFullYear()} Get N Go Travel & Tours. All rights reserved.</div>
          <div>Crafted with care in Sri Lanka 🇱🇰</div>
        </div>
      </div>
    </footer>
  );
}
