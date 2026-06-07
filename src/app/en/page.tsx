import { Metadata } from "next";
import { buildMetadata, personSchema, websiteSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ArrowRight, Star, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Women's Wellness Platform",
  description: SITE.descriptionEn,
  path: "/en",
  locale: "en",
  keywords: [
    "women's wellness",
    "holistic health women",
    "wellness books",
    "women wellness speaker",
    "mindfulness women",
    "Infinito Wellness",
  ],
});

export default function EnHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema("en")) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
      />

      <div className="pt-16 min-h-screen">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10"
              style={{
                background:
                  "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-2 mb-8">
              <span className="text-accent text-sm font-medium">
                Leading women's wellness platform
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Your wellness,{" "}
              <span className="gradient-text">limitless</span>
            </h1>

            <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
              {SITE.descriptionEn}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a
                href="/en/books"
                className="inline-flex items-center gap-2 bg-accent text-black font-semibold rounded-full px-8 py-4 hover:opacity-90 transition-opacity text-lg"
              >
                Explore books <ArrowRight size={18} />
              </a>
              <a
                href="/en/speaking"
                className="inline-flex items-center gap-2 border border-accent text-accent font-semibold rounded-full px-8 py-4 hover:bg-accent hover:text-black transition-all text-lg"
              >
                Book a talk
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
              {[
                { value: "100K+", label: "Women impacted" },
                { value: "18", label: "Countries" },
                { value: "3", label: "Bestselling books" },
                { value: "500+", label: "Speaking events" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About EN */}
        <section className="section-padding bg-[var(--color-bg-card)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block">
              About
            </span>
            <h2 className="text-4xl font-bold mb-6">
              Meet <span className="gradient-text">{SITE.founder.name}</span>
            </h2>
            <p className="text-xl text-muted leading-relaxed mb-8">{SITE.founder.bioEn}</p>

            <div className="grid sm:grid-cols-3 gap-6 mt-10">
              {[
                {
                  icon: "📚",
                  title: "3 Bestselling Books",
                  desc: "Translated into 5 languages",
                },
                {
                  icon: "🌍",
                  title: "International Speaker",
                  desc: "Available in Spanish & English",
                },
                {
                  icon: "🔬",
                  title: "Science-Based",
                  desc: "Neuroscience + ancient wisdom",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-elevated border border-subtle rounded-2xl p-6"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <div className="font-bold text-[var(--color-text)] mb-1">{item.title}</div>
                  <div className="text-sm text-muted">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA to Spanish version */}
        <section className="section-padding text-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-4">
              ¿Hablas español?
            </h2>
            <p className="text-muted mb-6">
              Visit our full Spanish website with all books, blog articles, and more.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 border border-accent text-accent font-semibold rounded-full px-6 py-3 hover:bg-accent hover:text-black transition-all"
            >
              Ver versión en español →
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
