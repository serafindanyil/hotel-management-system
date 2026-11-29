# hotel-management-system

A hotel management system: guests browse rooms, book stays with additional services, and manage their bookings and bonus points; the hotel manager runs rooms, services, the front desk, reports and settings.

| App | Path | Stack | Port |
|---|---|---|---|
| REST API | `apps/api` | NestJS, Prisma, PostgreSQL | 4000 |
| Guest site | `apps/web-guest` | Next.js (App Router), Tailwind | 3000 |
| Admin panel | `apps/web-admin` | Next.js (App Router), Tailwind, shadcn/ui | 3001 |

The repository is a pnpm workspace driven by Turborepo. Sign-in goes through Firebase Authentication; room photos are stored in a Cloudflare R2 bucket.

## Prerequisites

- **Node.js 26** (the workspace refuses other major versions).
- **pnpm 12.23**: run `corepack enable` once and Corepack picks the version from `package.json`.
- **Docker** with Docker Compose, for PostgreSQL (and for the full containerised stack).
- **A Firebase project** with:
  - the *Email/Password* sign-in provider enabled (Authentication › Sign-in method);
  - a *Web app* registered (Project settings › General), whose config gives the `NEXT_PUBLIC_FIREBASE_*` values;
  - a service-account key (Project settings › Service accounts › Generate new private key), whose JSON gives `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY`;
  - `localhost` in Authentication › Settings › Authorized domains (it is there by default).
- **A Cloudflare R2 bucket** with public access (an `r2.dev` URL or a custom domain) and an R2 API token with read and write access to it, for room photos.

## 1. Configure the environment

All apps read one `.env` file in the repository root.

```bash
git clone https://github.com/serafindanyil/hotel-management-system.git
cd hotel-management-system
cp .env.example .env
```

Fill in `.env`:

| Variable | Used by | Value |
|---|---|---|
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | database container | any values; the password must be URL-safe (no `@ / : #`) |
| `DATABASE_URL` | API, migrations, seed | `postgresql://<user>:<password>@localhost:5432/<db>` with the three values above |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | API | from the service-account JSON; keep the private key in double quotes with its `\n` sequences |
| `CORS_ORIGINS` | API | `http://localhost:3000,http://localhost:3001` |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` | API | from the Cloudflare dashboard |
| `PHOTO_PUBLIC_BASE_URL` | API, both frontends | the bucket's public URL, no trailing slash |
| `PORT` | API | `4000` |
| `HOTEL_TIME_ZONE` | API | optional, an IANA zone; `Europe/Kyiv` when unset |
| `NEXT_PUBLIC_API_URL` | both frontends | `http://localhost:4000` |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | both frontends | from the Firebase web-app config |
| `API_INTERNAL_URL` | web-guest server | `http://localhost:4000` for local development (Compose sets its own) |
| `ADMIN_APP_ORIGIN` | web-guest server | optional, `http://localhost:3001`: lets a password-reset link return to the admin panel |

`.env` holds secrets and is never committed. Variables prefixed `NEXT_PUBLIC_` are built into the browser bundles, so they must never hold a secret.

## 2a. Run for development

```bash
pnpm install                      # installs every app's dependencies
docker compose up -d db           # PostgreSQL on 127.0.0.1:5432
pnpm --filter api exec dotenv -e ../../.env -- prisma migrate deploy   # creates the schema
pnpm --filter api seed            # demo rooms and additional services (safe to repeat)
pnpm dev                          # api :4000, web-guest :3000, web-admin :3001, in watch mode
```

Open:

- guest site: <http://localhost:3000>
- admin panel: <http://localhost:3001>
- API contract (OpenAPI JSON, importable into Postman or Swagger Editor): <http://localhost:4000/api/docs-json>
- health check: <http://localhost:4000/health>

To run a single app, use `pnpm turbo run dev --filter=<api|web-guest|web-admin>`.

## 2b. Run the full stack in Docker

```bash
docker compose up -d --build      # db → migrate → api → web-guest, web-admin
pnpm install && pnpm --filter api seed   # optional demo data, from the host against 127.0.0.1:5432
```

The `migrate` service applies the migrations before the API starts; the frontends wait until the API's health check passes. The same URLs as above apply. `docker compose logs -f api` follows the API log; `docker compose down` stops the stack (add `-v` to drop the database volume as well).

The frontends read `NEXT_PUBLIC_*` and `PHOTO_PUBLIC_BASE_URL` at build time: after changing them, rebuild with `docker compose up -d --build web-guest web-admin`.

## 3. Create the accounts

1. **Guest:** sign up on the guest site (<http://localhost:3000/sign-up>) with an email and password.
2. **Manager:** sign up the same way with the manager's email, then grant the role from the repository root:

   ```bash
   pnpm --filter api grant-manager manager@example.com
   ```

   Sign in to the admin panel (<http://localhost:3001>) with that account. `pnpm --filter api revoke-manager <email>` takes the role back. Each role change is written to the audit log under the `OPERATOR` name from `.env`, or the OS user name when it is unset.

## 4. Checks

| Command (repository root) | What it does |
|---|---|
| `pnpm check` | frozen-lockfile install, typecheck and lint of every app, OpenAPI drift check — run before each commit |
| `pnpm typecheck` / `pnpm lint` | typecheck or lint of every app |
| `pnpm api:sync` | after an API contract change: exports `apps/api/openapi.json` and regenerates both frontends' typed API clients (`src/shared/types/generated-api.ts`, never edited by hand) |
| `pnpm build` | production build of every app |

## 5. Database changes

The schema lives in `apps/api/prisma/schema.prisma`, the migrations in `apps/api/prisma/migrations/`.

```bash
pnpm --filter api migrate:dev     # create and apply a migration after editing the schema
pnpm --filter api prisma:generate # regenerate the Prisma client
```

Environments apply migrations with `prisma migrate deploy` (the Compose `migrate` service does this).

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| `ERR_PNPM_VERIFY_DEPS_BEFORE_RUN` | the lockfile and `package.json` disagree: run `pnpm install` |
| install refuses the Node version | switch to Node 26 |
| the API exits at start with a configuration error | a required variable in `.env` is missing or empty |
| pages show "could not load" and the API answers 500 | PostgreSQL is not running: `docker compose up -d db` |
| sign-in fails with a Firebase error | the `NEXT_PUBLIC_FIREBASE_*` values, or the Email/Password provider is disabled |
| room photos do not show | `PHOTO_PUBLIC_BASE_URL` or bucket public access; rebuild the frontends after changing it |
| the admin panel refuses a signed-in user | the account has no manager role: run `grant-manager` |
