// Creates tables, loads starter content (only into empty tables) and creates the admin user.
// Usage: npm run db:setup
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Client } from "pg";
import bcrypt from "bcryptjs";
import { settings, services, technologies, projects, testimonials, posts } from "./seed-data";

async function main() {
  const { DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!DATABASE_URL) throw new Error("DATABASE_URL is not set (copy .env.example to .env)");
  const db = new Client({ connectionString: DATABASE_URL });
  await db.connect();
  await db.query(readFileSync(join(process.cwd(), "db/schema.sql"), "utf8"));

  const empty = async (t: string) => (await db.query(`SELECT 1 FROM ${t} LIMIT 1`)).rowCount === 0;

  for (const [k, v] of Object.entries(settings))
    await db.query("INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT DO NOTHING", [k, v]);

  if (await empty("services"))
    for (const [i, [slug, title, icon, summary, description, features]] of services.entries())
      await db.query("INSERT INTO services(slug,title,icon,summary,description,features,sort_order) VALUES($1,$2,$3,$4,$5,$6,$7)",
        [slug, title, icon, summary, description, features, i]);

  if (await empty("technologies")) {
    let i = 0;
    for (const [category, list] of Object.entries(technologies))
      for (const [name, icon] of list)
        await db.query("INSERT INTO technologies(name,category,icon,sort_order) VALUES($1,$2,$3,$4)", [name, category, icon, i++]);
  }

  if (await empty("projects"))
    for (const [i, p] of projects.entries())
      await db.query("INSERT INTO projects(slug,title,category,summary,body,tech,image,is_sample,sort_order) VALUES($1,$2,$3,$4,$5,$6,$7,TRUE,$8)",
        [p.slug, p.title, p.category, p.summary, p.body, p.tech, p.image, i]);

  if (await empty("testimonials"))
    for (const t of testimonials)
      await db.query("INSERT INTO testimonials(client_name,company,project_type,feedback,rating,is_demo) VALUES($1,$2,$3,$4,$5,TRUE)", [...t]);

  if (await empty("posts"))
    for (const p of posts)
      await db.query("INSERT INTO posts(slug,title,category,excerpt,body,published) VALUES($1,$2,$3,$4,$5,TRUE)", [...p]);

  if (await empty("admins")) {
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12)
      throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters, then run again");
    await db.query("INSERT INTO admins(email,password_hash) VALUES($1,$2)", [ADMIN_EMAIL.toLowerCase(), await bcrypt.hash(ADMIN_PASSWORD, 12)]);
    console.log(`Admin created: ${ADMIN_EMAIL}`);
  }
  await db.end();
  console.log("Database ready.");
}

main().catch((e) => { console.error(e.message); process.exit(1); });
