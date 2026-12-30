// Applies the company name and contact details to an already set-up database.
// Usage: npm run db:brand   (overwrites these settings only)
import { Client } from "pg";
import { settings } from "./seed-data";

async function main() {
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  for (const key of ["company_name", "email", "phone", "whatsapp", "developer_name"])
    await db.query("INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT (key) DO UPDATE SET value=$2", [key, settings[key]]);
  await db.end();
  console.log("Company name and contact details updated.");
}

main().catch((e) => { console.error(e.message); process.exit(1); });
