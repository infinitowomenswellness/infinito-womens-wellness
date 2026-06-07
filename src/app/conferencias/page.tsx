import { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Mic, Globe, Users, Award, CheckCircle2, Calendar } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Conferencias y Ponencias de Bienestar Femenino",
  description:
    "Contrata a Sofía Infinito para tu próximo evento corporativo, congreso o retiro. Conferencias magistrales sobre bienestar femenino, neurociencia y liderazgo consciente.",
  path: "/conferencias",
  keywords: [
    "conferencia bienestar femenino",
    "ponente wellness",
    "keynote salud mujer",
    "workshop bienestar corporativo",
    "speaker mindfulness",
  ],
});

const EVENTS = [
  {
    event: "Forbes Women Summit",
    location: "Madrid, España",
    year: 2024,
    topic: "Liderazgo femenino y bienestar en la era post-pandemia",
  },
  {
    event: "Summit de Mujeres Líderes",
    location: "Ciudad de México",
    year: 2024,
    topic: "Neurociencia del cambio: cómo liderar desde el bienestar",
  },
  {
    event: "Congreso Internacional de Nutrición",
    location: "Buenos Aires",
    year: 2023,
    topic: "Nutrición cíclica y salud hormonal femenina",
  },
  {
    event: "TEDx Barcelona",
    location: "Barcelona",
    year: 2023,
    topic: "El bienestar como acto político",
  },
  {
    event: "Google Women@",
    location: "San Francisco (virtual)",
    year: 2023,
    topic: "Mindfulness y productividad: más allá de la meditación",
  },
  {
    event: "ONU Mujeres",
    location: "Ginebra",
    year: 2022,
    topic: "Bienestar integral como pilar del empoderamiento femenino",
  },
];

const CONFERENCE_FAQS = [
  {
    question: "¿Cuál es el proceso para contratar una conferencia?",
    answer:
      "Completa el formulario de contacto indicando tu evento, audiencia y fecha tentativa. Nuestro equipo te responde en 48 horas con disponibilidad y propuesta.",
  },
  {
    question: "¿En qué idiomas puede dar conferencias?",
    answer:
      "Sofía imparte sus conferencias en español e inglés con el mismo nivel de profundidad y energía.",
  },
  {
    question: "¿Viaja a eventos internacionales?",
    answer:
      "Sí, disponible para eventos presenciales en todo el mundo y para conferencias virtuales con audiencias globales.",
  },
  {
    question: "¿Hace conferencias virtuales?",
    answer:
      "Sí, contamos con setup profesional de streaming para conferencias, workshops y masterclasses virtuales.",
  },
];

export default function ConferenciasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Conferencias", url: `${SITE.url}/conferencias` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(CONFERENCE_FAQS)),
        }}
      />

      <div className="pt-24">
        {/* Hero */}
        <section className="section-padding text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block">
              Conferencias
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Transforma a tu{" "}
              <span className="gradient-text">audiencia</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
              Conferencias que combinan rigor científico, historias poderosas y herramientas
              prácticas para crear impacto real y duradero.
            </p>
            <a
              href="/#contacto"
              className="inline-flex items-center gap-2 bg-accent text-black font-semibold rounded-full px-8 py-4 hover:opacity-90 transition-opacity text-lg"
            >
              Solicitar disponibilidad
            </a>
          </div>
        </section>

        {/* Formats */}
        <section className="section-padding bg-[var(--color-bg-card)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Formatos disponibles
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Mic,
                  title: "Keynote",
                  duration: "45-90 minutos",
                  desc: "Conferencia magistral de alto impacto para audiencias de 50 a 5,000 personas.",
                },
                {
                  icon: Users,
                  title: "Workshop",
                  duration: "Medio día / Día completo",
                  desc: "Talleres interactivos donde los participantes practican las herramientas.",
                },
                {
                  icon: Globe,
                  title: "Virtual",
                  duration: "Flexible",
                  desc: "Formato online con la misma energía e impacto que los presenciales.",
                },
                {
                  icon: Award,
                  title: "Retiro",
                  duration: "1-3 días",
                  desc: "Experiencias inmersivas de transformación profunda para equipos o grupos.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-elevated border border-subtle rounded-3xl p-6"
                >
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                    <f.icon size={22} className="text-accent" />
                  </div>
                  <h3 className="font-bold text-[var(--color-text)] mb-1">{f.title}</h3>
                  <p className="text-xs text-accent mb-3">{f.duration}</p>
                  <p className="text-sm text-muted">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Past events */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Eventos recientes
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {EVENTS.map((ev) => (
                <div
                  key={ev.event}
                  className="bg-card border border-subtle rounded-2xl p-6 hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs bg-accent/20 text-accent rounded-full px-3 py-1 font-semibold">
                      {ev.year}
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Globe size={12} /> {ev.location}
                    </span>
                  </div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">{ev.event}</h3>
                  <p className="text-sm text-muted italic">"{ev.topic}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-[var(--color-bg-card)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Preguntas frecuentes
            </h2>
            <div className="space-y-4">
              {CONFERENCE_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-elevated border border-subtle rounded-2xl p-6"
                >
                  <h3 className="font-bold text-[var(--color-text)] mb-2 flex items-start gap-2">
                    <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" />
                    {faq.question}
                  </h3>
                  <p className="text-sm text-muted pl-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding text-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <Calendar size={48} className="text-accent mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              ¿Lista para llevar el bienestar a tu evento?
            </h2>
            <p className="text-muted mb-8">
              Agenda tuyo hoy. Disponibilidad limitada para {new Date().getFullYear()}.
            </p>
            <a
              href="/#contacto"
              className="inline-flex items-center gap-2 bg-accent text-black font-semibold rounded-full px-8 py-4 hover:opacity-90 transition-opacity"
            >
              Solicitar conferencia
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
