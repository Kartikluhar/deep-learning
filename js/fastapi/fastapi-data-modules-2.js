/**
 * MLForge FastAPI Curriculum — Modules 8 to 14 (Rewritten in Simple English)
 * Covers: Student CRUD API, JWT + Argon2 Auth & RBAC, Middleware & CORS,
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
    summary: "Put everything together by building a complete Student Management API: create, read all, read one, update, delete, search, filter, and paginate with SQLAlchemy 2.0.",
    checklist: [
      "Separate models (DB tables), schemas (JSON checks), crud functions (queries), and routers (URLs)",
      "Build Create, Read All, Read by ID, PATCH Update, and Delete endpoints",
      "Add search (?q=), filtering (?major=&min_gpa=), and pagination (?page=&size=)",
      "Follow the complete path from client request to database and back"
    ],
    whatIsIt: `
      <p><strong>CRUD</strong> stands for the 4 basic actions almost every app needs: <strong>Create</strong> (add new data), <strong>Read</strong> (view data), <strong>Update</strong> (edit data), and <strong>Delete</strong> (remove data).</p>
      <p>In this module, we build a complete <strong>Student Management API</strong> that saves students in a real SQL database and supports search, filters, and page-by-page results.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Clean Structure:</strong> Instead of mixing SQL queries inside URL routes, we separate Models, Schemas, CRUD helper functions, and Routes so the code is easy to read and test.</li>
        <li><strong>Fast &amp; Safe Lists:</strong> Real apps never dump 50,000 students in one response. Search, filters, and pagination return small, fast pages like 10 students at a time.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>School Office Desk Example:</strong><br>
        1. A parent walks up to the <strong>Router</strong> (front desk) with a student admission form.<br>
        2. <strong>Pydantic</strong> checks that the name, email, and GPA (0.0 to 4.0) are valid.<br>
        3. The <strong>CRUD helper</strong> asks the filing cabinet (<strong>SQLAlchemy DB</strong>) if that email already exists. If not, it saves the new student.<br>
        4. The desk hands back a clean receipt (<code>StudentOut</code>) with HTTP <code>201 Created</code>!
      </div>
    `,
    howItWorks: `
      <p>Let's trace the full journey of a request from client to database and back:</p>
      <ol>
        <li><strong>Client Request:</strong> Sends <code>POST /students/</code> with JSON data.</li>
        <li><strong>Input Check:</strong> FastAPI runs <code>StudentCreate</code> (Pydantic) to verify email format and GPA range.</li>
        <li><strong>Open DB Session:</strong> <code>Depends(get_db)</code> opens a database session from the pool.</li>
        <li><strong>Database Query:</strong> Our CRUD function checks for duplicate emails, inserts the new row, and commits it.</li>
        <li><strong>Response Back:</strong> FastAPI converts the saved SQLAlchemy student into <code>StudentOut</code> JSON and sends HTTP <code>201 Created</code>. Then <code>get_db</code> closes the session.</li>
      </ol>
    `,
    diagramId: "database-flow",
    subtopicsHtml: `
      <h3>All Endpoints in Our Student Management API</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Method &amp; URL</th><th>What It Does</th><th>Status Code</th></tr></thead>
          <tbody>
            <tr><td><span class="http-badge http-post">POST</span> <code>/students/</code></td><td>Add a new student (fails with 409 if email exists)</td><td>201 Created</td></tr>
            <tr><td><span class="http-badge http-get">GET</span> <code>/students/</code></td><td>List students with search, major/GPA filter, and pagination</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-get">GET</span> <code>/students/{id}</code></td><td>Get one student by ID (404 if missing)</td><td>200 / 404</td></tr>
            <tr><td><span class="http-badge http-patch">PATCH</span> <code>/students/{id}</code></td><td>Update only the fields the user sent</td><td>200 / 404</td></tr>
            <tr><td><span class="http-badge http-delete">DELETE</span> <code>/students/{id}</code></td><td>Delete a student</td><td>204 / 404</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "First we define the database table (models/student.py) and Pydantic JSON schemas (schemas/student.py). Then we write the CRUD search/pagination helper and routes.",
    codeExamples: [
      {
        goal: "Define the SQLAlchemy Student table and separate Create, Update, Output, and Page Pydantic schemas.",
        label: "models/student.py & schemas/student.py",
        lang: "python",
        code: `# --- models/student.py ---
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


# --- schemas/student.py ---
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class StudentBase(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    major: str = Field(min_length=2, max_length=60)
    gpa: float = Field(ge=0.0, le=4.0, default=0.0)


class StudentCreate(StudentBase):
    pass


class StudentUpdate(BaseModel):
    # All fields optional for PATCH partial updates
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
        goal: "Write CRUD functions and FastAPI routes for creating, searching, filtering, updating, and deleting students.",
        label: "crud/student.py & routers/students.py",
        lang: "python",
        code: `# --- crud/student.py ---
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session


def list_students(
    db: Session,
    q: str | None,
    major: str | None,
    min_gpa: float | None,
    page: int,
    size: int,
):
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


# --- routers/students.py ---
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


@router.get("/{student_id}", response_model=StudentOut)
def get_student_by_id(student_id: int, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student


@router.patch("/{student_id}", response_model=StudentOut)
def update_student(student_id: int, payload: StudentUpdate, db: Session = Depends(get_db)):
    student = db.get(Student, student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    # exclude_unset=True updates ONLY the fields the user actually sent!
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
        method: "PATCH",
        url: "http://127.0.0.1:8000/students/1",
        statusCode: "200 OK",
        requestBody: `{"gpa": 3.92}`,
        output: `{
  "id": 1,
  "full_name": "Sara Khan",
  "email": "sara@uni.edu",
  "major": "CS",
  "gpa": 3.92
}`
      }
    ],
    flowSummary: "PATCH /students/1 arrives -> StudentUpdate validates gpa -> get_db opens Session -> db.get(Student, 1) fetches the student -> exclude_unset=True leaves full_name and major untouched and updates only gpa -> db.commit() saves -> StudentOut sends updated JSON.",
    lineByLine: [
      { code: "ConfigDict(from_attributes=True)", explanation: "Allows Pydantic to read values from a SQLAlchemy database object directly." },
      { code: "payload.model_dump(exclude_unset=True)", explanation: "Returns only the fields the user sent in PATCH JSON so missing fields are NOT wiped to None." },
      { code: "db.refresh(student)", explanation: "Reloads auto-generated fields (like the new id) from the database right after saving." },
      { code: "select(func.count()).select_from(stmt.subquery())", explanation: "Counts total matching students AFTER search/filters so pagination knows how many pages exist." }
    ],
    realWorldUseCase: "Admin dashboards, college portals, HR employee directories, and SaaS customer lists all use this exact CRUD + search + filter + pagination pattern.",
    commonMistakes: [
      "Forgetting <code>exclude_unset=True</code> in a PATCH route—this overwrites existing fields with <code>None</code>!",
      "Counting total rows BEFORE applying search filters, causing wrong page counts."
    ],
    bestPractices: [
      "Use <code>db.get(Student, student_id)</code> for clean primary-key lookups.",
      "Always return total count alongside <code>items</code>, <code>page</code>, and <code>size</code> for paginated lists."
    ],
    quickRevision: [
      "CRUD = Create (POST 201), Read (GET 200), Update (PATCH/PUT 200), Delete (DELETE 204).",
      "Always use <code>model_dump(exclude_unset=True)</code> for partial PATCH updates.",
      "Return <code>404</code> when an ID does not exist and <code>409</code> when a unique value like email already exists.",
      "Keep database models, Pydantic schemas, CRUD helpers, and routers in separate modules."
    ],
    relatedConcepts: [
      { id: "module-18-testing", label: "Module 18: Testing This Student API" },
      { id: "module-9-auth", label: "Module 9: Protecting Routes with Login" }
    ],
    interviewQuestions: [
      {
        q: "Why do we use exclude_unset=True when building a PATCH endpoint?",
        a: "In a PATCH schema, fields default to None. Without exclude_unset=True, model_dump() includes every optional field as None and would erase existing database values.",
        followUp: "How do you search case-insensitively in SQLAlchemy? (Using .ilike(f'%{q}%').)"
      }
    ],
    exercises: [
      {
        id: "ex-m8-1",
        difficulty: "Medium",
        title: "Add Sorting to Student List",
        prompt: "Add sort_by ('name' or 'gpa') and order ('asc' or 'desc') query parameters to GET /students/.",
        hint: "Use a dictionary mapping {'name': Student.full_name, 'gpa': Student.gpa} and call col.desc() or col.asc()."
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
    summary: "Understand login and permissions in plain English: Auth vs Authorization, password hashing with Argon2, how JWT tokens work (Header, Payload, Signature), Access vs Refresh tokens, and Role-Based Access Control.",
    checklist: [
      "Understand Authentication (who are you? 401) vs Authorization (are you allowed? 403)",
      "Hash and check passwords safely using Argon2 (pwdlib)",
      "Understand JWT Header, Payload, Signature, Access Tokens, and Refresh Tokens",
      "Build Register, Login, Refresh, Current User (/me), and Admin-only RBAC routes"
    ],
    whatIsIt: `
      <p><strong>Authentication</strong> means proving <em>who you are</em> (logging in with email and password). If it fails, the server returns <code>401 Unauthorized</code>.</p>
      <p><strong>Authorization</strong> means checking <em>what you are allowed to do</em> after logging in (for example, an Admin can delete any post, while a normal User cannot). If you are not allowed, the server returns <code>403 Forbidden</code>.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Protect User Data:</strong> Without login checks, anyone on the internet could read or delete another user's private records.</li>
        <li><strong>Password Safety:</strong> We never save plain passwords in a database. We scramble them using <strong>Argon2</strong> (via <code>pwdlib</code>) so even if a database leaks, nobody can read the passwords.</li>
        <li><strong>Fast Stateless Login (JWT):</strong> Instead of asking the user for their password on every click, the server gives them a signed <strong>Token</strong> after login.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Concert Ticket &amp; VIP Wristband Example:</strong><br>
        1. At the entrance booth (<code>/auth/login</code>), you show your ID and ticket (email + password).<br>
        2. The staff puts a special tamper-proof wristband on you (a <strong>JWT Access Token</strong>). Written on the wristband are your name (<code>sub</code>), your tier (<code>role: "vip"</code>), and an expiry time (<code>exp</code>).<br>
        3. Whenever you walk to a stage door (a <strong>Protected Route</strong>), the guard simply checks the wristband's hologram seal (<strong>Signature</strong>). If someone tries to edit "user" to "admin" with a marker, the hologram seal breaks and the guard blocks them!
      </div>
    `,
    howItWorks: `
      <p>Let's learn the pieces step by step:</p>
      <ol>
        <li><strong>What is a Token &amp; OAuth2?</strong> <strong>OAuth2</strong> is a standard login flow where the client sends username &amp; password once, gets a <strong>Bearer Token</strong> back, and sends <code>Authorization: Bearer &lt;token&gt;</code> on future requests.</li>
        <li><strong>What is a JWT (JSON Web Token)?</strong> A JWT has 3 parts joined by dots: <code>Header.Payload.Signature</code>.<br>
          • <strong>Header:</strong> Signing method (like <code>HS256</code>).<br>
          • <strong>Payload:</strong> User info (<code>sub</code> email, <code>role</code>, <code>exp</code> expiry). <em>Note: Anyone can decode Base64 to read the payload, so never put passwords or secrets inside!</em><br>
          • <strong>Signature:</strong> A cryptographic stamp made using your server's secret key. Only your server can verify if the token is real and untampered.</li>
        <li><strong>Access Token vs Refresh Token:</strong> An <strong>Access Token</strong> lasts a short time (like 15 minutes) for calling APIs. A <strong>Refresh Token</strong> lasts longer (like 7 days) and is ONLY used at <code>/auth/refresh</code> to get a fresh Access Token when the old one expires.</li>
        <li><strong>How to Log Out / Revoke Tokens:</strong> Save Refresh Token IDs in Redis. When a user logs out, delete their Refresh Token from Redis so they cannot get new Access Tokens anymore.</li>
      </ol>
    `,
    diagramId: "jwt-flow",
    subtopicsHtml: `
      <h3>Comparisons to Remember</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Topic</th><th>Option A</th><th>Option B</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Auth vs AuthZ</strong></td>
              <td><strong>Authentication:</strong> Who are you? (Login -> 401 if wrong)</td>
              <td><strong>Authorization:</strong> What can you access? (Roles -> 403 if denied)</td>
            </tr>
            <tr>
              <td><strong>Session vs JWT</strong></td>
              <td><strong>Session:</strong> Server stores session ID in Redis; easy instant logout</td>
              <td><strong>JWT:</strong> Token carries user info &amp; signature; scales easily across servers</td>
            </tr>
            <tr>
              <td><strong>Access vs Refresh</strong></td>
              <td><strong>Access Token:</strong> Short life (15m), sent on every API call</td>
              <td><strong>Refresh Token:</strong> Longer life (7d), used only to get a new Access Token</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Password Reset &amp; Email Verification</h3>
      <p>To verify emails or reset forgotten passwords safely, create a short-lived single-use token (or random code stored hashed in the database with a 15-minute expiration) and email a link like <code>/auth/reset-password?token=...</code>.</p>
    `,
    intro: "Step 1: Write password hashing and JWT helpers in core/security.py. Step 2: Build register, login, refresh, current user (/me), and admin-only RBAC routes.",
    codeExamples: [
      {
        goal: "Step 1: Hash passwords safely with Argon2 (pwdlib) and create/check JWT tokens with PyJWT.",
        label: "core/security.py — Password Hashing & JWT Helpers",
        lang: "python",
        code: `from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

# Always load SECRET_KEY from .env in real apps!
SECRET_KEY = "USE_A_LONG_RANDOM_ENV_SECRET_IN_PROD"
ALGORITHM = "HS256"

# Argon2 password hasher (modern recommended standard)
password_hash = PasswordHash.recommended()


def hash_password(plain_password: str) -> str:
    return password_hash.hash(plain_password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return password_hash.verify(plain_password, hashed_password)


def create_token(email: str, role: str, token_type: str, expires_delta: timedelta) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": email,
        "role": role,
        "type": token_type,  # "access" or "refresh"
        "iat": now,
        "exp": now + expires_delta,
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def decode_token(token: str) -> dict:
    return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])`
      },
      {
        goal: "Step 2: Build complete Auth routes—Register, Login, Refresh, /me, and Admin-only RBAC route.",
        label: "routers/auth.py — Complete JWT & Role System",
        lang: "python",
        code: `from datetime import timedelta
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Security, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
import jwt

router = APIRouter(prefix="/auth", tags=["Authentication"])

# Tells FastAPI & Swagger UI where clients log in to get a Bearer token
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

# Simple demo dictionary (use SQLAlchemy User table in real projects)
USERS_DB: dict[str, dict] = {}


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(email: str, password: str):
    if email in USERS_DB:
        raise HTTPException(status_code=409, detail="Email already registered")
    # Never let users pick "admin" freely on public signup!
    USERS_DB[email] = {
        "email": email,
        "role": "user",
        "hashed_password": hash_password(password),
    }
    return {"email": email, "role": "user"}


@router.post("/login")
def login(form_data: Annotated[OAuth2PasswordRequestForm, Depends()]):
    user = USERS_DB.get(form_data.username)
    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Wrong email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access = create_token(user["email"], user["role"], "access", timedelta(minutes=15))
    refresh = create_token(user["email"], user["role"], "refresh", timedelta(days=7))
    return {"access_token": access, "refresh_token": refresh, "token_type": "bearer"}


@router.post("/refresh")
def refresh_token(refresh_token: str):
    try:
        payload = decode_token(refresh_token)
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Please send a refresh token")
        new_access = create_token(payload["sub"], payload["role"], "access", timedelta(minutes=15))
        return {"access_token": new_access, "token_type": "bearer"}
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired refresh token")


def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]) -> dict:
    try:
        payload = decode_token(token)
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Access token required")
        user = USERS_DB.get(payload["sub"])
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired, please refresh or login")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


def require_roles(*allowed_roles: str):
    def role_checker(user: Annotated[dict, Security(get_current_user)]):
        if user["role"] not in allowed_roles:
            raise HTTPException(status_code=403, detail="You do not have permission")
        return user
    return role_checker


@router.get("/me")
def read_my_profile(current_user: Annotated[dict, Depends(get_current_user)]):
    return {"email": current_user["email"], "role": current_user["role"]}


@router.get("/admin-only")
def admin_panel(admin: Annotated[dict, Depends(require_roles("admin"))]):
    return {"message": f"Welcome Admin {admin['email']}", "total_users": len(USERS_DB)}`,
        method: "POST",
        url: "http://127.0.0.1:8000/auth/login",
        statusCode: "200 OK",
        output: `{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer"
}`
      }
    ],
    flowSummary: "Client calls /auth/login -> verify_password checks Argon2 hash -> server signs access + refresh JWTs -> Client sends 'Authorization: Bearer <access_token>' to /auth/me -> oauth2_scheme extracts token -> get_current_user decodes & checks expiry -> returns user profile.",
    lineByLine: [
      { code: "PasswordHash.recommended()", explanation: "Uses Argon2id to scramble passwords safely so they cannot be reversed." },
      { code: "OAuth2PasswordBearer(tokenUrl='/auth/login')", explanation: "Reads the Bearer token from the Authorization header and enables the 'Authorize' button in /docs." },
      { code: "OAuth2PasswordRequestForm", explanation: "Reads standard form-data username and password during login." },
      { code: "if payload.get('type') != 'access':", explanation: "Stops someone from accidentally using a long-lived refresh token on normal API routes." },
      { code: "require_roles('admin')", explanation: "Checks user role after login and blocks non-admins with 403 Forbidden." }
    ],
    realWorldUseCase: "Used in almost every web app, mobile app, and SaaS API to manage user accounts, login sessions, and admin vs normal user permissions.",
    commonMistakes: [
      "Letting a public <code>/register</code> endpoint accept <code>role: 'admin'</code> from user JSON—any stranger could make themselves an admin!",
      "Putting passwords or secret keys inside a JWT payload—JWTs are readable by anyone, only signed against editing."
    ],
    bestPractices: [
      "Store <code>SECRET_KEY</code> in environment variables, never in source code.",
      "Keep access tokens short (15 min) and store refresh tokens safely (for web browsers, use <code>HttpOnly</code> cookies)."
    ],
    quickRevision: [
      "Authentication = proving who you are (401); Authorization = checking permissions (403).",
      "Always hash passwords with Argon2 (<code>pwdlib</code>) before saving.",
      "A JWT has 3 parts: Header, Payload (claims), and Signature (anti-tamper seal).",
      "Use <code>Depends(get_current_user)</code> to protect private endpoints and <code>require_roles()</code> for RBAC."
    ],
    relatedConcepts: [
      { id: "module-6-di", label: "Module 6: Dependency Injection" },
      { id: "module-19-security", label: "Module 19: API Security Best Practices" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between 401 Unauthorized and 403 Forbidden?",
        a: "401 means you are NOT logged in (missing, wrong, or expired token). 403 means the server knows who you are, but your account role does not have permission to open that page.",
        followUp: "Why do we need both Access Tokens and Refresh Tokens? (Access tokens stay short-lived so stolen tokens expire quickly, while Refresh tokens let users stay logged in without typing their password every 15 minutes.)"
      }
    ],
    exercises: [
      {
        id: "ex-m9-1",
        difficulty: "Hard",
        title: "Editor or Admin Route",
        prompt: "Using require_roles('admin', 'editor'), create a POST /articles route that allows admins and editors, but rejects normal 'user' accounts with 403.",
        hint: "Pass Depends(require_roles('admin', 'editor')) into the route parameters."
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
    summary: "Learn how Middleware runs code before and after every request, how to time requests and add Request IDs, and how CORSMiddleware lets your React/Vue frontend talk safely to FastAPI.",
    checklist: [
      "Understand what Middleware is and the order multiple middlewares run",
      "Write custom middleware to measure response time and attach X-Request-ID",
      "Configure CORSMiddleware safely for frontend apps",
      "Know TrustedHostMiddleware, HTTPSRedirectMiddleware, and security headers"
    ],
    whatIsIt: `
      <p><strong>Middleware</strong> is code that runs automatically on <em>every single request</em> before your route runs, and again on the response before it goes back to the user.</p>
      <p><strong>CORS</strong> (Cross-Origin Resource Sharing) is a browser safety rule. By default, a frontend running on <code>localhost:3000</code> is blocked by Chrome/Safari from reading answers from a FastAPI server on <code>localhost:8000</code> unless FastAPI sends special CORS headers saying "This frontend website is allowed."</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>No Repeating Code:</strong> If you want to measure how long every API call takes or add a unique <code>X-Request-ID</code> to every response, Middleware does it in one place instead of 50 routes.</li>
        <li><strong>Frontend Connection:</strong> Without <code>CORSMiddleware</code>, your React, Vue, or Next.js frontend will fail with CORS errors in the browser.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Office Building Security Gate Example:</strong><br>
        Every visitor entering an office building must pass through the main lobby security desk (<strong>Middleware</strong>) before visiting any room (<strong>Endpoints</strong>). The guard checks their badge (<strong>CORS / TrustedHost</strong>), writes down their arrival time and visitor ID (<strong>X-Request-ID</strong>), and when they leave, writes down how long the visit took!
      </div>
    `,
    howItWorks: `
      <p>Think of multiple middlewares like layers of an <strong>onion</strong>:</p>
      <ol>
        <li>The middleware you add <strong>last</strong> with <code>app.add_middleware(...)</code> sits on the <strong>outside</strong>.</li>
        <li>An incoming request travels from outside -> inside -> reaches your route handler.</li>
        <li>Your route returns a response, which travels back inside -> outside -> to the client.</li>
        <li>That is why we register <code>CORSMiddleware</code> <strong>last</strong>: it sits on the outside, handles browser <code>OPTIONS</code> checks first, and makes sure even error responses get CORS headers!</li>
      </ol>
    `,
    diagramId: "middleware-onion",
    subtopicsHtml: `
      <h3>Middleware vs Dependencies: Which Should I Use?</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Feature</th><th>Middleware</th><th>Dependencies (<code>Depends()</code>)</th></tr></thead>
          <tbody>
            <tr><td><strong>Runs On</strong></td><td>Every single request in the app</td><td>Only the routes/routers you attach it to</td></tr>
            <tr><td><strong>Knows Path &amp; Auth?</strong></td><td>Runs before routing &amp; Pydantic checks</td><td>Knows matched route, Path/Query params, and current user</td></tr>
            <tr><td><strong>Best For</strong></td><td>CORS, timing, Request IDs, security headers</td><td>Database sessions, login/RBAC checks, pagination</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Built-In Security Middleware</h3>
      <ul>
        <li><code>CORSMiddleware</code>: Sets allowed frontend URLs (<code>allow_origins</code>), methods, headers, and cookies/credentials.</li>
        <li><code>TrustedHostMiddleware</code>: Accepts requests only for your real domain names (like <code>api.myapp.com</code>).</li>
        <li><code>HTTPSRedirectMiddleware</code>: Automatically sends <code>http://</code> users to safe <code>https://</code>.</li>
      </ul>
    `,
    intro: "Let's create a custom middleware that adds a unique Request ID and measures time in milliseconds, then add CORSMiddleware and TrustedHostMiddleware.",
    codeExamples: [
      {
        goal: "Add request timing, X-Request-ID, security headers, and safe CORS rules.",
        label: "middleware_setup.py",
        lang: "python",
        code: `import time
import uuid
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

app = FastAPI()


@app.middleware("http")
async def timing_and_request_id(request: Request, call_next):
    # 1. Code here runs BEFORE the route handler
    req_id = request.headers.get("X-Request-ID", str(uuid.uuid4()))
    request.state.request_id = req_id
    start_time = time.perf_counter()

    # 2. Send the request forward to the route
    response = await call_next(request)

    # 3. Code here runs AFTER the route finishes
    elapsed_ms = (time.perf_counter() - start_time) * 1000
    response.headers["X-Request-ID"] = req_id
    response.headers["X-Process-Time-Ms"] = f"{elapsed_ms:.2f}"
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


# Add CORSMiddleware LAST so it wraps everything on the outside
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://mlforge.dev"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["localhost", "127.0.0.1", "api.mlforge.dev"],
)


@app.get("/ping")
async def ping(request: Request):
    return {"pong": True, "request_id": request.state.request_id}`,
        method: "GET",
        url: "http://127.0.0.1:8000/ping",
        statusCode: "200 OK (Headers include X-Request-ID & X-Process-Time-Ms)",
        output: `{
  "pong": true,
  "request_id": "7f3c91a2-..."
}`
      }
    ],
    flowSummary: "Request hits TrustedHost & CORS (outer layer) -> enters timing_and_request_id -> saves req_id & start_time -> call_next runs ping() -> adds X-Process-Time-Ms & security headers -> returns response.",
    lineByLine: [
      { code: "@app.middleware('http')", explanation: "Registers a function that wraps every HTTP request in the app." },
      { code: "request.state.request_id = req_id", explanation: "Saves the ID on request.state so any endpoint or logger can read it." },
      { code: "response = await call_next(request)", explanation: "Hands the request to the matching route and waits for its response." },
      { code: "allow_origins=[...]", explanation: "Lists the exact frontend URLs allowed to read data from this API." }
    ],
    realWorldUseCase: "Every full-stack app (React + FastAPI) needs <code>CORSMiddleware</code>, and production backends use middleware for timing metrics, correlation IDs, and security headers.",
    commonMistakes: [
      "Writing <code>allow_origins=['*']</code> together with <code>allow_credentials=True</code>. Browsers block this for security! Always list real frontend origins when using cookies or credentials.",
      "Using middleware for user login checks on specific routes—<code>Depends()</code> is much cleaner for auth."
    ],
    bestPractices: [
      "Always register <code>CORSMiddleware</code> near the bottom of your middleware setup so it sits on the outside.",
      "Load allowed CORS origins from <code>.env</code> so localhost works in dev and only your real domain works in production."
    ],
    quickRevision: [
      "Middleware runs on every request before and after your route handler.",
      "Middlewares wrap like an onion—the last one added runs first on incoming requests.",
      "Use <code>CORSMiddleware</code> so browsers allow your frontend domain to call FastAPI.",
      "Use <code>Depends()</code> for route-specific logic like auth or DB sessions; use Middleware for app-wide logic."
    ],
    relatedConcepts: [
      { id: "module-6-di", label: "Module 6: Dependency Injection" },
      { id: "module-24-logging", label: "Module 24: Logging & Request IDs" }
    ],
    interviewQuestions: [
      {
        q: "Why does allow_origins=['*'] with allow_credentials=True fail in browsers?",
        a: "Browser security rules forbid using a wildcard '*' origin when cookies or credentials are allowed, because any random website could read private user data. You must list exact allowed origins.",
        followUp: "In what order do multiple app.add_middleware() calls execute? (Last-In, First-Out: the last middleware registered runs outermost/first.)"
      }
    ],
    exercises: [
      {
        id: "ex-m10-1",
        difficulty: "Easy",
        title: "Enable CORS for Vite Frontend",
        prompt: "Configure CORSMiddleware to allow http://localhost:5173 with credentials enabled, and add a custom X-Process-Time-Ms header middleware.",
        hint: "Pass allow_origins=['http://localhost:5173'] and allow_credentials=True."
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
    summary: "Learn how to return clear, consistent error messages using HTTPException, custom Python exceptions, global exception handlers, and how to hide sensitive error details in production.",
    checklist: [
      "Raise HTTPException with clear status codes and messages",
      "Create custom domain exceptions and global @app.exception_handler functions",
      "Customize 422 validation errors and handle database IntegrityError safely",
      "Never leak database SQL details or Python tracebacks to users in production"
    ],
    whatIsIt: `
      <p><strong>Error Handling</strong> is how your API responds politely and clearly when something goes wrong—like a missing ID, invalid input, duplicate email, or unexpected server crash.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Same Format Everywhere:</strong> Frontend apps love when every error follows one predictable JSON structure (like <code>{"error": {"code": "...", "message": "..."}}</code>).</li>
        <li><strong>Cleaner Business Code:</strong> Your service functions can raise plain Python errors like <code>ItemNotFoundError</code> instead of mixing HTTP status codes everywhere.</li>
        <li><strong>Security:</strong> Raw Python tracebacks can show file paths, table names, or secrets to hackers. Global error handlers log the real problem privately and send a safe message to the user.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Restaurant Manager Example:</strong><br>
        If a kitchen machine breaks, the chef doesn't run out and hand the customer greasy repair schematics and wiring errors. The manager (<strong>Global Exception Handler</strong>) writes down the technical problem in the staff logbook for engineers and politely tells the customer: "Sorry, something went wrong on our end—here is your reference number."
      </div>
    `,
    howItWorks: `
      <p>You have two main tools in FastAPI:</p>
      <ol>
        <li><strong><code>HTTPException</code>:</strong> Raise it right inside a route when a known HTTP problem happens (like <code>raise HTTPException(status_code=404, detail="User not found")</code>).</li>
        <li><strong><code>@app.exception_handler(MyError)</code>:</strong> Register one global function that catches a specific Python exception anywhere in your app and converts it into a clean <code>JSONResponse</code>. You can even override FastAPI's built-in <code>RequestValidationError</code> (422) or catch unexpected <code>Exception</code> (500) errors here!</li>
      </ol>
    `,
    intro: "Let's create a custom ItemNotFoundError, customize 422 validation errors, catch SQLAlchemy duplicate errors (409), and catch unexpected crashes (500) safely.",
    codeExamples: [
      {
        goal: "Handle custom domain errors, 422 validation errors, database conflicts, and 500 crashes in one consistent JSON shape.",
        label: "core/exceptions.py",
        lang: "python",
        code: `import logging
from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy.exc import IntegrityError

logger = logging.getLogger("app.errors")
app = FastAPI()


# 1. Custom Python exception (no HTTP code inside business logic)
class ItemNotFoundError(Exception):
    def __init__(self, item_name: str, item_id: int):
        self.item_name = item_name
        self.item_id = item_id


# 2. Catch ItemNotFoundError globally -> return 404 JSON
@app.exception_handler(ItemNotFoundError)
async def not_found_handler(request: Request, exc: ItemNotFoundError):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={"error": {"code": "NOT_FOUND", "message": f"{exc.item_name} #{exc.item_id} was not found"}},
    )


# 3. Clean up FastAPI's 422 validation errors
@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    details = [{"field": ".".join(map(str, e["loc"])), "message": e["msg"]} for e in exc.errors()]
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        content={"error": {"code": "VALIDATION_ERROR", "details": details}},
    )


# 4. Catch database unique/foreign-key errors -> return 409 without leaking SQL
@app.exception_handler(IntegrityError)
async def db_error_handler(request: Request, exc: IntegrityError):
    logger.warning("Database conflict: %s", exc.orig)
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content={"error": {"code": "CONFLICT", "message": "This record already exists or breaks a link"}},
    )


# 5. Safety net for unexpected crashes -> log internally, hide details from client
@app.exception_handler(Exception)
async def crash_handler(request: Request, exc: Exception):
    logger.exception("Crash on %s", request.url.path)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"error": {"code": "SERVER_ERROR", "message": "Something went wrong. Please try again."}},
    )


@app.get("/orders/{order_id}")
async def get_order(order_id: int):
    if order_id == 999:
        raise ItemNotFoundError("Order", order_id)
    return {"order_id": order_id}`,
        method: "GET",
        url: "http://127.0.0.1:8000/orders/999",
        statusCode: "404 Not Found",
        output: `{
  "error": {
    "code": "NOT_FOUND",
    "message": "Order #999 was not found"
  }
}`
      }
    ],
    flowSummary: "get_order(999) raises ItemNotFoundError -> Starlette sees a registered @app.exception_handler(ItemNotFoundError) -> calls not_found_handler -> sends clean 404 JSON back to client.",
    lineByLine: [
      { code: "class ItemNotFoundError(Exception):", explanation: "Simple Python exception class so service functions stay clean." },
      { code: "@app.exception_handler(ItemNotFoundError)", explanation: "Catches that error anywhere in the app and turns it into HTTP 404." },
      { code: "RequestValidationError", explanation: "Lets you customize how Pydantic 422 errors look to your frontend." },
      { code: "logger.exception(...)", explanation: "Saves the full error traceback into your server logs without showing it to users." }
    ],
    realWorldUseCase: "Production teams standardize all error JSON responses using global exception handlers so frontend error popups always know how to read <code>error.message</code>.",
    commonMistakes: [
      "Sending <code>str(exc)</code> inside a 500 or database error response—<code>str(exc)</code> often reveals your SQL queries and table names!",
      "Catching an error and returning <code>200 OK</code> with <code>{'error': '...'}</code>. Always use proper 4xx or 5xx status codes."
    ],
    bestPractices: [
      "Keep <code>debug=False</code> when running in production so FastAPI never shows raw tracebacks.",
      "Always log unexpected 500 errors with <code>logger.exception(...)</code>."
    ],
    quickRevision: [
      "Use <code>HTTPException</code> for simple HTTP errors directly in routes.",
      "Use custom Python exceptions + <code>@app.exception_handler</code> for clean, consistent error JSON.",
      "Always catch <code>IntegrityError</code> and unexpected <code>Exception</code> safely.",
      "Log full error details privately on the server; send friendly short messages to the user."
    ],
    relatedConcepts: [
      { id: "module-10-middleware", label: "Module 10: Middleware & Request IDs" },
      { id: "module-24-logging", label: "Module 24: Structured Error Logging" }
    ],
    interviewQuestions: [
      {
        q: "How do you customize FastAPI's 422 validation error format?",
        a: "Add an @app.exception_handler(RequestValidationError) function that formats exc.errors() into your preferred JSON structure and returns a JSONResponse with status 422.",
        followUp: "Why should you never return str(exc) in a 500 error? (Because it can expose internal file paths, SQL queries, or secrets to attackers.)"
      }
    ],
    exercises: [
      {
        id: "ex-m11-1",
        difficulty: "Medium",
        title: "Rate Limit Custom Exception",
        prompt: "Create QuotaExceededError(retry_seconds: int) and an exception handler returning status 429 with a Retry-After header.",
        hint: "Return JSONResponse(status_code=429, headers={'Retry-After': str(exc.retry_seconds)}, content={...})."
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
    summary: "Learn how to accept single or multiple file uploads safely using UploadFile, check file types and sizes in chunks, download files with FileResponse, and store files on AWS S3 using Presigned URLs.",
    checklist: [
      "Know why UploadFile is safer than File() bytes for large files",
      "Check allowed file types and maximum file size while reading in chunks",
      "Avoid filename hacking (path traversal) using UUID filenames",
      "Serve files with FileResponse / StaticFiles and upload to AWS S3 with presigned URLs"
    ],
    whatIsIt: `
      <p><strong>File Handling</strong> in FastAPI lets users upload images, PDFs, or CSVs to your server using <code>UploadFile</code> and download them back using <code>FileResponse</code> or cloud links.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Saves Server Memory:</strong> If 50 users upload 50 MB videos at the same time using <code>file: bytes = File()</code>, your server runs out of RAM and crashes. <code>UploadFile</code> streams files safely using temporary disk space when needed.</li>
        <li><strong>Cloud Scaling (AWS S3):</strong> Saving files on your local container hard drive fails when you deploy updates or run 3 servers. Storing files in <strong>AWS S3</strong> keeps them safe forever.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Hotel Baggage Check Example:</strong><br>
        When a guest checks in a bag (<code>UploadFile</code>):<br>
        1. You check what's allowed and weigh it (<strong>File type &amp; size check</strong>).<br>
        2. You never let the guest label their own tag <code>../../secret_room</code>! Instead, you print a brand-new random ticket number (<strong>UUID filename</strong>).<br>
        3. For big hotels, you store bags in a central vault (<strong>AWS S3</strong>) and give the guest a temporary 5-minute pickup pass (<strong>Presigned URL</strong>)!
      </div>
    `,
    howItWorks: `
      <p>When a user uploads a file (using HTML <code>multipart/form-data</code>—make sure <code>python-multipart</code> is installed):</p>
      <ol>
        <li>FastAPI gives you an <code>UploadFile</code> object with <code>file.filename</code>, <code>file.content_type</code>, and <code>await file.read(chunk_size)</code>.</li>
        <li>Check that <code>content_type</code> is allowed (e.g., PNG, JPEG, PDF).</li>
        <li>Read the file in small chunks (like 1 MB at a time), counting total bytes so you stop immediately if the file is too big.</li>
        <li>Save using a new random <code>uuid4()</code> filename (or upload straight to AWS S3 via <code>boto3</code>).</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3><code>File()</code> (bytes) vs <code>UploadFile</code> vs AWS S3 Presigned URL</h3>
      <ul>
        <li><strong><code>file: bytes = File()</code>:</strong> Loads the whole file into RAM immediately. Only okay for tiny files (&lt; 1 MB).</li>
        <li><strong><code>file: UploadFile</code>:</strong> Streams smoothly, handles big files without crashing RAM, and gives filename/type info.</li>
        <li><strong>AWS S3 Presigned URLs:</strong> Your FastAPI server asks S3 for a temporary signed download/upload link valid for 5 minutes. The user downloads straight from S3, keeping your FastAPI server super fast!</li>
      </ul>
    `,
    intro: "Let's write a safe upload route checking file type and size in 1 MB chunks, a safe download route, and an S3 presigned URL route.",
    codeExamples: [
      {
        goal: "Safely upload files up to 5 MB with UUID names, download them, or generate an AWS S3 temporary link.",
        label: "routers/files.py",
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
MAX_BYTES = 5 * 1024 * 1024  # 5 MB


@router.post("/upload")
async def upload_file(file: UploadFile):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail="Only PNG, JPEG, or PDF allowed")

    ext = Path(file.filename or "").suffix.lower()
    safe_name = f"{uuid.uuid4().hex}{ext}"  # Safe random filename
    dest = UPLOAD_DIR / safe_name

    total_size = 0
    with dest.open("wb") as buffer:
        while chunk := await file.read(1024 * 1024):  # Read 1 MB at a time
            total_size += len(chunk)
            if total_size > MAX_BYTES:
                dest.unlink(missing_ok=True)  # Delete partial file
                raise HTTPException(status_code=413, detail="File is bigger than 5 MB")
            buffer.write(chunk)

    return {"saved_as": safe_name, "size_bytes": total_size}


@router.get("/download/{filename}")
async def download_file(filename: str):
    # Path(filename).name strips any "../" folder tricks
    safe_path = (UPLOAD_DIR / Path(filename).name).resolve()
    if not safe_path.is_file():
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(path=safe_path, filename=safe_path.name)


@router.get("/s3-link/{object_key}")
def get_s3_download_link(object_key: str):
    s3 = boto3.client("s3", region_name="us-east-1")
    url = s3.generate_presigned_url(
        "get_object",
        Params={"Bucket": "my-app-bucket", "Key": object_key},
        ExpiresIn=300,  # Link works for 5 minutes (300 seconds)
    )
    return {"download_url": url}`,
        method: "POST",
        url: "http://127.0.0.1:8000/files/upload (multipart/form-data)",
        statusCode: "200 OK",
        output: `{
  "saved_as": "8e12a9c4b0d14f23a9e8b71234abcd56.pdf",
  "size_bytes": 184320
}`
      }
    ],
    flowSummary: "User uploads file -> FastAPI creates UploadFile -> checks content_type -> reads 1 MB chunks checking MAX_BYTES -> writes to UUID filename -> returns saved filename.",
    lineByLine: [
      { code: "while chunk := await file.read(1024 * 1024):", explanation: "Reads 1 MB at a time so huge files cannot crash server memory." },
      { code: "safe_name = f'{uuid.uuid4().hex}{ext}'", explanation: "Gives every file a unique safe name so two users uploading 'resume.pdf' don't overwrite each other." },
      { code: "Path(filename).name", explanation: "Removes any directory paths (like ../../) so users can only download inside uploads/." },
      { code: "generate_presigned_url(..., ExpiresIn=300)", explanation: "Creates a temporary S3 download link that expires in 5 minutes." }
    ],
    realWorldUseCase: "Profile photo uploads, PDF resume uploaders, CSV dataset imports, and private document sharing using AWS S3.",
    commonMistakes: [
      "Saving files with the user's original <code>file.filename</code>—an attacker can send <code>../../main.py</code> and overwrite your app code!",
      "Forgetting to install <code>python-multipart</code> (included in <code>fastapi[standard]</code>)."
    ],
    bestPractices: [
      "Always enforce a file size limit and rename saved files with UUIDs.",
      "In cloud production, store files in AWS S3 / Cloudflare R2 instead of local container folders."
    ],
    quickRevision: [
      "Use <code>UploadFile</code> instead of <code>bytes = File()</code> to protect RAM.",
      "Always check file type and count bytes in chunks against a max size.",
      "Always rename uploaded files with UUIDs to prevent path traversal attacks.",
      "Use AWS S3 Presigned URLs for scalable cloud downloads."
    ],
    relatedConcepts: [
      { id: "module-13-background", label: "Module 13: Processing Uploaded Files in Background" },
      { id: "module-19-security", label: "Module 19: File Security Best Practices" }
    ],
    interviewQuestions: [
      {
        q: "Why is UploadFile better than file: bytes = File()?",
        a: "bytes = File() loads the entire file into RAM at once, which can crash your server if large files are uploaded. UploadFile buffers small files in RAM and automatically spills large files to a temporary disk file, letting you read in chunks.",
        followUp: "Why are S3 presigned URLs useful? (They let clients upload or download directly from S3 for a few minutes without slowing down your FastAPI server.)"
      }
    ],
    exercises: [
      {
        id: "ex-m12-1",
        difficulty: "Medium",
        title: "Multiple Image Upload",
        prompt: "Build POST /photos accepting files: list[UploadFile]. Reject if more than 5 files are uploaded or if any file is not PNG/JPEG.",
        hint: "Check len(files) > 5 first, then loop over each UploadFile."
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
    summary: "Reply to users immediately while sending emails or running heavy jobs later using FastAPI BackgroundTasks, Celery + Redis queues, retries, and scheduled tasks.",
    checklist: [
      "Use BackgroundTasks for quick work right after sending an API response",
      "Know why BackgroundTasks is NOT enough for long or critical jobs",
      "Understand how Celery + Redis worker queues handle retries and heavy jobs",
      "Schedule recurring tasks with Celery Beat or APScheduler"
    ],
    whatIsIt: `
      <p><strong>Background Tasks</strong> let your API send a fast response to the user right away while finishing extra work (like sending a welcome email or processing a PDF) in the background.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Fast User Experience:</strong> If sending an email takes 3 seconds, the user shouldn't stare at a loading spinner for 3 seconds during signup. Return <code>201 Created</code> in 30 ms and send the email afterward!</li>
        <li><strong>Crash Safety with Celery:</strong> For big jobs (like resizing videos or training ML models), <strong>Celery + Redis</strong> saves the job in a queue so even if your web server restarts, a separate worker finishes and retries the job safely.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Coffee Shop &amp; Laundry Shop Example:</strong><br>
        • <strong>FastAPI BackgroundTasks</strong> is like asking the cashier to wipe a table right after handing you your coffee receipt. It is quick, runs in the same shop, and if the cashier goes home (server restarts), the reminder is forgotten.<br>
        • <strong>Celery + Redis</strong> is like dropping clothes at a dry cleaner. You get a ticket number immediately (<code>202 Accepted</code>), your ticket goes onto a board (<strong>Redis</strong>), and a separate back-room team (<strong>Celery Workers</strong>) washes, dries, and retries stubborn stains even if the front desk closes!
      </div>
    `,
    howItWorks: `
      <p><strong>1. FastAPI <code>BackgroundTasks</code>:</strong> You add <code>background_tasks: BackgroundTasks</code> to your route, call <code>background_tasks.add_task(send_email, user_email)</code>, and return your JSON. FastAPI sends the response first, then runs <code>send_email</code> right after.</p>
      <p><strong>2. Celery + Redis:</strong> Your FastAPI endpoint calls <code>my_task.delay(job_id)</code>, which puts a small JSON message into <strong>Redis</strong> (a fast message broker). Separate Python worker processes running Celery pick up the message, run the heavy job, and automatically retry if it fails.</p>
      <p><strong>3. Scheduled Jobs:</strong> Use <strong>APScheduler</strong> (for small single-server apps) or <strong>Celery Beat</strong> (for multi-server production) to run tasks every midnight or every 5 minutes.</p>
    `,
    diagramId: "background-tasks",
    subtopicsHtml: `
      <h3>BackgroundTasks vs Celery: When to Use Which?</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Feature</th><th>FastAPI BackgroundTasks</th><th>Celery + Redis</th></tr></thead>
          <tbody>
            <tr><td><strong>Job Speed</strong></td><td>Very short (under 1–2 seconds)</td><td>Long or heavy (seconds to hours)</td></tr>
            <tr><td><strong>If Server Restarts</strong></td><td>Task is lost forever</td><td>Saved in Redis; worker picks it up again</td></tr>
            <tr><td><strong>Automatic Retries</strong></td><td>No</td><td>Yes (built-in retry &amp; delay)</td></tr>
            <tr><td><strong>Setup Complexity</strong></td><td>Zero extra setup (built into FastAPI)</td><td>Needs Redis + separate Celery worker process</td></tr>
            <tr><td><strong>Examples</strong></td><td>Welcome emails, simple log writes</td><td>PDF/video processing, bulk emails, AI jobs</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "First, let's see a simple BackgroundTasks signup route. Second, let's see a production Celery task with automatic retries.",
    codeExamples: [
      {
        goal: "Send a welcome email after returning an instant response with BackgroundTasks, and define a retryable Celery task.",
        label: "tasks_demo.py — BackgroundTasks & Celery",
        lang: "python",
        code: `# --- Part 1: FastAPI Built-in BackgroundTasks ---
from fastapi import BackgroundTasks, FastAPI

app = FastAPI()


def send_welcome_email(email: str):
    # Runs right AFTER the HTTP response goes to the client
    print(f"Sending welcome email to {email}...")


@app.post("/signup", status_code=202)
async def signup(email: str, background_tasks: BackgroundTasks):
    background_tasks.add_task(send_welcome_email, email)
    return {"message": "Account created! Email will arrive shortly."}


# --- Part 2: Celery Worker (worker.py) ---
from celery import Celery

celery_app = Celery(
    "mlforge_worker",
    broker="redis://localhost:6379/0",
    backend="redis://localhost:6379/1",
)


@celery_app.task(bind=True, max_retries=3)
def generate_monthly_report(self, user_id: int):
    try:
        return {"user_id": user_id, "status": "done"}
    except Exception as exc:
        # Wait 2s, then 4s, then 8s before retrying
        raise self.retry(exc=exc, countdown=2 ** (self.request.retries + 1))

# Run Celery worker in terminal:
# celery -A worker.celery_app worker --loglevel=info`,
        method: "POST",
        url: "http://127.0.0.1:8000/signup?email=alex@mlforge.dev",
        statusCode: "202 Accepted",
        output: `{
  "message": "Account created! Email will arrive shortly."
}`
      }
    ],
    flowSummary: "POST /signup runs -> adds send_welcome_email to BackgroundTasks -> immediately returns 202 JSON to the browser -> FastAPI runs send_welcome_email in the background.",
    lineByLine: [
      { code: "background_tasks: BackgroundTasks", explanation: "FastAPI automatically gives your route a task queue for this request." },
      { code: "background_tasks.add_task(fn, email)", explanation: "Queues fn(email) to run after the HTTP response is sent." },
      { code: "@celery_app.task(bind=True, max_retries=3)", explanation: "Registers a durable Celery background job that retries up to 3 times if it fails." }
    ],
    realWorldUseCase: "Signup emails, sending push notifications, generating big PDF invoices, resizing uploaded images, and running slow AI document analysis.",
    commonMistakes: [
      "Passing a route's <code>db: Session</code> into a background task! The route's <code>yield</code> dependency closes that session when the response finishes. Always open a brand-new DB session inside the background function.",
      "Running 5-minute CPU jobs inside <code>BackgroundTasks</code>—this slows down your web server."
    ],
    bestPractices: [
      "Pass simple IDs (like <code>user_id: int</code>) to background tasks, and fetch fresh data inside the task.",
      "Use Celery + Redis (and monitor with Flower) whenever losing a job on server restart is unacceptable."
    ],
    quickRevision: [
      "Use <code>BackgroundTasks</code> for fast, tiny jobs (emails, logs) that take &lt; 1 second.",
      "Use <strong>Celery + Redis</strong> for heavy, slow, or critical jobs needing retries.",
      "Never reuse a request's closed DB session inside a background task.",
      "Use <strong>APScheduler</strong> or <strong>Celery Beat</strong> for repeating cron schedules."
    ],
    relatedConcepts: [
      { id: "module-12-files", label: "Module 12: File Uploads" },
      { id: "module-23-deployment", label: "Module 23: Running Redis in Docker" }
    ],
    interviewQuestions: [
      {
        q: "When should you choose Celery over FastAPI's built-in BackgroundTasks?",
        a: "Choose BackgroundTasks for quick 1-second tasks like sending an email. Choose Celery + Redis for slow/CPU-heavy work, when you need automatic retries on failure, or when jobs must survive server restarts.",
        followUp: "Why shouldn't you pass a request's SQLAlchemy Session into BackgroundTasks? (Because get_db() closes the session when the request finishes; the task should create its own session.)"
      }
    ],
    exercises: [
      {
        id: "ex-m13-1",
        difficulty: "Medium",
        title: "Background Audit Logger",
        prompt: "Create POST /orders that immediately returns {'order_id': 101, 'status': 'placed'} and uses BackgroundTasks to log 'Order 101 placed' to a file.",
        hint: "Write def log_order(order_id: int): ... and call background_tasks.add_task(log_order, 101)."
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
    summary: "Understand how FastAPI actually runs async def vs def endpoints, how the Event Loop and Thread Pool work, how to run parallel API calls with asyncio.gather + httpx, and how to avoid freezing your server.",
    checklist: [
      "Know how FastAPI runs async def (Event Loop) vs regular def (Thread Pool)",
      "Spot blocking code that freezes the Event Loop",
      "Run multiple external API or DB calls in parallel with asyncio.gather and httpx",
      "Choose async def vs def confidently for every endpoint"
    ],
    whatIsIt: `
      <p>Since you already know Python <code>async</code>/<code>await</code>, this module explains how <strong>FastAPI itself</strong> runs your functions. FastAPI runs <code>async def</code> routes directly on one fast <strong>Event Loop</strong>, while normal <code>def</code> routes run in a <strong>Thread Pool</strong>.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Handle Thousands of Users:</strong> When an <code>async def</code> route hits <code>await</code> (waiting on a database or external API), the Event Loop switches to serve other users instead of sitting idle.</li>
        <li><strong>Avoid Accidental Server Freezes:</strong> Knowing when to use <code>def</code> vs <code>async def</code> stops one slow library from freezing your whole website!</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Air Traffic Controller Example:</strong><br>
        • The <strong>Event Loop</strong> is ONE super-fast air traffic controller directing 100 planes (<code>async def</code> routes). Because each command takes a microsecond, one controller handles everyone easily.<br>
        • If that controller walks outside to refuel a plane by hand (<strong>blocking code like <code>requests.get()</code> or <code>time.sleep()</code> inside <code>async def</code></strong>), ALL 100 planes get stuck circling in the sky!<br>
        • Putting blocking work in a normal <code>def</code> function hands refueling to a 40-person ground crew (<strong>Thread Pool</strong>) so the controller never stops directing traffic!
      </div>
    `,
    howItWorks: `
      <p>Here is FastAPI's simple rule behind the scenes:</p>
      <ol>
        <li>If your route is <strong><code>async def</code></strong>: FastAPI runs it directly on the single-threaded <code>asyncio</code> Event Loop. Only use <code>await</code> with async-ready libraries (<code>httpx</code>, <code>asyncpg</code>, <code>redis.asyncio</code>, <code>motor</code>).</li>
        <li>If your route is normal <strong><code>def</code></strong>: FastAPI automatically runs it inside an AnyIO worker thread pool (around 40 threads by default), so normal blocking libraries (<code>requests</code>, <code>psycopg2</code>, <code>pymongo</code>, Scikit-learn <code>model.predict</code>) do not block other requests!</li>
        <li>If you have an <code>async def</code> route and need to call 2 external APIs, calling them one after another wastes time. Using <code>await asyncio.gather(call1, call2)</code> runs both at the same time!</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Quick Rule: <code>async def</code> vs <code>def</code> in FastAPI</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>What Your Code Uses</th><th>Write Route As</th><th>Why?</th></tr></thead>
          <tbody>
            <tr><td><code>await httpx</code>, <code>await asyncpg</code>, <code>await redis</code></td><td><code>async def</code></td><td>True async speed on the Event Loop</td></tr>
            <tr><td><code>requests</code>, <code>psycopg2</code>, <code>time.sleep</code></td><td><code>def</code> (normal)</td><td>FastAPI runs it safely in the Thread Pool without blocking</td></tr>
            <tr><td>Heavy CPU math / ML <code>predict()</code></td><td><code>def</code></td><td>Keeps the Event Loop free so <code>/health</code> stays fast</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Let's build an endpoint that calls two slow external APIs at the exact same time using httpx.AsyncClient and asyncio.gather.",
    codeExamples: [
      {
        goal: "Fetch two external endpoints at the same time so total wait time is max(t1, t2) instead of t1 + t2.",
        label: "routers/concurrent_io.py",
        lang: "python",
        code: `import asyncio
import httpx
from fastapi import FastAPI

app = FastAPI()


async def get_json(client: httpx.AsyncClient, url: str) -> dict:
    response = await client.get(url, timeout=5.0)
    response.raise_for_status()
    return response.json()


@app.get("/dashboard-data")
async def load_dashboard():
    async with httpx.AsyncClient() as client:
        # Start both requests at the same time!
        weather_job = get_json(client, "https://api.example.com/weather")
        news_job = get_json(client, "https://api.example.com/news")

        weather, news = await asyncio.gather(weather_job, news_job)

    return {"weather": weather, "news": news}`,
        method: "GET",
        url: "http://127.0.0.1:8000/dashboard-data",
        statusCode: "200 OK",
        output: `{
  "weather": {"temp_c": 24},
  "news": [{"title": "FastAPI Released"}]
}`
      }
    ],
    flowSummary: "load_dashboard() starts both weather_job and news_job -> asyncio.gather pauses load_dashboard on the Event Loop -> both HTTP requests wait in parallel -> as soon as both finish, FastAPI returns combined JSON.",
    lineByLine: [
      { code: "async with httpx.AsyncClient() as client:", explanation: "Creates an async HTTP client that works with await (unlike blocking requests)." },
      { code: "await asyncio.gather(weather_job, news_job)", explanation: "Runs both async tasks concurrently and returns both answers together." }
    ],
    realWorldUseCase: "API gateways, user profile pages pulling data from 3 microservices at once, and AI pipelines fetching vector search + user history in parallel.",
    commonMistakes: [
      "Calling <code>requests.get()</code> or <code>time.sleep()</code> inside <code>async def</code>—this secretly stalls every other user!",
      "Awaiting two independent calls one by one (<code>a = await f1(); b = await f2()</code>) when <code>asyncio.gather(f1(), f2())</code> makes it twice as fast."
    ],
    bestPractices: [
      "If a library has no <code>await</code> version and you are inside an <code>async def</code> function, run it safely via <code>await asyncio.to_thread(sync_fn, arg)</code>.",
      "Share one <code>httpx.AsyncClient</code> across the app using <code>lifespan</code> instead of opening a new one on every request."
    ],
    quickRevision: [
      "<code>async def</code> runs on the single Event Loop—never put blocking code inside it.",
      "Normal <code>def</code> runs in FastAPI's Thread Pool—safe for blocking sync libraries.",
      "Use <code>httpx.AsyncClient</code> instead of <code>requests</code> inside async endpoints.",
      "Use <code>await asyncio.gather(...)</code> to run independent async calls in parallel."
    ],
    relatedConcepts: [
      { id: "module-15-external-apis", label: "Module 15: Calling External APIs" },
      { id: "module-20-performance", label: "Module 20: Speed & Performance" }
    ],
    interviewQuestions: [
      {
        q: "What happens if you put time.sleep(5) inside an async def endpoint vs a regular def endpoint in FastAPI?",
        a: "Inside async def, time.sleep(5) freezes the entire Event Loop for 5 seconds, blocking every user on that server worker. Inside a regular def endpoint, FastAPI runs it in a Thread Pool thread so other users stay unaffected.",
        followUp: "How can you run a blocking sync function safely from inside an async def function? (Use await asyncio.to_thread(my_blocking_func).)"
      }
    ],
    exercises: [
      {
        id: "ex-m14-1",
        difficulty: "Medium",
        title: "Parallel GitHub Fetcher",
        prompt: "Write an async endpoint GET /profile/{username} that uses httpx.AsyncClient and asyncio.gather to fetch user info and user repos at the same time.",
        hint: "Pass return_exceptions=True to asyncio.gather if one call failing shouldn't break the whole response."
      }
    ]
  }
];
