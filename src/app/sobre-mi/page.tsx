import { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, personSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CheckCircle2, Heart, Star, Award } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Sobre Mí — Sofía Infinito",
  description:
    "Conoce la historia de Sofía Infinito, fundadora de Infinito Women's Wellness. Coach de bienestar certificada, autora bestseller y conferencista internacional.",
  path: "/sobre-mi",
  keywords: [
    "Sofía Infinito",
    "coach bienestar femenino",
    "autora bestseller bienestar",
    "conferencista bienestar",
    "historia Infinito Wellness",
  ],
});

const TIMELINE = [
  {
    year: "2009",
    title: "El inicio",
    desc: "Después de un burnout severo, Sofía comienza su propio viaje de transformación estudiando neurociencia, nutrición y mindfulness.",
  },
  {
    year: "2012",
    title: "Primeros pasos",
    desc: "Abre su primer centro de bienestar en Madrid y empieza a desarrollar el método Infinito.",
  },
  {
    year: "2016",
    title: "Expansión global",
    desc: "El método llega a Latinoamérica. Primera conferencia internacional en Buenos Aires para 2,000 personas.",
  },
  {
    year: "2019",
    title: "Publicación del primer libro",
    desc: "'Infinita Tú' se convierte en bestseller #1 en Amazon Latinoamérica en sus primeras 48 horas.",
  },
  {
    year: "2022",
    title: "Plataforma digital",
    desc: "Lanzamiento de la plataforma online que lleva los programas a mujeres en más de 18 países.",
  },
  {
    year: "2024",
    title: "Hoy",
    desc: "Más de 100,000 mujeres transformadas. Nuevo libro, nuevas conferencias, misma misión.",
  },
];

const CREDENTIALS = [
  "Neurociencia del Comportamiento — UCLA Extension",
  "Nutrición Funcional y Medicina Integrativa — IFM",
  "Master Practitioner en PNL — INLPTA",
  "Mindfulness-Based Stress Reduction — UMASS",
  "Certificación en Yoga Terapéutico — Yoga Alliance 500h",
  "Coaching de Alto Rendimiento — iPEC",
];

export default function SobreMiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Sobre Mí", url: `${SITE.url}/sobre-mi` },
            ])
          ),
        }}
      />

      <div className="pt-24">
        {/* Hero */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-3 block">
                  Mi historia
                </span>
                <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
                  Hola, soy{" "}
                  <span className="gradient-text">Sofía Infinito</span>
                </h1>
                <p className="text-lg text-muted leading-relaxed mb-6">
                  {SITE.founder.bio}
                </p>
                <p className="text-muted leading-relaxed">
                  Mi misión es simple pero poderosa: que cada mujer tenga acceso al conocimiento,
                  las herramientas y el apoyo que necesita para vivir con vitalidad, claridad y
                  propósito. No el bienestar de Instagram, sino el bienestar real que transforma
                  vidas desde adentro.
                </p>
              </div>

              <div className="relative">
                <div
                  className="aspect-[4/5] rounded-3xl flex items-center justify-center border border-[var(--color-border)]"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 15%, var(--color-bg-elevated)) 0%, var(--color-bg-elevated) 100%)",
                  }}
                >
                  <div className="text-center p-8">
                    <div className="w-32 h-32 rounded-full gradient-accent mx-auto flex items-center justify-center text-black text-5xl font-bold mb-6">
                      SI
                    </div>
                    <h2 className="text-2xl font-bold text-[var(--color-text)]">{SITE.founder.name}</h2>
                    <p className="text-muted mt-2">{SITE.founder.title}</p>
                    <div className="flex justify-center gap-1 mt-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={16} className="text-accent fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-[var(--color-bg-card)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-16">
              El camino hasta <span className="gradient-text">aquí</span>
            </h2>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-[var(--color-border)]" />
              <div className="space-y-12">
                {TIMELINE.map((item, i) => (
                  <div
                    key={item.year}
                    className={`flex items-start gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                      <div className="bg-card border border-[var(--color-border)] rounded-2xl p-5 inline-block max-w-xs">
                        <div className="text-accent font-bold mb-1">{item.title}</div>
                        <p className="text-sm text-muted">{item.desc}</p>
                      </div>
                    </div>
                    <div className="relative flex-shrink-0 z-10">
                      <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-black text-xs font-bold">
                        {item.year.slice(2)}
                      </div>
                    </div>
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Formación y <span className="gradient-text">credenciales</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred}
                  className="flex items-center gap-3 bg-card border border-subtle rounded-2xl p-4"
                >
                  <Award size={18} className="text-accent shrink-0" />
                  <span className="text-sm text-muted">{cred}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding bg-[var(--color-bg-card)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Heart size={48} className="text-accent mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Mi compromiso contigo
            </h2>
            <p className="text-xl text-muted leading-relaxed">
              Cada libro que escribo, cada conferencia que imparto, cada pieza de contenido
              que creo tiene un único propósito: darte las herramientas y el conocimiento
              que yo hubiese querido tener cuando más lo necesitaba.
            </p>
            <p className="mt-6 text-muted leading-relaxed">
              El bienestar no es un destino que alcanzas y ya. Es una práctica diaria, una
              relación continua contigo misma. Y en ese camino, quiero ser tu compañera más
              honesta y comprometida.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
