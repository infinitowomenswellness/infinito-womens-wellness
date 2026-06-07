"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="testimonios" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Testimonios"
          title={
            <>
              Lo que dicen las{" "}
              <span className="gradient-text">mujeres que transformaron</span>
              {" "}su vida
            </>
          }
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-card border border-subtle rounded-3xl p-6 flex flex-col gap-4 hover:border-accent/40 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-accent fill-current" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative">
                <Quote size={24} className="text-accent/20 absolute -top-2 -left-1" />
                <p className="text-sm text-muted leading-relaxed pl-5">{t.quote}</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[var(--color-border)]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <div className="font-semibold text-sm text-[var(--color-text)]">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
                {t.program && (
                  <span className="ml-auto text-xs bg-accent/10 text-accent rounded-full px-2 py-1">
                    {t.program}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
