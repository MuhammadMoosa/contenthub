# ContentHub

Standalone content management MVP with a **FastAPI + Postgres** backend and a **Next.js (App Router)** frontend.

## Prerequisites

- Python 3.12+ (3.14 recommended if using Homebrew on Apple Silicon)
- Node.js 18+
- PostgreSQL running locally

## Project structure

```
contenthub/
├── frontend/   # Next.js app (login, dashboard, articles)
├── backend/    # FastAPI API
└── README.md
```

## Database setup

Create a Postgres database:

```bash
createdb contenthub
# or via psql:
# CREATE DATABASE contenthub;
```

## Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env if your Postgres credentials differ
uvicorn app.main:app --reload --port 8000
```

API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

Tables are created automatically on startup (`create_all`).

### Auth endpoints

- `POST /api/auth/register` — `{ "email", "password" }`
- `POST /api/auth/login` — returns JWT `access_token`
- `GET /api/auth/me` — current user (Bearer token)

### Content endpoints

- `GET/POST /api/articles`
- `GET/PUT/DELETE /api/articles/{id}`
- `GET /api/analytics/summary`

## Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

App: [http://localhost:3000](http://localhost:3000)

1. Open `/login`
2. Register a user (creates account via the API)
3. Use Dashboard for analytics and Articles for CRUD

## Environment

**Backend (`.env`)**

| Variable | Default |
|---|---|
| `DATABASE_URL` | `postgresql+psycopg://postgres:postgres@localhost:5432/contenthub` |
| `SECRET_KEY` | change in production |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `1440` |
| `CORS_ORIGINS` | `http://localhost:3000` |

**Frontend (`.env.local`)**

| Variable | Default |
|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` |
