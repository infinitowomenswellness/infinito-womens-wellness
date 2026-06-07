"use client";
import { motion } from "framer-motion";
import { Mic, Globe, Users, Award } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const SPEAKING_TOPICS = [
  "Bienestar femenino en el entorno corporativo",
  "Neurociencia del cambio y la transformación",
  "Liderazgo femenino consciente",
  "Nutrición y rendimiento cognitivo",
  "Gestión del estrés y prevención del burnout",
  "Mindfulness aplicado al éxito profesional",
];

const FORMATS = [
  { icon: Mic, label: "Keynote", desc: "30-90 min" },
  { icon: Users, label: "Workshop", desc: "Half / Full day" },
  { icon: Globe, label: "Virtual", desc: "Streaming global" },
  { icon: Award, label: "Retiro", desc: "1-3 días" },
];

export function Speaking() {
  return (
    <section id="conferencias" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              label="Conferencias"
              title={
                <>
                  Transforma a tu{" "}
                  <span className="gradient-text">audiencia</span>
                </>
              }
              subtitle="Conferencias magistrales que combinan rigor científico, historias poderosas y herramientas prácticas para transformar a tu audiencia."
              centered={false}
            />

            <div className="mt-8 grid grid-cols-2 gap-4">
              {FORMATS.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card border border-subtle rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <f.icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[var(--color-text)]">{f.label}</div>
                    <div className="text-xs text-muted">{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/conferencias">Solicitar conferencia</Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-card border border-subtle rounded-3xl p-8"
          >
            <h3 className="text-lg font-bold text-[var(--color-text)] mb-6">
              Temas de conferencia
            </h3>
            <ul className="space-y-3">
              {SPEAKING_TOPICS.map((topic, i) => (
                <motion.li
                  key={topic}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-3 text-sm text-muted"
                >
                  <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs flex items-center justify-center font-bold shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {topic}
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
              <p className="text-sm text-accent font-medium">
                🌍 Disponible para eventos en todo el mundo — español e inglés
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
