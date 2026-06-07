import { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Blog de Bienestar Femenino",
  description:
    "Artículos sobre bienestar femenino, salud hormonal, nutrición, mindfulness, liderazgo y más. Contenido basado en ciencia para transformar tu vida.",
  path: "/blog",
  keywords: [
    "blog bienestar femenino",
    "artículos salud mujer",
    "mindfulness mujeres",
    "nutrición femenina blog",
    "hormonas salud",
    "wellness blog español",
  ],
});

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog de Infinito Women's Wellness",
  url: `${SITE.url}/blog`,
  description: "Artículos sobre bienestar femenino integral",
  blogPost: BLOG_POSTS.slice(0, 10).map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `${SITE.url}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: SITE.founder.name,
    },
  })),
};

export default function BlogPage() {
  const featured = BLOG_POSTS.filter((p) => p.featured);
  const rest = BLOG_POSTS.filter((p) => !p.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Blog", url: `${SITE.url}/blog` },
            ])
          ),
        }}
      />

      <div className="pt-24">
        <section className="section-padding pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block">
                Blog
              </span>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                Ciencia y sabiduría para{" "}
                <span className="gradient-text">tu bienestar</span>
              </h1>
              <p className="text-xl text-muted max-w-2xl mx-auto">
                {BLOG_POSTS.length} artículos sobre salud femenina, mindfulness, nutrición, y más.
              </p>
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="pb-0 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-6">
              Artículos destacados
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {featured.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-card border border-subtle rounded-3xl overflow-hidden hover:border-accent/50 transition-all hover:-translate-y-1"
                >
                  <div
                    className="h-40 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 20%, var(--color-bg-elevated)) 0%, var(--color-bg-elevated) 100%)",
                    }}
                  >
                    <span className="text-4xl">✨</span>
                  </div>
                  <div className="p-6">
                    <span className="text-xs bg-accent/20 text-accent rounded-full px-2 py-0.5 font-semibold">
                      {post.category}
                    </span>
                    <h3 className="font-bold text-[var(--color-text)] mt-3 mb-2 group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {post.readTime} min
                      </span>
                      <span>{formatDate(post.date)}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* All posts */}
        <section className="section-padding pt-0 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-6">
              Todos los artículos
            </h2>
            <div className="grid gap-4">
              {rest.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex gap-6 bg-card border border-subtle rounded-2xl p-6 hover:border-accent/40 transition-all"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-[var(--color-bg-elevated)] text-muted rounded-full px-2 py-0.5 border border-[var(--color-border)]">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Clock size={10} /> {post.readTime} min
                      </span>
                      <span className="text-xs text-muted">{formatDate(post.date)}</span>
                    </div>
                    <h3 className="font-bold text-[var(--color-text)] group-hover:text-accent transition-colors mb-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted line-clamp-1">{post.excerpt}</p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-muted group-hover:text-accent transition-colors shrink-0 mt-1"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
