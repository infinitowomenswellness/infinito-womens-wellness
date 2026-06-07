import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { BOOKS } from "@/data/books";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/sobre-mi`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/libros`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/conferencias`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/prensa`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/en`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  const bookPages: MetadataRoute.Sitemap = BOOKS.map((book) => ({
    url: `${SITE.url}/libros/${book.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.date).toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...bookPages, ...blogPages];
}
