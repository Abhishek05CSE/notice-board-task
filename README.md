# Reno Notice Board

A small Next.js Pages Router app implementing a Notice Board with full create, read, update, and delete functionality.

## Features

- List all notices in responsive cards.
- Create new notices and edit existing notices using one reusable form.
- Delete notices with a confirmation step.
- Server-side validation in API routes.
- Persistent database storage via Prisma and PostgreSQL.
- Urgent notices appear first in the database query using Prisma `orderBy`.

## Tech stack

- Next.js Pages Router
- Prisma
- PostgreSQL-compatible hosted database
- Plain CSS for responsive UI

## Local setup

1. Copy `.env.example` to `.env`.
2. Add your hosted PostgreSQL `DATABASE_URL`.
3. Install dependencies:

```bash
npm install
```

4. Generate Prisma client:

```bash
npx prisma generate
```

5. Run database migrations:

```bash
npx prisma migrate deploy
```

6. Start the development server:

```bash
npm run dev
```

## Deployment

Deploy on Vercel using the Pages Router stack and a hosted database. Set the `DATABASE_URL` environment variable in Vercel to the hosted database connection string before deploying.

Important: enter the raw connection string only. Do not wrap it in quotes, because Vercel will save the quotes as part of the value and Prisma will fail with an invalid URL error.

Supported database URLs:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

or with Neon/Supabase default-port style:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
```

If the password contains special characters, encode them in the URL.
Examples:
- `@` -> `%40`
- `:` -> `%3A`
- `/` -> `%2F`
- `%` -> `%25`

If using Prisma with Vercel, this project runs `prisma generate` and `prisma migrate deploy` during `npm run build`, so the Prisma client and database tables are ready on deployment. Make sure `DATABASE_URL` is available to the Production environment in Vercel before building.

## API routes

- `GET /api/notices` - list notices
- `POST /api/notices` - create notice
- `GET /api/notices/:id` - get notice
- `PUT /api/notices/:id` - update notice
- `DELETE /api/notices/:id` - delete notice

## AI usage

This app was scaffolded and implemented with assistance from an AI coding assistant to generate the Next.js Pages Router structure, Prisma schema, API routes, and responsive UI.
