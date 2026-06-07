import { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { BOOKS } from "@/data/books";
import { Star, ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Libros de Bienestar Femenino",
  description:
    "Descubre los 3 libros bestseller de Infinito Women's Wellness: Infinita Tú, Cuerpo Sabio y Mente Plena, Vida Plena. Más de 100,000 copias vendidas.",
  path: "/libros",
  keywords: [
    "libros bienestar femenino",
    "Infinita Tú libro",
    "Cuerpo Sabio libro",
    "Mente Plena libro",
    "libros salud mujer",
    "bestseller bienestar",
  ],
});

export default function LibrosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Libros", url: `${SITE.url}/libros` },
            ])
          ),
        }}
      />

      <div className="pt-24">
        {/* Header */}
        <section className="section-padding pb-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block">
              Libros
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Conocimiento que{" "}
              <span className="gradient-text">transforma</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Tres libros. Más de 100,000 mujeres. Una misión: darte las herramientas
              que cambian vidas.
            </p>
          </div>
        </section>

        {/* Books list */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
            {BOOKS.map((book, i) => (
              <div
                key={book.id}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  i % 2 === 1 ? "lg:grid-flow-col" : ""
                }`}
              >
                {/* Book visual */}
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div
                    className="aspect-[4/3] rounded-3xl flex items-center justify-center border border-[var(--color-border)]"
                    style={{
                      background: `linear-gradient(135deg, color-mix(in srgb, var(--color-accent) ${15 + i * 8}%, var(--color-bg-elevated)) 0%, var(--color-bg-elevated) 100%)`,
                    }}
                  >
                    <div className="text-center p-8">
                      <BookOpen size={64} className="text-accent mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-[var(--color-text)]">{book.title}</h3>
                      <p className="text-muted text-sm mt-2">{book.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Book details */}
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-accent/20 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                      {book.year}
                    </span>
                    <span className="text-xs text-muted">{book.pages} páginas</span>
                    <span className="text-xs text-muted">•</span>
                    <span className="text-xs text-muted">{book.genre}</span>
                  </div>

                  <h2 className="text-4xl font-bold text-[var(--color-text)] mb-2">
                    {book.title}
                  </h2>
                  <p className="text-lg text-accent mb-4">{book.subtitle}</p>

                  <div className="flex gap-0.5 mb-6">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={16} className="text-accent fill-current" />
                    ))}
                  </div>

                  <p className="text-muted leading-relaxed mb-6">{book.description}</p>

                  <ul className="space-y-2 mb-8">
                    {book.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-4">
                    <a
                      href={`/libros/${book.slug}`}
                      className="inline-flex items-center gap-2 bg-accent text-black font-semibold rounded-full px-6 py-3 hover:opacity-90 transition-opacity"
                    >
                      Ver más <ArrowRight size={16} />
                    </a>
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--color-border)] text-muted font-semibold rounded-full px-6 py-3 hover:border-accent/50 hover:text-accent transition-all"
                    >
                      Comprar en Amazon
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
