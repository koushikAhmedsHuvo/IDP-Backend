# Project Setup

This document explains how to set up and run the Hospital Management System locally (Windows). Follow the steps below.

## Prerequisites
- Node.js 18+ (LTS)
- npm or yarn
- Docker & Docker Compose (for running Postgres locally) or a running Postgres instance
- Git

## Repo
Clone the repository and enter the project:

```powershell
git clone <repo-url> hospital
cd hospital
```

## Environment
Copy the example env (if present) or create `.env` at project root. Required values (examples):

- `DATABASE_URL` — Postgres connection string (used by Prisma)
- `JWT_SECRET` — secret for auth
- any other values in `src/config` files

Example Docker Compose (project includes `docker-compose.yml`) — to start Postgres:

```powershell
docker compose up -d
```

## Install dependencies

```powershell
npm install
# or
# yarn install
```

## Prisma: migrations and seeding

Generate Prisma client, run migrations and seed data:

```powershell
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
```

> If developing locally and you changed Prisma schema, use `npx prisma migrate dev` instead.

## Running the app

Start in development mode (hot reload):

```powershell
npm run start:dev
```

Build and run production (optional):

```powershell
npm run build
npm run start:prod
```

## Tests

Run unit and e2e tests:

```powershell
npm run test
npm run test:e2e
```

## Common tasks
- Check Prisma schema: `prisma/schema.prisma`
- Open API test collections: see `api-tests*.http` files in repo root
- Seed script: `prisma/seed.ts`

## Troubleshooting
- DB connection errors: verify `DATABASE_URL` and that Postgres container is running
- Prisma errors: re-run `npx prisma generate`
- Port conflicts: ensure ports used by NestJS are free (default 3000)

---

If you want, I can also add a small `docker-compose.override.yml` or fill a `.env.example` file next.