import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOKS } from "@/data/books";
import { SITE } from "@/lib/site";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Star, ArrowLeft, BookOpen, Tag } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = BOOKS.find((b) => b.slug === slug);
  if (!book) return {};

  return buildMetadata({
    title: `${book.title} — ${book.subtitle}`,
    description: book.description.slice(0, 160),
    path: `/libros/${book.slug}`,
    keywords: book.tags,
    image: book.cover,
  });
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = BOOKS.find((b) => b.slug === slug);
  if (!book) notFound();

  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: {
      "@type": "Person",
      name: SITE.founder.name,
    },
    description: book.description,
    isbn: book.isbn,
    numberOfPages: book.pages,
    datePublished: String(book.year),
    inLanguage: "es",
    genre: book.genre,
    url: `${SITE.url}/libros/${book.slug}`,
    offers: {
      "@type": "Offer",
      url: book.amazonUrl,
      availability: "https://schema.org/InStock",
      priceCurrency: "EUR",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "500",
      bestRating: "5",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Libros", url: `${SITE.url}/libros` },
              { name: book.title, url: `${SITE.url}/libros/${book.slug}` },
            ])
          ),
        }}
      />

      <div className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <a
            href="/libros"
            className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm mb-10"
          >
            <ArrowLeft size={16} /> Todos los libros
          </a>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Cover */}
            <div
              className="aspect-square rounded-3xl flex items-center justify-center border border-[var(--color-border)] sticky top-24"
              style={{
                background:
                  "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 20%, var(--color-bg-elevated)) 0%, var(--color-bg-elevated) 100%)",
              }}
            >
              <div className="text-center p-8">
                <BookOpen size={80} className="text-accent mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-[var(--color-text)]">{book.title}</h2>
                <p className="text-muted mt-2 text-sm">{book.subtitle}</p>
              </div>
            </div>

            {/* Details */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-accent/20 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                  {book.year}
                </span>
                <span className="bg-[var(--color-bg-elevated)] text-muted text-xs px-3 py-1 rounded-full border border-[var(--color-border)]">
                  {book.pages} páginas
                </span>
                <span className="bg-[var(--color-bg-elevated)] text-muted text-xs px-3 py-1 rounded-full border border-[var(--color-border)]">
                  {book.genre}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-3">
                {book.title}
              </h1>
              <p className="text-xl text-accent mb-4">{book.subtitle}</p>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className="text-accent fill-current" />
                  ))}
                </div>
                <span className="text-sm text-muted">5.0 (500+ reseñas)</span>
              </div>

              <p className="text-muted leading-relaxed mb-8">{book.description}</p>

              {/* Highlights */}
              <div className="bg-card border border-subtle rounded-2xl p-6 mb-8">
                <h3 className="font-bold text-[var(--color-text)] mb-4">Destacados</h3>
                <ul className="space-y-3">
                  {book.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm text-muted">
                      <span className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                        ✓
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-xs text-muted bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-3 py-1 rounded-full"
                  >
                    <Tag size={10} /> {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex gap-4">
                <a
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-accent text-black font-semibold rounded-full px-6 py-4 hover:opacity-90 transition-opacity"
                >
                  Comprar en Amazon
                </a>
                <a
                  href="/#contacto"
                  className="flex-1 text-center border border-[var(--color-border)] text-muted font-semibold rounded-full px-6 py-4 hover:border-accent/50 hover:text-accent transition-all"
                >
                  Contratar taller
                </a>
              </div>

              <p className="text-xs text-muted mt-4 text-center">
                ISBN: {book.isbn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
