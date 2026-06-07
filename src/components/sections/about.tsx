"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";

const HIGHLIGHTS = [
  "Certificada en Neurociencia del Comportamiento — UCLA",
  "Formación en Nutrición Funcional y Medicina Integrativa",
  "Master Practitioner en PNL y Mindfulness",
  "+15 años de experiencia clínica y coaching",
  "Ponente en TED, Forbes, y Foros Globales",
];

export function About() {
  return (
    <section id="sobre" className="section-padding bg-[var(--color-bg-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-bg-elevated) 0%, color-mix(in srgb, var(--color-accent) 15%, var(--color-bg-elevated)) 100%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full gradient-accent mx-auto flex items-center justify-center text-black text-4xl font-bold mb-4">
                    SI
                  </div>
                  <p className="text-[var(--color-text)] font-semibold">{SITE.founder.name}</p>
                  <p className="text-muted text-sm">{SITE.founder.title}</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 shadow-xl"
            >
              <div className="text-3xl font-bold gradient-text">15+</div>
              <div className="text-xs text-muted">Años de experiencia</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              label="Quién soy"
              title={
                <>
                  Apasionada por el{" "}
                  <span className="gradient-text">bienestar femenino</span>
                </>
              }
              subtitle={SITE.founder.bio}
              centered={false}
            />

            <ul className="mt-8 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" />
                  <span className="text-sm text-muted">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/sobre-mi">
                Conoce mi historia completa
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
