# Enterprise Production Deployment Architecture

This document outlines the production-ready deployment strategy for the SaaS Agency platform, utilizing **Next.js** for the frontend, **FastAPI** for the backend, and **PostgreSQL** for the database.

---

## 1. Production Environment Setup

The architecture is split into two specialized hosting environments to optimize for the strengths of each framework:
- **Frontend (Next.js)**: Deployed to **Vercel** for edge caching, automatic CI/CD, and optimal Server-Side Rendering (SSR) performance.
- **Backend (FastAPI)**: Deployed to **Render** as a Dockerized Web Service, providing scalable compute for Python APIs.
- **Database (PostgreSQL)**: Hosted on **Render** (Managed PostgreSQL) for low-latency connection to the backend, automated backups, and encrypted storage.

### High-Level Flow:
`User (Browser)` ➔ `Vercel Edge Network (Next.js)` ➔ `HTTPS API Calls` ➔ `Render Load Balancer` ➔ `FastAPI Docker Container` ➔ `Render Managed PostgreSQL`

---

## 2. Docker Configuration (Backend)

We containerize the FastAPI backend for consistency across environments. 

### `backend/Dockerfile`
```dockerfile
# Use official slender Python image
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Install system dependencies (required for psycopg2/pg/compilation)
RUN apt-get update \
    && apt-get install -y gcc libpq-dev \
    && apt-get clean

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose the API port
EXPOSE 8000

# Start Gunicorn with Uvicorn workers for production reliability
CMD ["gunicorn", "app.main:app", "--workers", "4", "--worker-class", "uvicorn.workers.UvicornWorker", "--bind", "0.0.0.0:8000"]
```

### `backend/.dockerignore`
```text
__pycache__
*.pyc
.env
.pytest_cache
alembic.ini
tests/
```

---

## 3. Deployment Strategy

### 3.1 Frontend: Vercel (Next.js)
1. **Repository Connection**: Link the GitHub repository to a new Vercel Project.
2. **Root Directory**: Set the root directory to `ui-framework/` (or wherever the React code lives).
3. **Build Command**: `Next.js` is automatically detected (`npm run build`).
4. **Environment Variables**: Add `NEXT_PUBLIC_API_URL=https://api.youragency.com/api/v1` to the Vercel dashboard.
5. **CI/CD**: Vercel will automatically build and deploy `main` branch pushes. Preview URLs are generated for pull requests.

### 3.2 Backend & Database: Render (FastAPI + PostgreSQL)

**Step 1: Deploy Database**
1. Create a "New PostgreSQL" instance on Render.
2. Store the **Internal Database URL** (e.g., `postgresql://user:pass@host/db`) for the FastAPI service connection (this ensures extremely fast, sub-millisecond database queries without traversing the public internet).
3. Store the **External Database URL** strictly for your local Alembic migrations and GUI tools (DataGrip/DBeaver).

**Step 2: Deploy FastAPI**
1. Create a "New Web Service" on Render.
2. Connect the GitHub repository and select the `backend/` directory.
3. Choose **Docker** as the environment. Render will automatically detect the `Dockerfile`.
4. Add the Internal Database URL to the Environment Variables.
5. Setup the Custom Domain (e.g., `api.youragency.com`).

---

## 4. Environment Variable Management

Strict separation of environment variables is critical.

### Frontend (Vercel)
*Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.*
- `NEXT_PUBLIC_API_URL`: The production Render API URL.
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: For frontend Stripe Elements.

### Backend (Render)
*Never commit these. Add them directly via the Render Dashboard.*
- `DATABASE_URL`: The Internal PostgreSQL connection string.
- `SECRET_KEY`: A complex, random 64-character string for JWT signing.
- `ALGORITHM`: `HS256`.
- `ACCESS_TOKEN_EXPIRE_MINUTES`: `60`.
- `STRIPE_SECRET_KEY`: For backend payment verification.
- `STRIPE_WEBHOOK_SECRET`: To verify Stripe async events.
- `CORS_ORIGINS`: `https://youragency.com,https://www.youragency.com`

---

## 5. Production Security Checklist 🔒

### Application Level
- [ ] Backend CORS is strictly limited to the Vercel production domain.
- [ ] Swagger Docs (`/docs`) are disabled in production or secured behind a Superadmin lock.
- [ ] Rate limiting (slowapi) is active on all public `/api/v1/auth` and webhook routes.
- [ ] Passwords have a minimum strength requirement and are hashed with Bcrypt via Passlib.
- [ ] FastAPI exception handlers are sanitized so they do not leak stack traces or raw SQL errors into 500/422 HTTP responses.

### Infrastructure Level
- [ ] Render PostgreSQL is set to **not** allow public external IP access (except temporarily your local dev machine).
- [ ] Both Vercel and Render are forcing SSL/TLS (`https://`).
- [ ] Stripe Webhook secrets are actively verified in the FastAPI endpoint before processing data to prevent spoofed payment confirmations.
- [ ] Continuous Integration runs `pytest` successfully before the Docker container is built and promoted to live.
