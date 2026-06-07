import { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ExternalLink, Download, Mail } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Prensa — Apariciones en Medios",
  description:
    "Kit de prensa e historial de apariciones de Infinito Women's Wellness en Forbes, El País, Vogue, CNN en Español, TED y más medios internacionales.",
  path: "/prensa",
  keywords: [
    "prensa bienestar femenino",
    "medios Infinito Wellness",
    "kit prensa wellness",
    "apariciones media",
  ],
});

const PRESS_ITEMS = [
  {
    outlet: "Forbes",
    headline: "Las 10 voces del bienestar femenino más influyentes de 2024",
    date: "Octubre 2024",
    type: "Perfil",
    url: "#",
  },
  {
    outlet: "El País",
    headline: "Cómo la neurociencia está transformando el wellness femenino",
    date: "Septiembre 2024",
    type: "Entrevista",
    url: "#",
  },
  {
    outlet: "Vogue España",
    headline: "El bienestar de Sofía Infinito: ciencia y corazón en perfecta armonía",
    date: "Agosto 2024",
    type: "Reportaje",
    url: "#",
  },
  {
    outlet: "CNN en Español",
    headline: "La experta que está revolucionando el bienestar en Latinoamérica",
    date: "Julio 2024",
    type: "Entrevista TV",
    url: "#",
  },
  {
    outlet: "Harvard Business Review",
    headline: "Why Women's Wellness Is the Next Frontier of Corporate Wellbeing",
    date: "Junio 2024",
    type: "Artículo",
    url: "#",
  },
  {
    outlet: "Expansión",
    headline: "Los bestsellers de bienestar que están llegando a los boardrooms",
    date: "Mayo 2024",
    type: "Mención",
    url: "#",
  },
  {
    outlet: "BBC Mundo",
    headline: "El boom del wellness femenino en el mundo hispano",
    date: "Abril 2024",
    type: "Reportaje",
    url: "#",
  },
  {
    outlet: "TED",
    headline: "TEDx Talk: El bienestar como acto político",
    date: "Marzo 2023",
    type: "Talk",
    url: "#",
  },
];

const KIT_ITEMS = [
  "Bio oficial (ES/EN)",
  "Fotografías de alta resolución",
  "Logo e identidad visual",
  "Temas de conferencia",
  "Libros y publicaciones",
  "Hoja de datos y estadísticas",
];

export default function PrensaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Prensa", url: `${SITE.url}/prensa` },
            ])
          ),
        }}
      />

      <div className="pt-24">
        <section className="section-padding text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block">
              Prensa
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              En los mejores{" "}
              <span className="gradient-text">medios del mundo</span>
            </h1>
            <p className="text-xl text-muted">
              Más de 50 apariciones en medios nacionales e internacionales.
            </p>
          </div>
        </section>

        {/* Press items */}
        <section className="section-padding bg-[var(--color-bg-card)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4">
              {PRESS_ITEMS.map((item) => (
                <a
                  key={item.headline}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 bg-elevated border border-subtle rounded-2xl p-6 hover:border-accent/40 transition-all group"
                >
                  <div className="w-20 text-center">
                    <div className="font-bold text-accent text-sm">{item.outlet}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-[var(--color-bg-elevated)] text-muted rounded-full px-2 py-0.5 border border-[var(--color-border)]">
                        {item.type}
                      </span>
                      <span className="text-xs text-muted">{item.date}</span>
                    </div>
                    <p className="font-medium text-[var(--color-text)] group-hover:text-accent transition-colors truncate">
                      {item.headline}
                    </p>
                  </div>
                  <ExternalLink size={16} className="text-muted group-hover:text-accent transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Press Kit */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Kit de <span className="gradient-text">prensa</span>
                </h2>
                <p className="text-muted mb-6">
                  Descarga el kit de prensa completo con todos los recursos que necesitas para
                  cubrir a Sofía Infinito e Infinito Women's Wellness.
                </p>
                <ul className="space-y-3 mb-8">
                  {KIT_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="/press-kit.zip"
                  className="inline-flex items-center gap-2 bg-accent text-black font-semibold rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
                >
                  <Download size={16} /> Descargar Press Kit
                </a>
              </div>
              <div className="bg-card border border-subtle rounded-3xl p-8 text-center">
                <Mail size={40} className="text-accent mx-auto mb-4" />
                <h3 className="font-bold text-[var(--color-text)] mb-2">
                  Contacto para medios
                </h3>
                <p className="text-sm text-muted mb-4">
                  Para entrevistas, declaraciones y colaboraciones con medios:
                </p>
                <a
                  href={`mailto:prensa@infinitowellness.com`}
                  className="text-accent font-medium hover:underline"
                >
                  prensa@infinitowellness.com
                </a>
                <p className="text-xs text-muted mt-3">Respuesta garantizada en 24h</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
