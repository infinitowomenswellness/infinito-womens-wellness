"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";

const MEDIA = [
  "Forbes", "El País", "Vogue", "CNN en Español",
  "Harvard Business Review", "Expansión", "TED", "BBC Mundo",
];

export function SocialProof() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Prensa"
          title="Reconocida por los mejores medios"
          subtitle="Sofía Infinito ha sido destacada en los medios de comunicación más influyentes del mundo hispanohablante."
        />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MEDIA.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-card border border-subtle rounded-2xl h-16 flex items-center justify-center hover:border-accent/40 transition-colors"
            >
              <span className="text-muted font-semibold text-sm">{name}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="/prensa" className="text-accent text-sm hover:underline">
            Ver todas las apariciones en prensa →
          </a>
        </div>
      </div>
    </section>
  );
}
