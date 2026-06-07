"use client";
import { motion } from "framer-motion";
import { BookOpen, Mic, Podcast, Video, Users, Mail } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const ECOSYSTEM = [
  {
    icon: BookOpen,
    title: "Libros",
    description: "Métodos profundos para transformar tu bienestar con rigor científico.",
    link: "/libros",
    cta: "Ver libros",
  },
  {
    icon: Mic,
    title: "Conferencias",
    description: "Keynotes y workshops para empresas, universidades y eventos.",
    link: "/conferencias",
    cta: "Solicitar ponencia",
  },
  {
    icon: Podcast,
    title: "Podcast",
    description: "Episodios semanales con ciencia, historias y herramientas prácticas.",
    link: "https://open.spotify.com/show/infinitowellness",
    cta: "Escuchar",
  },
  {
    icon: Video,
    title: "YouTube",
    description: "Videos educativos sobre bienestar femenino, nutrición y mindfulness.",
    link: "#",
    cta: "Suscribirse",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Únete a miles de mujeres en nuestro espacio privado de crecimiento.",
    link: "#",
    cta: "Unirse",
  },
  {
    icon: Mail,
    title: "Newsletter",
    description: "Cada semana: 1 estudio, 1 herramienta, 1 insight de bienestar.",
    link: "/#contacto",
    cta: "Suscribirme",
  },
];

export function Ecosistema() {
  return (
    <section id="ecosistema" className="section-padding bg-[var(--color-bg-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Ecosistema"
          title={
            <>
              Un universo de{" "}
              <span className="gradient-text">bienestar</span>
            </>
          }
          subtitle="Múltiples formatos para que el conocimiento llegue a ti cuando y como lo necesites."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ECOSYSTEM.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.link}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-elevated border border-subtle rounded-3xl p-6 hover:border-accent/50 transition-all hover:-translate-y-1 block"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <item.icon size={22} className="text-accent" />
              </div>
              <h3 className="font-bold text-[var(--color-text)] mb-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">{item.description}</p>
              <span className="text-accent text-sm font-medium group-hover:underline">
                {item.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
