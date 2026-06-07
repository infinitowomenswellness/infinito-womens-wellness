import { Metadata } from "next";
import { SITE } from "./site";

interface SeoProps {
  title?: string;
  description?: string;
  keywords?: string[];
  path?: string;
  noindex?: boolean;
  image?: string;
  locale?: "es" | "en";
}

export function buildMetadata({
  title,
  description,
  keywords = [],
  path = "/",
  noindex = false,
  image = SITE.og.image,
  locale = "es",
}: SeoProps = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE.shortName}`
    : `${SITE.name} — ${locale === "es" ? SITE.tagline : SITE.taglineEn}`;
  const desc =
    description ||
    (locale === "es" ? SITE.description : SITE.descriptionEn);
  const url = `${SITE.url}${path}`;

  return {
    title: fullTitle,
    description: desc,
    keywords: keywords.join(", "),
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical: url,
      languages: {
        es: `${SITE.url}${path}`,
        en: `${SITE.url}/en${path === "/" ? "" : path}`,
      },
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.name,
      locale: locale === "es" ? "es_ES" : "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [image],
      creator: "@infinitowellness",
      site: "@infinitowellness",
    },
  };
}

export function websiteSchema(locale: "es" | "en" = "es") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: locale === "es" ? SITE.description : SITE.descriptionEn,
    inLanguage: locale === "es" ? "es" : "en",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.founder.name,
    jobTitle: SITE.founder.title,
    description: SITE.founder.bio,
    url: SITE.url,
    sameAs: Object.values(SITE.social),
    worksFor: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function navSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: [
      "Inicio",
      "Sobre Mí",
      "Libros",
      "Conferencias",
      "Blog",
      "Prensa",
      "Contacto",
    ],
    url: [
      SITE.url,
      `${SITE.url}/sobre-mi`,
      `${SITE.url}/libros`,
      `${SITE.url}/conferencias`,
      `${SITE.url}/blog`,
      `${SITE.url}/prensa`,
      `${SITE.url}/#contacto`,
    ],
  };
}
