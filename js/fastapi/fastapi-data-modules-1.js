/**
 * MLForge FastAPI Curriculum — Modules 1 to 7 (Rewritten in Simple English)
 * Covers: Intro & ASGI, Setup & Project Structure, Routing & HTTP Methods,
 * Request Body & Pydantic v2, Response Handling, Dependency Injection, and Databases.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.modulesPart1 = [
  // =========================================================================
  // MODULE 1: INTRODUCTION TO FASTAPI
  // =========================================================================
  {
    id: "module-1-intro",
    moduleNumber: 1,
    title: "Introduction to FastAPI",
    phase: "Beginner",
    readTime: "18 min",
    summary: "Learn what FastAPI is, why developers love it over Flask and Django, how ASGI, Uvicorn, Starlette, and Pydantic work together, and when to use sync or async APIs.",
    checklist: [
      "Understand what FastAPI is and what problems it solves",
      "Compare FastAPI with Flask, Django, DRF, and Node.js Express",
      "Understand ASGI vs WSGI, Uvicorn, Starlette, and Pydantic",
      "Know how a request goes in and a response comes out (sync vs async)"
    ],
    whatIsIt: `
      <p><strong>FastAPI</strong> is a modern Python tool (framework) for building web APIs. An <strong>API</strong> (Application Programming Interface) is a bridge that lets a mobile app, website, or another program talk to your Python backend over the internet.</p>
      <p>FastAPI uses normal Python type hints (like <code>age: int</code> or <code>name: str</code>) to check data, run your code very fast, and build interactive API test pages automatically.</p>
    `,
    whyUseIt: `
      <p>Before FastAPI, Python developers had to do a lot of extra manual work when building APIs:</p>
      <ul>
        <li><strong>Old Problem 1 — Manual Data Checking:</strong> In older tools like Flask, you had to write many <code>if</code> checks to make sure the user sent a number instead of text. FastAPI checks this automatically using your Python type hints.</li>
        <li><strong>Old Problem 2 — Writing Documentation by Hand:</strong> Developers used to write separate documentation files explaining how to call their API. Those files often got outdated. FastAPI creates a live interactive test page at <code>/docs</code> for you automatically.</li>
        <li><strong>Old Problem 3 — Slow Waiting (Blocking):</strong> Older frameworks often waited idly when talking to a database. FastAPI supports modern async Python so it can handle many users at the same time.</li>
        <li><strong>Editor Help:</strong> Because FastAPI uses Python type hints, VS Code or PyCharm gives you autocomplete and catches typos early.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Restaurant Waiter Example (WSGI vs ASGI):</strong><br>
        Imagine a restaurant with only one waiter.<br><br>
        In <strong>WSGI</strong> (older tools like Flask and standard Django), the waiter takes Table 1's food order, walks to the kitchen, and stands completely still doing nothing until the chef finishes cooking. Only after serving Table 1 can the waiter walk to Table 2.<br><br>
        In <strong>ASGI</strong> (FastAPI + Uvicorn), the waiter drops Table 1's order at the kitchen, immediately walks to Table 2 and Table 3 to take their orders, and serves each table as soon as its food is ready. Nobody waits for no reason!
      </div>
    `,
    howItWorks: `
      <p>FastAPI is actually built by combining two strong Python tools, plus a server to run them:</p>
      <ul>
        <li><strong>1. Uvicorn (The Server):</strong> Uvicorn is an <strong>ASGI server</strong>. It listens on a network port (like port 8000), receives incoming web requests, and passes them to FastAPI. (<strong>ASGI</strong> means <em>Asynchronous Server Gateway Interface</em>—a modern rulebook that lets Python handle many waiting tasks at once, plus live chat WebSockets. The older rulebook is called <strong>WSGI</strong>, which handles one task at a time per worker.)</li>
        <li><strong>2. Starlette (The Web Engine):</strong> Starlette handles URL routing (matching <code>/users</code> to your function), cookies, headers, middleware, and WebSockets. FastAPI is built directly on top of Starlette.</li>
        <li><strong>3. Pydantic (The Data Checker):</strong> Pydantic checks incoming JSON data against your Python rules. In Pydantic v2, the checking engine is written in Rust, which makes it super fast.</li>
      </ul>
      <p><strong>How Request-Response Works:</strong> Your browser or app sends an HTTP request -> Uvicorn receives it -> FastAPI checks the URL and checks the input data with Pydantic -> your Python function runs -> FastAPI turns your Python dictionary into JSON and sends back an HTTP response.</p>
    `,
    diagramId: "request-lifecycle",
    subtopicsHtml: `
      <h3>Simple Comparison: FastAPI vs Other Frameworks</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>FastAPI</th>
              <th>Flask</th>
              <th>Django &amp; DRF</th>
              <th>Node.js Express</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Style &amp; Speed</strong></td>
              <td>Modern, very fast (ASGI)</td>
              <td>Simple, older sync style (WSGI)</td>
              <td>Big all-in-one tool (mostly WSGI)</td>
              <td>Fast JavaScript async server</td>
            </tr>
            <tr>
              <td><strong>Data Checking</strong></td>
              <td>Built-in (Pydantic)</td>
              <td>You write checks yourself</td>
              <td>Uses DRF Serializers</td>
              <td>Needs extra libraries</td>
            </tr>
            <tr>
              <td><strong>Auto Docs (/docs)</strong></td>
              <td>Built-in automatically</td>
              <td>Needs extra plugins</td>
              <td>Needs extra setup</td>
              <td>Must write docs manually</td>
            </tr>
            <tr>
              <td><strong>Database &amp; Admin</strong></td>
              <td>You pick your own (like SQLAlchemy)</td>
              <td>You pick your own</td>
              <td>Built-in ORM &amp; Admin Panel</td>
              <td>You pick your own</td>
            </tr>
            <tr>
              <td><strong>Best Used For</strong></td>
              <td>REST APIs, Microservices, AI/ML APIs</td>
              <td>Small quick web apps</td>
              <td>Full websites needing Admin UI</td>
              <td>Teams using JavaScript everywhere</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Synchronous (<code>def</code>) vs Asynchronous (<code>async def</code>)</h3>
      <p>In FastAPI, you can write endpoints using either <code>def</code> or <code>async def</code>:</p>
      <ul>
        <li>Use <strong><code>async def</code></strong> when your function uses <code>await</code> to talk to async tools (like an async database or async web client).</li>
        <li>Use normal <strong><code>def</code></strong> when your function calls normal blocking Python libraries (like standard SQLite, <code>requests</code>, or heavy ML math). FastAPI automatically runs normal <code>def</code> functions in a background worker thread so other users are not blocked!</li>
      </ul>
    `,
    intro: "Let's build our very first tiny FastAPI program with two simple endpoints: one async endpoint and one sync health check.",
    codeExamples: [
      {
        goal: "Create a minimal FastAPI app with a welcome endpoint and a health check endpoint.",
        label: "main.py — Your First FastAPI App",
        lang: "python",
        code: `from fastapi import FastAPI

# Create the main FastAPI app object
app = FastAPI(title="My First FastAPI App", version="1.0.0")


# An async endpoint for the home URL "/"
@app.get("/")
async def home() -> dict[str, str]:
    return {"message": "Hello! FastAPI is running."}


# A normal sync endpoint for checking if the server is alive
@app.get("/health")
def check_health() -> dict[str, str]:
    return {"status": "ok"}`,
        method: "GET",
        url: "http://127.0.0.1:8000/",
        statusCode: "200 OK",
        output: `{
  "message": "Hello! FastAPI is running."
}`
      }
    ],
    flowSummary: "Client sends GET / -> Uvicorn receives the request -> FastAPI sees @app.get('/') matches the URL -> FastAPI calls home() -> home() returns a Python dict -> FastAPI converts it to JSON and sends HTTP 200 OK back to the client.",
    lineByLine: [
      { code: "from fastapi import FastAPI", explanation: "Imports the FastAPI class so we can create our web application." },
      { code: "app = FastAPI(title=..., version=...)", explanation: "Creates the main app object. The title and version appear at the top of your automatic /docs page." },
      { code: '@app.get("/")', explanation: "Tells FastAPI: when someone sends an HTTP GET request to '/', run the function below." },
      { code: "async def home() -> dict[str, str]:", explanation: "Defines an async function that returns a dictionary with string keys and string values." },
      { code: "def check_health() -> dict[str, str]:", explanation: "A normal Python function. FastAPI runs it safely in a worker thread." }
    ],
    realWorldUseCase: "Use FastAPI whenever you are building REST APIs for web or mobile apps, microservices, real-time chat backends, or serving Machine Learning / AI models. If you want a complete website with a built-in admin dashboard out of the box, Django is often easier.",
    commonMistakes: [
      "Using blocking commands like <code>time.sleep(5)</code> or <code>requests.get()</code> inside an <code>async def</code> function. This freezes the whole server for all users until the 5 seconds finish.",
      "Thinking FastAPI comes with a built-in database like Django. FastAPI lets you choose any database tool you like (most teams choose SQLAlchemy)."
    ],
    bestPractices: [
      "Always add Python type hints to your inputs and outputs so FastAPI can check data and build docs.",
      "Open <code>http://127.0.0.1:8000/docs</code> right after starting your server to test your endpoints visually."
    ],
    quickRevision: [
      "FastAPI is a fast Python API framework built using Starlette (web routing) and Pydantic (data checking).",
      "Uvicorn is the ASGI server that runs your FastAPI code.",
      "ASGI handles many waiting tasks at once; older WSGI handles one at a time per worker.",
      "Use <code>async def</code> with <code>await</code>; use normal <code>def</code> for blocking sync libraries."
    ],
    relatedConcepts: [
      { id: "module-2-setup", label: "Module 2: Setup & Project Structure" },
      { id: "module-14-async", label: "Module 14: Async & Sync in FastAPI" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between WSGI and ASGI?",
        a: "WSGI handles one synchronous request at a time per worker thread and does not support WebSockets natively. ASGI supports async/await so one worker can handle many waiting tasks concurrently, plus WebSockets.",
        followUp: "Which server runs FastAPI using ASGI? (Uvicorn.)"
      },
      {
        q: "Why does FastAPI need Starlette and Pydantic?",
        a: "Starlette handles web routing, requests, responses, middleware, and WebSockets. Pydantic checks incoming data types and converts Python objects to JSON.",
        followUp: "What is Swagger UI in FastAPI? (The automatic interactive test page available at /docs.)"
      }
    ],
    exercises: [
      {
        id: "ex-m1-1",
        difficulty: "Easy",
        title: "Build Your First Two Endpoints",
        prompt: "Create a FastAPI app with GET / returning {'app': 'ML Forge'} and GET /hello returning {'hello': 'world'}. Start Uvicorn and test both on /docs.",
        hint: "Run: uvicorn main:app --reload and open http://127.0.0.1:8000/docs."
      }
    ]
  },

  // =========================================================================
  // MODULE 2: FASTAPI SETUP AND PROJECT STRUCTURE
  // =========================================================================
  {
    id: "module-2-setup",
    moduleNumber: 2,
    title: "FastAPI Setup and Project Structure",
    phase: "Beginner",
    readTime: "20 min",
    summary: "Learn how to install FastAPI and Uvicorn, run the server with auto-reload, split big apps across multiple files using APIRouter, use .env variables, and organize small to production folders.",
    checklist: [
      "Install FastAPI and Uvicorn in a Python virtual environment",
      "Run Uvicorn with --reload, --host, and --port",
      "Split routes into separate files using APIRouter",
      "Store secret settings in .env files and list packages in requirements.txt or pyproject.toml"
    ],
    whatIsIt: `
      <p><strong>Project Setup and Structure</strong> means installing FastAPI cleanly in an isolated Python environment and organizing your files into neat folders so your project stays easy to read as it grows.</p>
      <p>Instead of putting 2,000 lines of code in one giant <code>main.py</code> file, we split routes, schemas, and settings into separate small files.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Easy to Find Code:</strong> When user routes live in <code>routers/users.py</code> and product routes live in <code>routers/products.py</code>, you never waste time scrolling through one huge file.</li>
        <li><strong>Teamwork Friendly:</strong> Two developers can edit different route files at the same time without overwriting each other's changes.</li>
        <li><strong>Safe Secrets:</strong> Keeping passwords and database URLs inside a <code>.env</code> file stops you from accidentally uploading secrets to GitHub.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>School Notebook Example:</strong><br>
        Putting all your code in one <code>main.py</code> file is like writing Math, Science, History, and English notes all mixed together on loose papers. Using folders and <code>APIRouter</code> is like using a binder with labeled dividers: one tab for Users, one tab for Courses, and a cover page (<code>main.py</code>) that connects them all!
      </div>
    `,
    howItWorks: `
      <p>Here is how a clean multi-file FastAPI app works step by step:</p>
      <ol>
        <li>You create a virtual environment (<code>.venv</code>) so this project's packages do not mix with other projects.</li>
        <li>You install <code>fastapi[standard]</code> (which includes FastAPI and Uvicorn).</li>
        <li>In <code>app/routers/items.py</code>, you create a mini-router using <code>APIRouter()</code> instead of <code>FastAPI()</code>.</li>
        <li>In <code>app/main.py</code>, you create the main <code>app = FastAPI()</code> and plug in each mini-router using <code>app.include_router(...)</code>.</li>
        <li>You run <code>uvicorn app.main:app --reload</code>. The <code>--reload</code> flag watches your files and restarts the server automatically whenever you save code.</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Small vs Medium vs Production Folder Structures</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead>
            <tr><th>Project Size</th><th>Folder Layout</th><th>When to Use</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Small (1–5 routes)</strong></td>
              <td><code>main.py</code>, <code>schemas.py</code>, <code>requirements.txt</code>, <code>.env</code></td>
              <td>Learning, quick prototypes, tiny scripts</td>
            </tr>
            <tr>
              <td><strong>Medium (10–30 routes)</strong></td>
              <td><code>app/main.py</code>, <code>app/config.py</code>, <code>app/routers/</code>, <code>app/schemas/</code>, <code>app/models/</code>, <code>pyproject.toml</code></td>
              <td>Startups, student projects, team backends</td>
            </tr>
            <tr>
              <td><strong>Production (Large app)</strong></td>
              <td><code>app/core/</code>, <code>app/api/v1/</code>, <code>app/services/</code>, <code>app/repositories/</code>, <code>alembic/</code>, <code>tests/</code>, <code>Dockerfile</code></td>
              <td>Company backends with many teams and automated tests</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3><code>requirements.txt</code> vs <code>pyproject.toml</code></h3>
      <p>Both files list the Python libraries your project needs so anyone (or a cloud server) can install them with one command. <code>requirements.txt</code> is a simple line-by-line list (<code>fastapi==0.115.0</code>). <code>pyproject.toml</code> is the newer Python standard that stores project name, Python version, main packages, and test packages in one tidy file.</p>
    `,
    intro: "First, let's see the terminal commands to install FastAPI and start the server. Then we will split a small app into config, a router file, and main.py.",
    codeExamples: [
      {
        goal: "Install FastAPI + Uvicorn and start the development server with auto-reload.",
        label: "Terminal — Install & Run Server",
        lang: "bash",
        code: `# 1. Create a virtual environment
python -m venv .venv

# 2. Activate it (Windows PowerShell)
.venv\\Scripts\\Activate.ps1
# (Mac/Linux: source .venv/bin/activate)

# 3. Install FastAPI, Uvicorn, and Settings helper
pip install "fastapi[standard]" pydantic-settings

# 4. Run the server (reload=auto restart on save, host/port control where it listens)
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload`,
        input: "Run in your project root folder",
        output: `INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process using StatReload`,
        outputLang: "bash"
      },
      {
        goal: "Read environment variables safely from .env and connect a separate items router into main.py.",
        label: "app/config.py, app/routers/items.py & app/main.py",
        lang: "python",
        code: `# --- File 1: app/config.py ---
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "ML Forge Shop API"
    debug: bool = True

    # Read values from the ".env" file automatically
    model_config = SettingsConfigDict(env_file=".env")


settings = Settings()


# --- File 2: app/routers/items.py ---
from fastapi import APIRouter

# APIRouter groups related routes together
router = APIRouter(prefix="/items", tags=["Items"])


@router.get("/")
async def get_all_items():
    return [{"id": 1, "name": "Python Book"}]


# --- File 3: app/main.py ---
from fastapi import FastAPI
from app.config import settings
from app.routers import items

app = FastAPI(title=settings.app_name, debug=settings.debug)

# Connect the items router to the main app
app.include_router(items.router, prefix="/api/v1")`,
        method: "GET",
        url: "http://127.0.0.1:8000/api/v1/items/",
        statusCode: "200 OK",
        output: `[
  {
    "id": 1,
    "name": "Python Book"
  }
]`
      }
    ],
    flowSummary: "The client visits /api/v1/items/ -> main.py forwards '/api/v1' to items.router -> items.router adds '/items' + '/' -> get_all_items() runs and returns the JSON list.",
    lineByLine: [
      { code: "class Settings(BaseSettings):", explanation: "Loads settings from system environment variables or your .env file and checks their types." },
      { code: "SettingsConfigDict(env_file='.env')", explanation: "Tells Pydantic to look for a file named .env in your project folder." },
      { code: "APIRouter(prefix='/items', tags=['Items'])", explanation: "Creates a mini-router where every route starts with /items and appears under the 'Items' group in /docs." },
      { code: "app.include_router(items.router, prefix='/api/v1')", explanation: "Plugs the items router into the main app, making the full URL /api/v1/items/." }
    ],
    realWorldUseCase: "Every real company FastAPI project uses this multi-file setup with <code>.env</code> files so local laptops use a local test database while the live server uses a real cloud database—without changing Python code.",
    commonMistakes: [
      "Uploading your <code>.env</code> file (with real database passwords or secret keys) to GitHub. Always put <code>.env</code> inside <code>.gitignore</code>!",
      "Using <code>--reload</code> on a live production server. Auto-reload wastes memory and slows down live traffic; use it only while coding on your computer."
    ],
    bestPractices: [
      "Use <code>--host 0.0.0.0</code> inside Docker containers so outside traffic can reach the server, and <code>127.0.0.1</code> on your laptop.",
      "Always save your installed packages in <code>requirements.txt</code> or <code>pyproject.toml</code>."
    ],
    quickRevision: [
      "Use a virtual environment (<code>.venv</code>) for every Python project.",
      "Use <code>uvicorn app.main:app --reload</code> during development.",
      "Split big apps into feature files using <code>APIRouter</code> and connect them with <code>app.include_router()</code>.",
      "Store passwords and database URLs in <code>.env</code> and read them with <code>BaseSettings</code>."
    ],
    relatedConcepts: [
      { id: "module-3-routing", label: "Module 3: Routing & HTTP Methods" },
      { id: "module-22-architecture", label: "Module 22: Clean Project Architecture" }
    ],
    interviewQuestions: [
      {
        q: "Why do we use APIRouter instead of putting all routes in main.py?",
        a: "APIRouter lets us split routes into separate files by feature (like users.py and orders.py). Each router can have its own URL prefix, docs tag, and shared rules, keeping big projects neat.",
        followUp: "How do you connect an APIRouter to the main FastAPI app? (Using app.include_router(my_router).)"
      }
    ],
    exercises: [
      {
        id: "ex-m2-1",
        difficulty: "Easy",
        title: "Split App Into Two Routers",
        prompt: "Create app/main.py, app/routers/users.py (/users), and app/routers/books.py (/books). Connect both routers under /api/v1.",
        hint: "Remember to add an empty __init__.py file inside app/ and app/routers/ so Python can import them."
      }
    ]
  },

  // =========================================================================
  // MODULE 3: ROUTING AND HTTP METHODS
  // =========================================================================
  {
    id: "module-3-routing",
    moduleNumber: 3,
    title: "Routing and HTTP Methods",
    phase: "Beginner",
    readTime: "20 min",
    summary: "Learn how URLs and HTTP methods (GET, POST, PUT, PATCH, DELETE) work, how to read and validate Path and Query parameters, set status codes, and avoid route-ordering bugs.",
    checklist: [
      "Know when to use GET, POST, PUT, PATCH, and DELETE",
      "Read Path parameters (/items/{id}) and Query parameters (?skip=0&limit=10)",
      "Validate numbers and text with Path() and Query()",
      "Order fixed routes before dynamic routes and set HTTP status codes"
    ],
    whatIsIt: `
      <p><strong>Routing</strong> is how FastAPI decides which Python function should run when a user visits a URL.</p>
      <p>Each endpoint has two parts: an <strong>HTTP Method</strong> (what action to do, like read or create) and a <strong>URL Path</strong> (which data, like <code>/students/5</code>).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Clear Actions:</strong> Other developers immediately know what your endpoint does just by looking at the HTTP method (<code>GET</code> reads, <code>POST</code> creates, <code>DELETE</code> removes).</li>
        <li><strong>Automatic Type Checking:</strong> If your URL expects an integer ID (<code>student_id: int</code>) and someone sends <code>/students/abc</code>, FastAPI rejects it automatically with a helpful error.</li>
        <li><strong>Built-In Limits:</strong> With <code>Query()</code> and <code>Path()</code>, you can enforce rules like "page must be at least 1" without writing manual <code>if</code> statements.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Library Front Desk Example:</strong><br>
        Think of a URL like a library shelf address, and the HTTP Method like what you want to do there:<br>
        • <strong>GET</strong> = "Show me the book on Shelf 5."<br>
        • <strong>POST</strong> = "Add this brand-new book to the library."<br>
        • <strong>PUT</strong> = "Replace the entire old book with this new edition."<br>
        • <strong>PATCH</strong> = "Fix just the typo on page 10 of the book."<br>
        • <strong>DELETE</strong> = "Remove this book from the shelf."
      </div>
    `,
    howItWorks: `
      <p>FastAPI reads your function parameters and figures out where each value comes from:</p>
      <ul>
        <li><strong>Path Parameters:</strong> If the parameter name appears inside <code>{curly_braces}</code> in the URL (like <code>/courses/{course_id}</code>), FastAPI reads it from the URL path.</li>
        <li><strong>Query Parameters:</strong> If the parameter is <em>not</em> in the URL path (like <code>limit: int = 10</code>), FastAPI reads it from the <code>?key=value</code> part at the end of the URL.</li>
        <li><strong>Route Ordering:</strong> FastAPI checks routes from top to bottom and stops at the first match. So fixed URLs like <code>/courses/featured</code> MUST be written <strong>above</strong> dynamic URLs like <code>/courses/{course_id}</code>!</li>
      </ul>
    `,
    subtopicsHtml: `
      <h3>HTTP Methods Comparison</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead>
            <tr><th>Method</th><th>What It Does</th><th>Safe to Repeat?</th><th>Common Status Code</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="http-badge http-get">GET</span></td><td>Read data (never changes data)</td><td>Yes</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-post">POST</span></td><td>Create new data</td><td>No (creates duplicates)</td><td>201 Created</td></tr>
            <tr><td><span class="http-badge http-put">PUT</span></td><td>Replace an entire item</td><td>Yes</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-patch">PATCH</span></td><td>Update only a few fields</td><td>Yes</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-delete">DELETE</span></td><td>Remove an item</td><td>Yes</td><td>204 No Content / 200 OK</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Route Dependencies &amp; Tags</h3>
      <p>On an <code>APIRouter</code> or route decorator, <code>tags=["Courses"]</code> groups routes neatly in Swagger docs, <code>name="..."</code> gives the route an internal name, and <code>dependencies=[Depends(...)]</code> runs a shared check (like checking an API key) before the route runs.</p>
    `,
    intro: "Let's build a Courses router showing fixed vs dynamic routes, Path/Query validation, optional parameters, and HTTP status codes.",
    codeExamples: [
      {
        goal: "Build course endpoints with path validation, query filters, route ordering, and delete status 204.",
        label: "routers/courses.py",
        lang: "python",
        code: `from typing import Annotated
from fastapi import APIRouter, Depends, Path, Query, status

router = APIRouter(prefix="/courses", tags=["Courses"])


def check_client_header():
    # Simple example route dependency
    return True


# 1. Fixed route MUST come BEFORE "/{course_id}"
@router.get("/featured", name="featured_courses")
async def get_featured_courses():
    return {"featured": ["FastAPI for Beginners", "SQL Basics"]}


# 2. Query parameters: ?skip=0&limit=10&search=python
@router.get(
    "/",
    status_code=status.HTTP_200_OK,
    response_description="List of courses matching your search",
    dependencies=[Depends(check_client_header)],
)
async def list_courses(
    skip: Annotated[int, Query(ge=0)] = 0,
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
    search: Annotated[str | None, Query(min_length=2, max_length=40)] = None,
):
    return {"skip": skip, "limit": limit, "search": search}


# 3. Path parameter + optional query parameter
@router.get("/{course_id}")
async def get_course(
    course_id: Annotated[int, Path(gt=0, title="Course ID")],
    show_lessons: bool = False,
):
    return {"course_id": course_id, "show_lessons": show_lessons}


# 4. DELETE returns 204 No Content (empty body)
@router.delete("/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_course(course_id: Annotated[int, Path(gt=0)]):
    return None`,
        method: "GET",
        url: "http://127.0.0.1:8000/courses/7?show_lessons=true",
        statusCode: "200 OK",
        output: `{
  "course_id": 7,
  "show_lessons": true
}`
      }
    ],
    flowSummary: "Client requests GET /courses/7?show_lessons=true -> FastAPI skips /featured because it doesn't match -> matches /{course_id} -> checks 7 > 0 -> converts 'true' to Python True -> runs get_course(7, True) -> returns JSON.",
    lineByLine: [
      { code: '@router.get("/featured")', explanation: "Placed above /{course_id} so '/courses/featured' is never mistaken for a course_id." },
      { code: "Annotated[int, Query(ge=0)] = 0", explanation: "Query parameter 'skip' must be 0 or greater, and defaults to 0 if omitted." },
      { code: "search: Annotated[str | None, Query(min_length=2)] = None", explanation: "Optional search text. If the user sends it, it must have at least 2 letters." },
      { code: "Path(gt=0)", explanation: "Ensures course_id is strictly greater than 0 (rejects 0 or -5)." },
      { code: "status_code=status.HTTP_204_NO_CONTENT", explanation: "Standard HTTP status meaning 'deleted successfully, nothing to send back'." }
    ],
    realWorldUseCase: "Almost every web app uses Query parameters for search boxes, filters, and pagination (<code>/products?category=shoes&amp;page=2</code>), and Path parameters to open a specific item (<code>/products/45</code>).",
    commonMistakes: [
      "Putting <code>@app.get('/users/{user_id}')</code> above <code>@app.get('/users/me')</code>. Then <code>/users/me</code> fails because FastAPI tries to read <code>'me'</code> as an integer <code>user_id</code>!",
      "Returning a dictionary like <code>{'deleted': True}</code> when status code is <code>204 No Content</code>. Status 204 must have an empty body."
    ],
    bestPractices: [
      "Use <code>Annotated[Type, Query(...)]</code> or <code>Annotated[Type, Path(...)]</code>—it is the cleanest modern FastAPI style.",
      "Always write fixed paths (<code>/me</code>, <code>/featured</code>) before variable paths (<code>/{id}</code>)."
    ],
    quickRevision: [
      "Use <code>GET</code> to read, <code>POST</code> to create, <code>PUT</code> to replace all, <code>PATCH</code> to update parts, and <code>DELETE</code> to remove.",
      "<code>{id}</code> in the URL is a Path parameter; extra parameters after <code>?</code> are Query parameters.",
      "Use <code>Path()</code> and <code>Query()</code> inside <code>Annotated</code> to validate min/max numbers and string lengths.",
      "Put specific static paths before dynamic <code>/{id}</code> paths."
    ],
    relatedConcepts: [
      { id: "module-4-pydantic", label: "Module 4: Request Body & Pydantic" },
      { id: "module-5-responses", label: "Module 5: Response Handling" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between PUT and PATCH?",
        a: "PUT replaces the whole item with new data (you must send all fields). PATCH updates only the fields you want to change (like updating only a user's phone number).",
        followUp: "Why do we put /users/me before /users/{user_id}? (Because FastAPI checks routes from top to bottom; otherwise 'me' would be treated as a user_id.)"
      }
    ],
    exercises: [
      {
        id: "ex-m3-1",
        difficulty: "Easy",
        title: "Book Search Route",
        prompt: "Write GET /books/{genre} where genre has min_length=3, optional Query author, and Query page (ge=1, default=1).",
        hint: "Use Annotated[str, Path(min_length=3)] and Annotated[int, Query(ge=1)] = 1."
      }
    ]
  },

  // =========================================================================
  // MODULE 4: REQUEST BODY AND PYDANTIC
  // =========================================================================
  {
    id: "module-4-pydantic",
    moduleNumber: 4,
    title: "Request Body and Pydantic v2",
    phase: "Beginner",
    readTime: "24 min",
    summary: "Learn how to receive JSON request bodies, check fields with BaseModel and Field(), validate nested objects and Enums, write custom validators, and keep API schemas separate from database models.",
    checklist: [
      "Create request schemas using Pydantic BaseModel and Field()",
      "Set required, optional, and default fields plus list/dict/Enum validation",
      "Write custom rules with @field_validator and @model_validator",
      "Use Pydantic v2 methods: ConfigDict, model_dump(), and model_validate()"
    ],
    whatIsIt: `
      <p>When someone creates a user or places an order, they send a JSON object inside the HTTP <strong>Request Body</strong>.</p>
      <p><strong>Pydantic</strong> is the Python library FastAPI uses to check that JSON data. You create a Python class inheriting from <code>BaseModel</code> describing what fields you expect, and Pydantic checks everything automatically.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Automatic Checking:</strong> If a price is negative or an email is missing <code>@</code>, FastAPI stops the request immediately and tells the user exactly which field is wrong (status <code>422</code>).</li>
        <li><strong>Clean Python Objects:</strong> Inside your endpoint, you work with clean objects (<code>product.price</code>) instead of messy dictionaries (<code>data.get("price")</code>).</li>
        <li><strong>Blocks Unwanted Data:</strong> With <code>extra="forbid"</code>, attackers cannot sneak extra hidden fields like <code>"is_admin": true</code> into your form.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Airport Security Gate Example:</strong><br>
        Think of Pydantic as the baggage scanner at an airport. Before any suitcase (JSON request body) reaches the airplane (your endpoint function and database), the scanner checks: Does it have a valid ticket? Is the bag under the weight limit? Are banned items inside? If anything fails, the bag is stopped right at the gate!
      </div>
    `,
    howItWorks: `
      <p>Let's trace what happens step by step when a client sends JSON:</p>
      <ol>
        <li>First, start small: you define a simple class like <code>class Item(BaseModel): name: str; price: float</code>.</li>
        <li>When a <code>POST</code> request arrives, FastAPI hands the raw JSON to Pydantic v2.</li>
        <li>Pydantic checks required fields, converts types (if possible), checks <code>Field()</code> limits (like <code>gt=0</code>), and runs any custom <code>@field_validator</code> or <code>@model_validator</code> rules.</li>
        <li>If anything fails, FastAPI returns <code>422 Unprocessable Content</code>. If everything passes, your endpoint receives the ready-to-use Pydantic object!</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Request Schema vs Database Model (Very Important!)</h3>
      <p>Beginners often try to use one single class for everything. In real apps, we keep them separate:</p>
      <ul>
        <li><strong>Request Schema (<code>UserCreate</code>):</strong> What the client sends to us (for example, <code>email</code> and plain <code>password</code>).</li>
        <li><strong>Database Model (<code>User</code>):</strong> What is saved in the database table (for example, <code>id</code>, <code>email</code>, and scrambled <code>hashed_password</code>).</li>
        <li><strong>Response Schema (<code>UserOut</code>):</strong> What we safely send back (<code>id</code> and <code>email</code>—never the password!).</li>
      </ul>
      <h3>Pydantic v2 Quick Guide (Avoid Old v1 Names)</h3>
      <p>Make sure you use modern Pydantic v2 syntax: <code>model_config = ConfigDict(...)</code> (not <code>class Config</code>), <code>@field_validator</code> (not <code>@validator</code>), <code>.model_dump()</code> (not <code>.dict()</code>), and <code>.model_validate()</code> (not <code>.parse_obj()</code>).</p>
    `,
    intro: "Let's start with a tiny request schema, and then build a realistic Product schema with Field() limits, an Enum, nested tags, and custom validators.",
    codeExamples: [
      {
        goal: "Step 1 (Simple): Receive and validate a small JSON body for creating a note.",
        label: "simple_body.py — Small Starter Example",
        lang: "python",
        code: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()


class NoteCreate(BaseModel):
    title: str = Field(min_length=3, max_length=80)
    content: str
    is_pinned: bool = False  # Optional with default value


@app.post("/notes", status_code=201)
async def create_note(note: NoteCreate):
    return {"saved_title": note.title, "pinned": note.is_pinned}`,
        method: "POST",
        url: "http://127.0.0.1:8000/notes",
        statusCode: "201 Created",
        requestBody: `{
  "title": "Study FastAPI",
  "content": "Learn BaseModel today"
}`,
        output: `{
  "saved_title": "Study FastAPI",
  "pinned": false
}`
      },
      {
        goal: "Step 2 (Realistic): Validate nested models, Enums, extra='forbid', and cross-field rules.",
        label: "schemas/product.py — Realistic Product Schema",
        lang: "python",
        code: `from enum import Enum
from fastapi import Body, FastAPI
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

app = FastAPI()


class Currency(str, Enum):
    USD = "USD"
    INR = "INR"
    EUR = "EUR"


class Tag(BaseModel):
    name: str = Field(min_length=2, max_length=20)


class ProductBase(BaseModel):
    # Trim extra spaces on strings and reject unknown JSON keys
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    title: str = Field(min_length=3, max_length=100)
    price: float = Field(gt=0, le=100_000)
    discount_price: float | None = Field(default=None, ge=0)
    currency: Currency = Currency.USD
    tags: list[Tag] = Field(default_factory=list, max_length=5)

    # Check one single field
    @field_validator("title")
    @classmethod
    def check_clean_title(cls, value: str) -> str:
        if "spam" in value.lower():
            raise ValueError("Title cannot contain the word spam")
        return value

    # Check two fields together after all fields are loaded
    @model_validator(mode="after")
    def check_discount(self) -> "ProductBase":
        if self.discount_price is not None and self.discount_price >= self.price:
            raise ValueError("discount_price must be smaller than price")
        return self


# Reuse ProductBase fields using inheritance
class ProductCreate(ProductBase):
    sku: str = Field(pattern=r"^[A-Z0-9-]{4,12}$")


@app.post("/products/")
async def create_product(
    product: ProductCreate,
    note: str | None = Body(default=None, embed=True),
):
    # Convert Pydantic object to a plain Python dict
    return {"product": product.model_dump(), "note": note}`,
        method: "POST",
        url: "http://127.0.0.1:8000/products/",
        statusCode: "200 OK",
        requestBody: `{
  "product": {
    "title": "  Wireless Mouse ",
    "price": 50.0,
    "discount_price": 39.0,
    "sku": "MOU-101",
    "tags": [{"name": "tech"}]
  },
  "note": "New arrival"
}`,
        output: `{
  "product": {
    "title": "Wireless Mouse",
    "price": 50.0,
    "discount_price": 39.0,
    "currency": "USD",
    "tags": [{"name": "tech"}],
    "sku": "MOU-101"
  },
  "note": "New arrival"
}`
      }
    ],
    flowSummary: "Client sends nested JSON -> Pydantic strips spaces around 'Wireless Mouse', checks price > 0, checks discount_price < price, and checks SKU pattern -> passes clean ProductCreate object to create_product() -> returns dictionary as JSON.",
    lineByLine: [
      { code: "ConfigDict(str_strip_whitespace=True, extra='forbid')", explanation: "Removes accidental spaces around text and blocks any extra keys the client wasn't supposed to send." },
      { code: "Field(gt=0, le=100_000)", explanation: "Checks that price is greater than 0 and at most 100,000." },
      { code: "tags: list[Tag] = Field(default_factory=list)", explanation: "Accepts a list of nested Tag objects, defaulting safely to an empty list []." },
      { code: "@field_validator('title')", explanation: "Custom rule checking one field ('title')." },
      { code: "@model_validator(mode='after')", explanation: "Custom rule comparing two fields ('discount_price' vs 'price')." },
      { code: "product.model_dump()", explanation: "Pydantic v2 method that turns the model into a normal Python dictionary." }
    ],
    realWorldUseCase: "Every signup form, checkout API, profile editor, and AI prediction endpoint uses Pydantic schemas to make sure bad data never reaches the database.",
    commonMistakes: [
      "Using old Pydantic v1 syntax like <code>.dict()</code> or <code>@validator</code> instead of <code>.model_dump()</code> and <code>@field_validator</code>.",
      "Writing <code>tags: list[str] = []</code> in plain Python classes instead of <code>Field(default_factory=list)</code>."
    ],
    bestPractices: [
      "Put shared fields in a <code>Base</code> schema (like <code>ProductBase</code>) and inherit from it for Create and Out schemas.",
      "Use <code>extra='forbid'</code> on important write schemas to catch client typos immediately."
    ],
    quickRevision: [
      "Subclass <code>BaseModel</code> to define the shape of incoming JSON.",
      "Use <code>Field()</code> for length limits, number limits, and regex patterns.",
      "Use <code>@field_validator</code> for 1 field and <code>@model_validator</code> for comparing multiple fields.",
      "Always keep Request Schemas separate from Database Models."
    ],
    relatedConcepts: [
      { id: "module-5-responses", label: "Module 5: Response Handling" },
      { id: "module-8-crud", label: "Module 8: Build a Full CRUD App" }
    ],
    interviewQuestions: [
      {
        q: "Why does FastAPI use separate Request and Response Pydantic schemas instead of using the database model directly?",
        a: "Because incoming data (like plain password), database data (like id and hashed_password), and outgoing public data (id and email without password) have different fields. Keeping them separate stops password leaks and mass-assignment bugs.",
        followUp: "What happens when a client sends invalid JSON data? (FastAPI automatically replies with HTTP 422 and lists every invalid field.)"
      }
    ],
    exercises: [
      {
        id: "ex-m4-1",
        difficulty: "Medium",
        title: "Event Ticket Schema",
        prompt: "Build a TicketCreate BaseModel with buyer_name (min 2 chars), quantity (1 to 10), seat_type (Enum: 'regular', 'vip'), and start_date/end_date with a @model_validator ensuring end_date >= start_date.",
        hint: "Import date from datetime and use @model_validator(mode='after')."
      }
    ]
  },

  // =========================================================================
  // MODULE 5: RESPONSE HANDLING
  // =========================================================================
  {
    id: "module-5-responses",
    moduleNumber: 5,
    title: "Response Handling",
    phase: "Beginner",
    readTime: "18 min",
    summary: "Learn how to control what your API sends back: hiding secret fields with response_model, setting custom headers and cookies, and returning JSON, text, HTML, redirects, files, or streams.",
    checklist: [
      "Hide private fields using response_model",
      "Filter fields with response_model_include and response_model_exclude",
      "Return JSONResponse, PlainTextResponse, HTMLResponse, RedirectResponse, FileResponse, and StreamingResponse",
      "Set custom headers, cookies, and HTTP status codes"
    ],
    whatIsIt: `
      <p><strong>Response Handling</strong> controls what your FastAPI server sends back to the user after your function finishes—including the JSON data, HTTP status code, headers, and cookies.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Stop Secret Data Leaks:</strong> Even if your database returns a user's <code>hashed_password</code> or secret token, <code>response_model=UserOut</code> removes those private fields before sending the response.</li>
        <li><strong>Multiple Formats:</strong> Sometimes an API needs to return a downloadable PDF, a CSV stream, an HTML page, or redirect to another URL instead of JSON.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Window Envelope Example:</strong><br>
        Suppose a database hands you a full employee paper containing Name, Email, Home Address, and Salary. A <code>response_model</code> is like a window envelope that only has glass cutouts over <em>Name</em> and <em>Email</em>. Everything else stays hidden inside and never leaves the server!
      </div>
    `,
    howItWorks: `
      <p>When you write <code>@app.get("/me", response_model=UserPublic)</code>, FastAPI checks the dictionary or database object your function returns, keeps ONLY the fields listed in <code>UserPublic</code>, converts everything to JSON, and sends it with your chosen status code.</p>
      <p>If you want to send a file or stream instead of JSON, you return one of FastAPI's special response classes like <code>FileResponse</code> or <code>StreamingResponse</code>.</p>
    `,
    subtopicsHtml: `
      <h3>Types of Responses You Can Return</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Class</th><th>What It Sends</th><th>When to Use</th></tr></thead>
          <tbody>
            <tr><td><code>JSONResponse</code></td><td>JSON with custom status/headers</td><td>Custom error formats or dynamic status codes</td></tr>
            <tr><td><code>PlainTextResponse</code></td><td>Simple plain text</td><td>Simple <code>/ping</code> or metrics text</td></tr>
            <tr><td><code>HTMLResponse</code></td><td>Web page HTML</td><td>Returning a quick HTML page or callback message</td></tr>
            <tr><td><code>RedirectResponse</code></td><td>Sends browser to a new URL</td><td>URL shorteners or after login</td></tr>
            <tr><td><code>FileResponse</code></td><td>A file from disk</td><td>Downloading a PDF, image, or report</td></tr>
            <tr><td><code>StreamingResponse</code></td><td>Data sent piece by piece</td><td>Huge CSV exports or AI chat word-by-word replies</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Let's see how response_model hides a secret password, how to attach headers and cookies, and how to stream a CSV download.",
    codeExamples: [
      {
        goal: "Safely return user data without leaking hashed_password, add a header/cookie, and stream a CSV file.",
        label: "routers/responses_demo.py",
        lang: "python",
        code: `from fastapi import FastAPI, Response, status
from fastapi.responses import JSONResponse, RedirectResponse, StreamingResponse
from pydantic import BaseModel, ConfigDict

app = FastAPI()


class UserInDB(BaseModel):
    id: int
    username: str
    email: str
    hashed_password: str  # Secret! Never send this to the client


class UserPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    username: str
    email: str


@app.get("/users/me", response_model=UserPublic)
async def get_my_profile(response: Response):
    # Attach a custom header and a safe cookie
    response.headers["X-App-Version"] = "1.0"
    response.set_cookie(key="theme", value="dark", httponly=True, samesite="lax")

    # Even though db_user has hashed_password, response_model removes it!
    db_user = UserInDB(id=1, username="sara", email="sara@mlforge.dev", hashed_password="SECRET_HASH")
    return db_user


@app.get("/download-csv")
async def download_csv():
    def row_generator():
        yield "id,name\\n"
        yield "1,Ali\\n"
        yield "2,Maya\\n"

    return StreamingResponse(
        row_generator(),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=users.csv"},
    )


@app.get("/go-docs")
async def go_to_docs():
    return RedirectResponse(url="/docs", status_code=status.HTTP_307_TEMPORARY_REDIRECT)`,
        method: "GET",
        url: "http://127.0.0.1:8000/users/me",
        statusCode: "200 OK",
        output: `{
  "id": 1,
  "username": "sara",
  "email": "sara@mlforge.dev"
}`
      }
    ],
    flowSummary: "get_my_profile() returns db_user (which includes hashed_password) -> FastAPI sees response_model=UserPublic -> FastAPI strips hashed_password -> attaches X-App-Version header and theme cookie -> sends clean JSON to client.",
    lineByLine: [
      { code: "response_model=UserPublic", explanation: "Tells FastAPI to filter the output so only id, username, and email are sent." },
      { code: "response: Response", explanation: "Lets you add custom headers or cookies while still returning a normal Pydantic object." },
      { code: "httponly=True", explanation: "Protects the cookie so JavaScript in the browser cannot read or steal it." },
      { code: "StreamingResponse(...)", explanation: "Sends rows one chunk at a time so huge downloads do not use up server memory." }
    ],
    realWorldUseCase: "Every user API uses <code>response_model</code> to hide passwords, analytics tools use <code>StreamingResponse</code> to export large CSV reports, and URL shorteners use <code>RedirectResponse</code>.",
    commonMistakes: [
      "Returning <code>JSONResponse(...)</code> directly while expecting <code>response_model</code> to filter out secrets. When you return <code>JSONResponse</code> directly, FastAPI skips <code>response_model</code> filtering!",
      "Forgetting <code>response_model</code> on login or user routes and accidentally exposing <code>hashed_password</code>."
    ],
    bestPractices: [
      "Always create clean output schemas (like <code>UserPublic</code>) instead of relying on <code>response_model_exclude</code>.",
      "Always set <code>httponly=True</code> and <code>samesite='lax'</code> when setting auth cookies."
    ],
    quickRevision: [
      "<code>response_model</code> filters your return data and hides secret fields automatically.",
      "Accept <code>response: Response</code> in your function to add headers or cookies.",
      "Use <code>FileResponse</code> for files on disk and <code>StreamingResponse</code> for large chunked data.",
      "Use <code>RedirectResponse</code> to send clients to another URL."
    ],
    relatedConcepts: [
      { id: "module-4-pydantic", label: "Module 4: Request Body & Pydantic" },
      { id: "module-11-errors", label: "Module 11: Custom Error Responses" }
    ],
    interviewQuestions: [
      {
        q: "How does response_model prevent data leaks?",
        a: "FastAPI validates the returned data against the response_model schema and removes any fields not listed in that schema before sending JSON to the client.",
        followUp: "Does response_model still filter if you return a JSONResponse manually? (No—returning a Response object directly bypasses response_model.)"
      }
    ],
    exercises: [
      {
        id: "ex-m5-1",
        difficulty: "Easy",
        title: "Safe Profile Response",
        prompt: "Create an endpoint returning a dict containing name, email, and secret_pin='9999', but use response_model so only name and email appear in the JSON output.",
        hint: "Create ProfileOut(BaseModel) with only name and email, and pass response_model=ProfileOut."
      }
    ]
  },

  // =========================================================================
  // MODULE 6: DEPENDENCY INJECTION
  // =========================================================================
  {
    id: "module-6-di",
    moduleNumber: 6,
    title: "Dependency Injection",
    phase: "Intermediate",
    readTime: "24 min",
    summary: "Understand FastAPI's most useful feature in simple words: giving functions what they need using Depends(), yield cleanup for databases, class dependencies, router dependencies, and easy test overrides.",
    checklist: [
      "Understand what Dependency Injection means in simple words",
      "Use Depends() with functions, classes, and Annotated aliases",
      "Use yield dependencies to open and automatically close resources (like DB sessions)",
      "Apply dependencies at route, router, or app level and swap them in tests"
    ],
    whatIsIt: `
      <p><strong>Dependency Injection</strong> means giving a function the things it needs from outside instead of creating those things inside the function.</p>
      <p>For example, suppose 20 endpoints all need a database connection or need to check who the logged-in user is. Instead of copy-pasting that setup code inside all 20 endpoints, you write one helper function and tell FastAPI to hand its result to your endpoint automatically using <code>Depends()</code>.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>No Copy-Pasting:</strong> Write database setup, pagination logic, or login checks once and reuse them everywhere.</li>
        <li><strong>Automatic Cleanup:</strong> Using <code>yield</code>, FastAPI automatically closes your database connection after the request finishes—even if an error happened.</li>
        <li><strong>Smart Caching:</strong> If two helper functions in the same request both ask for <code>get_db</code>, FastAPI calls <code>get_db</code> only <strong>once</strong> per request and shares the result.</li>
        <li><strong>Super Easy Testing:</strong> During tests, you can tell FastAPI: "Use my fake test database instead of the real database" in one line!</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Chef &amp; Kitchen Helper Example:</strong><br>
        Imagine a head chef cooking a dish (your endpoint). The head chef does not leave the stove to drive to the market, wash vegetables, and sharpen knives before every dish. Instead, a kitchen helper (<code>Depends()</code>) prepares the clean ingredients, hands them to the chef when needed, and washes the bowls afterward (<code>yield</code> cleanup)!
      </div>
    `,
    howItWorks: `
      <p>Let's trace the steps from simple to advanced:</p>
      <ol>
        <li>You write a normal helper function—for example, <code>def get_pagination(page: int = 1, size: int = 10): ...</code>.</li>
        <li>In your endpoint, you write <code>paging: Annotated[dict, Depends(get_pagination)]</code>.</li>
        <li>When a request arrives, FastAPI runs <code>get_pagination</code> <strong>first</strong>, takes its return value, and passes it into your endpoint as <code>paging</code>.</li>
        <li>Dependencies can also depend on other dependencies (nested dependencies!). For example, <code>get_current_user</code> can depend on <code>get_db</code> and <code>oauth2_scheme</code>.</li>
        <li>If your dependency uses <code>yield</code> instead of <code>return</code>, code before <code>yield</code> runs before the endpoint, and code in <code>finally:</code> after <code>yield</code> runs after the response is sent.</li>
      </ol>
    `,
    diagramId: "dependency-injection",
    subtopicsHtml: `
      <h3>How Companies Use Dependency Injection</h3>
      <ul>
        <li><strong>Database Connections:</strong> Every request gets one clean SQLAlchemy session and closes it safely afterward.</li>
        <li><strong>Login &amp; Role Checks:</strong> <code>current_user = Depends(get_current_user)</code> checks the user's token before the route code even starts.</li>
        <li><strong>Router-Level / App-Level Checks:</strong> Pass <code>dependencies=[Depends(verify_api_key)]</code> to an entire <code>APIRouter</code> or <code>FastAPI()</code> so every route inside is protected automatically.</li>
      </ul>
    `,
    intro: "Let's start with a tiny pagination dependency, then see a yield cleanup dependency and a role-check factory.",
    codeExamples: [
      {
        goal: "Step 1 (Simple): Share pagination parameters across routes using a function dependency.",
        label: "simple_depends.py — Small Starter Example",
        lang: "python",
        code: `from typing import Annotated
from fastapi import Depends, FastAPI, Query

app = FastAPI()


def get_paging(
    page: Annotated[int, Query(ge=1)] = 1,
    size: Annotated[int, Query(ge=1, le=50)] = 10,
) -> dict[str, int]:
    return {"skip": (page - 1) * size, "limit": size}


@app.get("/students")
async def list_students(paging: Annotated[dict[str, int], Depends(get_paging)]):
    return {"using_paging": paging}`,
        method: "GET",
        url: "http://127.0.0.1:8000/students?page=2&size=10",
        statusCode: "200 OK",
        output: `{
  "using_paging": {
    "skip": 10,
    "limit": 10
  }
}`
      },
      {
        goal: "Step 2 (Realistic): Use yield for cleanup, a class dependency, and a parameterized dependency.",
        label: "advanced_depends.py — Yield Cleanup + Class + Override",
        lang: "python",
        code: `from typing import Annotated, Generator
from fastapi import Depends, FastAPI, Header, HTTPException

app = FastAPI()


# 1. Yield dependency: sets up a resource and cleans it up after the request
def get_db() -> Generator[dict, None, None]:
    db = {"status": "open"}
    try:
        yield db
    finally:
        db["status"] = "closed"  # Runs automatically after response


DB = Annotated[dict, Depends(get_db)]


# 2. Class-based dependency
class PagingBox:
    def __init__(self, page: int = 1, size: int = 20):
        self.skip = (page - 1) * size
        self.limit = size


# 3. Dependency with a parameter (factory)
def require_role(needed_role: str):
    def check(x_role: Annotated[str | None, Header()] = None):
        if x_role != needed_role:
            raise HTTPException(status_code=403, detail=f"Only {needed_role} allowed")
        return x_role
    return check


@app.get("/admin/reports", dependencies=[Depends(require_role("admin"))])
async def read_reports(db: DB, paging: Annotated[PagingBox, Depends()]):
    return {"db_status": db["status"], "skip": paging.skip, "limit": paging.limit}`,
        method: "GET",
        url: "http://127.0.0.1:8000/admin/reports?page=2",
        statusCode: "200 OK (with header X-Role: admin)",
        output: `{
  "db_status": "open",
  "skip": 20,
  "limit": 20
}`
      }
    ],
    flowSummary: "Request arrives -> FastAPI runs require_role('admin') checking X-Role header -> runs get_db() up to yield -> creates PagingBox(page=2) -> calls read_reports() -> sends JSON -> runs finally block to close db.",
    lineByLine: [
      { code: "Depends(get_paging)", explanation: "Tells FastAPI to run get_paging() first and pass its result into our route." },
      { code: "try: yield db finally: ...", explanation: "Code before yield runs before the endpoint; finally runs afterward to close connections safely." },
      { code: "Annotated[PagingBox, Depends()]", explanation: "Shortcut when passing a class directly as a dependency." },
      { code: "dependencies=[Depends(require_role('admin'))]", explanation: "Runs the role check before the route, even though the route doesn't need its return value." }
    ],
    realWorldUseCase: "Used in almost every real FastAPI project for database sessions, JWT user authentication, role checks, pagination, and swapping real services with fake ones during automated tests.",
    commonMistakes: [
      "Forgetting <code>try ... finally:</code> around <code>yield</code>. If the endpoint crashes with an error, cleanup might be skipped unless it is inside <code>finally:</code>.",
      "Writing <code>app.dependency_overrides[...] = ...</code> in tests and forgetting to clear it afterward with <code>app.dependency_overrides.clear()</code>."
    ],
    bestPractices: [
      "Save reusable <code>Annotated</code> aliases like <code>DB = Annotated[Session, Depends(get_db)]</code> in one <code>deps.py</code> file.",
      "Use <code>app.dependency_overrides</code> in tests to replace real databases or paid external APIs."
    ],
    quickRevision: [
      "Dependency Injection gives endpoints what they need using <code>Depends()</code>.",
      "FastAPI runs dependencies before the route and caches them per request.",
      "Use <code>yield</code> + <code>try/finally</code> for setup and guaranteed cleanup.",
      "Use <code>app.dependency_overrides</code> to swap dependencies during testing."
    ],
    relatedConcepts: [
      { id: "module-7-database", label: "Module 7: Database Sessions" },
      { id: "module-9-auth", label: "Module 9: Login & Role Checks" },
      { id: "module-18-testing", label: "Module 18: Testing with Overrides" }
    ],
    interviewQuestions: [
      {
        q: "How does a FastAPI dependency using yield work?",
        a: "Code before yield runs before your endpoint starts. The yielded value is passed into the endpoint. After the response is built, FastAPI runs the code after yield (inside finally) to clean up, such as closing a database session.",
        followUp: "How do you replace a dependency during tests? (Set app.dependency_overrides[real_dep] = fake_dep.)"
      }
    ],
    exercises: [
      {
        id: "ex-m6-1",
        difficulty: "Medium",
        title: "API Key Guard Dependency",
        prompt: "Create a dependency verify_key that reads header X-API-Key and raises 401 if it is not 'my-secret'. Protect GET /secret with it.",
        hint: "Use x_api_key: Annotated[str | None, Header()] = None."
      }
    ]
  },

  // =========================================================================
  // MODULE 7: DATABASE INTEGRATION
  // =========================================================================
  {
    id: "module-7-database",
    moduleNumber: 7,
    title: "Database Integration (SQLAlchemy 2.0, PostgreSQL, Alembic, MongoDB & Redis)",
    phase: "Intermediate",
    readTime: "30 min",
    summary: "Learn how to connect FastAPI to databases step by step: SQLAlchemy 2.0 tables and relationships (1-1, 1-M, M-M), sessions and pooling, PostgreSQL & Neon, Alembic migrations, MongoDB, and Redis.",
    checklist: [
      "Understand what an ORM is and set up SQLAlchemy 2.0 Engine and Session",
      "Create tables with DeclarativeBase, primary keys, foreign keys, and 1-1 / 1-M / M-M links",
      "Run SELECT, INSERT, UPDATE, DELETE, filtering, sorting, pagination, joins, and transactions",
      "Connect PostgreSQL / Neon and update tables safely with Alembic migrations",
      "Know when to use SQL (PostgreSQL) vs NoSQL (MongoDB / Redis)"
    ],
    whatIsIt: `
      <p>A <strong>Database</strong> saves your app's data permanently on disk so users, orders, and posts don't vanish when your server restarts.</p>
      <p>An <strong>ORM</strong> (Object-Relational Mapper) like <strong>SQLAlchemy 2.0</strong> lets you work with database tables using clean Python classes and objects instead of writing long SQL strings everywhere.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Pythonic &amp; Safe:</strong> SQLAlchemy writes safe SQL queries for you, protecting your app from SQL injection attacks.</li>
        <li><strong>Connection Pooling:</strong> Opening a new database connection on every single API click is slow. SQLAlchemy keeps a small group of open connections ready to reuse (a <strong>Connection Pool</strong>).</li>
        <li><strong>Safe Table Changes (Alembic):</strong> When your app is already live and you need to add a new column like <code>phone_number</code>, <strong>Alembic</strong> updates the database safely without deleting existing user data.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Bank Vault &amp; Cart Example:</strong><br>
        • The <strong>Database</strong> is the main bank vault holding all records.<br>
        • The <strong>Engine &amp; Connection Pool</strong> is a fleet of 10 ready-to-use delivery carts parked outside the vault.<br>
        • A <strong>Session</strong> (<code>get_db()</code>) is one cart you borrow for a single customer request, put changes in, click <code>commit()</code> to save (or <code>rollback()</code> if something goes wrong), and return the cart when done.<br>
        • <strong>Alembic</strong> is the builder's logbook tracking every time a new shelf is added to the vault!
      </div>
    `,
    howItWorks: `
      <p>Step-by-step database flow in FastAPI:</p>
      <ol>
        <li>At startup, you create one <code>engine</code> pointing to your database URL (PostgreSQL, Neon, or SQLite).</li>
        <li>You create Python model classes inheriting from <code>DeclarativeBase</code>. Each class is a SQL table; each <code>Mapped[...]</code> attribute is a column.</li>
        <li>On every request, a <code>yield</code> dependency opens a <code>Session</code> (or <code>AsyncSession</code>), runs your <code>select()</code> / <code>add()</code> / <code>delete()</code> commands, calls <code>commit()</code> (or <code>rollback()</code> on error), and closes the session.</li>
      </ol>
    `,
    diagramId: "database-flow",
    subtopicsHtml: `
      <h3>Database Relationships Explained Simply</h3>
      <ul>
        <li><strong>One-to-One (1–1):</strong> One Student has one StudentProfile (set <code>uselist=False</code> and <code>unique=True</code> on the foreign key).</li>
        <li><strong>One-to-Many (1–M):</strong> One Department has many Students (the <code>students</code> table holds <code>department_id</code> as a <code>ForeignKey</code>).</li>
        <li><strong>Many-to-Many (M–M):</strong> One Student takes many Courses, and one Course has many Students (uses a small middle link table like <code>enrollments</code>).</li>
      </ul>
      <h3>SQL vs NoSQL: Which Database Should You Pick?</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Database</th><th>Style &amp; Python Tool</th><th>Best Used For</th></tr></thead>
          <tbody>
            <tr><td><strong>PostgreSQL / Neon</strong></td><td>SQL Tables (<code>SQLAlchemy 2.0 + asyncpg</code>)</td><td>Most apps: users, payments, orders, structured data needing strong accuracy</td></tr>
            <tr><td><strong>MongoDB</strong></td><td>JSON-like Documents (<code>pymongo</code> / <code>motor</code>)</td><td>Data whose fields change often, event logs, product catalogs</td></tr>
            <tr><td><strong>Redis</strong></td><td>Super-fast RAM Key-Value (<code>redis.asyncio</code>)</td><td>Caching slow queries, rate limiting, live chat Pub/Sub, Celery queues</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Alembic Migrations (Updating Tables Safely)</h3>
      <p>Never use <code>Base.metadata.create_all()</code> on a live production database—it only creates missing tables and cannot add new columns to old tables. Instead, run <code>alembic init alembic</code> once, then whenever you edit a model:</p>
      <ul>
        <li><code>alembic revision --autogenerate -m "add phone column"</code> — creates the upgrade script.</li>
        <li><code>alembic upgrade head</code> — applies the change to your database.</li>
        <li><code>alembic downgrade -1</code> — undoes the last migration if you change your mind.</li>
      </ul>
    `,
    intro: "First, let's see how SQLAlchemy 2.0 defines tables and relationships (1-1, 1-M, M-M). Then we'll look at async PostgreSQL (Neon) queries, plus MongoDB and Redis.",
    codeExamples: [
      {
        goal: "Define SQLAlchemy 2.0 tables with One-to-One, One-to-Many, and Many-to-Many relationships.",
        label: "db/models.py — Tables & Relationships",
        lang: "python",
        code: `from sqlalchemy import Column, ForeignKey, String, Table
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


# Middle link table for Many-to-Many (Student <-> Course)
enrollments = Table(
    "enrollments",
    Base.metadata,
    Column("student_id", ForeignKey("students.id", ondelete="CASCADE"), primary_key=True),
    Column("course_id", ForeignKey("courses.id", ondelete="CASCADE"), primary_key=True),
)


class Department(Base):
    __tablename__ = "departments"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(80), unique=True)
    # One-to-Many: 1 Department -> Many Students
    students: Mapped[list["Student"]] = relationship(back_populates="department")


class Student(Base):
    __tablename__ = "students"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), index=True)
    department_id: Mapped[int] = mapped_column(ForeignKey("departments.id"))

    department: Mapped["Department"] = relationship(back_populates="students")
    # One-to-One: 1 Student <-> 1 Profile
    profile: Mapped["StudentProfile | None"] = relationship(back_populates="student", uselist=False)
    # Many-to-Many: Students <-> Courses
    courses: Mapped[list["Course"]] = relationship(secondary=enrollments, back_populates="students")


class StudentProfile(Base):
    __tablename__ = "student_profiles"
    id: Mapped[int] = mapped_column(primary_key=True)
    bio: Mapped[str] = mapped_column(String(300))
    student_id: Mapped[int] = mapped_column(ForeignKey("students.id"), unique=True)
    student: Mapped["Student"] = relationship(back_populates="profile")


class Course(Base):
    __tablename__ = "courses"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(120))
    students: Mapped[list["Student"]] = relationship(secondary=enrollments, back_populates="courses")`
      },
      {
        goal: "Connect FastAPI to Neon PostgreSQL using Async SQLAlchemy 2.0 and run select, count, and pagination.",
        label: "db/async_session.py — PostgreSQL / Neon + Queries",
        lang: "python",
        code: `from collections.abc import AsyncGenerator
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

# Read this URL from .env in real apps!
DATABASE_URL = "postgresql+asyncpg://user:pass@ep-host.neon.tech/mlforge?ssl=require"

engine = create_async_engine(
    DATABASE_URL,
    pool_size=10,       # Keep 10 connections ready
    max_overflow=20,    # Allow 20 extra during traffic spikes
    pool_pre_ping=True, # Test if a sleeping cloud connection is still alive
)

AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)


async def get_async_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()    # Save changes if route succeeded
        except Exception:
            await session.rollback()  # Undo changes if an error happened
            raise


# SQLAlchemy 2.0 select(), sorting, pagination, and count
async def fetch_students(db: AsyncSession, page: int = 1, size: int = 10):
    stmt = select(Student).order_by(Student.id.desc()).offset((page - 1) * size).limit(size)
    rows = (await db.scalars(stmt)).all()
    total = await db.scalar(select(func.count(Student.id)))
    return rows, total`
      },
      {
        goal: "Connect FastAPI to MongoDB (documents) and Redis (fast cache).",
        label: "db/nosql.py — Async MongoDB & Redis",
        lang: "python",
        code: `from motor.motor_asyncio import AsyncIOMotorClient
import redis.asyncio as aioredis

mongo_client = AsyncIOMotorClient("mongodb://localhost:27017")
mongo_db = mongo_client["mlforge_logs"]

redis_client = aioredis.from_url("redis://localhost:6379/0", decode_responses=True)


async def save_event_and_cache(user_id: int):
    # Save temporary status in Redis for 5 minutes (300 seconds)
    await redis_client.setex(f"user:{user_id}:online", 300, "yes")
    # Save flexible document log in MongoDB
    await mongo_db.events.insert_one({"user_id": user_id, "event": "login"})`
      }
    ],
    flowSummary: "Endpoint asks for get_async_db -> Session borrows a connection from the pool -> runs select(Student) -> returns rows -> if everything worked, commits transaction; if an error happened, rolls back -> returns connection to pool.",
    lineByLine: [
      { code: "class Base(DeclarativeBase):", explanation: "SQLAlchemy 2.0 base class that turns your Python classes into SQL tables." },
      { code: "Mapped[int] = mapped_column(primary_key=True)", explanation: "Defines an integer primary key column with full editor autocomplete." },
      { code: "pool_pre_ping=True", explanation: "Pings the database before using a connection—fixes dropped connections in cloud Postgres like Neon." },
      { code: "expire_on_commit=False", explanation: "Lets FastAPI read object attributes after commit without raising an async error." },
      { code: "await session.rollback()", explanation: "Undoes partial database writes if anything fails halfway through a request." }
    ],
    realWorldUseCase: "Companies usually use PostgreSQL (with SQLAlchemy 2.0 + Alembic) for core user and billing data, Redis for fast caching and login rate limits, and MongoDB when storing flexible JSON documents.",
    commonMistakes: [
      "Using synchronous <code>psycopg2</code> inside an <code>async def</code> route—this blocks the server! Use <code>asyncpg</code> for async routes.",
      "Using <code>Base.metadata.create_all()</code> in production instead of Alembic migrations."
    ],
    bestPractices: [
      "Always keep database URLs and passwords in <code>.env</code>, never hardcoded in Python files.",
      "Always wrap writes in transactions (commit on success, rollback on error)."
    ],
    quickRevision: [
      "SQLAlchemy 2.0 maps Python classes to SQL tables using <code>DeclarativeBase</code> and <code>Mapped</code>.",
      "Use <code>yield</code> in <code>get_db()</code> to open a session, commit/rollback, and close it.",
      "Connection pooling reuses open DB connections instead of opening new ones every request.",
      "Use <strong>Alembic</strong> to update database tables safely without losing data."
    ],
    relatedConcepts: [
      { id: "module-8-crud", label: "Module 8: Build the Student CRUD API" },
      { id: "module-20-performance", label: "Module 20: Fixing Slow N+1 Queries" }
    ],
    interviewQuestions: [
      {
        q: "What is Connection Pooling and why does it matter?",
        a: "Opening a brand-new connection to PostgreSQL takes time and memory. A connection pool keeps a small set of open connections ready so FastAPI requests can borrow one immediately and return it when finished.",
        followUp: "What does Alembic do? (Alembic tracks and applies database table changes like adding or renaming columns safely in versioned steps.)"
      }
    ],
    exercises: [
      {
        id: "ex-m7-1",
        difficulty: "Medium",
        title: "Author and Books Relationship",
        prompt: "Create two SQLAlchemy 2.0 models: Author (1) and Book (Many). Write a select(Book) query that gets all books by a given author_id sorted by title.",
        hint: "Use ForeignKey('authors.id') on Book and select(Book).where(Book.author_id == author_id).order_by(Book.title)."
      }
    ]
  }
];
