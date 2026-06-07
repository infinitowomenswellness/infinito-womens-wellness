"use client";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { BOOKS } from "@/data/books";
import { Badge } from "@/components/ui/badge";

export function BooksPreview() {
  return (
    <section id="libros" className="section-padding bg-[var(--color-bg-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Libros"
          title={
            <>
              Conocimiento que{" "}
              <span className="gradient-text">transforma</span>
            </>
          }
          subtitle="Tres libros bestseller que han cambiado la vida de más de 100,000 mujeres en todo el mundo."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {BOOKS.map((book, i) => (
            <motion.article
              key={book.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group bg-elevated border border-subtle rounded-3xl overflow-hidden hover:border-accent/50 transition-all hover:-translate-y-1"
            >
              {/* Book cover placeholder */}
              <div className="aspect-[3/2] relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, color-mix(in srgb, var(--color-accent) ${20 + i * 10}%, var(--color-bg-elevated)) 0%, var(--color-bg-elevated) 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-6">
                    <div className="text-4xl mb-3">📖</div>
                    <h3 className="text-lg font-bold text-[var(--color-text)]">{book.title}</h3>
                    <p className="text-xs text-muted mt-1">{book.subtitle}</p>
                  </div>
                </div>
                <Badge variant="accent" className="absolute top-4 left-4">
                  {book.year}
                </Badge>
              </div>

              <div className="p-6">
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={14} className="text-accent fill-current" />
                  ))}
                </div>

                <h3 className="font-bold text-[var(--color-text)] mb-1">{book.title}</h3>
                <p className="text-xs text-muted mb-4">{book.subtitle}</p>

                {/* Highlights */}
                <ul className="space-y-1 mb-5">
                  {book.highlights.slice(0, 2).map((h) => (
                    <li key={h} className="text-xs text-muted flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <a
                  href={`/libros/${book.slug}`}
                  className="inline-flex items-center gap-1 text-accent text-sm font-medium hover:gap-2 transition-all"
                >
                  Ver libro <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/libros" variant="outline" size="lg">
            Ver todos los libros <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
