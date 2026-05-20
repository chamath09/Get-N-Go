import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { CONTACT } from "@/lib/data";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/tours", label: "Tours" },
  { to: "/vehicles", label: "Vehicles" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4"
    >
      <nav
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-500 ${
          scrolled
            ? "glass-dark shadow-luxury"
            : "glass-dark border-white/10"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt="Get N Go" className="h-10 w-10 rounded-full object-cover ring-2 ring-white/30 group-hover:ring-accent/70 transition" />
            <div className="hidden sm:block leading-none">
              <div className="font-display text-lg text-white tracking-tight">Get N Go</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-accent">Travel & Tours</div>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = l.to === "/" ? path === "/" : path.startsWith(l.to);
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={`relative px-3 py-2 text-sm rounded-lg transition-colors ${
                      active ? "text-accent" : "text-white/85 hover:text-white"
                    }`}
                  >
                    {l.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 text-xs text-white/80 hover:text-white px-2"
            >
              <Phone className="h-3.5 w-3.5" /> {CONTACT.phone}
            </a>
            <Button asChild className="hidden sm:inline-flex rounded-full bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] hover:opacity-90 text-primary-foreground border-0 shadow-glow">
              <Link to="/contact">Book Now</Link>
            </Button>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-white/10"
            >
              <ul className="flex flex-col p-4 gap-1">
                {links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="block px-3 py-2 rounded-lg text-white/90 hover:bg-white/10"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Button asChild className="w-full rounded-full bg-gradient-to-r from-accent to-[oklch(0.78_0.17_60)] text-primary-foreground border-0">
                    <Link to="/contact">Book Now</Link>
                  </Button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
