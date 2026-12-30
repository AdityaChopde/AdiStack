import "server-only";
import { z } from "zod";
import { query } from "./db";
import { BLOG_CATEGORIES, PROJECT_CATEGORIES, SERVICE_ICONS, STATUSES, TECH_CATEGORIES } from "@/lib/options";

const str = (max = 200) => z.string().trim().min(1, "Required").max(max);
const opt = (max = 200) => z.string().trim().max(max).default("");
const slug = z.string().trim().max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");
const list = z.array(z.string().trim().min(1).max(100)).max(30);
const link = z.string().trim().max(500).refine((v) => !v || /^https?:\/\/\S+$/i.test(v), "Must start with http:// or https://").default("");
const image = z.string().trim().max(500).refine((v) => !v || /^(\/(samples|uploads)\/[\w.-]+|https:\/\/\S+)$/.test(v), "Upload an image or use an https:// address").default("");
const order = z.coerce.number().int().default(0);

const schemas = {
  projects: z.object({ slug, title: str(), category: z.enum(PROJECT_CATEGORIES), summary: str(400), body: opt(20000), tech: list, image, live_url: link, github_url: link, is_sample: z.boolean(), published: z.boolean(), sort_order: order }),
  services: z.object({ slug, title: str(), icon: z.enum(SERVICE_ICONS), summary: str(400), description: str(2000), features: list, sort_order: order }),
  technologies: z.object({ name: str(60), category: z.enum(TECH_CATEGORIES), icon: opt(60), sort_order: order }),
  testimonials: z.object({ client_name: str(100), company: opt(), project_type: str(100), feedback: str(1000), rating: z.coerce.number().int().min(1).max(5), is_demo: z.boolean(), published: z.boolean() }),
  posts: z.object({ slug, title: str(), category: z.enum(BLOG_CATEGORIES), excerpt: str(400), body: str(50000), published: z.boolean() }),
  inquiries: z.object({ status: z.enum(STATUSES), notes: opt(4000) }),
};

export type ResourceName = keyof typeof schemas;
export const isResource = (n: string): n is ResourceName => Object.hasOwn(schemas, n);
const orderBy: Record<ResourceName, string> = {
  projects: "sort_order, id", services: "sort_order, id", technologies: "sort_order, id",
  testimonials: "id", posts: "created_at DESC, id DESC", inquiries: "created_at DESC, id DESC",
};

// Table and column names below come only from the schemas above, never from the request.
export const listRows = (r: ResourceName) => query(`SELECT * FROM ${r} ORDER BY ${orderBy[r]}`);

export function parse(r: ResourceName, body: unknown) {
  return schemas[r].safeParse(body);
}

export async function createRow(r: ResourceName, data: Record<string, unknown>) {
  const cols = Object.keys(data);
  const [row] = await query(`INSERT INTO ${r} (${cols.join(",")}) VALUES (${cols.map((_, i) => `$${i + 1}`)}) RETURNING *`, Object.values(data));
  return row;
}

export async function updateRow(r: ResourceName, id: number, data: Record<string, unknown>) {
  const cols = Object.keys(data);
  const [row] = await query(`UPDATE ${r} SET ${cols.map((c, i) => `${c}=$${i + 1}`)} WHERE id=$${cols.length + 1} RETURNING *`, [...Object.values(data), id]);
  return row;
}

export const deleteRow = async (r: ResourceName, id: number) =>
  (await query(`DELETE FROM ${r} WHERE id=$1 RETURNING id`, [id])).length > 0;
