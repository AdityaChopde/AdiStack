# Agency website

Next.js 16 (React, TypeScript), Tailwind CSS 4, Framer Motion, a Node.js REST API and PostgreSQL.

## Run it

You need Node.js 22+ and PostgreSQL 14+ (or Docker).

    cp .env.example .env          # then fill in AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
    docker compose up -d          # optional: starts PostgreSQL with the password in .env.example
    npm ci
    npm run db:setup              # creates tables, starter content and your admin user
    npm run dev                   # http://localhost:3000  (admin: /admin)

Production: `npm run build && npm start`.

## Layout

    src/app/(site)    public pages
    src/app/admin     admin panel
    src/app/api       REST API
    src/server        database, auth, email, validation of admin data
    src/components    reusable UI
    db/schema.sql     database tables
    scripts           database setup and starter content

## REST API

| Method and path | Access | Purpose |
|---|---|---|
| POST /api/inquiries | public | submit a project request |
| POST /api/auth/login, /api/auth/logout | public | admin session |
| GET, POST /api/admin/{resource} | admin | list, create |
| PUT, DELETE /api/admin/{resource}/{id} | admin | update, delete |
| POST /api/upload | admin | upload PNG, JPG or WebP (4 MB) |

Resources: projects, services, technologies, testimonials, posts, inquiries (no create), settings (GET and POST only).

## Before you launch

1. Admin > Website content: company name, email, phone, WhatsApp number, your profile.
2. Replace or delete the sample projects and demo testimonials. Do not present them as real work.
3. Review the starter blog articles and the privacy page.
4. Set SITE_URL to your domain and add SMTP details, then send yourself a test inquiry.
5. The name "Forgeline" is a placeholder. Check that a name is free to use before adopting it.
   The logo is in `src/components/Logo.tsx`; the browser icon is `src/app/icon.svg`;
   the social sharing image is `public/og.png` (it shows the placeholder name).

## Hosting notes

- Uploaded images are saved in `./uploads`. Use a host with a persistent disk (a VPS, Railway or Render
  with a volume) and back it up with the database. Serverless hosts such as Vercel do not keep these files.
- Run behind HTTPS. Have your reverse proxy set `X-Real-IP`, which the rate limiter uses.
- Rate limits are held in memory, so they apply per server process.
- There is no password reset screen. To change the admin password, delete the row in `admins`,
  change ADMIN_PASSWORD in `.env` and run `npm run db:setup` again.
