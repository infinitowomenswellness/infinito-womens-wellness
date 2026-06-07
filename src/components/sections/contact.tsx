"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section id="contacto" className="section-padding bg-[var(--color-bg-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading
              label="Contacto"
              title={
                <>
                  Hablemos de{" "}
                  <span className="gradient-text">tu próximo paso</span>
                </>
              }
              subtitle="Ya sea para una conferencia, colaboración editorial o simplemente hacer una pregunta, estamos aquí."
              centered={false}
            />

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 p-4 bg-elevated rounded-2xl border border-subtle">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted">Email</div>
                  <div className="text-sm font-medium text-[var(--color-text)]">{SITE.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-elevated rounded-2xl border border-subtle">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <MessageSquare size={18} className="text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted">Tiempo de respuesta</div>
                  <div className="text-sm font-medium text-[var(--color-text)]">
                    Menos de 48 horas hábiles
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-elevated border border-subtle rounded-3xl p-8"
          >
            {status === "sent" ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Send size={28} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-text)] mb-2">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-muted">
                  Te responderemos en menos de 48 horas hábiles.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-card border border-subtle rounded-xl px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-card border border-subtle rounded-xl px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted mb-2">
                    Tipo de consulta
                  </label>
                  <select className="w-full bg-card border border-subtle rounded-xl px-4 py-3 text-sm text-[var(--color-text)] focus:outline-none focus:border-accent/50 transition-colors">
                    <option value="">Selecciona una opción</option>
                    <option value="conferencia">Conferencia / Ponencia</option>
                    <option value="programa">Programa de bienestar</option>
                    <option value="prensa">Prensa / Medios</option>
                    <option value="colaboracion">Colaboración</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-card border border-subtle rounded-xl px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors resize-none"
                    placeholder="Cuéntanos más sobre tu proyecto o consulta..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Enviando..." : "Enviar mensaje"}
                  {status !== "sending" && <Send size={16} />}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
