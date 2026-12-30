import "server-only";
import { cache } from "react";
import { query } from "./db";

export type Service = { id: number; slug: string; title: string; icon: string; summary: string; description: string; features: string[] };
export type Technology = { id: number; name: string; category: string; icon: string };
export type Project = { id: number; slug: string; title: string; category: string; summary: string; body: string; tech: string[]; image: string; live_url: string; github_url: string; is_sample: boolean };
export type Testimonial = { id: number; client_name: string; company: string; project_type: string; feedback: string; rating: number; is_demo: boolean };
export type Post = { id: number; slug: string; title: string; category: string; excerpt: string; body: string; created_at: Date };
export type Settings = Record<string, string>;

export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await query<{ key: string; value: string }>("SELECT key, value FROM settings");
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
});
export const getServices = () => query<Service>("SELECT * FROM services ORDER BY sort_order, id");
export const getService = cache(async (slug: string) => (await query<Service>("SELECT * FROM services WHERE slug=$1", [slug]))[0]);
export const getTechnologies = () => query<Technology>("SELECT * FROM technologies ORDER BY sort_order, id");
export const getProjects = () => query<Project>("SELECT * FROM projects WHERE published ORDER BY sort_order, id");
export const getProject = cache(async (slug: string) => (await query<Project>("SELECT * FROM projects WHERE slug=$1 AND published", [slug]))[0]);
export const getTestimonials = () => query<Testimonial>("SELECT * FROM testimonials WHERE published ORDER BY id");
export const getPosts = () => query<Post>("SELECT * FROM posts WHERE published ORDER BY created_at DESC, id DESC");
export const getPost = cache(async (slug: string) => (await query<Post>("SELECT * FROM posts WHERE slug=$1 AND published", [slug]))[0]);
