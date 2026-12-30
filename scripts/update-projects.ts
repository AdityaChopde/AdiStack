// Copies the latest sample project text and images into an already set-up database.
// Usage: npm run db:projects   (changes only projects still marked as samples)
import { Client } from "pg";
import { projects } from "./seed-data";

async function main() {
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  let count = 0;
  for (const p of projects)
    count += (await db.query("UPDATE projects SET body=$1, image=$2 WHERE slug=$3 AND is_sample", [p.body, p.image, p.slug])).rowCount ?? 0;
  await db.end();
  console.log(`${count} sample projects updated.`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
