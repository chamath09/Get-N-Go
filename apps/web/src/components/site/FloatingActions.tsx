import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Check } from "lucide-react";
import { CONTACT } from "@/lib/data";

const langs = [
  { code: "en", label: "English" },
  { code: "si", label: "සිංහල" },
  { code: "ta", label: "தமிழ்" },
];

export function FloatingActions() {
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Language — bottom left */}
      <div className="fixed bottom-5 left-5 z-50">
        <div className="relative">
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute bottom-14 left-0 glass-dark rounded-2xl p-2 min-w-[160px] shadow-luxury text-white"
              >
                {langs.map((l) => (
                  <li key={l.code}>
                    <button
                      onClick={() => { setLang(l.code); setOpen(false); }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm hover:bg-white/10"
                    >
                      <span>{l.label}</span>
                      {lang === l.code && <Check className="h-4 w-4 text-accent" />}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen((o) => !o)}
            className="glass-dark h-12 px-4 rounded-full flex items-center gap-2 text-white text-sm shadow-luxury"
            aria-label="Change language"
          >
            <Globe className="h-4 w-4 text-accent" />
            <span className="uppercase tracking-wider">{lang}</span>
          </motion.button>
        </div>
      </div>

      {/* WhatsApp — bottom right */}
      <a
        href={`https://wa.me/${CONTACT.whatsapp}?text=Hi%20Get%20N%20Go!%20I'd%20love%20to%20plan%20a%20trip.`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50"
      >
        <span className="relative inline-flex">
          <motion.span
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-[#25D366]"
          />
          <motion.span
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="relative h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-luxury"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M20 3.5A11 11 0 0 0 3.4 18l-1.4 5 5.1-1.3A11 11 0 1 0 20 3.5Zm-8 19.1a9 9 0 0 1-4.6-1.3l-.3-.2-3 .8.8-2.9-.2-.3A9.1 9.1 0 1 1 12 22.6Zm5-6.7c-.3-.2-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5s0-.4 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3 0-.1-.2-.2-.5-.3Z"/></svg>
          </motion.span>
        </span>
      </a>
    </>
  );
}
