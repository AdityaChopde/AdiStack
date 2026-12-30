import type { MetadataRoute } from "next";
import { getPosts, getProjects, getServices } from "@/server/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const [services, projects, posts] = await Promise.all([getServices(), getProjects(), getPosts()]);
  return [
    "", "/services", "/technologies", "/portfolio", "/about", "/contact", "/blog", "/privacy",
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/portfolio/${p.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ].map((path) => ({ url: base + path }));
}
