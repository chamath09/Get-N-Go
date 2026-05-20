import { motion } from "framer-motion";

export function SectionHeader({
  eyebrow, title, subtitle, center = true,
}: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`${center ? "text-center mx-auto" : ""} max-w-2xl mb-12`}
    >
      {eyebrow && (
        <div className="text-[11px] uppercase tracking-[0.3em] text-accent mb-3 font-medium">
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl md:text-5xl text-foreground">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground text-lg">{subtitle}</p>}
    </motion.div>
  );
}
