import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import { SITE } from "@/lib/site";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Clock, Calendar, Tag, ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const postIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost = postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: SITE.founder.name,
      url: `${SITE.url}/sobre-mi`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    url: `${SITE.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    articleSection: post.category,
    wordCount: post.content.split(" ").length,
    timeRequired: `PT${post.readTime}M`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.url}/blog/${post.slug}`,
    },
  };

  const paragraphs = post.content.split("\n\n");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Inicio", url: SITE.url },
              { name: "Blog", url: `${SITE.url}/blog` },
              { name: post.title, url: `${SITE.url}/blog/${post.slug}` },
            ])
          ),
        }}
      />

      <div className="pt-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm mb-8"
          >
            <ArrowLeft size={16} /> Volver al blog
          </a>

          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-accent/20 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-muted flex items-center gap-1">
                <Calendar size={12} /> {formatDate(post.date)}
              </span>
              <span className="text-xs text-muted flex items-center gap-1">
                <Clock size={12} /> {post.readTime} min de lectura
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] leading-tight mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-muted leading-relaxed">{post.excerpt}</p>

            <div className="mt-6 pt-6 border-t border-[var(--color-border)] flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-black text-sm font-bold">
                SI
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--color-text)]">
                  {SITE.founder.name}
                </div>
                <div className="text-xs text-muted">{SITE.founder.title}</div>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="prose prose-invert prose-amber max-w-none">
            {paragraphs.map((paragraph, i) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="text-2xl font-bold text-[var(--color-text)] mt-10 mb-4"
                  >
                    {paragraph.slice(3)}
                  </h2>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3
                    key={i}
                    className="text-xl font-bold text-[var(--color-text)] mt-8 mb-3"
                  >
                    {paragraph.slice(4)}
                  </h3>
                );
              }
              if (paragraph.startsWith("- ")) {
                const items = paragraph.split("\n").filter((l) => l.startsWith("- "));
                return (
                  <ul key={i} className="space-y-2 my-4">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-muted text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        {item.slice(2)}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.trim()) {
                return (
                  <p key={i} className="text-muted leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>

          {/* Tags */}
          <div className="mt-10 pt-8 border-t border-[var(--color-border)]">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 text-xs text-muted bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-3 py-1 rounded-full"
                >
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-12 grid sm:grid-cols-2 gap-4">
            {prevPost && (
              <a
                href={`/blog/${prevPost.slug}`}
                className="flex items-center gap-3 bg-card border border-subtle rounded-2xl p-4 hover:border-accent/40 transition-colors group"
              >
                <ArrowLeft size={16} className="text-muted group-hover:text-accent transition-colors shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-muted mb-1">Anterior</div>
                  <div className="text-sm font-medium text-[var(--color-text)] truncate group-hover:text-accent transition-colors">
                    {prevPost.title}
                  </div>
                </div>
              </a>
            )}
            {nextPost && (
              <a
                href={`/blog/${nextPost.slug}`}
                className="flex items-center gap-3 bg-card border border-subtle rounded-2xl p-4 hover:border-accent/40 transition-colors group sm:col-start-2 text-right"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted mb-1">Siguiente</div>
                  <div className="text-sm font-medium text-[var(--color-text)] truncate group-hover:text-accent transition-colors">
                    {nextPost.title}
                  </div>
                </div>
                <ArrowRight size={16} className="text-muted group-hover:text-accent transition-colors shrink-0" />
              </a>
            )}
          </nav>
        </article>
      </div>
    </>
  );
}
