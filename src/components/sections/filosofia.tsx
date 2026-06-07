"use client";
import { motion } from "framer-motion";
import { Brain, Heart, Leaf, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const PILLARS = [
  {
    icon: Brain,
    title: "Mente",
    description:
      "La transformación duradera comienza en la mente. Usamos herramientas basadas en neurociencia para reprogramar patrones limitantes y cultivar una mente de alto rendimiento.",
  },
  {
    icon: Heart,
    title: "Corazón",
    description:
      "El bienestar verdadero incluye la dimensión emocional. Desarrollamos inteligencia emocional, conexiones auténticas y una relación amorosa con una misma.",
  },
  {
    icon: Leaf,
    title: "Cuerpo",
    description:
      "Tu cuerpo es tu hogar. A través de nutrición consciente, movimiento inteligente y descanso profundo, cultivamos una salud vibrante y sostenible.",
  },
  {
    icon: Zap,
    title: "Energía",
    description:
      "La energía lo es todo. Optimizamos tu ritmo circadiano, tus hormonas y tu sistema nervioso para que tengas la vitalidad que mereces cada día.",
  },
];

export function Filosofia() {
  return (
    <section id="filosofia" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Nuestra filosofía"
          title={
            <>
              El bienestar es{" "}
              <span className="gradient-text">integral o no es nada</span>
            </>
          }
          subtitle="No creemos en soluciones fragmentadas. Nuestro enfoque integra mente, corazón, cuerpo y energía para una transformación que dura toda la vida."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-card border border-subtle rounded-3xl p-8 hover:border-accent/50 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <pillar.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
