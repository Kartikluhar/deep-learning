/**
 * MLForge FastAPI Practical Projects Library (21 End-to-End Projects)
 * 5 Beginner | 8 Intermediate | 8 Advanced
 * Every project includes Overview, Requirements, Features, Stack, DB Design,
 * Folder Structure, Endpoints, Request/Response Examples, Implementation Steps,
 * Code, Auth, Testing, Deployment, and Real-World Use Cases.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.projects = [
  // ==================== BEGINNER (5) ====================
  {
    id: "proj-todo-rest-api",
    tier: "Beginner",
    number: 1,
    title: "Todo REST API",
    time: "3–4 hrs",
    overview: "Build a clean, persistent Todo Task API using FastAPI, Pydantic v2, and SQLAlchemy 2.0 (SQLite/PostgreSQL) with status filtering and priority sorting.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0", "pytest"],
    features: ["Create, read, update, toggle completion, delete todos", "Filter by completed status and priority (low/medium/high)", "Automatic Swagger UI docs and 404/422 handling"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "SQLite", "Pytest"],
    dbDesign: "Table `todos`: id (PK), title (VARCHAR 140), description (TEXT nullable), priority (ENUM low|med|high), is_completed (BOOL default false), created_at (DATETIME).",
    folderStructure: `todo-api/
├── app/
│   ├── main.py
│   ├── db.py
│   ├── models.py
│   ├── schemas.py
│   └── routers/todos.py
├── tests/test_todos.py
└── pyproject.toml`,
    endpoints: [
      { method: "POST", path: "/api/v1/todos", desc: "Create a new todo item (201)" },
      { method: "GET", path: "/api/v1/todos", desc: "List todos with ?completed=&priority=&skip=&limit=" },
      { method: "PATCH", path: "/api/v1/todos/{todo_id}", desc: "Partial update / toggle completion" },
      { method: "DELETE", path: "/api/v1/todos/{todo_id}", desc: "Delete todo (204)" }
    ],
    reqExample: `POST /api/v1/todos
{"title": "Learn FastAPI Depends()", "priority": "high"}`,
    resExample: `{"id": 1, "title": "Learn FastAPI Depends()", "priority": "high", "is_completed": false}`,
    steps: [
      "Create `db.py` with SQLAlchemy `create_engine`, `SessionLocal`, `Base(DeclarativeBase)`, and `get_db()` yield dependency.",
      "Define `Todo` ORM model and `TodoCreate`, `TodoUpdate`, `TodoOut` Pydantic v2 schemas.",
      "Implement CRUD endpoints in `routers/todos.py` using `payload.model_dump(exclude_unset=True)` for PATCH.",
      "Mount router in `main.py` and verify all routes via `/docs` and `pytest`."
    ],
    codeSnippet: `@router.patch("/{todo_id}", response_model=TodoOut)
def update_todo(todo_id: int, payload: TodoUpdate, db: Session = Depends(get_db)):
    todo = db.get(Todo, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(todo, k, v)
    db.commit()
    db.refresh(todo)
    return todo`,
    authReq: "None (open public starter API; ready for user_id FK in Intermediate upgrade).",
    testing: "Use `TestClient` + SQLite `:memory:` to test create, filter by priority, PATCH toggle, 404, and 422 empty title.",
    deployment: "Single container via `uvicorn app.main:app --host 0.0.0.0 --port 8000` on Render or Railway.",
    realWorldUseCases: "Personal productivity apps, team sprint task boards, and micro-task checklists."
  },
  {
    id: "proj-student-management",
    tier: "Beginner",
    number: 2,
    title: "Student Management API",
    time: "4–5 hrs",
    overview: "End-to-end academic student registry supporting CRUD, full-text search by name/email, filtering by major and minimum GPA, and total-count pagination.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0", "pydantic[email]"],
    features: ["Unique email enforcement (409 Conflict)", "Search (`?q=`), Major filter (`?major=`), GPA filter (`?min_gpa=`)", "Paginated `{items, total, page, size}` response envelope"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "PostgreSQL / SQLite", "Pytest"],
    dbDesign: "Table `students`: id (PK), full_name (VARCHAR 100 indexed), email (VARCHAR 120 UNIQUE), major (VARCHAR 60 indexed), gpa (FLOAT), enrolled_at (DATETIME).",
    folderStructure: `student-api/
├── app/
│   ├── main.py
│   ├── core/database.py
│   ├── models/student.py
│   ├── schemas/student.py
│   ├── crud/student.py
│   └── routers/students.py
└── tests/test_students.py`,
    endpoints: [
      { method: "POST", path: "/students/", desc: "Register student (201 / 409)" },
      { method: "GET", path: "/students/", desc: "Search, filter, paginate students" },
      { method: "GET", path: "/students/{student_id}", desc: "Fetch single student by ID" },
      { method: "PATCH", path: "/students/{student_id}", desc: "Update student details" },
      { method: "DELETE", path: "/students/{student_id}", desc: "Delete student record (204)" }
    ],
    reqExample: `POST /students/
{"full_name": "Riya Sharma", "email": "riya@mlforge.edu", "major": "AI", "gpa": 3.88}`,
    resExample: `{"items": [{"id": 1, "full_name": "Riya Sharma", "email": "riya@mlforge.edu", "major": "AI", "gpa": 3.88}], "total": 1, "page": 1, "size": 10}`,
    steps: [
      "Define SQLAlchemy `Student` model with `EmailStr` and `Field(ge=0.0, le=4.0)` in Pydantic schemas.",
      "Build `crud/student.py` composing SQLAlchemy `select(Student)` dynamically for search and filters.",
      "Compute `total` count from `stmt.subquery()` before applying `.offset().limit()`.",
      "Write complete `pytest` suite covering CRUD, duplicate email 409, and invalid GPA 422."
    ],
    codeSnippet: `stmt = select(Student)
if q:
    stmt = stmt.where(or_(Student.full_name.ilike(f"%{q}%"), Student.email.ilike(f"%{q}%")))
if min_gpa is not None:
    stmt = stmt.where(Student.gpa >= min_gpa)
total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
items = db.scalars(stmt.offset((page - 1) * size).limit(size)).all()`,
    authReq: "Open for Module 8; add Registrar JWT guard in production.",
    testing: "Full CRUD + search + pagination pytest suite using StaticPool SQLite test fixture.",
    deployment: "Docker + PostgreSQL (Neon or Docker Compose) with Alembic initial migration.",
    realWorldUseCases: "University SIS backends, bootcamp student cohorts, and LMS enrollment portals."
  },
  {
    id: "proj-notes-api",
    tier: "Beginner",
    number: 3,
    title: "Notes Management API",
    time: "3 hrs",
    overview: "Markdown-friendly Notes & Tagging API with soft-delete (trash/restore), pinned notes sorting, and keyword search.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0"],
    features: ["Create & edit Markdown notes", "Pin/unpin notes (pinned appear first)", "Soft-delete (`deleted_at`) + restore endpoint"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "SQLite"],
    dbDesign: "Table `notes`: id (PK), title (VARCHAR 150), content (TEXT), tags (JSON), is_pinned (BOOL), deleted_at (DATETIME nullable), updated_at (DATETIME).",
    folderStructure: `notes-api/
├── app/main.py
├── app/models.py
├── app/schemas.py
└── app/routers/notes.py`,
    endpoints: [
      { method: "POST", path: "/notes/", desc: "Create note" },
      { method: "GET", path: "/notes/", desc: "List active notes (pinned first)" },
      { method: "POST", path: "/notes/{id}/restore", desc: "Restore soft-deleted note" },
      { method: "DELETE", path: "/notes/{id}", desc: "Soft-delete or permanent delete (?hard=true)" }
    ],
    reqExample: `POST /notes/
{"title": "FastAPI Cheatsheet", "content": "# Depends()\\nInject DB cleanly.", "tags": ["fastapi", "backend"], "is_pinned": true}`,
    resExample: `{"id": 1, "title": "FastAPI Cheatsheet", "is_pinned": true, "tags": ["fastapi", "backend"], "deleted_at": null}`,
    steps: [
      "Add nullable `deleted_at: Mapped[datetime | None]` to `Note` model.",
      "Order `GET /notes/` by `Note.is_pinned.desc(), Note.updated_at.desc()` filtering `deleted_at.is_(None)`.",
      "Implement `DELETE` setting `deleted_at = datetime.now(timezone.utc)` unless `hard=True`.",
      "Add `POST /notes/{id}/restore` clearing `deleted_at = None`."
    ],
    codeSnippet: `@router.post("/{note_id}/restore", response_model=NoteOut)
def restore_note(note_id: int, db: Session = Depends(get_db)):
    note = db.get(Note, note_id)
    if not note or note.deleted_at is None:
        raise HTTPException(status_code=404, detail="Deleted note not found")
    note.deleted_at = None
    db.commit()
    db.refresh(note)
    return note`,
    authReq: "Optional X-API-Key header dependency.",
    testing: "Verify soft-deleted notes vanish from GET /notes/ and reappear after POST /restore.",
    deployment: "Uvicorn behind Nginx or Fly.io with persistent SQLite volume / Postgres.",
    realWorldUseCases: "Knowledge bases, Notion-like note apps, and developer snippet managers."
  },
  {
    id: "proj-book-management",
    tier: "Beginner",
    number: 4,
    title: "Book Management API",
    time: "4 hrs",
    overview: "Library & Bookstore Catalog API featuring ISBN-13 validation, One-to-Many Author -> Books relationships, and stock borrowing/returning endpoints.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0"],
    features: ["Author & Book linked tables (ForeignKey + relationship)", "Custom `@field_validator` checking 13-digit ISBN format", "Atomic stock decrement on borrow"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "Alembic"],
    dbDesign: "Tables: `authors` (id, name, country) 1-to-Many `books` (id, title, isbn UNIQUE, copies_available, author_id FK).",
    folderStructure: `book-api/
├── app/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── routers/{authors.py, books.py}
└── tests/test_books.py`,
    endpoints: [
      { method: "POST", path: "/authors/", desc: "Create author" },
      { method: "POST", path: "/books/", desc: "Add book linked to author_id" },
      { method: "GET", path: "/books/", desc: "List books with author details (selectinload)" },
      { method: "POST", path: "/books/{id}/borrow", desc: "Decrement copies_available atomically" }
    ],
    reqExample: `POST /books/
{"title": "Designing Data-Intensive Apps", "isbn": "9781449373320", "author_id": 1, "copies_available": 3}`,
    resExample: `{"id": 1, "title": "Designing Data-Intensive Apps", "isbn": "9781449373320", "copies_available": 3}`,
    steps: [
      "Model `Author` and `Book` with `ForeignKey('authors.id')` and `relationship(back_populates=...)`.",
      "Validate `isbn` regex `^\\d{13}$` in `BookCreate`.",
      "Use `options(selectinload(Book.author))` in `GET /books/` to avoid N+1 queries.",
      "Implement `/borrow` checking `copies_available > 0` (else 409 Conflict)."
    ],
    codeSnippet: `@router.post("/{book_id}/borrow", response_model=BookOut)
def borrow_book(book_id: int, db: Session = Depends(get_db)):
    book = db.get(Book, book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    if book.copies_available < 1:
        raise HTTPException(status_code=409, detail="No copies available")
    book.copies_available -= 1
    db.commit()
    db.refresh(book)
    return book`,
    authReq: "None for catalog browsing; Librarian key optional on POST/DELETE.",
    testing: "Pytest checking invalid ISBN 422, missing author 404, and out-of-stock 409.",
    deployment: "Docker + Render/Railway with Alembic migrations.",
    realWorldUseCases: "Public library catalogs, university bookshops, and inventory reservation systems."
  },
  {
    id: "proj-basic-auth-api",
    tier: "Beginner",
    number: 5,
    title: "Basic Authentication API",
    time: "4 hrs",
    overview: "Foundational user registration & login API demonstrating Argon2 password hashing (`pwdlib`), OAuth2PasswordBearer, and a protected `/me` endpoint.",
    requirements: ["Python 3.11+", "fastapi[standard]", "pwdlib[argon2]", "pyjwt"],
    features: ["User registration hashing passwords with Argon2", "Login returning signed HS256 JWT access token", "Protected `GET /users/me` using `Depends(get_current_user)`"],
    techStack: ["FastAPI", "Pydantic v2", "pwdlib (Argon2)", "PyJWT", "SQLAlchemy 2.0"],
    dbDesign: "Table `users`: id (PK), email (UNIQUE), hashed_password (VARCHAR 255), is_active (BOOL), created_at (DATETIME).",
    folderStructure: `basic-auth/
├── app/
│   ├── main.py
│   ├── security.py
│   ├── models.py
│   ├── schemas.py
│   └── deps.py
└── tests/test_auth.py`,
    endpoints: [
      { method: "POST", path: "/auth/register", desc: "Register user & return UserPublic (no password!)" },
      { method: "POST", path: "/auth/token", desc: "Verify password & issue Bearer JWT" },
      { method: "GET", path: "/users/me", desc: "Return current authenticated user" }
    ],
    reqExample: `POST /auth/token (form-data)
username=alex@mlforge.dev&password=StrongPassword123!`,
    resExample: `{"access_token": "eyJhbGciOiJIUzI1NiIs...", "token_type": "bearer"}`,
    steps: [
      "Implement `hash_password` and `verify_password` using `pwdlib.PasswordHash.recommended()`.",
      "Build `/auth/register` checking duplicate email and saving `hashed_password` only.",
      "Build `/auth/token` accepting `OAuth2PasswordRequestForm` and issuing a 30-min JWT.",
      "Build `get_current_user` dependency with `OAuth2PasswordBearer` and test `/users/me` in Swagger UI."
    ],
    codeSnippet: `@router.get("/users/me", response_model=UserPublic)
def read_current_user(current_user: Annotated[User, Depends(get_current_user)]):
    return current_user`,
    authReq: "OAuth2 Bearer JWT on `/users/me`.",
    testing: "Pytest verifying password is never returned in JSON, wrong password returns 401, valid token returns 200.",
    deployment: "Set `SECRET_KEY` via `openssl rand -hex 32` environment variable in production.",
    realWorldUseCases: "Starter auth template for any small FastAPI app or mobile backend."
  },

  // ==================== INTERMEDIATE (8) ====================
  {
    id: "proj-jwt-auth-system",
    tier: "Intermediate",
    number: 6,
    title: "Complete JWT Authentication System",
    time: "6–8 hrs",
    overview: "Full authentication subsystem featuring Access + Refresh Token rotation, Redis token revocation (logout), RBAC (`admin`/`user`), email verification tokens, and password reset flow.",
    requirements: ["Python 3.11+", "fastapi[standard]", "pwdlib[argon2]", "pyjwt", "redis", "sqlalchemy>=2.0"],
    features: ["Short-lived Access JWT (15m) + Refresh JWT (7d) with `jti`", "Logout revoking refresh token in Redis", "RBAC permission dependencies + password reset endpoint"],
    techStack: ["FastAPI", "PostgreSQL", "Redis", "PyJWT", "Argon2 (pwdlib)", "Alembic"],
    dbDesign: "Tables: `users` (id, email, hashed_password, role, is_verified), `audit_logs` (id, user_id, event, ip, created_at). Redis keys: `refresh:<jti>`.",
    folderStructure: `jwt-auth-system/
├── app/
│   ├── core/{config.py, security.py, redis.py}
│   ├── models/user.py
│   ├── schemas/auth.py
│   ├── services/auth_service.py
│   └── routers/{auth.py, admin.py}
└── tests/test_auth_flow.py`,
    endpoints: [
      { method: "POST", path: "/auth/register", desc: "Register & issue verification token" },
      { method: "POST", path: "/auth/login", desc: "Issue access + refresh tokens" },
      { method: "POST", path: "/auth/refresh", desc: "Rotate refresh token & issue new access token" },
      { method: "POST", path: "/auth/logout", desc: "Revoke refresh token jti in Redis" },
      { method: "GET", path: "/admin/users", desc: "Admin-only user directory (403 for normal users)" }
    ],
    reqExample: `POST /auth/refresh
{"refresh_token": "eyJhbGciOiJIUzI1NiIs..."}`,
    resExample: `{"access_token": "eyJ...", "refresh_token": "eyJ...", "token_type": "bearer"}`,
    steps: [
      "Generate UUID `jti` claims on refresh tokens and store active `jti` keys in Redis with 7-day TTL.",
      "On `/auth/refresh`, verify signature + check Redis existence, delete old `jti`, and issue rotated pair (detecting replay attacks).",
      "On `/auth/logout`, remove `jti` from Redis and blocklist access token `jti` until its short expiry.",
      "Add `require_roles('admin')` dependency protecting `/admin/*`."
    ],
    codeSnippet: `async def rotate_refresh_token(token: str, redis: Redis):
    payload = decode_token(token)
    jti = payload.get("jti")
    if payload.get("type") != "refresh" or not await redis.get(f"refresh:{jti}"):
        raise HTTPException(status_code=401, detail="Revoked or invalid refresh token")
    await redis.delete(f"refresh:{jti}")
    return issue_token_pair(payload["sub"], payload["role"])`,
    authReq: "Bearer Access JWT + Redis-backed Refresh Token rotation.",
    testing: "Pytest with fake/test Redis verifying token rotation invalidates the previous refresh token.",
    deployment: "Docker Compose (FastAPI + Postgres + Redis) behind HTTPS Nginx.",
    realWorldUseCases: "Multi-client web + iOS/Android SaaS authentication services."
  },
  {
    id: "proj-blog-rbac",
    tier: "Intermediate",
    number: 7,
    title: "Blog API with User Roles",
    time: "6 hrs",
    overview: "Multi-author publishing platform with Reader, Author, and Admin roles, ownership checks (BOLA protection), draft/published workflow, and nested comments.",
    requirements: ["FastAPI", "SQLAlchemy 2.0", "Alembic", "PyJWT", "PostgreSQL"],
    features: ["Authors create/edit only their own posts; Admins moderate any post", "Slug generation & tag filtering", "Public `GET /posts` returns published posts only"],
    techStack: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "PyJWT", "Pytest"],
    dbDesign: "Tables: `users`, `posts` (id, title, slug UNIQUE, body, status draft|published, author_id FK), `comments` (id, post_id FK, user_id FK, body).",
    folderStructure: `blog-api/
├── app/
│   ├── models/{user.py, post.py, comment.py}
│   ├── schemas/{post.py, comment.py}
│   ├── deps/auth.py
│   └── routers/{posts.py, comments.py}
└── alembic/`,
    endpoints: [
      { method: "GET", path: "/posts/", desc: "Public paginated published posts" },
      { method: "POST", path: "/posts/", desc: "Author/Admin creates post" },
      { method: "PATCH", path: "/posts/{id}", desc: "Owner or Admin updates post" },
      { method: "POST", path: "/posts/{id}/comments", desc: "Authenticated reader adds comment" }
    ],
    reqExample: `POST /posts/
{"title": "Async SQLAlchemy Guide", "body": "...", "status": "published"}`,
    resExample: `{"id": 12, "slug": "async-sqlalchemy-guide", "status": "published", "author_id": 3}`,
    steps: [
      "Model `User`, `Post`, and `Comment` with cascading deletes.",
      "Create `get_post_for_edit` dependency checking `post.author_id == user.id or user.role == 'admin'`.",
      "Eager-load `author` and `comments` with `selectinload` to eliminate N+1 queries.",
      "Test BOLA protection: Author B attempting PATCH on Author A's post must get 403 Forbidden."
    ],
    codeSnippet: `if post.author_id != current_user.id and current_user.role != "admin":
    raise HTTPException(status_code=403, detail="Not permitted to modify this post")`,
    authReq: "JWT Auth; public reads for published posts, Author/Admin for writes.",
    testing: "Pytest verifying Reader cannot create posts (403) and Author B cannot delete Author A's post (403).",
    deployment: "Docker + Render/EC2 with Postgres + Alembic migrations.",
    realWorldUseCases: "Company engineering blogs, CMS headless backends, and community forums."
  },
  {
    id: "proj-ecommerce-api",
    tier: "Intermediate",
    number: 8,
    title: "E-commerce Backend API",
    time: "10 hrs",
    overview: "Transactional E-commerce API with product catalog, shopping cart, atomic inventory decrement (`SELECT ... FOR UPDATE`), order checkout, and Stripe webhook verification.",
    requirements: ["FastAPI", "Async SQLAlchemy 2.0", "PostgreSQL", "Stripe/HMAC", "Redis"],
    features: ["Product search + category filtering", "Persistent user cart", "Transactional checkout preventing overselling", "Webhook handler marking orders paid"],
    techStack: ["FastAPI", "PostgreSQL", "Async SQLAlchemy", "Redis", "Alembic"],
    dbDesign: "Tables: `products` (id, sku, price_cents, stock), `carts`, `cart_items`, `orders` (id, user_id, total_cents, status), `order_items` (snapshot unit_price_cents).",
    folderStructure: `ecommerce-api/
├── app/
│   ├── services/{cart_service.py, order_service.py}
│   ├── repositories/
│   ├── models/
│   └── routers/{products.py, cart.py, orders.py, webhooks.py}
└── tests/`,
    endpoints: [
      { method: "GET", path: "/products/", desc: "Catalog search & Redis-cached categories" },
      { method: "POST", path: "/cart/items", desc: "Add/update cart item quantity" },
      { method: "POST", path: "/orders/checkout", desc: "Atomic stock check + order creation" },
      { method: "POST", path: "/webhooks/payment", desc: "Verify HMAC signature & mark order paid" }
    ],
    reqExample: `POST /orders/checkout
{"shipping_address": "221B Baker St, London"}`,
    resExample: `{"order_id": 501, "status": "pending_payment", "total_cents": 12900}`,
    steps: [
      "Store prices in integer cents (`price_cents: int`) to avoid floating-point rounding bugs.",
      "Wrap checkout inside one DB transaction locking product rows via `.with_for_update()`.",
      "Snapshot `unit_price_cents` into `order_items` so future catalog price changes never alter historical receipts.",
      "Validate payment webhook HMAC signatures idempotently."
    ],
    codeSnippet: `stmt = select(Product).where(Product.id == item.product_id).with_for_update()
product = await db.scalar(stmt)
if product.stock < item.quantity:
    raise HTTPException(status_code=409, detail=f"{product.title} out of stock")
product.stock -= item.quantity`,
    authReq: "JWT for cart/orders; Admin RBAC for product CRUD; HMAC secret for webhooks.",
    testing: "Simulate concurrent checkout requests verifying stock never goes negative.",
    deployment: "Docker Compose + Nginx + PostgreSQL + Redis.",
    realWorldUseCases: "Online retail stores, digital course marketplaces, and SaaS subscription checkouts."
  },
  {
    id: "proj-file-storage-api",
    tier: "Intermediate",
    number: 9,
    title: "File Upload and Storage API",
    time: "5 hrs",
    overview: "Secure Document & Media Service supporting chunked uploads, file size/type validation, metadata in PostgreSQL, and AWS S3 / MinIO presigned download URLs.",
    requirements: ["FastAPI", "boto3", "python-multipart", "SQLAlchemy 2.0"],
    features: ["Chunked UploadFile streaming with 10 MB cap", "UUID key naming & MIME validation", "S3 upload + time-limited presigned URLs"],
    techStack: ["FastAPI", "AWS S3 / MinIO", "boto3", "PostgreSQL"],
    dbDesign: "Table `stored_files`: id (UUID PK), owner_id (FK), original_name, s3_key, content_type, size_bytes, created_at.",
    folderStructure: `file-service/
├── app/
│   ├── services/s3_storage.py
│   ├── models/file_record.py
│   └── routers/files.py
└── docker-compose.yml (includes MinIO for local S3 testing)`,
    endpoints: [
      { method: "POST", path: "/files/upload", desc: "Validate & stream file to S3" },
      { method: "GET", path: "/files/{file_id}/url", desc: "Generate 5-minute presigned download URL" },
      { method: "DELETE", path: "/files/{file_id}", desc: "Delete S3 object + DB record" }
    ],
    reqExample: `POST /files/upload (multipart/form-data: file=@resume.pdf)`,
    resExample: `{"id": "a9c1f2...", "original_name": "resume.pdf", "size_bytes": 248120}`,
    steps: [
      "Validate `content_type` and stream chunks to enforce `MAX_BYTES` safely.",
      "Upload stream to S3/MinIO under `uploads/{user_id}/{uuid}{ext}`.",
      "Save metadata in PostgreSQL and return `file_id`.",
      "Verify `owner_id == current_user.id` before generating `generate_presigned_url`."
    ],
    codeSnippet: `s3.upload_fileobj(file.file, settings.s3_bucket, s3_key, ExtraArgs={"ContentType": file.content_type})
url = s3.generate_presigned_url("get_object", Params={"Bucket": settings.s3_bucket, "Key": s3_key}, ExpiresIn=300)`,
    authReq: "Bearer JWT + BOLA ownership check on download URL generation.",
    testing: "Test oversized upload returns 413, unsupported MIME returns 415, and mock boto3 with `moto`.",
    deployment: "ECS/EC2 with IAM Role permissions (no hardcoded AWS access keys!).",
    realWorldUseCases: "Avatar storage, invoice PDF vaults, and dataset upload portals."
  },
  {
    id: "proj-realtime-chat",
    tier: "Intermediate",
    number: 10,
    title: "Real-Time Chat API",
    time: "6–7 hrs",
    overview: "Multi-room WebSocket Chat Server with JWT handshake auth, message persistence in PostgreSQL, online presence list, and Redis Pub/Sub multi-worker broadcasting.",
    requirements: ["FastAPI", "WebSockets", "redis.asyncio", "Async SQLAlchemy"],
    features: ["Room-based WebSocket chat", "Message history REST endpoint (`GET /rooms/{room}/messages`)", "Redis Pub/Sub enabling horizontal scaling"],
    techStack: ["FastAPI", "WebSockets", "Redis Pub/Sub", "PostgreSQL"],
    dbDesign: "Table `chat_messages`: id (PK), room_id (INDEX), sender_email, body, sent_at.",
    folderStructure: `chat-api/
├── app/
│   ├── ws/manager.py
│   ├── routers/{ws.py, history.py}
│   └── main.py
└── tests/test_ws.py`,
    endpoints: [
      { method: "WS", path: "/ws/{room}?token=...", desc: "Authenticated real-time room stream" },
      { method: "GET", path: "/rooms/{room}/messages", desc: "Load last 50 persisted messages" }
    ],
    reqExample: `WS /ws/fastapi-help?token=<jwt>
{"body": "How does Redis Pub/Sub scale WebSockets?"}`,
    resExample: `{"sender": "alex@mlforge.dev", "room": "fastapi-help", "body": "How does Redis Pub/Sub scale WebSockets?"}`,
    steps: [
      "Authenticate JWT query token before calling `await websocket.accept()`.",
      "Build `RedisPubSubManager` subscribing to `chat:{room}` channels.",
      "Persist incoming messages to PostgreSQL, then `redis.publish(...)` to broadcast to all workers.",
      "Handle `WebSocketDisconnect` cleanly and test with `client.websocket_connect(...)`."
    ],
    codeSnippet: `with client.websocket_connect("/ws/general?token=valid") as ws:
    ws.send_json({"body": "Hello room!"})
    data = ws.receive_json()
    assert data["body"] == "Hello room!"`,
    authReq: "JWT verified on WebSocket connect; close with `1008` if invalid.",
    testing: "Pytest `TestClient.websocket_connect()` verifying broadcast between two clients.",
    deployment: "Nginx with `Upgrade` + `Connection: upgrade` headers + Redis.",
    realWorldUseCases: "Customer support live chat, Slack-style channels, and classroom Q&A streams."
  },
  {
    id: "proj-job-portal",
    tier: "Intermediate",
    number: 11,
    title: "Job Portal Backend API",
    time: "7 hrs",
    overview: "Two-sided Marketplace API for Recruiters and Candidates with role-based permissions, multi-criteria job search, resume PDF upload, and application status tracking.",
    requirements: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "PyJWT", "BackgroundTasks"],
    features: ["Recruiter vs Candidate roles", "Filter jobs by location, remote, salary_min, tech stack", "Candidate applies with PDF resume -> email notification in BackgroundTasks"],
    techStack: ["FastAPI", "PostgreSQL", "SQLAlchemy 2.0", "Alembic", "PyJWT"],
    dbDesign: "Tables: `users` (role recruiter|candidate), `jobs` (id, recruiter_id, title, salary_min, is_remote, is_open), `applications` (id, job_id, candidate_id, resume_key, status, UNIQUE(job_id, candidate_id)).",
    folderStructure: `job-portal/
├── app/
│   ├── routers/{jobs.py, applications.py, auth.py}
│   ├── models/
│   └── schemas/
└── tests/`,
    endpoints: [
      { method: "GET", path: "/jobs/", desc: "Search & filter open jobs" },
      { method: "POST", path: "/jobs/", desc: "Recruiter posts job" },
      { method: "POST", path: "/jobs/{id}/apply", desc: "Candidate submits application + resume" },
      { method: "PATCH", path: "/applications/{id}/status", desc: "Recruiter shortlists/rejects candidate" }
    ],
    reqExample: `GET /jobs/?remote=true&salary_min=100000&q=FastAPI`,
    resExample: `{"items": [{"id": 7, "title": "Senior FastAPI Engineer", "salary_min": 130000, "is_remote": true}], "total": 1}`,
    steps: [
      "Enforce unique `(job_id, candidate_id)` constraint so a candidate cannot apply twice.",
      "Protect `POST /jobs/` with `require_roles('recruiter')`.",
      "Verify `job.recruiter_id == current_user.id` before letting a recruiter view or update applicants.",
      "Enqueue applicant confirmation email via `BackgroundTasks`."
    ],
    codeSnippet: `existing = db.scalar(select(Application).where(Application.job_id == job_id, Application.candidate_id == user.id))
if existing:
    raise HTTPException(status_code=409, detail="Already applied to this job")`,
    authReq: "JWT + strict role separation (Recruiter vs Candidate).",
    testing: "Pytest confirming duplicate application returns 409 and Candidate cannot post a job (403).",
    deployment: "Docker + PostgreSQL + S3 for resume PDFs.",
    realWorldUseCases: "Tech hiring boards, university placement portals, and freelance marketplaces."
  },
  {
    id: "proj-expense-tracker",
    tier: "Intermediate",
    number: 12,
    title: "Expense Tracker API",
    time: "5 hrs",
    overview: "Personal Finance API with multi-category expense logging, SQL aggregation summaries (`SUM` by category & month), budget alerts, and CSV export streaming.",
    requirements: ["FastAPI", "SQLAlchemy 2.0", "PyJWT", "PostgreSQL"],
    features: ["Scoped per-user expenses", "Monthly category aggregation via SQL `GROUP BY`", "Streaming CSV download of filtered expenses"],
    techStack: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "PyJWT"],
    dbDesign: "Tables: `users`, `expenses` (id, user_id FK, amount_cents, category, spent_on DATE, note).",
    folderStructure: `expense-api/
├── app/
│   ├── routers/{expenses.py, analytics.py}
│   └── models/expense.py
└── tests/`,
    endpoints: [
      { method: "POST", path: "/expenses/", desc: "Log expense" },
      { method: "GET", path: "/expenses/summary", desc: "SQL GROUP BY category totals for month" },
      { method: "GET", path: "/expenses/export.csv", desc: "StreamingResponse CSV download" }
    ],
    reqExample: `GET /expenses/summary?year=2026&month=11`,
    resExample: `{"month": "2026-11", "total_cents": 84500, "by_category": [{"category": "food", "total_cents": 32000}]}`,
    steps: [
      "Compute monthly category sums in PostgreSQL using `func.sum(Expense.amount_cents)` + `.group_by(Expense.category)`.",
      "Use `extract('year', Expense.spent_on)` and `extract('month', ...)` for date filtering.",
      "Stream CSV rows incrementally using `StreamingResponse`.",
      "Enforce `Expense.user_id == current_user.id` on every query."
    ],
    codeSnippet: `stmt = (
    select(Expense.category, func.sum(Expense.amount_cents).label("total"))
    .where(Expense.user_id == user.id, extract("month", Expense.spent_on) == month)
    .group_by(Expense.category)
)`,
    authReq: "Bearer JWT scoping all records strictly to `current_user.id`.",
    testing: "Verify SQL aggregation math and CSV Content-Type headers.",
    deployment: "Railway/Render + PostgreSQL.",
    realWorldUseCases: "Fintech budgeting apps, SaaS team expense reporting, and tax ledger exports."
  },
  {
    id: "proj-fastapi-postgres",
    tier: "Intermediate",
    number: 13,
    title: "FastAPI + Neon PostgreSQL Production Template",
    time: "5 hrs",
    overview: "Clean, reusable async PostgreSQL starter repository with Neon serverless Postgres, Alembic migrations, connection pool tuning, Docker Compose, and health probes.",
    requirements: ["FastAPI", "SQLAlchemy 2.0 Async", "asyncpg", "Alembic", "pydantic-settings"],
    features: ["Async engine with `pool_pre_ping=True`", "Automated Alembic migration workflow", "Readiness check executing `SELECT 1`"],
    techStack: ["FastAPI", "Async SQLAlchemy 2.0", "asyncpg", "Neon PostgreSQL", "Alembic"],
    dbDesign: "Configurable relational base with UUID/BigInt primary keys, `created_at`/`updated_at` mixin.",
    folderStructure: `fastapi-postgres-template/
├── app/
│   ├── core/config.py
│   ├── db/{base.py, session.py}
│   └── main.py
├── alembic/{env.py, versions/}
├── alembic.ini
└── docker-compose.yml`,
    endpoints: [
      { method: "GET", path: "/health/live", desc: "Process liveness" },
      { method: "GET", path: "/health/ready", desc: "Verify live Postgres query SELECT 1" }
    ],
    reqExample: `GET /health/ready`,
    resExample: `{"status": "ready", "postgres": "connected"}`,
    steps: [
      "Configure `Settings` reading `DATABASE_URL` with `postgresql+asyncpg://...`.",
      "Set up `alembic init -t async alembic` so migrations run cleanly with `asyncpg`.",
      "Add `TimestampMixin` using `server_default=func.now()`.",
      "Verify `alembic revision --autogenerate` and `alembic upgrade head` against local Docker Postgres and Neon."
    ],
    codeSnippet: `class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())`,
    authReq: "Optional API key on internal diagnostics.",
    testing: "Run `pytest` against a dedicated test Postgres DB in Docker.",
    deployment: "One-click deploy to Render/ECS pointing `DATABASE_URL` at Neon.",
    realWorldUseCases: "Company-wide golden template for spinning up new FastAPI microservices."
  },

  // ==================== ADVANCED (8) ====================
  {
    id: "proj-prod-auth-platform",
    tier: "Advanced",
    number: 14,
    title: "Production-Ready Authentication & Authorization Platform",
    time: "12 hrs",
    overview: "Multi-tenant IAM/Auth service supporting RS256 asymmetric JWTs (public JWKS endpoint), Argon2id, RBAC + fine-grained permission scopes, brute-force rate limiting, and audit trails.",
    requirements: ["FastAPI", "PyJWT[crypto]", "pwdlib[argon2]", "PostgreSQL", "Redis", "Docker"],
    features: ["RS256 private-key signing + `/.well-known/jwks.json` public key verification", "Per-IP + per-account login lockout in Redis", "Multi-tenant org roles & permission scopes"],
    techStack: ["FastAPI", "PostgreSQL", "Redis", "RS256 JWT", "Prometheus"],
    dbDesign: "Tables: `users`, `organizations`, `memberships` (user_id, org_id, role), `role_permissions`, `audit_events`.",
    folderStructure: `iam-platform/
├── app/
│   ├── core/{keys.py, rate_limit.py}
│   ├── services/{token_service.py, rbac_service.py}
│   └── routers/{oauth.py, jwks.py, orgs.py}
└── tests/`,
    endpoints: [
      { method: "POST", path: "/oauth/token", desc: "Issue RS256 JWT with org & scopes claims" },
      { method: "GET", path: "/.well-known/jwks.json", desc: "Expose public RSA keys for microservices" },
      { method: "GET", path: "/orgs/{org_id}/audit", desc: "Scope-protected organization audit log" }
    ],
    reqExample: `GET /.well-known/jwks.json`,
    resExample: `{"keys": [{"kty": "RSA", "kid": "key-2026-01", "alg": "RS256", "use": "sig", "n": "...", "e": "AQAB"}]}`,
    steps: [
      "Sign JWTs using an RSA private key so downstream services verify locally via `/.well-known/jwks.json` without sharing a symmetric secret.",
      "Implement Redis sliding-window rate limiter locking repeated failed logins.",
      "Add `Security(get_current_user, scopes=['audit:read'])` permission guards.",
      "Log every login, role change, and token revocation asynchronously."
    ],
    codeSnippet: `def verify_scopes(security_scopes: SecurityScopes, token_scopes: list[str]):
    for scope in security_scopes.scopes:
        if scope not in token_scopes:
            raise HTTPException(status_code=403, detail=f"Missing scope: {scope}")`,
    authReq: "RS256 Bearer JWT + Scope verification.",
    testing: "Pytest verifying asymmetric signing/verification, brute-force 429 lockout, and cross-org isolation.",
    deployment: "Docker + Kubernetes/ECS with private RSA key mounted from AWS Secrets Manager.",
    realWorldUseCases: "Central SSO / Auth microservice serving multiple internal FastAPI APIs."
  },
  {
    id: "proj-ai-resume-analyzer",
    tier: "Advanced",
    number: 15,
    title: "AI Resume Analyzer API",
    time: "10 hrs",
    overview: "Asynchronous AI document pipeline: upload PDF resumes, extract text, score skill match against job descriptions in a Celery worker (or async LLM client), store structured results in PostgreSQL, and stream status updates.",
    requirements: ["FastAPI", "pypdf", "Celery", "Redis", "PostgreSQL", "S3 / MinIO"],
    features: ["PDF upload validation & S3 storage", "Async Celery analysis job returning `202 Accepted`", "Structured JSON scorecard (skills matched, gaps, score 0–100)"],
    techStack: ["FastAPI", "Celery", "Redis", "PostgreSQL", "pypdf", "Docker Compose"],
    dbDesign: "Table `resume_analyses`: id (UUID), user_id, s3_key, job_title, status (queued|processing|done|failed), match_score, result_json (JSONB).",
    folderStructure: `ai-resume-api/
├── app/
│   ├── main.py
│   ├── workers/analyzer.py
│   ├── services/nlp_scorer.py
│   └── routers/resumes.py
└── docker-compose.yml`,
    endpoints: [
      { method: "POST", path: "/resumes/analyze", desc: "Upload PDF + job_description -> returns job_id (202)" },
      { method: "GET", path: "/resumes/analyses/{job_id}", desc: "Poll status & structured AI scorecard" },
      { method: "GET", path: "/resumes/analyses/{job_id}/stream", desc: "SSE live progress stream" }
    ],
    reqExample: `POST /resumes/analyze (file=@cv.pdf, job_description="FastAPI, PostgreSQL, Docker")`,
    resExample: `{"job_id": "9d81a4...", "status": "queued"}`,
    steps: [
      "Validate PDF header (`%PDF`) and size limit on upload.",
      "Save DB record with `status='queued'` and enqueue `analyze_resume_task.delay(job_id)`.",
      "In Celery worker, extract text with `pypdf`, compute TF-IDF / embedding / LLM match score, and update `result_json`.",
      "Expose SSE endpoint streaming status transitions until `done`."
    ],
    codeSnippet: `@router.post("/analyze", status_code=202)
async def submit_resume(job_description: str = Form(...), file: UploadFile = File(...), db: AsyncSession = Depends(get_async_db)):
    record = await create_analysis_record(db, file, job_description)
    analyze_resume_task.delay(str(record.id))
    return {"job_id": str(record.id), "status": "queued"}`,
    authReq: "Bearer JWT; candidates view only their own analyses.",
    testing: "Test PDF validation, mock Celery `.delay()` in unit tests, and run integration test with eager mode.",
    deployment: "Docker Compose running `api`, `celery-worker`, `postgres`, and `redis`.",
    realWorldUseCases: "ATS screening tools, career coaching SaaS, and HR automation APIs."
  },
  {
    id: "proj-ml-model-deployment",
    tier: "Advanced",
    number: 16,
    title: "ML Model Deployment API (Scikit-learn / PyTorch + Monitoring)",
    time: "10 hrs",
    overview: "Production ML Inference Microservice loading versioned models in `lifespan`, exposing single/batch predictions, Redis result caching, Prometheus latency histograms, and shadow A/B routing.",
    requirements: ["FastAPI", "scikit-learn / torch", "numpy", "prometheus-fastapi-instrumentator", "Redis", "Docker"],
    features: ["Zero-downtime `lifespan` model warm-up", "Single & vectorized batch `/predict` endpoints", "Model version tagging & Prometheus inference latency metrics"],
    techStack: ["FastAPI", "Scikit-learn / PyTorch", "NumPy", "Redis", "Prometheus", "Docker"],
    dbDesign: "Table `prediction_logs`: id, model_version, input_hash, prediction, latency_ms, created_at (written asynchronously).",
    folderStructure: `ml-serving-api/
├── app/
│   ├── main.py
│   ├── ml/{loader.py, predictor.py}
│   ├── schemas/prediction.py
│   └── routers/predict.py
├── artifacts/model_v1.joblib
└── Dockerfile`,
    endpoints: [
      { method: "POST", path: "/api/v1/predict", desc: "Single feature vector inference" },
      { method: "POST", path: "/api/v1/predict/batch", desc: "Vectorized batch inference (up to 500 items)" },
      { method: "GET", path: "/metrics", desc: "Prometheus metrics endpoint" }
    ],
    reqExample: `POST /api/v1/predict
{"features": [0.42, 1.85, 12.0, 0.0]}`,
    resExample: `{"label": 1, "probability": 0.912, "model_version": "v1.4.0", "latency_ms": 1.84}`,
    steps: [
      "Train and export a Scikit-learn pipeline (`StandardScaler + RandomForest`) via `joblib.dump`.",
      "Load & warm up the model inside `lifespan` onto `app.state.model`.",
      "Use regular `def` on `/predict` so CPU math runs in threadpool without stalling `/health`.",
      "Instrument latency metrics and package in a pinned slim Dockerfile."
    ],
    codeSnippet: `@app.post("/api/v1/predict", response_model=PredictOut)
def predict(payload: PredictIn, request: Request):
    model = request.app.state.model
    X = np.asarray([payload.features], dtype=np.float32)
    prob = float(model.predict_proba(X)[0][1])
    return PredictOut(label=int(prob >= 0.5), probability=prob, model_version="v1.4.0")`,
    authReq: "API Key header (`X-API-Key`) + rate limiting per client.",
    testing: "Test `with TestClient(app)` verifying lifespan loads model and invalid NaN/length features return 422.",
    deployment: "AWS ECS / Kubernetes (1 worker per GPU/CPU container) behind ALB.",
    realWorldUseCases: "Real-time fraud scoring, churn prediction, recommendation ranking, and computer vision APIs."
  },
  {
    id: "proj-realtime-notifications",
    tier: "Advanced",
    number: 17,
    title: "Real-Time Notification System (SSE + WebSockets + Celery)",
    time: "8 hrs",
    overview: "Event-driven Notification Hub delivering instant browser alerts via SSE/WebSockets while falling back to async email/push notifications via Celery.",
    requirements: ["FastAPI", "Redis Pub/Sub", "Celery", "PostgreSQL"],
    features: ["Unread notification inbox + mark-as-read", "Instant SSE live push stream per user", "Multi-channel dispatch (In-App + Email fallback)"],
    techStack: ["FastAPI", "SSE", "Redis Pub/Sub", "Celery", "PostgreSQL"],
    dbDesign: "Table `notifications`: id, user_id (INDEX), title, body, channel, is_read (BOOL), created_at.",
    folderStructure: `notifications-service/
├── app/
│   ├── routers/{notifications.py, stream.py}
│   ├── workers/dispatcher.py
│   └── models/notification.py
└── docker-compose.yml`,
    endpoints: [
      { method: "POST", path: "/internal/notify", desc: "Trigger notification event" },
      { method: "GET", path: "/notifications/", desc: "Fetch paginated inbox + unread count" },
      { method: "GET", path: "/notifications/stream", desc: "SSE stream listening on Redis user channel" },
      { method: "PATCH", path: "/notifications/{id}/read", desc: "Mark notification read" }
    ],
    reqExample: `POST /internal/notify
{"user_id": 42, "title": "Model Training Finished", "body": "Accuracy reached 94.2%"}`,
    resExample: `SSE -> data: {"id": 901, "title": "Model Training Finished", "is_read": false}`,
    steps: [
      "Persist notification in Postgres and publish JSON to Redis channel `notify:user:{user_id}`.",
      "SSE endpoint subscribes to `notify:user:{current_user.id}` and yields events cleanly.",
      "If user isn't connected within 60s, schedule Celery email digest task.",
      "Handle client disconnect to unsubscribe Redis Pub/Sub connection cleanly."
    ],
    codeSnippet: `async with redis.pubsub() as pubsub:
    await pubsub.subscribe(f"notify:user:{user.id}")
    async for msg in pubsub.listen():
        if msg["type"] == "message":
            yield f"data: {msg['data']}\\n\\n"`,
    authReq: "Bearer JWT on inbox & SSE stream; internal API key on `/internal/notify`.",
    testing: "Mock Redis pubsub and verify SSE event formatting and mark-as-read count.",
    deployment: "Nginx (`proxy_buffering off;` for SSE!) + Docker Compose.",
    realWorldUseCases: "GitHub/Linear activity bells, payment alerts, and ML training completion alerts."
  },
  {
    id: "proj-microservices-ecommerce",
    tier: "Advanced",
    number: 18,
    title: "Microservices-Based E-commerce Backend",
    time: "14 hrs",
    overview: "Multi-service distributed backend splitting Auth, Catalog, Order, and Notification into independent FastAPI services communicating via REST (HTTPX + Circuit Breaker) and RabbitMQ/Redis events.",
    requirements: ["FastAPI", "Docker Compose", "PostgreSQL (DB per service)", "RabbitMQ / Redis", "Nginx Gateway"],
    features: ["API Gateway routing `/auth`, `/catalog`, `/orders`", "Database-per-service isolation", "Saga compensating event when payment/inventory fails"],
    techStack: ["FastAPI", "HTTPX", "RabbitMQ / Redis", "PostgreSQL", "Nginx", "Docker Compose"],
    dbDesign: "3 isolated Postgres schemas/DBs: `auth_db`, `catalog_db`, `orders_db` (zero cross-DB foreign keys!).",
    folderStructure: `microservices-shop/
├── gateway/nginx.conf
├── services/
│   ├── auth-service/
│   ├── catalog-service/
│   ├── order-service/
│   └── notification-worker/
└── docker-compose.yml`,
    endpoints: [
      { method: "POST", path: "/api/orders", desc: "Order Service reserves stock via Catalog + emits event" },
      { method: "GET", path: "/api/catalog/products", desc: "Catalog Service product list" }
    ],
    reqExample: `POST /api/orders  |  {"items": [{"sku": "LAP-01", "qty": 1}]}`,
    resExample: `{"order_id": "ord_881", "status": "CONFIRMED"}`,
    steps: [
      "Build each service with its own `FastAPI` app, Dockerfile, and private DB.",
      "Configure Nginx API Gateway routing paths to internal Compose service hostnames.",
      "Propagate `X-Request-ID` across `httpx.AsyncClient` calls with Circuit Breaker protection.",
      "Publish `OrderConfirmed` event to RabbitMQ/Redis consumed by Notification Worker."
    ],
    codeSnippet: `# Order service calling Catalog service with timeout + correlation ID
async with httpx.AsyncClient(timeout=2.0) as client:
    r = await client.post(
        "http://catalog-service:8002/reserve",
        json={"sku": sku, "qty": qty},
        headers={"X-Request-ID": request.state.request_id},
    )`,
    authReq: "Auth Service issues JWTs; Order Service validates JWT locally using shared public key.",
    testing: "Contract tests per service + Docker Compose integration smoke test.",
    deployment: "Docker Compose locally; Kubernetes / AWS ECS services in production.",
    realWorldUseCases: "High-scale enterprise commerce platforms and distributed backend interviews."
  },
  {
    id: "proj-url-shortener",
    tier: "Advanced",
    number: 19,
    title: "Scalable URL Shortener Backend",
    time: "7 hrs",
    overview: "High-throughput URL Shortener (`bit.ly` style) using Base62 short codes, Redis write-through/read-aside caching for sub-5ms redirects, and async click analytics.",
    requirements: ["FastAPI", "PostgreSQL", "Redis", "BackgroundTasks / Celery"],
    features: ["Base62 collision-free short code generation", "Redis cache hit serving `307 RedirectResponse` in <5ms", "Async click counter + custom aliases + expiration"],
    techStack: ["FastAPI", "Redis", "PostgreSQL", "Async SQLAlchemy"],
    dbDesign: "Table `short_urls`: id (BIGINT PK), short_code (VARCHAR 12 UNIQUE INDEX), target_url (TEXT), click_count (BIGINT), expires_at (DATETIME nullable).",
    folderStructure: `url-shortener/
├── app/
│   ├── core/base62.py
│   ├── services/shortener.py
│   └── routers/{urls.py, redirect.py}
└── tests/`,
    endpoints: [
      { method: "POST", path: "/api/v1/shorten", desc: "Create short URL (auto Base62 or custom alias)" },
      { method: "GET", path: "/{short_code}", desc: "Fast Redis-cached 307 redirect + async click log" },
      { method: "GET", path: "/api/v1/urls/{short_code}/stats", desc: "Return click analytics" }
    ],
    reqExample: `POST /api/v1/shorten
{"target_url": "https://mlforge.dev/fastapi", "custom_alias": "fa-guide"}`,
    resExample: `{"short_code": "fa-guide", "short_url": "https://sho.rt/fa-guide"}`,
    steps: [
      "Validate `target_url` with Pydantic `HttpUrl` (blocking `javascript:` XSS schemes!).",
      "Encode DB sequence ID with Base62 (`0-9a-zA-Z`) for ultra-short guaranteed unique codes.",
      "On `GET /{short_code}`, check Redis first -> return `RedirectResponse` + increment Redis click counter.",
      "Periodically flush Redis click counts to PostgreSQL in a background job."
    ],
    codeSnippet: `@router.get("/{code}")
async def redirect_url(code: str, bg: BackgroundTasks, redis=Depends(get_redis), db=Depends(get_async_db)):
    target = await redis.get(f"url:{code}")
    if not target:
        row = await db.scalar(select(ShortURL).where(ShortURL.short_code == code))
        if not row:
            raise HTTPException(status_code=404, detail="Short URL not found")
        target = row.target_url
        await redis.setex(f"url:{code}", 3600, target)
    bg.add_task(redis.incr, f"clicks:{code}")
    return RedirectResponse(url=target, status_code=307)`,
    authReq: "Optional JWT for managing custom links & viewing private analytics.",
    testing: "Test `javascript:alert(1)` rejection (422), Redis cache hit, and 307 Location header.",
    deployment: "Multiple Uvicorn workers + Redis cluster + Nginx.",
    realWorldUseCases: "Marketing campaign trackers, QR code backends, and classic System Design interview project."
  },
  {
    id: "proj-ai-interview-platform",
    tier: "Advanced",
    number: 20,
    title: "AI Interview Platform Backend",
    time: "12 hrs",
    overview: "Interactive Mock Interview API combining WebSocket real-time Q&A sessions, streaming LLM feedback via SSE, question bank management, and structured rubric scoring.",
    requirements: ["FastAPI", "WebSockets / SSE", "PostgreSQL", "Async HTTPX", "PyJWT"],
    features: ["Start timed interview sessions by role & difficulty", "Stream AI interviewer follow-ups via SSE", "Store transcript & rubric scores in PostgreSQL JSONB"],
    techStack: ["FastAPI", "Async SQLAlchemy", "PostgreSQL", "HTTPX", "SSE / WebSockets"],
    dbDesign: "Tables: `interview_sessions` (id, user_id, track, difficulty, status, overall_score), `interview_turns` (id, session_id, question, answer, ai_feedback_json).",
    folderStructure: `ai-interview-api/
├── app/
│   ├── services/evaluator.py
│   ├── routers/{sessions.py, stream.py}
│   └── models/interview.py
└── tests/`,
    endpoints: [
      { method: "POST", path: "/sessions/", desc: "Start new mock interview session" },
      { method: "POST", path: "/sessions/{id}/answer", desc: "Submit answer & stream AI evaluation (SSE)" },
      { method: "GET", path: "/sessions/{id}/report", desc: "Get final strengths/gaps scorecard" }
    ],
    reqExample: `POST /sessions/
{"track": "FastAPI Backend", "difficulty": "Senior"}`,
    resExample: `{"session_id": "int_102", "first_question": "Explain how FastAPI handles def vs async def endpoints."}`,
    steps: [
      "Create session & initial question in Postgres.",
      "Stream upstream AI evaluation chunks via `httpx.AsyncClient.stream()` directly through FastAPI `StreamingResponse`.",
      "Save structured JSON feedback once stream completes.",
      "Expose full session history & score breakdown on `/report`."
    ],
    codeSnippet: `return StreamingResponse(stream_ai_feedback(session_id, payload.answer), media_type="text/event-stream")`,
    authReq: "Bearer JWT + ownership verification on session IDs.",
    testing: "Mock upstream AI SSE chunks via `respx` and assert transcript persistence.",
    deployment: "Docker + Postgres + Nginx (`proxy_buffering off` for smooth token streaming).",
    realWorldUseCases: "AI EdTech platforms, technical screening tools, and developer prep portals."
  },
  {
    id: "proj-github-analytics",
    tier: "Advanced",
    number: 21,
    title: "GitHub Analytics Backend API",
    time: "8 hrs",
    overview: "Concurrent Developer Analytics API calling GitHub REST API via `httpx` + `asyncio.gather`, caching repo metrics in Redis, verifying GitHub Webhooks, and computing contributor stats.",
    requirements: ["FastAPI", "httpx", "asyncio.gather", "Redis", "PostgreSQL"],
    features: ["Parallel fetch of repo metadata, commits, and PRs", "Redis caching respecting GitHub API rate limits", "HMAC-SHA256 GitHub push webhook receiver"],
    techStack: ["FastAPI", "HTTPX", "Redis", "PostgreSQL", "Pytest + respx"],
    dbDesign: "Tables: `tracked_repos` (id, owner, name, stars, forks, synced_at), `webhook_events` (id, delivery_id UNIQUE, event_type, payload JSONB).",
    folderStructure: `github-analytics/
├── app/
│   ├── clients/github_client.py
│   ├── routers/{repos.py, webhooks.py}
│   └── core/cache.py
└── tests/test_github_mock.py`,
    endpoints: [
      { method: "GET", path: "/analytics/{owner}/{repo}", desc: "Concurrent GitHub summary (Redis cached 10m)" },
      { method: "POST", path: "/webhooks/github", desc: "Verify X-Hub-Signature-256 & invalidate cache" }
    ],
    reqExample: `GET /analytics/fastapi/fastapi`,
    resExample: `{"repo": "fastapi/fastapi", "stars": 81000, "open_issues": 420, "recent_commits": 30, "cached": true}`,
    steps: [
      "Build `GitHubClient` wrapping a shared `httpx.AsyncClient` with `Authorization` token & timeout.",
      "Fetch repo info, contributors, and releases concurrently with `asyncio.gather()`.",
      "Cache aggregated JSON in Redis for 600s; invalidate immediately when a push webhook arrives!",
      "Test offline using `respx` to mock GitHub HTTP responses."
    ],
    codeSnippet: `repo_data, commits, releases = await asyncio.gather(
    gh.get_repo(owner, repo),
    gh.get_recent_commits(owner, repo),
    gh.get_releases(owner, repo),
)`,
    authReq: "Optional user JWT; HMAC-SHA256 verification on `/webhooks/github`.",
    testing: "Mock GitHub API rate-limit 403/429 and webhook signature validation in pytest.",
    deployment: "Docker + Redis + PostgreSQL on Render/Railway/ECS.",
    realWorldUseCases: "Engineering velocity dashboards, open-source health trackers, and portfolio analyzers."
  }
];
