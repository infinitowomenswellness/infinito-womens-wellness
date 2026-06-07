"use client";
import { motion } from "framer-motion";

const STATS = [
  { value: "100K+", label: "Mujeres transformadas", desc: "En 18 países del mundo" },
  { value: "3", label: "Libros bestseller", desc: "Amazon Latinoamérica" },
  { value: "500+", label: "Conferencias", desc: "En 4 continentes" },
  { value: "98%", label: "Satisfacción", desc: "De participantes en programas" },
  { value: "15", label: "Años de experiencia", desc: "Investigación y práctica" },
  { value: "50+", label: "Medios de comunicación", desc: "Apariciones en TV, radio y prensa" },
];

export function Stats() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card border border-subtle rounded-2xl p-6 text-center group hover:border-accent/50 transition-colors"
            >
              <div className="text-3xl font-bold gradient-text mb-1 group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[var(--color-text)] mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-muted">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
