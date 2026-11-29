/**
 * MLForge FastAPI Curriculum — Modules 8 to 14
 * CRUD Student Management API, JWT + Argon2 Auth & RBAC, Middleware & CORS,
 * Error Handling, File Uploads & S3, BackgroundTasks & Celery, Async FastAPI.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.modulesPart2 = [
  // =========================================================================
  // MODULE 8: CRUD APPLICATION DEVELOPMENT (STUDENT MANAGEMENT API)
  // =========================================================================
  {
    id: "module-8-crud",
    moduleNumber: 8,
    title: "CRUD Application Development (Student Management API)",
    phase: "Intermediate",
    readTime: "26 min",
    summary: "Build a complete, end-to-end Student Management REST API with SQLAlchemy 2.0, Pydantic v2 schemas, CRUD repository functions, search, filtering, pagination, exception handling, and full request-to-database flow.",
    checklist: [
      "Structure database config, ORM models, Pydantic schemas, CRUD functions, and APIRouter",
      "Implement Create, Read All (search + filter + pagination), Read by ID, PATCH Update, and Delete",
      "Trace the complete lifecycle from HTTP request -> Pydantic -> Depends(get_db) -> SQL -> response_model",
      "Handle 404 Not Found and 409 Conflict (duplicate email) cleanly"
    ],
    intro: "Everything you learned in Modules 1–7 comes together here. We will build a real, multi-file Student Management API supporting full CRUD, keyword search, department/GPA filtering, and paginated responses.",
    whatIsIt: `
      <p><strong>CRUD</strong> stands for <strong>Create, Read, Update, and Delete</strong>—the four core persistence operations powering almost every REST API.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Clean Layering:</strong> Separating routes (HTTP), schemas (validation), CRUD/services (business/query logic), and models (DB tables) keeps code testable and easy to maintain.</li>
        <li><strong>Predictable Pagination &amp; Search:</strong> Real endpoints never return 100,000 rows at once; they filter and paginate cleanly.</li>
      </ul>
    `,
    howItWorks: `
      <p><strong>End-to-End Flow:</strong></p>
      <ol>
        <li>Client sends <code>POST /api/v1/students</code> with JSON body.</li>
        <li>FastAPI validates JSON using <code>StudentCreate</code> (422 if invalid).</li>
        <li><code>Depends(get_db)</code> opens a SQLAlchemy session from the connection pool.</li>
        <li>Router calls <code>crud.create_student(db, payload)</code>, checking uniqueness and executing <code>INSERT</code>.</li>
        <li>Router returns the ORM object; FastAPI serializes it via <code>StudentOut</code> (<code>from_attributes=True</code>) with HTTP <code>201 Created</code>.</li>
        <li><code>get_db</code> closes the session cleanly.</li>
      </ol>
    `,
    diagramId: "database-flow",
    realWorldUseCase: "University portals, EdTech SaaS platforms (like ML Forge), and HR employee directories use this exact search + filter + pagination CRUD architecture.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Restaurant Order Ticket Analogy:</strong> The <strong>Router</strong> is the waiter taking the order; <strong>Pydantic</strong> checks the menu rules; the <strong>CRUD function</strong> is the chef querying the pantry (<strong>SQLAlchemy DB</strong>); and <code>response_model</code> is plating the dish nicely before serving!
      </div>
    `,
    subtopicsHtml: `
      <h3>Student Management API Endpoints</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Method &amp; Path</th><th>Action</th><th>Query / Body</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><span class="http-badge http-post">POST</span> <code>/students/</code></td><td>Create student</td><td><code>StudentCreate</code> JSON</td><td>201 Created</td></tr>
            <tr><td><span class="http-badge http-get">GET</span> <code>/students/</code></td><td>List, search, filter, paginate</td><td><code>?q=&amp;major=&amp;min_gpa=&amp;page=1&amp;size=10</code></td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-get">GET</span> <code>/students/{id}</code></td><td>Get single student</td><td>Path <code>student_id: int</code></td><td>200 / 404</td></tr>
            <tr><td><span class="http-badge http-patch">PATCH</span> <code>/students/{id}</code></td><td>Partial update</td><td><code>StudentUpdate</code> JSON</td><td>200 / 404</td></tr>
            <tr><td><span class="http-badge http-delete">DELETE</span> <code>/students/{id}</code></td><td>Delete student</td><td>Path <code>student_id: int</code></td><td>204 / 404</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "schemas/student.py & models/student.py",
        lang: "python",
        code: `# models/student.py
from sqlalchemy import Float, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class Student(Base):
    __tablename__ = "students"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(100), index=True)
    email: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    major: Mapped[str] = mapped_column(String(60), index=True)
    gpa: Mapped[float] = mapped_column(Float, default=0.0)


# schemas/student.py
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class StudentBase(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    major: str = Field(min_length=2, max_length=60)
    gpa: float = Field(ge=0.0, le=4.0, default=0.0)


class StudentCreate(StudentBase):
    pass


class StudentUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=2, max_length=100)
    major: str | None = Field(default=None, min_length=2, max_length=60)
    gpa: float | None = Field(default=None, ge=0.0, le=4.0)


class StudentOut(StudentBase):
    model_config = ConfigDict(from_attributes=True)
    id: int


class StudentPage(BaseModel):
    items: list[StudentOut]
    total: int
    page: int
    size: int`
      },
      {
        label: "crud/student.py & routers/students.py",
        lang: "python",
        code: `# crud/student.py
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

def list_students(db: Session, q: str | None, major: str | None, min_gpa: float | None, page: int, size: int):
    stmt = select(Student)
    if q:
        stmt = stmt.where(or_(Student.full_name.ilike(f"%{q}%"), Student.email.ilike(f"%{q}%")))
    if major:
        stmt = stmt.where(Student.major == major)
    if min_gpa is not None:
        stmt = stmt.where(Student.gpa >= min_gpa)

    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    items = db.scalars(stmt.order_by(Student.id.desc()).offset((page - 1) * size).limit(size)).all()
    return {"items": items, "total": total, "page": page, "size": size}


# routers/students.py
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Query, status

router = APIRouter(prefix="/students", tags=["Students"])


@router.post("/", response_model=StudentOut, status_code=status.HTTP_201_CREATED)
def create_student(payload: StudentCreate, db: Session = Depends(get_db)):
    exists = db.scalar(select(Student).where(Student.email == payload.email))
    if exists:
        raise HTTPException(status_code=409, detail="Email already registered")
    student = Student(**payload.model_dump())
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


@router.get("/", response_model=StudentPage)
def get_students(
    db: Session = Depends(get_db),
    q: str | None = None,
    major: str | None = None,
    min_gpa: Annotated[float | None, Query(ge=0.0, le=4.0)] = None,
    page: Annotated[int, Query(ge=1)] = 1,
    size: Annotated[int, Query(ge=1, le=100)] = 10,
):
    return list_students(db, q, major, min_gpa, page, size)


@router.patch("/{student_id}", response_model=StudentOut)
def update_student(student_id: int, payload: StudentUpdate, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(student, field, value)
    db.commit()
    db.refresh(student)
    return student


@router.delete("/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    db.delete(student)
    db.commit()`,
        input: "PATCH /students/1  |  {\"gpa\": 3.92}",
        output: `{"id": 1, "full_name": "Sara Khan", "email": "sara@uni.edu", "major": "CS", "gpa": 3.92}`
      }
    ],
    lineByLine: [
      { code: "payload.model_dump(exclude_unset=True)", explanation: "Returns ONLY fields the client actually sent—crucial for PATCH so omitted fields are not overwritten with None." },
      { code: "db.refresh(student)", explanation: "Reloads auto-generated fields (like id) from the database after commit." },
      { code: "select(func.count()).select_from(stmt.subquery())", explanation: "Counts total matching rows AFTER search/filter conditions so pagination metadata is accurate." },
      { code: "status.HTTP_409_CONFLICT", explanation: "Semantic HTTP error code when a unique constraint (like email) already exists." }
    ],
    commonMistakes: [
      "Using <code>payload.model_dump()</code> without <code>exclude_unset=True</code> in a PATCH endpoint, accidentally wiping existing fields to <code>None</code>.",
      "Returning a plain list without <code>total</code> count—frontends need <code>total</code> to render page numbers."
    ],
    bestPractices: [
      "Always call <code>db.get(Model, id)</code> for primary-key lookups in SQLAlchemy 2.0.",
      "Validate uniqueness before insert AND handle database <code>IntegrityError</code> cleanly in case of race conditions."
    ],
    relatedConcepts: [
      { id: "module-18-testing", label: "Module 18: Full Test Suite for Student API" },
      { id: "module-9-auth", label: "Module 9: Authentication & Authorization" }
    ],
    interviewQuestions: [
      {
        q: "Why is exclude_unset=True essential when implementing PATCH endpoints in FastAPI?",
        a: "Without exclude_unset=True, Pydantic includes every optional field defaulted to None in model_dump(), which would overwrite existing database columns with NULL.",
        followUp: "What is the difference between exclude_unset and exclude_none? (exclude_unset omits keys not provided in JSON; exclude_none also drops keys explicitly sent as null.)"
      }
    ],
    exercises: [
      {
        id: "ex-m8-1",
        difficulty: "Medium",
        title: "Add Sorting to Student Management API",
        prompt: "Extend GET /students/ with a sort_by Enum ('name', 'gpa', 'id') and order ('asc', 'desc') query parameter.",
        hint: "Map the Enum to SQLAlchemy column objects via a dictionary: SORT_COLS = {'name': Student.full_name, 'gpa': Student.gpa, 'id': Student.id}."
      }
    ]
  },

  // =========================================================================
  // MODULE 9: AUTHENTICATION AND AUTHORIZATION
  // =========================================================================
  {
    id: "module-9-auth",
    moduleNumber: 9,
    title: "Authentication and Authorization (JWT, OAuth2, Argon2 & RBAC)",
    phase: "Intermediate",
    readTime: "32 min",
    summary: "Master backend security deeply: Authentication vs Authorization, Argon2 password hashing via pwdlib, JWT access & refresh tokens with PyJWT, OAuth2PasswordBearer, get_current_user, RBAC, permission checks, and token revocation.",
    checklist: [
      "Distinguish Authentication (401) from Authorization (403) and Session vs Stateless JWT",
      "Hash & verify passwords securely with Argon2 (pwdlib)",
      "Implement OAuth2PasswordBearer, OAuth2PasswordRequestForm, and JWT access + refresh tokens",
      "Build get_current_user, protected routes, and Role-Based Access Control (RBAC)"
    ],
    intro: "Securing endpoints is one of the highest-stakes responsibilities of a backend engineer. In this module, you will build an industry-standard JWT + OAuth2 authentication system with Argon2 hashing, refresh tokens, and role-based permissions.",
    whatIsIt: `
      <p><strong>Authentication (AuthN)</strong> verifies <em>who you are</em> (login with email/password -> HTTP <code>401 Unauthorized</code> if invalid). <strong>Authorization (AuthZ)</strong> verifies <em>what you are allowed to do</em> (admin vs regular user -> HTTP <code>403 Forbidden</code> if denied).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Stateless Scalability:</strong> Any FastAPI server instance can verify a signed JWT locally without hitting a central session database on every read.</li>
        <li><strong>Irreversible Password Storage:</strong> Argon2id (current OWASP recommendation via <code>pwdlib[argon2]</code>) resists GPU brute-force attacks.</li>
        <li><strong>Fine-Grained RBAC:</strong> Declarative <code>Depends(require_roles("admin"))</code> keeps permission rules out of business logic.</li>
      </ul>
    `,
    howItWorks: `
      <p>A <strong>JWT (JSON Web Token)</strong> has three Base64URL-encoded parts separated by dots: <code>Header.Payload.Signature</code>. Anyone can decode the Payload to read claims (<code>sub</code>, <code>role</code>, <code>exp</code>), so <strong>never put secrets inside a JWT</strong>. Only your server holds the <code>SECRET_KEY</code> to compute and verify the cryptographic Signature.</p>
    `,
    diagramId: "jwt-flow",
    realWorldUseCase: "Modern mobile apps, React SPAs, and microservices send short-lived Access Tokens (15 min) in the <code>Authorization: Bearer &lt;token&gt;</code> header and rotate Refresh Tokens (7 days) stored in <code>HttpOnly</code> cookies or a Redis allowlist/denylist.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>VIP Concert Wristband Analogy:</strong> At the ticket booth (<code>/auth/login</code>), you show your ID and password. They stamp a tamper-proof holographic wristband (<strong>JWT Access Token</strong>) showing your name and VIP tier (<strong>Role</strong>) valid until midnight (<code>exp</code>). At every stage door (<strong>Protected Route</strong>), guards inspect the hologram signature—they don't call the ticket booth every time!
      </div>
    `,
    subtopicsHtml: `
      <h3>Session vs Token Authentication &amp; Token Revocation</h3>
      <ul>
        <li><strong>Session-Based:</strong> Server stores session ID in Redis/DB and sends a cookie. Easy to revoke immediately, requires server lookup per request.</li>
        <li><strong>Stateless JWT:</strong> Server signs token; valid until <code>exp</code> expires. To support <strong>logout / revocation</strong>, keep access tokens short-lived (5–15 min) and store Refresh Token <code>jti</code> (token IDs) in Redis so logout deletes or blacklists the token immediately.</li>
        <li><strong>Password Reset &amp; Email Verification:</strong> Issue a single-use, short-lived signed token (<code>purpose="reset"</code>) emailed to the user, or store a hashed random token with an expiration timestamp in PostgreSQL.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "core/security.py — Argon2 (pwdlib) + JWT (PyJWT)",
        lang: "python",
        code: `from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

SECRET_KEY = "CHANGE_ME_USE_ENV_VAR_32_BYTES_MIN"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15
REFRESH_TOKEN_EXPIRE_DAYS = 7

# Modern Argon2id password hashing (recommended by FastAPI official docs)
password_hash = PasswordHash.recommended()


def hash_password(password: str) -> str:
    return password_hash.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return password_hash.verify(plain_password, hashed_password)


def create_token(subject: str, role: str, token_type: str, expires_delta: timedelta) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": subject,
        "role": role,
        "type": token_type,
        "iat": now,
        "exp": now + expires_delta,
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def decode_token(token: str) -> dict:
    return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])`
      },
      {
        label: "routers/auth.py — Register, Login, Refresh, Current User & RBAC",
        lang: "python",
        code: `from datetime import timedelta
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Security, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
import jwt

router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

# In-memory demo store (replace with SQLAlchemy User table in production)
FAKE_USERS_DB: dict[str, dict] = {}


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(email: str, password: str, role: str = "user"):
    if email in FAKE_USERS_DB:
        raise HTTPException(status_code=409, detail="Email already exists")
    FAKE_USERS_DB[email] = {
        "email": email,
        "role": role,
        "hashed_password": hash_password(password),
    }
    return {"email": email, "role": role}


@router.post("/login")
def login(form_data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    user = FAKE_USERS_DB.get(form_data.username)
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access = create_token(user["email"], user["role"], "access", timedelta(minutes=15))
    refresh = create_token(user["email"], user["role"], "refresh", timedelta(days=7))
    return {"access_token": access, "refresh_token": refresh, "token_type": "bearer"}


@router.post("/refresh")
def refresh_access_token(refresh_token: str):
    try:
        payload = decode_token(refresh_token)
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
        new_access = create_token(payload["sub"], payload["role"], "access", timedelta(minutes=15))
        return {"access_token": new_access, "token_type": "bearer"}
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired refresh token")


def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]) -> dict:
    try:
        payload = decode_token(token)
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Access token required")
        user = FAKE_USERS_DB.get(payload["sub"])
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")


def require_roles(*allowed_roles: str):
    def _role_guard(user: Annotated[dict, Security(get_current_user)]):
        if user["role"] not in allowed_roles:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return user
    return _role_guard


@router.get("/me")
def read_me(current_user: Annotated[dict, Depends(get_current_user)]):
    return {"email": current_user["email"], "role": current_user["role"]}


@router.get("/admin/stats")
def admin_dashboard(admin: Annotated[dict, Depends(require_roles("admin"))]):
    return {"message": f"Welcome Admin {admin['email']}", "total_users": len(FAKE_USERS_DB)}`
      }
    ],
    lineByLine: [
      { code: "PasswordHash.recommended()", explanation: "Uses Argon2id via pwdlib, avoiding deprecated passlib+bcrypt Python 3.13 compatibility issues." },
      { code: "OAuth2PasswordBearer(tokenUrl='/auth/login')", explanation: "Extracts Bearer token from Authorization header and powers Swagger UI's Authorize button." },
      { code: "OAuth2PasswordRequestForm", explanation: "Parses standard OAuth2 form-encoded username & password fields." },
      { code: "payload.get('type') != 'access'", explanation: "Prevents a client from mistakenly or maliciously using a refresh token as an access token." },
      { code: "require_roles('admin')", explanation: "RBAC dependency factory returning 403 Forbidden when the authenticated user lacks the required role." }
    ],
    commonMistakes: [
      "Hardcoding <code>SECRET_KEY</code> in source code instead of loading a cryptographically random 256-bit key from environment variables.",
      "Allowing clients to pass <code>role: 'admin'</code> directly on a public <code>/register</code> endpoint without restricting it!",
      "Storing sensitive PII or secrets inside the JWT payload—JWTs are Base64-encoded, not encrypted (unless using JWE)."
    ],
    bestPractices: [
      "Always verify <code>token_type</code> (<code>'access'</code> vs <code>'refresh'</code>) and <code>exp</code>.",
      "Use <code>HttpOnly; Secure; SameSite=Lax</code> cookies for refresh tokens in browser apps to defend against XSS token theft."
    ],
    relatedConcepts: [
      { id: "module-6-di", label: "Module 6: Dependency Injection" },
      { id: "module-19-security", label: "Module 19: Security Best Practices" }
    ],
    interviewQuestions: [
      {
        q: "How do you implement immediate logout or token revocation with JWTs?",
        a: "Keep access tokens very short-lived (5–15 min) and store refresh tokens (or their unique jti) in Redis. On logout, delete the refresh token from Redis and optionally add the current access token's jti to a short-lived Redis denylist until its natural expiration.",
        followUp: "What HTTP status code should missing/expired token return vs insufficient role? (401 Unauthorized vs 403 Forbidden.)"
      }
    ],
    exercises: [
      {
        id: "ex-m9-1",
        difficulty: "Hard",
        title: "Permission-Based Authorization Guard",
        prompt: "Extend require_roles so users have a permissions list (e.g., ['posts:read', 'posts:write']) and build a require_permission('posts:write') dependency using Security(get_current_user, scopes=...).",
        hint: "SecurityScopes in fastapi.security lets Swagger UI and dependencies inspect required scopes cleanly."
      }
    ]
  },

  // =========================================================================
  // MODULE 10: MIDDLEWARE AND CORS
  // =========================================================================
  {
    id: "module-10-middleware",
    moduleNumber: 10,
    title: "Middleware and CORS",
    phase: "Intermediate",
    readTime: "18 min",
    summary: "Intercept every request and response with custom middleware, understand ASGI onion execution order, measure latency, inject X-Request-ID headers, and configure CORSMiddleware, TrustedHostMiddleware, HTTPSRedirectMiddleware, and security headers.",
    checklist: [
      "Understand how Starlette/FastAPI middleware wraps routes in LIFO (onion) order",
      "Write custom timing, request ID, and logging middleware",
      "Configure CORSMiddleware safely (origins, credentials, methods, headers)",
      "Add TrustedHostMiddleware, HTTPSRedirectMiddleware, and HTTP security headers"
    ],
    intro: "When logic must run for every single API request—like measuring latency, assigning a trace ID, enforcing security headers, or allowing your React frontend to talk to your API—middleware is the right layer.",
    whatIsIt: `
      <p><strong>Middleware</strong> is a function or ASGI wrapper that runs <em>before</em> a request reaches your route handler and <em>after</em> the route handler produces a response.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Cross-Cutting Concerns:</strong> Latency tracking, correlation IDs, CORS headers, and security headers stay out of individual endpoints.</li>
        <li><strong>Browser Security (CORS):</strong> Browsers block frontend apps on <code>http://localhost:3000</code> from reading responses from <code>http://localhost:8000</code> unless the API sends explicit CORS headers.</li>
      </ul>
    `,
    howItWorks: `
      <p>Middleware wraps your app like an <strong>onion</strong>: the <em>last</em> middleware registered with <code>app.add_middleware(...)</code> is the <em>outermost</em> layer and executes first on incoming requests and last on outgoing responses.</p>
    `,
    diagramId: "middleware-onion",
    realWorldUseCase: "A production FastAPI gateway attaches an <code>X-Request-ID</code> and <code>X-Process-Time</code> header to every response, restricts origins with <code>CORSMiddleware</code>, and enforces <code>Strict-Transport-Security</code>.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Building Security Gate Analogy:</strong> Every visitor entering an office building passes the front security desk (Middleware 1: CORS check) and gets a visitor badge stamped with entry time (Middleware 2: Request ID &amp; Timer) before visiting any office (Endpoint). On exit, the desk records total visit duration!
      </div>
    `,
    subtopicsHtml: `
      <h3>Built-in Security Middleware</h3>
      <ul>
        <li><code>CORSMiddleware</code>: Controls <code>allow_origins</code>, <code>allow_credentials</code>, <code>allow_methods</code>, and <code>allow_headers</code>.</li>
        <li><code>TrustedHostMiddleware</code>: Rejects requests whose <code>Host</code> header does not match <code>allowed_hosts</code> (prevents HTTP Host Header attacks).</li>
        <li><code>HTTPSRedirectMiddleware</code>: Redirects incoming <code>http://</code> traffic to <code>https://</code> (usually handled at Nginx/ALB in cloud, or here if FastAPI faces traffic directly).</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "middleware/setup.py — Custom Timing + Request ID + CORS + Security Headers",
        lang: "python",
        code: `import time
import uuid
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

app = FastAPI()


@app.middleware("http")
async def add_request_id_and_timing(request: Request, call_next):
    request_id = request.headers.get("X-Request-ID", str(uuid.uuid4()))
    request.state.request_id = request_id
    start = time.perf_counter()

    response = await call_next(request)

    elapsed_ms = (time.perf_counter() - start) * 1000
    response.headers["X-Request-ID"] = request_id
    response.headers["X-Process-Time-Ms"] = f"{elapsed_ms:.2f}"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    return response


# Registered AFTER custom middleware -> runs OUTERMOST (handles preflight OPTIONS first!)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://mlforge.dev", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["api.mlforge.dev", "localhost", "127.0.0.1"],
)`,
        input: "OPTIONS /items  |  Origin: http://localhost:3000",
        output: `Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Credentials: true
X-Request-ID: 8f14e45f-...`
      }
    ],
    lineByLine: [
      { code: "@app.middleware('http')", explanation: "Registers an HTTP middleware function wrapping every route." },
      { code: "request.state.request_id = request_id", explanation: "Stores the correlation ID on request.state so downstream loggers and endpoints can read it." },
      { code: "response = await call_next(request)", explanation: "Forwards the request to the next inner middleware or endpoint and awaits the response." },
      { code: "allow_origins=[...]", explanation: "Explicit whitelist of frontend origins permitted to read responses." }
    ],
    commonMistakes: [
      "Setting <code>allow_origins=['*']</code> together with <code>allow_credentials=True</code>—the CORS spec forbids wildcard origins with credentials and browsers will block the request!",
      "Registering <code>CORSMiddleware</code> first instead of last—if an inner middleware errors before CORS runs, the browser sees a misleading CORS error instead of the real 500/401 status."
    ],
    bestPractices: [
      "Always register <code>CORSMiddleware</code> as one of the last (outermost) middlewares so error responses also carry CORS headers.",
      "For maximum throughput with streaming/WebSockets, prefer pure ASGI middleware classes over <code>@app.middleware('http')</code> (which uses BaseHTTPMiddleware)."
    ],
    relatedConcepts: [
      { id: "module-11-errors", label: "Module 11: Error Handling" },
      { id: "module-24-logging", label: "Module 24: Logging & Monitoring" }
    ],
    interviewQuestions: [
      {
        q: "Why does allow_origins=['*'] fail when allow_credentials=True in CORSMiddleware?",
        a: "Per the browser Fetch/CORS specification, Access-Control-Allow-Origin cannot be '*' when Access-Control-Allow-Credentials is true, because any site could read authenticated responses. You must list explicit origins or use allow_origin_regex.",
        followUp: "In what order do multiple app.add_middleware() calls execute? (LIFO: the last added middleware runs first on the incoming request.)"
      }
    ],
    exercises: [
      {
        id: "ex-m10-1",
        difficulty: "Easy",
        title: "Response Timer & CORS Setup",
        prompt: "Add an HTTP middleware that logs method, path, status_code, and elapsed ms, and configure CORSMiddleware for http://localhost:5173 with credentials enabled.",
        hint: "Use time.perf_counter() before and after await call_next(request)."
      }
    ]
  },

  // =========================================================================
  // MODULE 11: ERROR HANDLING AND EXCEPTION MANAGEMENT
  // =========================================================================
  {
    id: "module-11-errors",
    moduleNumber: 11,
    title: "Error Handling and Exception Management",
    phase: "Intermediate",
    readTime: "18 min",
    summary: "Master HTTPException, custom domain exceptions, @app.exception_handler for RequestValidationError and SQLAlchemy IntegrityError, standardized JSON error envelopes, and hiding stack traces in production.",
    checklist: [
      "Raise HTTPException with accurate status codes and headers",
      "Define custom domain exceptions and global @app.exception_handler functions",
      "Customize RequestValidationError (422) and handle SQLAlchemy errors safely",
      "Ensure internal stack traces and SQL queries never leak to API clients"
    ],
    intro: "Things go wrong in production: clients send bad JSON, records are missing, unique constraints collide, or downstream services time out. Clean error handling gives clients actionable messages without leaking internal secrets.",
    whatIsIt: `
      <p>FastAPI's exception system lets you raise <code>HTTPException</code> directly or register global <code>@app.exception_handler(ExcType)</code> callbacks that convert Python/database exceptions into consistent JSON error payloads.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Consistent API Contract:</strong> Mobile and frontend apps rely on one predictable JSON error format (e.g., <code>{"error": {"code": ..., "message": ...}}</code>).</li>
        <li><strong>Clean Service Layer:</strong> Services raise domain exceptions like <code>InsufficientBalanceError</code> without importing FastAPI's HTTP classes.</li>
        <li><strong>Security:</strong> Prevents raw SQL queries, file paths, or stack traces from reaching attackers.</li>
      </ul>
    `,
    howItWorks: `
      <p>Starlette's <code>ExceptionMiddleware</code> catches exceptions thrown inside route handlers or dependencies. If an exception matches a registered handler (e.g., <code>HTTPException</code>, <code>RequestValidationError</code>, or a custom class), that handler returns the <code>JSONResponse</code>; unhandled exceptions log on the server and return a generic <code>500 Internal Server Error</code>.</p>
    `,
    realWorldUseCase: "A banking API maps <code>InsufficientFundsError</code> globally to HTTP 400, SQLAlchemy <code>IntegrityError</code> to HTTP 409, and logs unhandled 500s with correlation IDs to Sentry while returning only <code>{\"detail\": \"Internal server error\", \"request_id\": \"...\"}</code>.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Customer Support Desk Analogy:</strong> When something breaks inside a warehouse, you do not hand the customer raw machine schematics and error codes. A trained support manager (<strong>Global Exception Handler</strong>) logs the technical details internally for engineers and hands the customer a polite, clear reference number!
      </div>
    `,
    subtopicsHtml: `
      <h3>Standardized Production Error Envelope</h3>
      <p>Many teams override default handlers so all errors share one structure:</p>
      <ul>
        <li><code>code</code>: machine-readable slug (e.g. <code>"VALIDATION_ERROR"</code>, <code>"NOT_FOUND"</code>)</li>
        <li><code>message</code>: safe human-readable summary</li>
        <li><code>details</code>: optional field-level errors (for 422)</li>
        <li><code>request_id</code>: correlation ID for support debugging</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "core/exceptions.py — Custom & Global Exception Handlers",
        lang: "python",
        code: `import logging
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy.exc import IntegrityError

logger = logging.getLogger("app.errors")
app = FastAPI()


class DomainNotFoundError(Exception):
    def __init__(self, resource: str, item_id: int | str):
        self.resource = resource
        self.item_id = item_id


@app.exception_handler(DomainNotFoundError)
async def domain_not_found_handler(request: Request, exc: DomainNotFoundError):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={"error": {"code": "NOT_FOUND", "message": f"{exc.resource} {exc.item_id} not found"}},
    )


@app.exception_handler(RequestValidationError)
async def validation_error_handler(request: Request, exc: RequestValidationError):
    errors = [{"field": ".".join(map(str, e["loc"])), "msg": e["msg"]} for e in exc.errors()]
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        content={"error": {"code": "VALIDATION_ERROR", "details": errors}},
    )


@app.exception_handler(IntegrityError)
async def sqlalchemy_integrity_handler(request: Request, exc: IntegrityError):
    logger.warning("DB integrity violation: %s", exc.orig)
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content={"error": {"code": "CONFLICT", "message": "Resource violates a uniqueness or foreign-key rule"}},
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled server error on %s", request.url.path)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"error": {"code": "INTERNAL_ERROR", "message": "An unexpected error occurred"}},
    )`,
        input: "GET /orders/999 (raises DomainNotFoundError('Order', 999))",
        output: `{
  "error": {
    "code": "NOT_FOUND",
    "message": "Order 999 not found"
  }
}`
      }
    ],
    lineByLine: [
      { code: "class DomainNotFoundError(Exception):", explanation: "Domain exception keeps service/repository code independent of HTTP." },
      { code: "@app.exception_handler(RequestValidationError)", explanation: "Overrides FastAPI's built-in 422 format with a clean field/msg list." },
      { code: "logger.warning('DB integrity violation: %s', exc.orig)", explanation: "Logs full DB details privately while returning a safe generic 409 message to the client." },
      { code: "@app.exception_handler(Exception)", explanation: "Safety net ensuring unexpected crashes never expose raw tracebacks in production." }
    ],
    commonMistakes: [
      "Sending <code>str(exc)</code> directly in a 500 or DB error response—<code>str(exc)</code> often reveals table names, SQL syntax, or internal file paths!",
      "Catching broad <code>except Exception:</code> inside endpoints and returning <code>200 OK</code> with an error message instead of proper HTTP 4xx/5xx status codes."
    ],
    bestPractices: [
      "Keep <code>debug=False</code> in production so Starlette never renders HTML tracebacks.",
      "Log unhandled exceptions with <code>logger.exception(...)</code> and attach the request correlation ID."
    ],
    relatedConcepts: [
      { id: "module-10-middleware", label: "Module 10: Middleware & Request IDs" },
      { id: "module-24-logging", label: "Module 24: Logging & Observability" }
    ],
    interviewQuestions: [
      {
        q: "How do you customize FastAPI's default 422 validation error response?",
        a: "Register an @app.exception_handler(RequestValidationError) function that inspects exc.errors() and returns a formatted JSONResponse with status 422.",
        followUp: "Why should your service layer raise custom Python exceptions instead of HTTPException? (So business logic stays reusable across CLI tools, Celery workers, and WebSockets without HTTP coupling.)"
      }
    ],
    exercises: [
      {
        id: "ex-m11-1",
        difficulty: "Medium",
        title: "Domain Exception Handler",
        prompt: "Create a custom QuotaExceededError(limit: int) exception, register a handler returning HTTP 429 Too Many Requests with a Retry-After header, and trigger it from an endpoint.",
        hint: "Return JSONResponse(status_code=429, headers={'Retry-After': '60'}, content={...})."
      }
    ]
  },

  // =========================================================================
  // MODULE 12: FILE UPLOAD AND DOWNLOAD
  // =========================================================================
  {
    id: "module-12-files",
    moduleNumber: 12,
    title: "File Upload and Download (UploadFile, Streaming & AWS S3)",
    phase: "Intermediate",
    readTime: "22 min",
    summary: "Handle single & multiple file uploads with UploadFile and File(), validate MIME types/magic bytes and file size safely, serve downloads via FileResponse/StreamingResponse and StaticFiles, and scale to AWS S3 with presigned URLs.",
    checklist: [
      "Distinguish UploadFile (spooled streaming) vs File() (bytes in memory)",
      "Validate allowed extensions, content types, and maximum file size",
      "Serve downloads via FileResponse, StreamingResponse, and StaticFiles",
      "Upload directly to AWS S3 using boto3 and generate temporary presigned URLs"
    ],
    intro: "Modern APIs frequently handle user avatars, PDF resumes, CSV datasets, and ML input images. FastAPI handles multipart/form-data cleanly using UploadFile, while production systems offload storage to object stores like AWS S3.",
    whatIsIt: `
      <p><code>UploadFile</code> wraps an asynchronous spooled temporary file: small uploads stay in memory, while larger uploads spill automatically to disk so your API server does not crash with Out-Of-Memory (OOM) errors.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Memory Safety:</strong> Unlike <code>bytes = File(...)</code> which loads the whole file into RAM immediately, <code>UploadFile</code> lets you read and stream in chunks.</li>
        <li><strong>Cloud Scalability:</strong> Storing uploads on local container disks fails when you scale horizontally or redeploy; S3 + Presigned URLs scale infinitely.</li>
      </ul>
    `,
    howItWorks: `
      <p>Clients send files using <code>multipart/form-data</code> (requires <code>python-multipart</code> installed). FastAPI parses boundaries via Starlette, validates file headers/size in chunks, and either writes safely (using UUID filenames, never raw user filenames!) or streams to S3.</p>
    `,
    realWorldUseCase: "An AI Resume Analyzer uploads PDFs up to 5 MB, validates the <code>%PDF</code> magic header, streams the file to an S3 private bucket, and issues a 60-second presigned download URL.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Coat Check Analogy:</strong> Never let a guest walk into your closet and pick a hook labeled <code>../../etc/passwd</code>! Rename every uploaded file to a random UUID ticket number, verify what's inside (size &amp; magic bytes), and store it in an off-site locker (AWS S3).
      </div>
    `,
    subtopicsHtml: `
      <h3>UploadFile vs bytes (File()) &amp; S3 Presigned URLs</h3>
      <ul>
        <li><strong><code>file: bytes = File()</code>:</strong> Loads 100% into RAM. Only safe for tiny files (&lt; 1 MB).</li>
        <li><strong><code>file: UploadFile</code>:</strong> Uses <code>SpooledTemporaryFile</code>, exposes <code>filename</code>, <code>content_type</code>, and async <code>read(chunk_size)</code>.</li>
        <li><strong>AWS S3 Presigned URLs:</strong> Instead of proxying gigabytes through FastAPI, your API generates a temporary signed S3 URL so the client downloads or uploads directly to S3!</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "routers/files.py — Validated Upload, Safe Save, Download & S3 Presigned URL",
        lang: "python",
        code: `from pathlib import Path
import uuid
import boto3
from fastapi import APIRouter, HTTPException, UploadFile
from fastapi.responses import FileResponse

router = APIRouter(prefix="/files", tags=["Files"])
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_TYPES = {"image/png", "image/jpeg", "application/pdf"}
MAX_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB


@router.post("/upload")
async def upload_file(file: UploadFile):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail="Unsupported file type")

    ext = Path(file.filename or "").suffix.lower()
    safe_name = f"{uuid.uuid4().hex}{ext}"
    dest = UPLOAD_DIR / safe_name

    total_size = 0
    with dest.open("wb") as buffer:
        while chunk := await file.read(1024 * 1024):  # Read 1 MB chunks
            total_size += len(chunk)
            if total_size > MAX_SIZE_BYTES:
                dest.unlink(missing_ok=True)
                raise HTTPException(status_code=413, detail="File exceeds 5 MB limit")
            buffer.write(chunk)

    return {"stored_as": safe_name, "bytes": total_size}


@router.get("/download/{filename}")
async def download_file(filename: str):
    safe_path = (UPLOAD_DIR / Path(filename).name).resolve()
    if not safe_path.is_file():
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(path=safe_path, filename=safe_path.name)


@router.get("/s3-presigned/{object_key}")
def get_s3_download_url(object_key: str):
    s3 = boto3.client("s3", region_name="us-east-1")
    url = s3.generate_presigned_url(
        "get_object",
        Params={"Bucket": "mlforge-uploads", "Key": object_key},
        ExpiresIn=300,  # Valid for 5 minutes
    )
    return {"presigned_url": url}`
      }
    ],
    lineByLine: [
      { code: "while chunk := await file.read(1024 * 1024):", explanation: "Streams upload in 1 MB chunks to enforce MAX_SIZE_BYTES without blowing up RAM." },
      { code: "safe_name = f'{uuid.uuid4().hex}{ext}'", explanation: "Eliminates path traversal attacks (../../) and filename collisions." },
      { code: "Path(filename).name", explanation: "Strips any directory components when looking up files for download." },
      { code: "s3.generate_presigned_url(...)", explanation: "Grants temporary direct read access to a private S3 object without exposing AWS keys." }
    ],
    commonMistakes: [
      "Saving files directly using <code>file.filename</code>—an attacker sending <code>../../main.py</code> can overwrite your source code (Path Traversal).",
      "Trusting <code>file.content_type</code> blindly—a client can spoof the Content-Type header; inspect magic bytes (e.g. <code>python-magic</code>) for high-security uploads."
    ],
    bestPractices: [
      "Install <code>python-multipart</code> (included in <code>fastapi[standard]</code>) whenever using <code>File()</code> or <code>UploadFile</code>.",
      "Use S3 / GCS / Cloudflare R2 with presigned URLs in multi-container cloud deployments."
    ],
    relatedConcepts: [
      { id: "module-13-background", label: "Module 13: Background File Processing" },
      { id: "module-19-security", label: "Module 19: File Upload Security" }
    ],
    interviewQuestions: [
      {
        q: "Why should you use UploadFile instead of bytes = File() for user uploads?",
        a: "bytes = File() reads the entire payload into RAM at once, risking OOM crashes under concurrent large uploads. UploadFile uses a SpooledTemporaryFile and supports async chunked reading.",
        followUp: "How do S3 presigned URLs improve FastAPI scalability? (Clients transfer files directly to/from S3, keeping FastAPI workers free for low-latency API requests.)"
      }
    ],
    exercises: [
      {
        id: "ex-m12-1",
        difficulty: "Medium",
        title: "Multi-Image Gallery Upload",
        prompt: "Create POST /gallery/upload accepting files: list[UploadFile], rejecting more than 5 files or any non-PNG/JPEG file, and returning all generated UUID filenames.",
        hint: "Check len(files) > 5 first, then iterate over files in a loop."
      }
    ]
  },

  // =========================================================================
  // MODULE 13: BACKGROUND TASKS AND SCHEDULING
  // =========================================================================
  {
    id: "module-13-background",
    moduleNumber: 13,
    title: "Background Tasks and Scheduling (BackgroundTasks, Celery & APScheduler)",
    phase: "Intermediate",
    readTime: "22 min",
    summary: "Run post-response work with FastAPI BackgroundTasks, understand its limits, architect durable distributed queues with Celery + Redis, implement retries/DLQs, and schedule cron jobs with APScheduler.",
    checklist: [
      "Use BackgroundTasks to send emails or write audit logs after HTTP responses",
      "Recognize when BackgroundTasks fails (long jobs, restarts, scaling)",
      "Configure Celery + Redis workers with retries and exponential backoff",
      "Schedule periodic tasks using Celery Beat or APScheduler"
    ],
    intro: "Users hate waiting 4 seconds for a signup endpoint just because your server is sending a welcome email or generating a PDF invoice. Background processing returns the HTTP response immediately while the heavy work finishes asynchronously.",
    whatIsIt: `
      <p>FastAPI's built-in <code>BackgroundTasks</code> runs lightweight functions in the same process right after sending the HTTP response. For heavy, durable, or retryable workloads, teams use distributed task queues like <strong>Celery + Redis</strong>.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Snappy UX:</strong> Signup returns <code>201 Created</code> in 40 ms while SMTP email delivery runs afterward.</li>
        <li><strong>Reliability with Celery:</strong> If your web container restarts mid-job, Redis still holds the task for another worker to retry.</li>
      </ul>
    `,
    howItWorks: `
      <p><code>BackgroundTasks</code> attaches callbacks to the Starlette response; Uvicorn executes them right after flushing the response to the client. By contrast, <strong>Celery</strong> serializes job payloads into Redis/RabbitMQ, and separate Celery worker processes pull, execute, retry on failure, and report status independently.</p>
    `,
    diagramId: "background-tasks",
    realWorldUseCase: "An AI video/PDF service accepts an upload, enqueues a Celery job on Redis, immediately returns <code>202 Accepted</code> with a <code>job_id</code>, and lets dedicated GPU/CPU Celery workers process and retry safely.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Dry Cleaner Analogy:</strong> <code>BackgroundTasks</code> is asking the cashier to wipe down the counter right after handing you your receipt—quick, same person, forgotten if the shop closes. <strong>Celery + Redis</strong> is dropping your suit into a numbered ticket bin (Redis) so a dedicated back-room cleaning team (Workers) processes it, retries stubborn stains, and persists even if the front desk restarts!
      </div>
    `,
    subtopicsHtml: `
      <h3>When to Use BackgroundTasks vs Celery</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Criteria</th><th>FastAPI BackgroundTasks</th><th>Celery + Redis / RabbitMQ</th></tr></thead>
          <tbody>
            <tr><td><strong>Duration</strong></td><td>Short (&lt; 1–2 seconds): emails, webhooks, logs</td><td>Long (seconds to hours): video, ML training, bulk exports</td></tr>
            <tr><td><strong>Durability</strong></td><td>Lost if process crashes or container restarts</td><td>Persisted in broker; survives restarts</td></tr>
            <tr><td><strong>Retries &amp; Rate Limits</strong></td><td>Manual only</td><td>Built-in automatic retries, backoff, dead-letter queues</td></tr>
            <tr><td><strong>CPU Isolation</strong></td><td>Shares RAM/CPU with your FastAPI web worker</td><td>Runs on separate dedicated worker containers</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "tasks/bg_and_celery.py — BackgroundTasks & Celery Worker",
        lang: "python",
        code: `# 1. Lightweight FastAPI BackgroundTasks
from fastapi import BackgroundTasks, FastAPI

app = FastAPI()


def send_welcome_email(email: str):
    print(f"Sending welcome email to {email}...")


@app.post("/signup", status_code=202)
async def signup(email: str, background_tasks: BackgroundTasks):
    background_tasks.add_task(send_welcome_email, email)
    return {"message": "Account created; email queued"}


# 2. Production Celery Worker with Automatic Retries (worker.py)
from celery import Celery

celery_app = Celery("mlforge_tasks", broker="redis://localhost:6379/0", backend="redis://localhost:6379/1")


@celery_app.task(bind=True, max_retries=3, default_retry_delay=10)
def generate_monthly_report(self, tenant_id: int):
    try:
        return {"tenant_id": tenant_id, "status": "completed"}
    except Exception as exc:
        raise self.retry(exc=exc, countdown=2 ** self.request.retries)


# Run worker: celery -A worker.celery_app worker --loglevel=info`,
        input: "POST /signup?email=dev@mlforge.dev",
        output: `{"message": "Account created; email queued"}  # Client gets reply immediately`
      }
    ],
    lineByLine: [
      { code: "background_tasks: BackgroundTasks", explanation: "FastAPI injects a task list automatically for the current request." },
      { code: "background_tasks.add_task(fn, *args)", explanation: "Schedules fn to run right after the HTTP response is sent." },
      { code: "@celery_app.task(bind=True, max_retries=3)", explanation: "Celery task with access to self.retry() for automatic exponential backoff." }
    ],
    commonMistakes: [
      "Running CPU-heavy ML training or 5-minute PDF generation inside <code>BackgroundTasks</code>—it starves the FastAPI web server and gets killed during deployments.",
      "Passing an open request-scoped SQLAlchemy <code>Session</code> into a background task—the request's <code>yield</code> dependency closes that session as soon as the response finishes! Create a fresh session inside the background task."
    ],
    bestPractices: [
      "Pass primitive IDs (like <code>user_id: int</code>) to background tasks and Celery jobs, then open a fresh DB session inside the task.",
      "Monitor Celery queues with <strong>Flower</strong> and schedule periodic jobs with <strong>Celery Beat</strong> or <strong>APScheduler</strong>."
    ],
    relatedConcepts: [
      { id: "module-14-async", label: "Module 14: Async Programming in FastAPI" },
      { id: "module-23-deployment", label: "Module 23: Docker Compose with Redis" }
    ],
    interviewQuestions: [
      {
        q: "Why shouldn't you pass a request's SQLAlchemy DB session into BackgroundTasks?",
        a: "FastAPI closes yield dependencies (like get_db) right after the response is sent or alongside response cleanup. The background task must open and close its own dedicated session using SessionLocal().",
        followUp: "When do you outgrow BackgroundTasks and switch to Celery? (When tasks take >1-2s, need retries, must survive server restarts, or need separate CPU/GPU worker scaling.)"
      }
    ],
    exercises: [
      {
        id: "ex-m13-1",
        difficulty: "Medium",
        title: "Audit Log Background Task",
        prompt: "Create a POST /orders endpoint that uses BackgroundTasks to append an audit entry to a log file after returning 201 Created.",
        hint: "Define def write_audit(order_id: int) and register background_tasks.add_task(write_audit, order_id)."
      }
    ]
  },

  // =========================================================================
  // MODULE 14: ASYNCHRONOUS PROGRAMMING IN FASTAPI
  // =========================================================================
  {
    id: "module-14-async",
    moduleNumber: 14,
    title: "Asynchronous Programming in FastAPI",
    phase: "Intermediate",
    readTime: "24 min",
    summary: "Understand FastAPI's async engine deeply: async def vs def path operations, AnyIO threadpools, avoiding event-loop blocking, concurrent I/O with asyncio.gather and httpx, and async SQLAlchemy performance.",
    checklist: [
      "Choose correctly between async def and def for every endpoint and dependency",
      "Understand how FastAPI dispatches sync def functions to AnyIO worker threads",
      "Run concurrent external API/DB calls using asyncio.gather and httpx.AsyncClient",
      "Spot and fix hidden event-loop blockers (requests, time.sleep, sync DB drivers)"
    ],
    intro: "You already know Python async/await syntax, so we won't repeat basics. Here we focus exclusively on how FastAPI's event loop and threadpool actually execute your endpoints—because one wrong async keyword can cut your API throughput by 10x.",
    whatIsIt: `
      <p>FastAPI gives you two execution modes per path operation and dependency: <code>async def</code> (runs directly on the single-threaded <code>asyncio</code> event loop) and <code>def</code> (runs in an external AnyIO threadpool).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Massive I/O Concurrency:</strong> A single Uvicorn worker can handle thousands of concurrent waiting sockets (DB, Redis, HTTPX, WebSockets) using <code>async def</code> + <code>await</code>.</li>
        <li><strong>Safe Sync Interop:</strong> Legacy blocking libraries work safely when placed in plain <code>def</code> endpoints.</li>
      </ul>
    `,
    howItWorks: `
      <p>If you declare <code>async def endpoint()</code>, FastAPI awaits it directly on the main event loop thread. If your code calls a blocking function (like <code>requests.get()</code> or <code>time.sleep()</code>) without <code>await</code>, the <strong>entire event loop freezes</strong>—zero other users are served until it finishes! If you declare <code>def endpoint()</code>, FastAPI runs it inside a 40-thread AnyIO threadpool so other requests keep moving.</p>
    `,
    realWorldUseCase: "An AI aggregator endpoint calls 3 external LLM/search services simultaneously via <code>asyncio.gather()</code> and <code>httpx.AsyncClient</code>, cutting total response latency from 1.8s (sequential) down to 600ms (parallel).",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Air Traffic Controller Analogy:</strong> The <strong>Event Loop</strong> is one ultra-fast air traffic controller directing hundreds of planes (<code>async def</code>). If the controller leaves the tower to manually refuel one plane (blocking I/O inside <code>async def</code>), every other plane circles waiting! Putting blocking work in a normal <code>def</code> hands refueling to the ground crew (<strong>Threadpool</strong>).
      </div>
    `,
    subtopicsHtml: `
      <h3>Decision Rule: <code>async def</code> vs <code>def</code></h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Your Code Uses...</th><th>Use</th><th>Why?</th></tr></thead>
          <tbody>
            <tr><td><code>await httpx</code>, <code>await asyncpg</code>, <code>await redis</code></td><td><code>async def</code></td><td>True non-blocking concurrency on the event loop</td></tr>
            <tr><td><code>requests</code>, <code>psycopg2</code>, <code>pymongo</code>, <code>time.sleep</code></td><td><code>def</code> (sync)</td><td>FastAPI runs it in the AnyIO threadpool without blocking the loop</td></tr>
            <tr><td>Heavy CPU math / NumPy / PyTorch</td><td><code>def</code> or Process Pool</td><td>Prevents freezing event loop heartbeats; use workers/processes for CPU scale</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "routers/concurrent_io.py — asyncio.gather + httpx.AsyncClient",
        lang: "python",
        code: `import asyncio
import httpx
from fastapi import FastAPI

app = FastAPI()


async def fetch_json(client: httpx.AsyncClient, url: str) -> dict:
    resp = await client.get(url, timeout=5.0)
    resp.raise_for_status()
    return resp.json()


@app.get("/aggregate-dashboard")
async def aggregate_dashboard():
    async with httpx.AsyncClient() as client:
        # Runs both HTTP calls concurrently instead of sequentially!
        weather_task = fetch_json(client, "https://api.example.com/weather")
        news_task = fetch_json(client, "https://api.example.com/news")
        weather, news = await asyncio.gather(weather_task, news_task)

    return {"weather": weather, "news": news}`,
        input: "GET /aggregate-dashboard",
        output: `{"weather": {...}, "news": {...}}  # Latency = max(t1, t2), not t1 + t2`
      }
    ],
    lineByLine: [
      { code: "async with httpx.AsyncClient() as client:", explanation: "Creates an async connection-pooled HTTP client (in production, share one client via lifespan!)." },
      { code: "await asyncio.gather(task1, task2)", explanation: "Concurrently schedules multiple coroutines on the event loop and waits for all results." }
    ],
    commonMistakes: [
      "Calling <code>requests.get()</code> or <code>Session</code> (sync SQLAlchemy) inside an <code>async def</code> endpoint—this secretly turns your fast async server into a 1-request-at-a-time bottleneck!",
      "Creating a new <code>httpx.AsyncClient()</code> per request under high RPS instead of reusing one shared client created in <code>lifespan</code>."
    ],
    bestPractices: [
      "Always pair <code>async def</code> routes with async I/O drivers (<code>asyncpg</code>, <code>httpx</code>, <code>redis.asyncio</code>, <code>motor</code>).",
      "If you must call a blocking function from inside an <code>async def</code> function, offload it via <code>await asyncio.to_thread(blocking_fn, arg)</code>."
    ],
    relatedConcepts: [
      { id: "module-15-external-apis", label: "Module 15: External APIs & HTTPX" },
      { id: "module-20-performance", label: "Module 20: Performance Optimization" }
    ],
    interviewQuestions: [
      {
        q: "What happens internally if you use time.sleep(5) inside an async def endpoint vs a regular def endpoint in FastAPI?",
        a: "Inside async def, time.sleep(5) blocks the single asyncio event loop thread for 5 seconds, stalling ALL concurrent requests on that worker. Inside a regular def endpoint, FastAPI runs it in the AnyIO threadpool so other requests continue unblocked.",
        followUp: "How can you safely call a synchronous blocking function inside an async def dependency or route? (Use await asyncio.to_thread(fn) or AnyIO's to_thread.run_sync.)"
      }
    ],
    exercises: [
      {
        id: "ex-m14-1",
        difficulty: "Medium",
        title: "Parallel User Enrichment Endpoint",
        prompt: "Write an async endpoint GET /profile/{username} that concurrently fetches profile info and recent repos using asyncio.gather and httpx.AsyncClient with a 3-second timeout.",
        hint: "Use asyncio.gather(..., return_exceptions=True) if one optional call failing shouldn't crash the whole endpoint."
      }
    ]
  }
];
