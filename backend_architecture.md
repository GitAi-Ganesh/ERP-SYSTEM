# FastAPI Enterprise Backend Architecture

A scalable, production-ready backend system design for a SaaS Agency platform using FastAPI, SQLAlchemy (PostgreSQL), and JWT authentication.

---

## 1. Folder Architecture (Modular Domain-Driven Design)

To ensure the application scales seamlessly as the agency grows, we use a modular, domain-driven structure rather than grouping by file type (e.g., all models together).

```text
backend/
├── app/
│   ├── main.py                  # FastAPI application instance & routing
│   ├── core/                    # App-wide settings and configurations
│   │   ├── config.py            # Pydantic BaseSettings (Env vars)
│   │   ├── security.py          # Password hashing, JWT encoding/decoding
│   │   └── database.py          # SQLAlchemy engine and session dependency
│   ├── api/                     # Centralized API router inclusion
│   │   ├── dependencies.py      # Reusable deps (e.g., get_current_user, role_checker)
│   │   └── v1/                  # API Version 1
│   │       └── router.py        # Combines all module routers
│   ├── modules/                 # Domain-driven feature modules
│   │   ├── users/               # Auth & User management
│   │   │   ├── models.py        # SQLAlchemy models
│   │   │   ├── schemas.py       # Pydantic models (Input/Output)
│   │   │   ├── crud.py          # Database operations
│   │   │   └── router.py        # API endpoints
│   │   ├── enquiries/           # Lead & Enquiry tracking
│   │   ├── projects/            # Active project & milestone tracking
│   │   ├── payments/            # Invoices & Payment tracking
│   │   └── support/             # Payment queries & Tickets
│   └── tests/                   # Pytest suite
├── alembic/                     # Database migrations
├── requirements.txt
├── alembic.ini
└── .env
```

---

## 2. Database Schema (SQLAlchemy/PostgreSQL)

### 2.1 Users Table (`users`)
- `id` (UUID, PK)
- `email` (String, Unique, Indexed)
- `hashed_password` (String)
- `full_name` (String)
- `role` (Enum: `ADMIN`, `CUSTOMER`)
- `is_active` (Boolean, default=True)
- `created_at` (DateTime)

### 2.2 Enquiries Table (`enquiries`)
- `id` (UUID, PK)
- `name` (String)
- `email` (String)
- `company` (String, nullable)
- `message` (Text)
- `status` (Enum: `NEW`, `CONTACTED`, `QUALIFIED`, `REJECTED`)
- `created_at` (DateTime)

### 2.3 Projects Table (`projects`)
- `id` (UUID, PK)
- `customer_id` (UUID, FK -> users.id)
- `name` (String)
- `description` (Text)
- `status` (Enum: `PLANNING`, `IN_PROGRESS`, `REVIEW`, `COMPLETED`)
- `start_date` (DateTime)
- `end_date` (DateTime, nullable)
- `created_at` (DateTime)

### 2.4 Payments Table (`payments`)
- `id` (UUID, PK)
- `project_id` (UUID, FK -> projects.id, nullable)
- `customer_id` (UUID, FK -> users.id)
- `amount` (Decimal)
- `currency` (String, default='USD')
- `status` (Enum: `PENDING`, `PAID`, `FAILED`, `REFUNDED`)
- `stripe_payment_intent_id` (String, nullable)
- `due_date` (DateTime)
- `paid_at` (DateTime, nullable)

### 2.5 Payment Queries Table (`payment_queries`)
- `id` (UUID, PK)
- `payment_id` (UUID, FK -> payments.id)
- `customer_id` (UUID, FK -> users.id)
- `subject` (String)
- `message` (Text)
- `status` (Enum: `OPEN`, `INVESTIGATING`, `RESOLVED`)
- `created_at` (DateTime)

---

## 3. API Route Structure

All routes should be prefixed with `/api/v1`.

### Authentication (`/auth`)
- `POST /login` - Issue JWT token (OAuth2 Password Bearer)
- `POST /register` - (Optional) Customer registration
- `GET /me` - Get current authenticated user profile

### Enquiries (`/enquiries`)
- `POST /` - Submit new enquiry (Public)
- `GET /` - List all enquiries (Admin only)
- `PATCH /{id}/status` - Update enquiry status (Admin only)

### Projects (`/projects`)
- `POST /` - Create new project (Admin only)
- `GET /` - List projects (Admin sees all, Customer sees own)
- `GET /{id}` - Get project details
- `PATCH /{id}` - Update project status/details (Admin only)

### Payments (`/payments`)
- `POST /` - Create invoice/payment link (Admin only)
- `GET /` - List payments (Admin sees all, Customer sees own)
- `GET /{id}` - View payment details
- `POST /{id}/webhook` - Stripe webhook listener (Public/Stripe signature required)

### Payment Queries (`/queries`)
- `POST /` - Open a dispute/query on a specific payment (Customer)
- `GET /` - List payment queries (Admin sees all, Customer sees own)
- `PATCH /{id}/status` - Resolve query (Admin only)

---

## 4. JWT Implementation & Role-Based Access

### 4.1 Token Generation
Use the `python-jose` library. When a user logs in, issue an Access Token with a short expiration (e.g., 30 mins to 1 hour).
Payload structure:
```json
{
  "sub": "user_id_string",
  "role": "ADMIN", // Critical for fast RBAC checks without hitting DB
  "exp": 1689020400
}
```

### 4.2 FastAPI Dependency Injection for RBAC
Create dependencies in `app/api/dependencies.py`:

1. `get_current_user`: Validates JWT signature, checks expiration, and retrieves user from DB.
2. `require_role(allowed_roles: list)`: A factory dependency that checks the role embedded in the JWT or the User object.

Example Admin Route protection:
```python
@router.get("/projects", response_model=list[ProjectSchema])
def list_projects(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["ADMIN"]))
):
    return crud.get_all_projects(db)
```

---

## 5. Security Best Practices 🔒

1. **CORS Alignment**: Strictly configure `CORSMiddleware` in `main.py` referencing the frontend exact URLs (e.g., `https://agency-ui.vercel.app`), avoiding `*` in production.
2. **Rate Limiting**: Use `slowapi` to prevent brute force on `/auth/login` and spam on `/enquiries/POST`.
3. **Password Security**: Hash all passwords with `Passlib` using the `Bcrypt` algorithm. Never log passwords or return them in endpoints.
4. **Environment Variables**: Store `SECRET_KEY`, Database URIs, and Stripe API Keys in `.env` securely. Never commit this file.
5. **Database Connections**: Use SQLAlchemy with Asyncpg (if async) or standard psycopg2 with connection pooling enabled.
6. **Data Validation**: Strict Pydantic models. Distinguish between `UserCreate`, `UserUpdate`, and `UserOut` models to prevent Mass Assignment vulnerabilities.
7. **HTTPS/TLS**: Ensure the FastAPI server runs behind a reverse proxy (Nginx, Traefik, or AWS ALB) terminating SSL/TLS to encrypt all traffic, particularly JWTs and Payment info.
