/**
 * MLForge FastAPI Practical Projects Library (21 Projects — Simple English)
 * 5 Beginner | 8 Intermediate | 8 Advanced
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
    overview: "Build a simple Todo Task API where users can add tasks, mark them done, filter by priority, and delete tasks saved in a real database.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0", "pytest"],
    features: ["Add, view, edit, mark done, and delete tasks", "Filter tasks by done/not-done and priority (low, medium, high)", "Automatic test page at /docs and clear 404/422 errors"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "SQLite", "Pytest"],
    dbDesign: "Table `todos`: id (Primary Key), title (text), description (optional text), priority (low/med/high), is_completed (True/False), created_at (date/time).",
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
      { method: "POST", path: "/api/v1/todos", desc: "Add a new task (returns 201)" },
      { method: "GET", path: "/api/v1/todos", desc: "Get tasks with ?completed=&priority=&skip=&limit=" },
      { method: "PATCH", path: "/api/v1/todos/{todo_id}", desc: "Update title or mark task done" },
      { method: "DELETE", path: "/api/v1/todos/{todo_id}", desc: "Remove a task (returns 204)" }
    ],
    reqExample: `POST /api/v1/todos
{"title": "Learn FastAPI Depends()", "priority": "high"}`,
    resExample: `{"id": 1, "title": "Learn FastAPI Depends()", "priority": "high", "is_completed": false}`,
    steps: [
      "Create `db.py` with SQLAlchemy engine, SessionLocal, and a `get_db()` yield function.",
      "Write the `Todo` database table in `models.py` and the Pydantic input/output shapes in `schemas.py`.",
      "Write the 4 CRUD endpoints in `routers/todos.py` using `exclude_unset=True` for PATCH updates.",
      "Connect the router in `main.py`, open `/docs` to test it, and run `pytest`."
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
    authReq: "None yet (open starter project).",
    testing: "Run `TestClient` with an in-memory SQLite test database to test add, filter, PATCH, 404, and 422 errors.",
    deployment: "Run with `uvicorn app.main:app --host 0.0.0.0 --port 8000` on Render or Railway.",
    realWorldUseCases: "Daily task apps, team sprint boards, and simple personal checklists."
  },
  {
    id: "proj-student-management",
    tier: "Beginner",
    number: 2,
    title: "Student Management API",
    time: "4–5 hrs",
    overview: "Build a complete Student Registry API that supports adding students, searching by name or email, filtering by major and GPA, and viewing results page by page.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0", "pydantic[email]"],
    features: ["Stop duplicate student emails (returns 409 Conflict)", "Search (`?q=`), Major filter (`?major=`), and GPA filter (`?min_gpa=`)", "Return page info `{items, total, page, size}`"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "PostgreSQL / SQLite", "Pytest"],
    dbDesign: "Table `students`: id (Primary Key), full_name (indexed text), email (unique text), major (text), gpa (decimal number), enrolled_at (date/time).",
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
      { method: "POST", path: "/students/", desc: "Add a student (201 or 409 if email exists)" },
      { method: "GET", path: "/students/", desc: "Search, filter, and paginate students" },
      { method: "GET", path: "/students/{student_id}", desc: "Get one student by ID" },
      { method: "PATCH", path: "/students/{student_id}", desc: "Edit student info" },
      { method: "DELETE", path: "/students/{student_id}", desc: "Delete student (204)" }
    ],
    reqExample: `POST /students/
{"full_name": "Riya Sharma", "email": "riya@mlforge.edu", "major": "AI", "gpa": 3.88}`,
    resExample: `{"items": [{"id": 1, "full_name": "Riya Sharma", "email": "riya@mlforge.edu", "major": "AI", "gpa": 3.88}], "total": 1, "page": 1, "size": 10}`,
    steps: [
      "Create the `Student` table and Pydantic schemas checking valid email (`EmailStr`) and GPA between 0.0 and 4.0.",
      "Write `crud/student.py` to build the SQLAlchemy `select(Student)` query with search and filters.",
      "Count total matching students first, then use `.offset()` and `.limit()` to grab one page.",
      "Write `pytest` tests checking CRUD, duplicate email 409, and bad GPA 422."
    ],
    codeSnippet: `stmt = select(Student)
if q:
    stmt = stmt.where(or_(Student.full_name.ilike(f"%{q}%"), Student.email.ilike(f"%{q}%")))
if min_gpa is not None:
    stmt = stmt.where(Student.gpa >= min_gpa)
total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
items = db.scalars(stmt.offset((page - 1) * size).limit(size)).all()`,
    authReq: "Open for learning; add Admin/Teacher JWT check when deploying for a school.",
    testing: "Complete pytest suite using a temporary SQLite test database.",
    deployment: "Docker + PostgreSQL (Neon or Docker Compose) with Alembic migrations.",
    realWorldUseCases: "School portals, coding bootcamps, and course student trackers."
  },
  {
    id: "proj-notes-api",
    tier: "Beginner",
    number: 3,
    title: "Notes Management API",
    time: "3 hrs",
    overview: "Create a Notes & Tags API where users can pin important notes to the top, move deleted notes to a Trash bin, and restore them later.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0"],
    features: ["Create and edit text/Markdown notes with tags", "Show pinned notes first at the top", "Soft-delete (`deleted_at` date) + restore endpoint"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "SQLite"],
    dbDesign: "Table `notes`: id (PK), title, content, tags (JSON list), is_pinned (True/False), deleted_at (empty unless in Trash), updated_at.",
    folderStructure: `notes-api/
├── app/main.py
├── app/models.py
├── app/schemas.py
└── app/routers/notes.py`,
    endpoints: [
      { method: "POST", path: "/notes/", desc: "Create a note" },
      { method: "GET", path: "/notes/", desc: "List active notes (pinned first)" },
      { method: "POST", path: "/notes/{id}/restore", desc: "Bring a deleted note back from Trash" },
      { method: "DELETE", path: "/notes/{id}", desc: "Move to Trash (or delete forever with ?hard=true)" }
    ],
    reqExample: `POST /notes/
{"title": "FastAPI Notes", "content": "Depends() shares DB sessions.", "tags": ["fastapi"], "is_pinned": true}`,
    resExample: `{"id": 1, "title": "FastAPI Notes", "is_pinned": true, "tags": ["fastapi"], "deleted_at": null}`,
    steps: [
      "Add a nullable `deleted_at` column to your `Note` table.",
      "In `GET /notes/`, filter `deleted_at.is_(None)` and sort by `is_pinned.desc(), updated_at.desc()`.",
      "In `DELETE`, set `deleted_at` to the current time instead of deleting the row immediately.",
      "Add `/restore` to clear `deleted_at = None`."
    ],
    codeSnippet: `@router.post("/{note_id}/restore", response_model=NoteOut)
def restore_note(note_id: int, db: Session = Depends(get_db)):
    note = db.get(Note, note_id)
    if not note or note.deleted_at is None:
        raise HTTPException(status_code=404, detail="Note not found in Trash")
    note.deleted_at = None
    db.commit()
    db.refresh(note)
    return note`,
    authReq: "Optional simple API key header.",
    testing: "Check that deleted notes disappear from GET /notes/ and come back after POST /restore.",
    deployment: "Uvicorn behind Nginx or Fly.io with a database.",
    realWorldUseCases: "Personal note apps, Notion clones, and code snippet tools."
  },
  {
    id: "proj-book-management",
    tier: "Beginner",
    number: 4,
    title: "Book Management API",
    time: "4 hrs",
    overview: "Build a Library Book API with Authors linked to Books (One-to-Many), 13-digit ISBN validation, and a borrow button that lowers available copies safely.",
    requirements: ["Python 3.11+", "fastapi[standard]", "sqlalchemy>=2.0"],
    features: ["Link Author -> Books using ForeignKey", "Check 13-digit ISBN codes in Pydantic", "Lower `copies_available` when someone borrows a book"],
    techStack: ["FastAPI", "Pydantic v2", "SQLAlchemy 2.0", "Alembic"],
    dbDesign: "Tables: `authors` (id, name, country) linked 1-to-Many with `books` (id, title, isbn unique, copies_available, author_id FK).",
    folderStructure: `book-api/
├── app/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── routers/{authors.py, books.py}
└── tests/test_books.py`,
    endpoints: [
      { method: "POST", path: "/authors/", desc: "Add an author" },
      { method: "POST", path: "/books/", desc: "Add a book for an author" },
      { method: "GET", path: "/books/", desc: "List books with author names (using selectinload)" },
      { method: "POST", path: "/books/{id}/borrow", desc: "Borrow 1 copy if available" }
    ],
    reqExample: `POST /books/
{"title": "Clean Backend Guide", "isbn": "9781449373320", "author_id": 1, "copies_available": 3}`,
    resExample: `{"id": 1, "title": "Clean Backend Guide", "isbn": "9781449373320", "copies_available": 3}`,
    steps: [
      "Create `Author` and `Book` tables connected with `ForeignKey('authors.id')`.",
      "Check that `isbn` has exactly 13 digits using `Field(pattern=r'^\\d{13}$')`.",
      "Use `options(selectinload(Book.author))` in `GET /books/` to load authors fast.",
      "In `/borrow`, return `409 Conflict` if `copies_available < 1`, otherwise subtract 1."
    ],
    codeSnippet: `@router.post("/{book_id}/borrow", response_model=BookOut)
def borrow_book(book_id: int, db: Session = Depends(get_db)):
    book = db.get(Book, book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    if book.copies_available < 1:
        raise HTTPException(status_code=409, detail="Out of stock")
    book.copies_available -= 1
    db.commit()
    db.refresh(book)
    return book`,
    authReq: "Open for reading; Librarian key optional for adding/deleting books.",
    testing: "Test wrong ISBN (422), missing author (404), and borrowing when 0 copies left (409).",
    deployment: "Docker + Render/Railway with Alembic.",
    realWorldUseCases: "School libraries, online bookstores, and inventory counters."
  },
  {
    id: "proj-basic-auth-api",
    tier: "Beginner",
    number: 5,
    title: "Basic Authentication API",
    time: "4 hrs",
    overview: "Build a clean starter Login & Signup API that hashes passwords with Argon2 (`pwdlib`), gives out JWT tokens, and protects a `/users/me` profile route.",
    requirements: ["Python 3.11+", "fastapi[standard]", "pwdlib[argon2]", "pyjwt"],
    features: ["Signup that saves scrambled Argon2 passwords", "Login that checks the password and returns a JWT token", "Protected `GET /users/me` using `Depends(get_current_user)`"],
    techStack: ["FastAPI", "Pydantic v2", "pwdlib (Argon2)", "PyJWT", "SQLAlchemy 2.0"],
    dbDesign: "Table `users`: id (PK), email (unique), hashed_password (text), is_active (True/False), created_at.",
    folderStructure: `basic-auth/
├── app/
│   ├── main.py
│   ├── security.py
│   ├── models.py
│   ├── schemas.py
│   └── deps.py
└── tests/test_auth.py`,
    endpoints: [
      { method: "POST", path: "/auth/register", desc: "Create account and return safe UserOut (no password!)" },
      { method: "POST", path: "/auth/token", desc: "Check password & give Bearer JWT" },
      { method: "GET", path: "/users/me", desc: "Show profile of logged-in user" }
    ],
    reqExample: `POST /auth/token (form-data)
username=alex@mlforge.dev&password=StrongPassword123!`,
    resExample: `{"access_token": "eyJhbGciOiJIUzI1NiIs...", "token_type": "bearer"}`,
    steps: [
      "Create `hash_password` and `verify_password` with `pwdlib.PasswordHash.recommended()`.",
      "Build `/auth/register` checking duplicate emails and saving only `hashed_password`.",
      "Build `/auth/token` using `OAuth2PasswordRequestForm` and returning a 30-minute JWT.",
      "Write `get_current_user` using `OAuth2PasswordBearer` and test `/users/me` in `/docs`."
    ],
    codeSnippet: `@router.get("/users/me", response_model=UserPublic)
def read_current_user(current_user: Annotated[User, Depends(get_current_user)]):
    return current_user`,
    authReq: "Bearer JWT required on `/users/me`.",
    testing: "Test that passwords never appear in JSON, wrong password returns 401, and valid token returns 200.",
    deployment: "Load `SECRET_KEY` from `.env` (never write secret keys directly in code).",
    realWorldUseCases: "Simple login system for almost any mobile or web backend."
  },

  // ==================== INTERMEDIATE (8) ====================
  {
    id: "proj-jwt-auth-system",
    tier: "Intermediate",
    number: 6,
    title: "Complete JWT Authentication System",
    time: "6–8 hrs",
    overview: "Build a full login system with short-lived Access Tokens, 7-day Refresh Tokens stored in Redis, instant Logout, and Admin-only RBAC permissions.",
    requirements: ["Python 3.11+", "fastapi[standard]", "pwdlib[argon2]", "pyjwt", "redis", "sqlalchemy>=2.0"],
    features: ["15-minute Access JWT + 7-day Refresh JWT with unique ID (`jti`)", "Real Logout that deletes the refresh token in Redis", "Admin vs User role permissions"],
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
      { method: "POST", path: "/auth/register", desc: "Register user account" },
      { method: "POST", path: "/auth/login", desc: "Give Access + Refresh tokens" },
      { method: "POST", path: "/auth/refresh", desc: "Trade old Refresh token for a new token pair" },
      { method: "POST", path: "/auth/logout", desc: "Delete Refresh token from Redis" },
      { method: "GET", path: "/admin/users", desc: "Admin-only user list (403 for normal users)" }
    ],
    reqExample: `POST /auth/refresh
{"refresh_token": "eyJhbGciOiJIUzI1NiIs..."}`,
    resExample: `{"access_token": "eyJ...", "refresh_token": "eyJ...", "token_type": "bearer"}`,
    steps: [
      "Give every Refresh Token a unique UUID `jti` and save it in Redis with a 7-day timer.",
      "When `/auth/refresh` is called, verify the signature, check Redis, delete the old `jti`, and issue a fresh pair.",
      "When `/auth/logout` is called, delete the Refresh Token from Redis immediately.",
      "Protect admin routes with `Depends(require_roles('admin'))`."
    ],
    codeSnippet: `async def rotate_refresh_token(token: str, redis: Redis):
    payload = decode_token(token)
    jti = payload.get("jti")
    if payload.get("type") != "refresh" or not await redis.get(f"refresh:{jti}"):
        raise HTTPException(status_code=401, detail="Logged out or invalid refresh token")
    await redis.delete(f"refresh:{jti}")
    return issue_token_pair(payload["sub"], payload["role"])`,
    authReq: "Bearer Access JWT + Redis Refresh Token tracking.",
    testing: "Confirm an old refresh token stops working right after refresh or logout.",
    deployment: "Docker Compose (FastAPI + Postgres + Redis) behind Nginx HTTPS.",
    realWorldUseCases: "Web + mobile apps needing secure long logins and real logout support."
  },
  {
    id: "proj-blog-rbac",
    tier: "Intermediate",
    number: 7,
    title: "Blog API with User Roles",
    time: "6 hrs",
    overview: "Build a multi-writer Blog API with Reader, Author, and Admin roles where Authors can edit only their own posts and readers can leave comments.",
    requirements: ["FastAPI", "SQLAlchemy 2.0", "Alembic", "PyJWT", "PostgreSQL"],
    features: ["Authors edit only their own posts; Admins moderate everything", "Draft vs Published post status", "Comments attached to posts"],
    techStack: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "PyJWT", "Pytest"],
    dbDesign: "Tables: `users`, `posts` (id, title, slug unique, body, status, author_id FK), `comments` (id, post_id FK, user_id FK, body).",
    folderStructure: `blog-api/
├── app/
│   ├── models/{user.py, post.py, comment.py}
│   ├── schemas/{post.py, comment.py}
│   ├── deps/auth.py
│   └── routers/{posts.py, comments.py}
└── alembic/`,
    endpoints: [
      { method: "GET", path: "/posts/", desc: "Public list of published posts" },
      { method: "POST", path: "/posts/", desc: "Author or Admin creates a post" },
      { method: "PATCH", path: "/posts/{id}", desc: "Owner or Admin edits post" },
      { method: "POST", path: "/posts/{id}/comments", desc: "Logged-in user adds comment" }
    ],
    reqExample: `POST /posts/
{"title": "Async SQLAlchemy Guide", "body": "...", "status": "published"}`,
    resExample: `{"id": 12, "slug": "async-sqlalchemy-guide", "status": "published", "author_id": 3}`,
    steps: [
      "Create `User`, `Post`, and `Comment` tables with foreign keys.",
      "Add an ownership check: `post.author_id == user.id or user.role == 'admin'`.",
      "Load authors and comments fast using `selectinload` (avoids slow N+1 queries).",
      "Test that Author B gets `403 Forbidden` if they try to edit Author A's post."
    ],
    codeSnippet: `if post.author_id != current_user.id and current_user.role != "admin":
    raise HTTPException(status_code=403, detail="You can only edit your own posts")`,
    authReq: "Public reading for published posts; JWT + role check for writing.",
    testing: "Pytest confirming Readers get 403 when trying to create posts.",
    deployment: "Docker + Render/EC2 with Postgres and Alembic.",
    realWorldUseCases: "Tech blogs, news websites, and community discussion boards."
  },
  {
    id: "proj-ecommerce-api",
    tier: "Intermediate",
    number: 8,
    title: "E-commerce Backend API",
    time: "10 hrs",
    overview: "Build an Online Store backend with a product catalog, shopping cart, safe stock checkout (preventing two buyers from buying the last item), and payment webhook verification.",
    requirements: ["FastAPI", "Async SQLAlchemy 2.0", "PostgreSQL", "Stripe/HMAC", "Redis"],
    features: ["Product search and category filters", "User shopping cart", "Safe checkout locking product stock in a database transaction", "Payment webhook verifying HMAC signature"],
    techStack: ["FastAPI", "PostgreSQL", "Async SQLAlchemy", "Redis", "Alembic"],
    dbDesign: "Tables: `products` (id, sku, price_cents, stock), `carts`, `cart_items`, `orders` (id, user_id, total_cents, status), `order_items` (saves unit_price_cents at purchase time).",
    folderStructure: `ecommerce-api/
├── app/
│   ├── services/{cart_service.py, order_service.py}
│   ├── repositories/
│   ├── models/
│   └── routers/{products.py, cart.py, orders.py, webhooks.py}
└── tests/`,
    endpoints: [
      { method: "GET", path: "/products/", desc: "Search products (Redis cached categories)" },
      { method: "POST", path: "/cart/items", desc: "Add item to cart" },
      { method: "POST", path: "/orders/checkout", desc: "Check stock & create order in one transaction" },
      { method: "POST", path: "/webhooks/payment", desc: "Verify signature & mark order paid" }
    ],
    reqExample: `POST /orders/checkout
{"shipping_address": "221B Baker St, London"}`,
    resExample: `{"order_id": 501, "status": "pending_payment", "total_cents": 12900}`,
    steps: [
      "Store prices as whole cents (`12900` = $129.00) so decimal math never rounds wrongly.",
      "During checkout, lock product rows with `.with_for_update()` so two simultaneous buyers cannot oversell stock.",
      "Copy `price_cents` into `order_items` so later price updates don't change old receipts.",
      "Verify payment webhook HMAC signatures before marking orders paid."
    ],
    codeSnippet: `stmt = select(Product).where(Product.id == item.product_id).with_for_update()
product = await db.scalar(stmt)
if product.stock < item.quantity:
    raise HTTPException(status_code=409, detail=f"{product.title} is out of stock")
product.stock -= item.quantity`,
    authReq: "JWT for cart/orders; Admin role for managing products; HMAC secret for webhooks.",
    testing: "Test out-of-stock 409 error and webhook signature check.",
    deployment: "Docker Compose + Nginx + PostgreSQL + Redis.",
    realWorldUseCases: "Online shops, digital course stores, and SaaS checkout systems."
  },
  {
    id: "proj-file-storage-api",
    tier: "Intermediate",
    number: 9,
    title: "File Upload and Storage API",
    time: "5 hrs",
    overview: "Build a secure File Vault API that checks file types and sizes, uploads files to AWS S3 (or MinIO locally), saves metadata in Postgres, and creates 5-minute download links.",
    requirements: ["FastAPI", "boto3", "python-multipart", "SQLAlchemy 2.0"],
    features: ["Check MIME type and max 10 MB size", "Safe random UUID filenames", "Upload to S3 + generate temporary Presigned URLs"],
    techStack: ["FastAPI", "AWS S3 / MinIO", "boto3", "PostgreSQL"],
    dbDesign: "Table `stored_files`: id (UUID), owner_id (FK), original_name, s3_key, content_type, size_bytes, created_at.",
    folderStructure: `file-service/
├── app/
│   ├── services/s3_storage.py
│   ├── models/file_record.py
│   └── routers/files.py
└── docker-compose.yml (includes MinIO for free local S3)`,
    endpoints: [
      { method: "POST", path: "/files/upload", desc: "Check & upload file to S3" },
      { method: "GET", path: "/files/{file_id}/url", desc: "Create 5-minute download URL" },
      { method: "DELETE", path: "/files/{file_id}", desc: "Delete file from S3 and DB" }
    ],
    reqExample: `POST /files/upload (multipart/form-data: file=@resume.pdf)`,
    resExample: `{"id": "a9c1f2...", "original_name": "resume.pdf", "size_bytes": 248120}`,
    steps: [
      "Check `content_type` and read chunks to make sure the file is under 10 MB.",
      "Upload stream to S3/MinIO under `uploads/{user_id}/{uuid}{ext}`.",
      "Save file details in PostgreSQL.",
      "Check `owner_id == current_user.id` before returning a presigned download link."
    ],
    codeSnippet: `s3.upload_fileobj(file.file, settings.s3_bucket, s3_key, ExtraArgs={"ContentType": file.content_type})
url = s3.generate_presigned_url("get_object", Params={"Bucket": settings.s3_bucket, "Key": s3_key}, ExpiresIn=300)`,
    authReq: "Bearer JWT + owner check before creating download links.",
    testing: "Test big file rejection (413) and wrong file type rejection (415).",
    deployment: "AWS ECS/EC2 using IAM Roles (no hardcoded AWS keys).",
    realWorldUseCases: "User avatars, PDF invoice storage, and dataset upload portals."
  },
  {
    id: "proj-realtime-chat",
    tier: "Intermediate",
    number: 10,
    title: "Real-Time Chat API",
    time: "6–7 hrs",
    overview: "Build a live multi-room Chat Server using FastAPI WebSockets, token checking on connect, saved chat history in PostgreSQL, and Redis Pub/Sub so messages work across multiple workers.",
    requirements: ["FastAPI", "WebSockets", "redis.asyncio", "Async SQLAlchemy"],
    features: ["Live chat rooms via WebSockets", "Load past 50 messages when joining a room", "Redis Pub/Sub broadcasting across multiple server workers"],
    techStack: ["FastAPI", "WebSockets", "Redis Pub/Sub", "PostgreSQL"],
    dbDesign: "Table `chat_messages`: id (PK), room_id (indexed), sender_email, body, sent_at.",
    folderStructure: `chat-api/
├── app/
│   ├── ws/manager.py
│   ├── routers/{ws.py, history.py}
│   └── main.py
└── tests/test_ws.py`,
    endpoints: [
      { method: "WS", path: "/ws/{room}?token=...", desc: "Live WebSocket chat room" },
      { method: "GET", path: "/rooms/{room}/messages", desc: "Get last 50 saved messages" }
    ],
    reqExample: `WS /ws/fastapi-help?token=<jwt>
{"body": "Hello everyone!"}`,
    resExample: `{"sender": "alex@mlforge.dev", "room": "fastapi-help", "body": "Hello everyone!"}`,
    steps: [
      "Check the user's JWT token before calling `await websocket.accept()`.",
      "Subscribe each worker to Redis Pub/Sub channel `chat:{room}`.",
      "Save incoming messages to PostgreSQL, then publish to Redis so every connected user gets them.",
      "Remove closed tabs cleanly on `WebSocketDisconnect`."
    ],
    codeSnippet: `with client.websocket_connect("/ws/general?token=valid") as ws:
    ws.send_json({"body": "Hello room!"})
    data = ws.receive_json()
    assert data["body"] == "Hello room!"`,
    authReq: "JWT checked when connecting to WebSocket; close with code `1008` if invalid.",
    testing: "Test live send/receive using `TestClient.websocket_connect()`.",
    deployment: "Nginx (with WebSocket `Upgrade` headers) + Redis.",
    realWorldUseCases: "Customer support chat, Slack-style channels, and live classroom Q&A."
  },
  {
    id: "proj-job-portal",
    tier: "Intermediate",
    number: 11,
    title: "Job Portal Backend API",
    time: "7 hrs",
    overview: "Build a Job Board backend with Recruiter and Candidate roles, job search filters, PDF resume uploads, and background email alerts when someone applies.",
    requirements: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "PyJWT", "BackgroundTasks"],
    features: ["Separate Recruiter and Candidate permissions", "Filter jobs by remote, min salary, and keyword", "Stop duplicate applications + send confirmation via BackgroundTasks"],
    techStack: ["FastAPI", "PostgreSQL", "SQLAlchemy 2.0", "Alembic", "PyJWT"],
    dbDesign: "Tables: `users` (role recruiter/candidate), `jobs` (id, recruiter_id, title, salary_min, is_remote), `applications` (id, job_id, candidate_id, resume_key, status, unique job+candidate).",
    folderStructure: `job-portal/
├── app/
│   ├── routers/{jobs.py, applications.py, auth.py}
│   ├── models/
│   └── schemas/
└── tests/`,
    endpoints: [
      { method: "GET", path: "/jobs/", desc: "Search and filter open jobs" },
      { method: "POST", path: "/jobs/", desc: "Recruiter posts a new job" },
      { method: "POST", path: "/jobs/{id}/apply", desc: "Candidate applies with PDF resume" },
      { method: "PATCH", path: "/applications/{id}/status", desc: "Recruiter updates application status" }
    ],
    reqExample: `GET /jobs/?remote=true&salary_min=100000&q=FastAPI`,
    resExample: `{"items": [{"id": 7, "title": "FastAPI Backend Developer", "salary_min": 130000, "is_remote": true}], "total": 1}`,
    steps: [
      "Add a unique constraint on `(job_id, candidate_id)` so a candidate cannot apply twice to the same job.",
      "Protect `POST /jobs/` with `require_roles('recruiter')`.",
      "Check `job.recruiter_id == current_user.id` before letting a recruiter view or edit applicants.",
      "Send the application confirmation email using `BackgroundTasks`."
    ],
    codeSnippet: `existing = db.scalar(select(Application).where(Application.job_id == job_id, Application.candidate_id == user.id))
if existing:
    raise HTTPException(status_code=409, detail="You already applied to this job")`,
    authReq: "JWT + strict Recruiter vs Candidate roles.",
    testing: "Confirm duplicate application returns 409 and Candidate cannot post a job (403).",
    deployment: "Docker + PostgreSQL + S3 for resume files.",
    realWorldUseCases: "Tech job boards, college placement portals, and hiring tools."
  },
  {
    id: "proj-expense-tracker",
    tier: "Intermediate",
    number: 12,
    title: "Expense Tracker API",
    time: "5 hrs",
    overview: "Build a Personal Expense Tracker API that logs daily spending, calculates monthly totals per category using SQL `GROUP BY`, and exports CSV files via streaming.",
    requirements: ["FastAPI", "SQLAlchemy 2.0", "PyJWT", "PostgreSQL"],
    features: ["Private expenses per logged-in user", "Monthly totals by category using SQL `SUM` and `GROUP BY`", "Download filtered expenses as CSV"],
    techStack: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "PyJWT"],
    dbDesign: "Tables: `users`, `expenses` (id, user_id FK, amount_cents, category, spent_on date, note).",
    folderStructure: `expense-api/
├── app/
│   ├── routers/{expenses.py, analytics.py}
│   └── models/expense.py
└── tests/`,
    endpoints: [
      { method: "POST", path: "/expenses/", desc: "Add an expense" },
      { method: "GET", path: "/expenses/summary", desc: "Monthly totals grouped by category" },
      { method: "GET", path: "/expenses/export.csv", desc: "Stream expenses as CSV file" }
    ],
    reqExample: `GET /expenses/summary?year=2026&month=11`,
    resExample: `{"month": "2026-11", "total_cents": 84500, "by_category": [{"category": "food", "total_cents": 32000}]}`,
    steps: [
      "Use `func.sum(Expense.amount_cents)` and `.group_by(Expense.category)` in SQLAlchemy.",
      "Filter by month and year cleanly using SQL `extract()`.",
      "Stream CSV lines using `StreamingResponse`.",
      "Always filter by `Expense.user_id == current_user.id` so users see only their own spending."
    ],
    codeSnippet: `stmt = (
    select(Expense.category, func.sum(Expense.amount_cents).label("total"))
    .where(Expense.user_id == user.id, extract("month", Expense.spent_on) == month)
    .group_by(Expense.category)
)`,
    authReq: "Bearer JWT; every query checks `user_id == current_user.id`.",
    testing: "Check monthly sum math and CSV download headers.",
    deployment: "Railway or Render + PostgreSQL.",
    realWorldUseCases: "Budgeting apps, team expense reports, and finance dashboards."
  },
  {
    id: "proj-fastapi-postgres",
    tier: "Intermediate",
    number: 13,
    title: "FastAPI + Neon PostgreSQL Starter Template",
    time: "5 hrs",
    overview: "Build a clean, reusable starter project for FastAPI + Async PostgreSQL (Neon), including Alembic migrations, `pool_pre_ping`, Docker Compose, and health checks.",
    requirements: ["FastAPI", "SQLAlchemy 2.0 Async", "asyncpg", "Alembic", "pydantic-settings"],
    features: ["Async engine tuned for cloud Postgres (Neon)", "Ready-to-use Alembic migration setup", "Readiness check running `SELECT 1`"],
    techStack: ["FastAPI", "Async SQLAlchemy 2.0", "asyncpg", "Neon PostgreSQL", "Alembic"],
    dbDesign: "Reusable base class with automatic `created_at` and `updated_at` timestamps.",
    folderStructure: `fastapi-postgres-template/
├── app/
│   ├── core/config.py
│   ├── db/{base.py, session.py}
│   └── main.py
├── alembic/{env.py, versions/}
├── alembic.ini
└── docker-compose.yml`,
    endpoints: [
      { method: "GET", path: "/health/live", desc: "Check if FastAPI is running" },
      { method: "GET", path: "/health/ready", desc: "Check if Postgres answers SELECT 1" }
    ],
    reqExample: `GET /health/ready`,
    resExample: `{"status": "ready", "postgres": "connected"}`,
    steps: [
      "Set up `Settings` reading `DATABASE_URL` (`postgresql+asyncpg://...`) from `.env`.",
      "Run `alembic init -t async alembic` so migrations work with asyncpg.",
      "Add a `TimestampMixin` so every table automatically tracks creation and update times.",
      "Test creating and running a migration against local Docker Postgres and Neon."
    ],
    codeSnippet: `class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())`,
    authReq: "None on health check.",
    testing: "Run `pytest` against a clean test database in Docker.",
    deployment: "Deploy to Render or ECS pointing `DATABASE_URL` at Neon.",
    realWorldUseCases: "Company starter template so every new FastAPI project starts clean on day one."
  },

  // ==================== ADVANCED (8) ====================
  {
    id: "proj-prod-auth-platform",
    tier: "Advanced",
    number: 14,
    title: "Production-Ready Authentication & Authorization System",
    time: "12 hrs",
    overview: "Build a central Login & Permission Server using RS256 public/private key JWTs, Argon2 passwords, Redis login rate limits, and permission scopes.",
    requirements: ["FastAPI", "PyJWT[crypto]", "pwdlib[argon2]", "PostgreSQL", "Redis", "Docker"],
    features: ["Sign JWTs with a private RSA key and publish the public key at `/.well-known/jwks.json`", "Lock out repeated wrong password guesses in Redis", "Check fine-grained permissions like `audit:read`"],
    techStack: ["FastAPI", "PostgreSQL", "Redis", "RS256 JWT", "Prometheus"],
    dbDesign: "Tables: `users`, `organizations`, `memberships` (user_id, org_id, role), `audit_events`.",
    folderStructure: `iam-platform/
├── app/
│   ├── core/{keys.py, rate_limit.py}
│   ├── services/{token_service.py, rbac_service.py}
│   └── routers/{oauth.py, jwks.py, orgs.py}
└── tests/`,
    endpoints: [
      { method: "POST", path: "/oauth/token", desc: "Issue RS256 JWT with role & scopes" },
      { method: "GET", path: "/.well-known/jwks.json", desc: "Share public RSA key so other services verify JWTs" },
      { method: "GET", path: "/orgs/{org_id}/audit", desc: "Protected organization audit log" }
    ],
    reqExample: `GET /.well-known/jwks.json`,
    resExample: `{"keys": [{"kty": "RSA", "kid": "key-2026-01", "alg": "RS256", "use": "sig", "n": "...", "e": "AQAB"}]}`,
    steps: [
      "Sign JWTs using a private RSA key—other microservices verify tokens using the public key without sharing any secret!",
      "Add a Redis counter blocking IPs after 5 wrong login attempts.",
      "Use FastAPI `Security(get_current_user, scopes=['audit:read'])` for permission checks.",
      "Save login and role-change audit events in PostgreSQL."
    ],
    codeSnippet: `def verify_scopes(security_scopes: SecurityScopes, token_scopes: list[str]):
    for scope in security_scopes.scopes:
        if scope not in token_scopes:
            raise HTTPException(status_code=403, detail=f"Missing permission: {scope}")`,
    authReq: "RS256 Bearer JWT + permission scope checking.",
    testing: "Test public-key token verification, 429 login lockout, and organization isolation.",
    deployment: "Docker + Kubernetes/ECS storing the private RSA key in AWS Secrets Manager.",
    realWorldUseCases: "Single Sign-On (SSO) auth service powering multiple company apps."
  },
  {
    id: "proj-ai-resume-analyzer",
    tier: "Advanced",
    number: 15,
    title: "AI Resume Analyzer API",
    time: "10 hrs",
    overview: "Build an async AI Resume Scoring API: upload a PDF resume, save it to S3, score it against a job description in a Celery background worker, and stream progress updates.",
    requirements: ["FastAPI", "pypdf", "Celery", "Redis", "PostgreSQL", "S3 / MinIO"],
    features: ["Validate PDF upload and save to S3", "Return `202 Accepted` with `job_id` immediately while Celery scores in background", "Return matched skills, missing skills, and a 0–100 score"],
    techStack: ["FastAPI", "Celery", "Redis", "PostgreSQL", "pypdf", "Docker Compose"],
    dbDesign: "Table `resume_analyses`: id (UUID), user_id, s3_key, job_title, status (queued/processing/done/failed), match_score, result_json (JSONB).",
    folderStructure: `ai-resume-api/
├── app/
│   ├── main.py
│   ├── workers/analyzer.py
│   ├── services/nlp_scorer.py
│   └── routers/resumes.py
└── docker-compose.yml`,
    endpoints: [
      { method: "POST", path: "/resumes/analyze", desc: "Upload PDF + job text -> returns job_id (202)" },
      { method: "GET", path: "/resumes/analyses/{job_id}", desc: "Check job status & read AI scorecard" },
      { method: "GET", path: "/resumes/analyses/{job_id}/stream", desc: "Live SSE status stream" }
    ],
    reqExample: `POST /resumes/analyze (file=@cv.pdf, job_description="FastAPI, PostgreSQL, Docker")`,
    resExample: `{"job_id": "9d81a4...", "status": "queued"}`,
    steps: [
      "Check PDF file type and size on upload.",
      "Save a database row with `status='queued'` and call `analyze_resume_task.delay(job_id)`.",
      "In Celery worker, read PDF text with `pypdf`, compare keywords/embeddings with the job description, and save `result_json`.",
      "Stream job updates live using an SSE endpoint."
    ],
    codeSnippet: `@router.post("/analyze", status_code=202)
async def submit_resume(job_description: str = Form(...), file: UploadFile = File(...), db: AsyncSession = Depends(get_async_db)):
    record = await create_analysis_record(db, file, job_description)
    analyze_resume_task.delay(str(record.id))
    return {"job_id": str(record.id), "status": "queued"}`,
    authReq: "Bearer JWT; users view only their own resume reports.",
    testing: "Test PDF validation and mock Celery `.delay()` during pytest runs.",
    deployment: "Docker Compose running `api`, `celery-worker`, `postgres`, and `redis`.",
    realWorldUseCases: "Resume checkers, recruiting tools, and AI document processors."
  },
  {
    id: "proj-ml-model-deployment",
    tier: "Advanced",
    number: 16,
    title: "ML Model Deployment API (Scikit-learn / PyTorch + Monitoring)",
    time: "10 hrs",
    overview: "Build a production Machine Learning serving API that loads saved models once in `lifespan`, validates features, runs single & batch predictions, and tracks latency in Prometheus.",
    requirements: ["FastAPI", "scikit-learn / torch", "numpy", "prometheus-fastapi-instrumentator", "Redis", "Docker"],
    features: ["Load model once at startup in `lifespan`", "Single and batch `/predict` endpoints", "Include `model_version` and track speed in `/metrics`"],
    techStack: ["FastAPI", "Scikit-learn / PyTorch", "NumPy", "Redis", "Prometheus", "Docker"],
    dbDesign: "Table `prediction_logs`: id, model_version, input_hash, prediction, latency_ms, created_at.",
    folderStructure: `ml-serving-api/
├── app/
│   ├── main.py
│   ├── ml/{loader.py, predictor.py}
│   ├── schemas/prediction.py
│   └── routers/predict.py
├── artifacts/model_v1.joblib
└── Dockerfile`,
    endpoints: [
      { method: "POST", path: "/api/v1/predict", desc: "Run prediction for 1 item" },
      { method: "POST", path: "/api/v1/predict/batch", desc: "Run fast batch predictions (up to 500 items)" },
      { method: "GET", path: "/metrics", desc: "Prometheus latency & request counters" }
    ],
    reqExample: `POST /api/v1/predict
{"features": [0.42, 1.85, 12.0, 0.0]}`,
    resExample: `{"label": 1, "probability": 0.912, "model_version": "v1.4.0", "latency_ms": 1.84}`,
    steps: [
      "Save a trained Scikit-learn or PyTorch model to `artifacts/`.",
      "Load and warm up the model once inside `lifespan` into `app.state.model`.",
      "Use a normal `def` route for `/predict` so CPU math runs in FastAPI's thread pool.",
      "Package in a slim Dockerfile with pinned package versions."
    ],
    codeSnippet: `@app.post("/api/v1/predict", response_model=PredictOut)
def predict(payload: PredictIn, request: Request):
    model = request.app.state.model
    X = np.asarray([payload.features], dtype=np.float32)
    prob = float(model.predict_proba(X)[0][1])
    return PredictOut(label=int(prob >= 0.5), probability=prob, model_version="v1.4.0")`,
    authReq: "API Key header (`X-API-Key`) + rate limit.",
    testing: "Use `with TestClient(app)` so `lifespan` loads the model, and test invalid input returns 422.",
    deployment: "AWS ECS / Kubernetes (1 worker per GPU/CPU container).",
    realWorldUseCases: "Fraud scoring, churn prediction, spam detection, and image classifiers."
  },
  {
    id: "proj-realtime-notifications",
    tier: "Advanced",
    number: 17,
    title: "Real-Time Notification System (SSE + Redis Pub/Sub + Celery)",
    time: "8 hrs",
    overview: "Build a Live Bell Notification API that pushes alerts to open browser tabs instantly using SSE + Redis Pub/Sub, and sends email backups via Celery.",
    requirements: ["FastAPI", "Redis Pub/Sub", "Celery", "PostgreSQL"],
    features: ["Unread notification inbox + mark-as-read button", "Instant SSE live stream per user", "Email fallback via Celery if needed"],
    techStack: ["FastAPI", "SSE", "Redis Pub/Sub", "Celery", "PostgreSQL"],
    dbDesign: "Table `notifications`: id, user_id (indexed), title, body, channel, is_read (True/False), created_at.",
    folderStructure: `notifications-service/
├── app/
│   ├── routers/{notifications.py, stream.py}
│   ├── workers/dispatcher.py
│   └── models/notification.py
└── docker-compose.yml`,
    endpoints: [
      { method: "POST", path: "/internal/notify", desc: "Save & push a new notification" },
      { method: "GET", path: "/notifications/", desc: "Get user's notification inbox" },
      { method: "GET", path: "/notifications/stream", desc: "Live SSE stream for this user" },
      { method: "PATCH", path: "/notifications/{id}/read", desc: "Mark notification as read" }
    ],
    reqExample: `POST /internal/notify
{"user_id": 42, "title": "Model Training Done", "body": "Accuracy reached 94.2%"}`,
    resExample: `SSE -> data: {"id": 901, "title": "Model Training Done", "is_read": false}`,
    steps: [
      "Save the notification in Postgres and publish it to Redis channel `notify:user:{user_id}`.",
      "Have `/notifications/stream` listen to that Redis channel and yield `data: ...\\n\\n` SSE events.",
      "Queue an email digest in Celery for unread alerts.",
      "Close the Redis Pub/Sub listener cleanly when the browser closes."
    ],
    codeSnippet: `async with redis.pubsub() as pubsub:
    await pubsub.subscribe(f"notify:user:{user.id}")
    async for msg in pubsub.listen():
        if msg["type"] == "message":
            yield f"data: {msg['data']}\\n\\n"`,
    authReq: "Bearer JWT on inbox & SSE stream; internal API key on `/internal/notify`.",
    testing: "Test mark-as-read counts and SSE event text format.",
    deployment: "Nginx (set `proxy_buffering off;` so SSE sends immediately!) + Docker Compose.",
    realWorldUseCases: "Website notification bells, payment alerts, and training job updates."
  },
  {
    id: "proj-microservices-ecommerce",
    tier: "Advanced",
    number: 18,
    title: "Microservices-Based E-commerce Backend",
    time: "14 hrs",
    overview: "Split an online store into independent FastAPI services (Auth, Catalog, Order, Notification) sitting behind an Nginx Gateway with separate databases and async event messaging.",
    requirements: ["FastAPI", "Docker Compose", "PostgreSQL (1 DB per service)", "RabbitMQ / Redis", "Nginx Gateway"],
    features: ["Nginx API Gateway routing `/auth`, `/catalog`, `/orders`", "Separate database per service (no shared tables)", "Circuit Breaker + async `OrderConfirmed` events"],
    techStack: ["FastAPI", "HTTPX", "RabbitMQ / Redis", "PostgreSQL", "Nginx", "Docker Compose"],
    dbDesign: "3 separate databases: `auth_db`, `catalog_db`, `orders_db`.",
    folderStructure: `microservices-shop/
├── gateway/nginx.conf
├── services/
│   ├── auth-service/
│   ├── catalog-service/
│   ├── order-service/
│   └── notification-worker/
└── docker-compose.yml`,
    endpoints: [
      { method: "POST", path: "/api/orders", desc: "Order Service calls Catalog Service + sends event" },
      { method: "GET", path: "/api/catalog/products", desc: "Catalog Service product list" }
    ],
    reqExample: `POST /api/orders  |  {"items": [{"sku": "LAP-01", "qty": 1}]}`,
    resExample: `{"order_id": "ord_881", "status": "CONFIRMED"}`,
    steps: [
      "Give each service its own FastAPI folder, Dockerfile, and database.",
      "Configure Nginx to forward `/api/orders` to `order-service` and `/api/catalog` to `catalog-service`.",
      "Pass `X-Request-ID` across `httpx` calls and protect with a Circuit Breaker.",
      "Send `OrderConfirmed` events to RabbitMQ/Redis so Notification Worker sends emails asynchronously."
    ],
    codeSnippet: `async with httpx.AsyncClient(timeout=2.0) as client:
    r = await client.post(
        "http://catalog-service:8002/reserve",
        json={"sku": sku, "qty": qty},
        headers={"X-Request-ID": request.state.request_id},
    )`,
    authReq: "Auth Service issues JWTs; other services verify tokens locally.",
    testing: "Test each service independently plus a Docker Compose integration test.",
    deployment: "Docker Compose locally; Kubernetes / AWS ECS in production.",
    realWorldUseCases: "Large multi-team backends and distributed architecture practice."
  },
  {
    id: "proj-url-shortener",
    tier: "Advanced",
    number: 19,
    title: "Scalable URL Shortener Backend",
    time: "7 hrs",
    overview: "Build a fast `bit.ly`-style URL Shortener using Base62 short codes, Redis caching for under-5ms redirects, and background click counting.",
    requirements: ["FastAPI", "PostgreSQL", "Redis", "BackgroundTasks"],
    features: ["Short unique Base62 codes (or custom aliases)", "Fast `307 RedirectResponse` served from Redis cache", "Count clicks asynchronously in the background"],
    techStack: ["FastAPI", "Redis", "PostgreSQL", "Async SQLAlchemy"],
    dbDesign: "Table `short_urls`: id (BigInt PK), short_code (unique indexed), target_url (text), click_count (BigInt), expires_at.",
    folderStructure: `url-shortener/
├── app/
│   ├── core/base62.py
│   ├── services/shortener.py
│   └── routers/{urls.py, redirect.py}
└── tests/`,
    endpoints: [
      { method: "POST", path: "/api/v1/shorten", desc: "Create a short link" },
      { method: "GET", path: "/{short_code}", desc: "Redirect fast from Redis + count click" },
      { method: "GET", path: "/api/v1/urls/{short_code}/stats", desc: "View click stats" }
    ],
    reqExample: `POST /api/v1/shorten
{"target_url": "https://mlforge.dev/fastapi", "custom_alias": "fa-guide"}`,
    resExample: `{"short_code": "fa-guide", "short_url": "https://sho.rt/fa-guide"}`,
    steps: [
      "Validate `target_url` with Pydantic `HttpUrl` (blocks unsafe `javascript:` links!).",
      "Turn the DB row number into a tiny Base62 string (`0-9a-zA-Z`).",
      "On `GET /{short_code}`, look in Redis first -> return `RedirectResponse` -> update click count in `BackgroundTasks`.",
      "Save Redis click counts to Postgres periodically."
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
    authReq: "Optional JWT for creating custom links and seeing private stats.",
    testing: "Confirm bad URLs return 422 and valid short codes return 307 Location header.",
    deployment: "Multiple Uvicorn workers + Redis + Nginx.",
    realWorldUseCases: "Marketing links, QR code tools, and System Design interviews."
  },
  {
    id: "proj-ai-interview-platform",
    tier: "Advanced",
    number: 20,
    title: "AI Interview Platform Backend",
    time: "12 hrs",
    overview: "Build a Mock Interview API that creates interview sessions, streams AI feedback word by word via SSE, and saves transcripts & scores in PostgreSQL.",
    requirements: ["FastAPI", "WebSockets / SSE", "PostgreSQL", "Async HTTPX", "PyJWT"],
    features: ["Start mock interviews by topic and difficulty", "Stream AI feedback live via SSE", "Save full Q&A history and scorecards in Postgres"],
    techStack: ["FastAPI", "Async SQLAlchemy", "PostgreSQL", "HTTPX", "SSE / WebSockets"],
    dbDesign: "Tables: `interview_sessions` (id, user_id, track, difficulty, overall_score), `interview_turns` (id, session_id, question, answer, feedback_json).",
    folderStructure: `ai-interview-api/
├── app/
│   ├── services/evaluator.py
│   ├── routers/{sessions.py, stream.py}
│   └── models/interview.py
└── tests/`,
    endpoints: [
      { method: "POST", path: "/sessions/", desc: "Start a new interview session" },
      { method: "POST", path: "/sessions/{id}/answer", desc: "Send answer & stream AI feedback (SSE)" },
      { method: "GET", path: "/sessions/{id}/report", desc: "Get final interview score report" }
    ],
    reqExample: `POST /sessions/
{"track": "FastAPI Backend", "difficulty": "Beginner"}`,
    resExample: `{"session_id": "int_102", "first_question": "What is the difference between def and async def in FastAPI?"}`,
    steps: [
      "Save a new interview session and first question in Postgres.",
      "Stream AI model replies chunk by chunk using `httpx.AsyncClient.stream()` and `StreamingResponse`.",
      "Save the final feedback JSON once streaming finishes.",
      "Return full session report at `/report`."
    ],
    codeSnippet: `return StreamingResponse(stream_ai_feedback(session_id, payload.answer), media_type="text/event-stream")`,
    authReq: "Bearer JWT + owner check on session IDs.",
    testing: "Mock AI streams in pytest and check saved interview turns.",
    deployment: "Docker + Postgres + Nginx (`proxy_buffering off` for live streaming).",
    realWorldUseCases: "AI study coaches, coding interview platforms, and EdTech tools."
  },
  {
    id: "proj-github-analytics",
    tier: "Advanced",
    number: 21,
    title: "GitHub Analytics Backend API",
    time: "8 hrs",
    overview: "Build a Repository Analytics API that calls GitHub APIs in parallel with `httpx` + `asyncio.gather`, caches results in Redis, and updates automatically via GitHub Webhooks.",
    requirements: ["FastAPI", "httpx", "asyncio.gather", "Redis", "PostgreSQL"],
    features: ["Fetch stars, commits, and releases at the same time in parallel", "Cache results in Redis for 10 minutes to save API limits", "Clear cache automatically when a GitHub push webhook arrives"],
    techStack: ["FastAPI", "HTTPX", "Redis", "PostgreSQL", "Pytest + respx"],
    dbDesign: "Tables: `tracked_repos` (id, owner, name, stars, forks, synced_at), `webhook_events` (id, delivery_id unique, event_type, payload JSONB).",
    folderStructure: `github-analytics/
├── app/
│   ├── clients/github_client.py
│   ├── routers/{repos.py, webhooks.py}
│   └── core/cache.py
└── tests/test_github_mock.py`,
    endpoints: [
      { method: "GET", path: "/analytics/{owner}/{repo}", desc: "Parallel GitHub summary (Redis cached)" },
      { method: "POST", path: "/webhooks/github", desc: "Verify signature & clear cache on push" }
    ],
    reqExample: `GET /analytics/fastapi/fastapi`,
    resExample: `{"repo": "fastapi/fastapi", "stars": 81000, "open_issues": 420, "recent_commits": 30, "cached": true}`,
    steps: [
      "Create `GitHubClient` using `httpx.AsyncClient` with timeout and auth header.",
      "Run 3 GitHub GET calls at the same time using `asyncio.gather()`.",
      "Save results in Redis for 600s; delete the key if a push webhook arrives!",
      "Test offline with `respx` mocking GitHub responses."
    ],
    codeSnippet: `repo_data, commits, releases = await asyncio.gather(
    gh.get_repo(owner, repo),
    gh.get_recent_commits(owner, repo),
    gh.get_releases(owner, repo),
)`,
    authReq: "Optional user JWT; HMAC-SHA256 signature check on `/webhooks/github`.",
    testing: "Mock GitHub 403/429 errors and webhook signature checks in pytest.",
    deployment: "Docker + Redis + PostgreSQL on Render/Railway/ECS.",
    realWorldUseCases: "Developer dashboards, open-source project trackers, and portfolio tools."
  }
];
