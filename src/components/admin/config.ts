import { BLOG_CATEGORIES, PROJECT_CATEGORIES, SERVICE_ICONS, TECH_CATEGORIES } from "@/lib/options";

export type Field = { key: string; label: string; type?: "text" | "textarea" | "select" | "list" | "bool" | "number" | "image"; options?: readonly string[] };

const slug: Field = { key: "slug", label: "Slug (web address, e.g. my-project)" };
const order: Field = { key: "sort_order", label: "Display order", type: "number" };

export const resources = {
  projects: { title: "Projects", label: "title", fields: [
    { key: "title", label: "Project name" }, slug,
    { key: "category", label: "Category", type: "select", options: PROJECT_CATEGORIES },
    { key: "summary", label: "Short description", type: "textarea" },
    { key: "body", label: "Details (## heading, - list)", type: "textarea" },
    { key: "tech", label: "Technologies (comma separated)", type: "list" },
    { key: "image", label: "Thumbnail", type: "image" },
    { key: "live_url", label: "Live demo URL" }, { key: "github_url", label: "GitHub URL" },
    { key: "is_sample", label: "Mark as sample project", type: "bool" },
    { key: "published", label: "Published", type: "bool" }, order,
  ] },
  services: { title: "Services", label: "title", fields: [
    { key: "title", label: "Title" }, slug,
    { key: "icon", label: "Icon", type: "select", options: SERVICE_ICONS },
    { key: "summary", label: "Card summary", type: "textarea" },
    { key: "description", label: "Full description", type: "textarea" },
    { key: "features", label: "Features (comma separated)", type: "list" }, order,
  ] },
  technologies: { title: "Technologies", label: "name", fields: [
    { key: "name", label: "Name" },
    { key: "category", label: "Category", type: "select", options: TECH_CATEGORIES },
    { key: "icon", label: "Logo key from simple-icons, e.g. siReact (optional)" }, order,
  ] },
  testimonials: { title: "Testimonials", label: "client_name", fields: [
    { key: "client_name", label: "Client name" }, { key: "company", label: "Company" }, { key: "project_type", label: "Project type" },
    { key: "feedback", label: "Feedback", type: "textarea" },
    { key: "rating", label: "Rating (1–5)", type: "number" },
    { key: "is_demo", label: "Label as demo content", type: "bool" },
    { key: "published", label: "Published", type: "bool" },
  ] },
  posts: { title: "Blog articles", label: "title", fields: [
    { key: "title", label: "Title" }, slug,
    { key: "category", label: "Category", type: "select", options: BLOG_CATEGORIES },
    { key: "excerpt", label: "Excerpt (also the search description)", type: "textarea" },
    { key: "body", label: "Article (## heading, - list, **bold**, `code`)", type: "textarea" },
    { key: "published", label: "Published", type: "bool" },
  ] },
} satisfies Record<string, { title: string; label: string; fields: Field[] }>;
