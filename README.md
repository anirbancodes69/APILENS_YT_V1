# API Lens (API Monitor SaaS)

A small **SaaS-style API monitoring** demo: a **Laravel 12** REST API plus a **React (Vite)** dashboard to register HTTP endpoints, store check configuration, and surface recent logs. Built for learning full-stack patterns—Docker, CORS, JSON APIs, and a decoupled SPA.

> **YouTube:** If you followed a tutorial, use the sections below to jump between repo setup, backend, frontend, and Docker. Replace the placeholder timestamps in [Tutorial walkthrough](#tutorial-walkthrough) with your actual video chapters.

---

## What’s in the box

| Layer | Tech |
|--------|------|
| API | Laravel 12, PHP 8.2+, Sanctum-ready routes |
| Database | PostgreSQL (Docker) or SQLite (local default in `.env.example`) |
| UI | React 19, Vite 8, Tailwind-friendly CSS |
| DevOps | Docker Compose: PHP-FPM, Nginx, Postgres |

**Features (current demo):**

- CRUD API for **endpoints** under `/api/endpoints` (scoped by `project_id`)
- Endpoint fields: URL, method, expected status, headers, auth, body, poll interval, `next_run_at`, active flag
- **API logs** relation (schema ready for a worker/scheduler to append check results)
- React dashboard: create endpoints and list them with periodic refresh

---

## Repository layout

```
├── app/                    # Laravel application code
├── routes/api.php          # API routes (endpoints resource)
├── database/migrations/    # projects, endpoints, api_logs, users, jobs, …
├── docker/                 # PHP Dockerfile + Nginx config
├── docker-compose.yml      # app + nginx + postgres
├── frontend/               # React SPA (separate Vite app)
│   └── src/services/api.js # API base URL (see Configuration)
└── public/                 # Laravel public (Nginx root in Docker)
```

---

## Requirements

- **PHP** 8.2+ and [Composer](https://getcomposer.org/)
- **Node.js** 20+ (or current LTS) and npm
- **Docker Desktop** (optional, for Compose stack)
- **PostgreSQL** 15+ if you run the DB without Docker

---

## Quick start (local, no Docker)

1. **Clone and install PHP dependencies**

   ```bash
   git clone <your-repo-url> apilens-saas
   cd apilens-saas
   composer install
   ```

2. **Environment**

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

   For SQLite (matches default `.env.example`):

   ```bash
   touch database/database.sqlite
   ```

   Ensure `.env` has `DB_CONNECTION=sqlite` and `DB_DATABASE` pointing at that file (Laravel defaults work for SQLite).

3. **Migrate**

   ```bash
   php artisan migrate
   ```

4. **CORS for the React dev server**

   In `.env`, set:

   ```env
   FRONTEND_URL=http://localhost:5173
   ```

5. **Run Laravel**

   ```bash
   php artisan serve
   ```

   API base URL: `http://localhost:8000/api`

6. **Run the frontend**

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   Open the URL Vite prints (usually `http://localhost:5173`).

---

## Quick start (Docker Compose)

From the project root:

```bash
docker compose up -d --build
```

- **App (PHP-FPM)** and **Nginx** serve Laravel; API is exposed as **`http://localhost:8000`**.
- **Postgres**: host `postgres` inside the network, database `api_monitor`, user/password `postgres` / `postgres`.

**Inside the `app` container**, install dependencies and run migrations (one-time / after changes):

```bash
docker compose exec app bash -lc "composer install && php artisan key:generate --force && php artisan migrate --force"
```

Configure `.env` for Docker Postgres (on the host file mounted into `/var/www`):

```env
DB_CONNECTION=pgsql
DB_HOST=postgres
DB_PORT=5432
DB_DATABASE=api_monitor
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

Set `APP_URL=http://localhost:8000` and `FRONTEND_URL=http://localhost:5173` if you run the React app on your machine against the containerized API.

The React app still runs on the host unless you add a Node service to Compose:

```bash
cd frontend && npm install && npm run dev
```

---

## Configuration notes

| Item | Where |
|------|--------|
| API base URL for the SPA | `frontend/src/services/api.js` → `BASE_URL` (default `http://localhost:8000/api`) |
| CORS allowed origin | `config/cors.php` uses `FRONTEND_URL` from `.env` |
| Demo project ID in the UI | `frontend/src/pages/Dashboard.jsx` → `projectId` (ensure a matching row in `projects` or change the ID) |

After creating a **project** in the database (via tinker, seeder, or SQL), align `projectId` in the dashboard with that ID.

---

## API reference (high level)

| Method | Path | Description |
|--------|------|----------------|
| `GET` | `/api/endpoints?project_id={id}` | Paginated endpoints + recent logs |
| `POST` | `/api/endpoints` | Create endpoint (JSON body, validated) |
| `GET` | `/api/endpoints/{id}` | Show one |
| `PUT`/`PATCH` | `/api/endpoints/{id}` | Update |
| `DELETE` | `/api/endpoints/{id}` | Delete |

Send `Accept: application/json` for consistent JSON error responses from the browser.

---

## Scripts (Composer)

From the Laravel root:

- `composer run dev` — Laravel server, queue, logs, and Vite (uses root `package.json` / Vite if configured there; this repo’s primary UI lives under `frontend/` with its own `npm run dev`)
- `composer run test` — PHPUnit via Artisan

For day-to-day SPA development, use `frontend/npm run dev` as shown above.

---

## Tutorial walkthrough

Use this block in your video description or as chapter titles. **Edit the timestamps** to match your export.

| Time | Topic |
|------|--------|
| `0:00` | Intro — what we’re building (API monitor SaaS demo) |
| `—` | Prerequisites (PHP, Composer, Node, Docker) |
| `—` | Clone repo & folder tour |
| `—` | Laravel: `.env`, database, migrations |
| `—` | API: routes, `EndpointController`, validation, CORS |
| `—` | React: Vite app, `api.js`, dashboard & forms |
| `—` | Docker Compose: PHP-FPM, Nginx, Postgres |
| `—` | Run full stack & test create/list in the UI |
| `—` | Next steps (auth, workers, real uptime checks) |

**Suggested description snippet for YouTube:**

> Full-stack API monitoring demo with Laravel 12 + React + Docker. Repo: `<your-github-url>` — see README for setup (local SQLite or Docker Postgres).

---

## License

This project follows Laravel’s default **MIT** license where applicable; see `composer.json` and add a `LICENSE` file if you publish publicly.

---

## Contributing

Issues and PRs welcome. Keep changes focused; match existing code style in both PHP and JavaScript.
