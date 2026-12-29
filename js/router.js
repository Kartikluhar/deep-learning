/**
 * MLForge Client-Side View Router & Dynamic Page Renderer
 * Coordinates the main workspace dashboard, bookmarks, and all specialized learning modules.
 */

window.MLForge = window.MLForge || {};

MLForge.router = (function () {
  let contentArea = null;

  function init() {
    contentArea = document.getElementById('content-area');
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  function handleRoute() {
    const hash = window.location.hash || '#dashboard';
    const parts = hash.slice(1).split('/');
    const route = parts[0] || 'dashboard';

    updateSidebarActiveState(route);
    MLForge.ui.closeMobileMenu();

    switch (route) {
      case 'dashboard':
        renderDashboard();
        break;
      case 'bookmarks':
        renderBookmarks();
        break;
      case 'dsa':
        if (window.MLForge && window.MLForge.dsa && window.MLForge.dsa.router) {
          window.MLForge.dsa.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'git':
        if (window.MLForge && window.MLForge.git && window.MLForge.git.router) {
          window.MLForge.git.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'sysdesign':
        if (window.MLForge && window.MLForge.sysdesign && window.MLForge.sysdesign.router) {
          window.MLForge.sysdesign.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'sql':
        if (window.MLForge && window.MLForge.sql && window.MLForge.sql.router) {
          window.MLForge.sql.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'devops':
        if (window.MLForge && window.MLForge.devops && window.MLForge.devops.router) {
          window.MLForge.devops.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'dsde':
      case 'datascience':
      case 'dataengineering':
        if (window.MLForge && window.MLForge.dsde && window.MLForge.dsde.router) {
          window.MLForge.dsde.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'fastapi':
        if (window.MLForge && window.MLForge.fastapi && window.MLForge.fastapi.router) {
          window.MLForge.fastapi.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'ml':
        if (window.MLForge && window.MLForge.ml && window.MLForge.ml.router) {
          window.MLForge.ml.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'genai':
      case 'ai':
        if (window.MLForge && window.MLForge.genai && window.MLForge.genai.router) {
          window.MLForge.genai.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      case 'aptitude':
        if (window.MLForge && window.MLForge.aptitude && window.MLForge.aptitude.router) {
          window.MLForge.aptitude.router.handleRoute(parts.slice(1));
          return;
        }
        break;
      default:
        renderDashboard();
        break;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    MLForge.ui.updateContextPanel();

    if (window.MLForge && window.MLForge.math) {
      window.MLForge.math.render(contentArea);
    }
  }

  function updateSidebarActiveState(route) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });

    document.querySelectorAll('.nav-item').forEach(item => {
      const href = item.getAttribute('href') || '';
      if (href.startsWith(`#${route}`)) {
        item.classList.add('active');
      }
    });

    // Sync mobile bottom navigation bar active state
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      const r = link.getAttribute('data-route');
      if (r === route) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // =========================================================================
  // View 1: Dashboard
  // =========================================================================
  function renderDashboard() {
    contentArea.innerHTML = `
      <!-- Hero Banner -->
      <section class="dashboard-hero">
        <div class="hero-glow-blob"></div>
        <div class="hero-content">
          <div class="hero-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
            MLForge • Full-Stack Engineering Learning Platform
          </div>
          <h1 class="hero-title">Master Software &amp; Data Engineering in <span>Simple English</span></h1>
          <p class="hero-subtitle">
            Explore Data Structures &amp; Algorithms, Git &amp; GitHub, System Design, SQL &amp; Databases, Cloud &amp; DevOps, Data Science &amp; Engineering, and FastAPI Backend—complete with interactive sandboxes, visualizers, calculators, and real-world projects.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="MLForge.search.open()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Quick Search (Ctrl+K)
            </button>
            <a href="#ml/dashboard" class="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/></svg>
              Machine Learning Hub
            </a>
            <a href="#dsa/dashboard" class="btn btn-ghost" style="border: 1px solid var(--border-subtle);">
              DSA Hub
            </a>
          </div>
        </div>
      </section>

      <!-- Stats Grid -->
      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          </div>
          <div>
            <div class="stat-value">10</div>
            <div class="stat-label">Complete Engineering Tracks</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon cyan">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <div>
            <div class="stat-value">40+</div>
            <div class="stat-label">Interactive Tools &amp; Sandboxes</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon violet">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          </div>
          <div>
            <div class="stat-value">90+</div>
            <div class="stat-label">Real-World Projects &amp; Case Studies</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon emerald">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          </div>
          <div>
            <div class="stat-value">100%</div>
            <div class="stat-label">Fast, Private &amp; In Browser</div>
          </div>
        </div>
      </section>

      <!-- AI & Generative AI Highlight -->
      <section style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(192, 38, 211, 0.14) 0%, rgba(139, 92, 246, 0.10) 55%, rgba(6, 182, 212, 0.08) 100%); border: 1px solid rgba(232, 121, 249, 0.34); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge badge-genai" style="font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">NEW AI &amp; GENAI TRACK</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Beginner to Production LLM Engineering</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Artificial Intelligence &amp; Generative AI</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Complete 24-module roadmap covering AI search, math, NLP, Transformers, LLMs, Prompt Engineering, APIs, Vector DBs, RAG, LangChain, LangGraph, AI Agents, MCP, Fine-Tuning, Multimodal AI, OWASP Security, vLLM scaling, 6 interactive labs, 18 comparisons, and 27 real projects.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#genai/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #c026d3 0%, #7c3aed 100%); border: none;">
            Explore AI &amp; GenAI Hub &rarr;
          </a>
          <a href="#genai/labs" class="btn btn-secondary" style="border-color: rgba(232, 121, 249, 0.4); color: #f0abfc;">
            Interactive Labs (6)
          </a>
        </div>
      </section>

      <!-- Aptitude & Placements Highlight -->
      <section style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(249, 115, 22, 0.14) 0%, rgba(251, 146, 60, 0.08) 100%); border: 1px solid rgba(249, 115, 22, 0.34); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge" style="background: rgba(249, 115, 22, 0.2); color: #fb923c; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">NEW APTITUDE TRACK</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Beginner to Placement Ready</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Complete Aptitude Learning Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master Quantitative Aptitude, Logical Reasoning, Verbal Ability, Data Interpretation, Analytical Reasoning, Placement Prep (10 company categories), and Mental Math across 82 simple-English lessons, 360+ practice questions, and 8 timed mock tests.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#aptitude/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); border: none;">
            Explore Aptitude Hub &rarr;
          </a>
          <a href="#aptitude/mock-tests" class="btn btn-secondary" style="border-color: rgba(249, 115, 22, 0.4); color: #fb923c;">
            Mock Tests (8)
          </a>
        </div>
      </section>

      <!-- Machine Learning & Deep Learning Highlight -->
      <section style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(99, 102, 241, 0.14) 0%, rgba(139, 92, 246, 0.09) 100%); border: 1px solid rgba(139, 92, 246, 0.32); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge" style="background: rgba(99, 102, 241, 0.22); color: #a5b4fc; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">NEW ML &amp; DL TRACK</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Zero to Advanced &amp; Production MLOps</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Complete Machine Learning &amp; Deep Learning Roadmap</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master ML foundations, math intuition, NumPy/Pandas/Scikit-learn, preprocessing, supervised &amp; unsupervised algorithms, SHAP, neural nets, CNNs, Transformers, FastAPI/Docker/MLflow, 6 interactive labs, and 15 real-world projects.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#ml/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); border: none;">
            Explore ML Hub &rarr;
          </a>
          <a href="#ml/labs" class="btn btn-secondary" style="border-color: rgba(139, 92, 246, 0.4); color: #a5b4fc;">
            Interactive Labs (6)
          </a>
        </div>
      </section>

      <!-- FastAPI Backend Engineering Highlight -->
      <section style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(0, 150, 136, 0.14) 0%, rgba(16, 185, 129, 0.08) 100%); border: 1px solid rgba(20, 184, 166, 0.32); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge" style="background: rgba(20, 184, 166, 0.2); color: #14b8a6; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">BACKEND TRACK</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Beginner to Production &amp; Service Architecture</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">FastAPI Production Backend Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master ASGI, Pydantic v2, Dependency Injection, SQLAlchemy 2.0 + Alembic, JWT &amp; Argon2 Auth, WebSockets, Pytest, Docker, and Microservices across 26 modules, 10 interactive tools, and 21 real projects.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#fastapi/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #009688 0%, #10b981 100%); border: none;">
            Explore FastAPI Hub &rarr;
          </a>
          <a href="#fastapi/playground" class="btn btn-secondary" style="border-color: rgba(20, 184, 166, 0.4); color: #14b8a6;">
            Interactive Tools (10)
          </a>
        </div>
      </section>

      <!-- Data Science & Data Engineering Learning Track Highlight -->
      <section style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(20, 184, 166, 0.12) 0%, rgba(249, 115, 22, 0.08) 100%); border: 1px solid rgba(20, 184, 166, 0.3); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge" style="background: rgba(20, 184, 166, 0.2); color: #14b8a6; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">DATA TRACKS</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Dual Specialization Tracks</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Data Science &amp; Data Engineering Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master exploratory analytics, statistics, Pandas, and production pipelines, Spark, Airflow, Kafka, and Cloud Lakehouses with 23 in-depth topics, 22 interactive tools, and 33 real-world projects.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#dsde/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #0d9488 0%, #f97316 100%); border: none;">
            Explore DS &amp; DE Hub &rarr;
          </a>
          <a href="#dsde/calculators" class="btn btn-secondary" style="border-color: rgba(20, 184, 166, 0.4); color: #14b8a6;">
            Interactive Tools (22)
          </a>
        </div>
      </section>

      <!-- Cloud Computing & DevOps Learning Track Highlight -->
      <section style="margin-bottom: 2.5rem; background: linear-gradient(135deg, rgba(56, 189, 248, 0.08) 0%, rgba(129, 140, 248, 0.08) 100%); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge badge-cyan" style="font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">CLOUD &amp; INFRA</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Production-Ready Curriculum</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Cloud Computing &amp; DevOps Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master AWS, Docker, Kubernetes, Linux, CI/CD, Nginx, Terraform, and Observability with 34+ visual topics, 12 production deployment guides, 21 practical projects, and 10 interactive cloud cost calculators.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#devops/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%); border: none;">
            Explore Cloud &amp; DevOps &rarr;
          </a>
          <a href="#devops/calculators" class="btn btn-secondary">
            Cloud Calculators
          </a>
        </div>
      </section>

      <!-- All Learning Tracks Directory -->
      <section style="margin-bottom: 2.5rem;">
        <div class="section-header">
          <h2 class="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-primary);"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            Engineering Learning Tracks
          </h2>
        </div>

        <div class="dashboard-tools-grid">
          <a href="#genai/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-genai">AI &amp; GenAI</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">24 Modules • 27 Projects</span>
            </div>
            <h3 class="card-title">Artificial Intelligence &amp; Generative AI</h3>
            <p class="card-subtitle">Transformers, LLMs, Prompting, RAG, LangChain, LangGraph, Agents, MCP, LoRA, Multimodal, Eval, Security &amp; Deployment.</p>
          </a>

          <a href="#aptitude/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge" style="background:rgba(249,115,22,0.14);color:#fb923c;border:1px solid rgba(249,115,22,0.3);">Aptitude</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">7 Modules • 82 Lessons</span>
            </div>
            <h3 class="card-title">Aptitude &amp; Placement Prep</h3>
            <p class="card-subtitle">Quant, Logical Reasoning, Verbal, DI, Analytical, 10 company categories, Mental Math drill, 360+ Qs &amp; 8 timed mock tests.</p>
          </a>

          <a href="#ml/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-violet">ML &amp; DL</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">14 Modules • 15 Projects</span>
            </div>
            <h3 class="card-title">Machine Learning &amp; Deep Learning</h3>
            <p class="card-subtitle">Complete zero-to-advanced roadmap: math, preprocessing, classical ML, neural nets, Transformers, MLOps &amp; 6 interactive labs.</p>
          </a>

          <a href="#dsa/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-emerald">DSA</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">30+ Problems</span>
            </div>
            <h3 class="card-title">Data Structures &amp; Algorithms</h3>
            <p class="card-subtitle">Interactive algorithm visualizers, pattern guides, complexity cheat sheets, and curated interview problem bank.</p>
          </a>

          <a href="#git/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-violet">Git &amp; GitHub</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">40+ Commands</span>
            </div>
            <h3 class="card-title">Git &amp; GitHub Mastery</h3>
            <p class="card-subtitle">Branch DAG visualizers, merge conflict simulator, workflow practice lab, and searchable command reference.</p>
          </a>

          <a href="#sysdesign/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-amber">System Design</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">35+ Case Studies</span>
            </div>
            <h3 class="card-title">System Design (HLD &amp; LLD)</h3>
            <p class="card-subtitle">Architecture diagram playground, capacity calculators, load-balancer &amp; queue simulators, and SOLID LLD guides.</p>
          </a>

          <a href="#sql/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-cyan">SQL &amp; Databases</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">Live Sandbox</span>
            </div>
            <h3 class="card-title">SQL Mastery &amp; Databases</h3>
            <p class="card-subtitle">In-browser relational SQL execution sandbox, practice problems, 18 schema projects, and interview preparation.</p>
          </a>

          <a href="#devops/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-blue">Cloud &amp; DevOps</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">15 Diagrams</span>
            </div>
            <h3 class="card-title">Cloud Computing &amp; DevOps</h3>
            <p class="card-subtitle">AWS, Docker, Kubernetes, Linux, CI/CD, Terraform, and Nginx guides with deployment tutorials and calculators.</p>
          </a>

          <a href="#dsde/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-emerald">DS &amp; DE</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">33 Projects</span>
            </div>
            <h3 class="card-title">Data Science &amp; Engineering</h3>
            <p class="card-subtitle">Dual specialization paths, statistical calculators, pipeline visualizers, career roadmaps, and hands-on projects.</p>
          </a>

          <a href="#fastapi/dashboard" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-cyan">FastAPI</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">26 Modules</span>
            </div>
            <h3 class="card-title">FastAPI Backend Engineering</h3>
            <p class="card-subtitle">Async Python APIs, Pydantic v2, SQLAlchemy 2.0, JWT auth, WebSockets, Pytest, and production backend projects.</p>
          </a>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // View 2: Bookmarks
  // =========================================================================
  function renderBookmarks() {
    const bookmarks = MLForge.storage.getBookmarks();

    contentArea.innerHTML = `
      <div class="bookmarks-header">
        <div>
          <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">Saved Bookmarks &amp; Favorites</h1>
          <p style="color: var(--text-secondary); max-width: 650px;">
            Your bookmarked lessons, problems, and tools are preserved securely in your browser's LocalStorage.
          </p>
        </div>
        ${bookmarks.length > 0 ? `
          <button class="btn btn-secondary btn-sm" onclick="MLForge.storage.clearBookmarks(); MLForge.ui.updateBookmarkBadge(); MLForge.router.init(); MLForge.ui.showToast('All bookmarks cleared', 'info');">
            Clear All Bookmarks
          </button>
        ` : ''}
      </div>

      ${bookmarks.length === 0 ? `
        <div class="card" style="padding: 4rem 2rem; text-align: center;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-muted); margin: 0 auto 1rem;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.5rem;">No Bookmarks Saved Yet</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 420px; margin: 0 auto 1.5rem;">
            Bookmark topics, problems, or tools across any learning track to pin them here for quick access.
          </p>
          <a href="#dashboard" class="btn btn-primary">Explore Learning Tracks</a>
        </div>
      ` : `
        <div class="bookmarks-grid">
          ${bookmarks.map(b => `
            <div class="card">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
                <span class="badge ${b.type === 'calculator' ? 'badge-cyan' : b.type === 'formula' ? 'badge-amber' : 'badge-violet'}">${b.type}</span>
                <button class="btn-icon-only" title="Remove bookmark" onclick="MLForge.storage.removeBookmark('${b.id}', '${b.type}'); MLForge.ui.updateBookmarkBadge(); MLForge.router.init();">✕</button>
              </div>
              <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.75rem;">${b.title}</h3>
              <a href="${b.link}" class="btn btn-sm btn-secondary" style="width: 100%;">Open Tool ↗</a>
            </div>
          `).join('')}
        </div>
      `}
    `;
  }

  return {
    init,
    toggleBookmark(btn) {
      const id = btn.getAttribute('data-id');
      const type = btn.getAttribute('data-type') || 'topic';
      const title = btn.getAttribute('data-title') || id;
      const link = btn.getAttribute('data-link') || `#dashboard`;

      const isAdded = MLForge.storage.toggleBookmark({ id, type, title, link });
      btn.textContent = isAdded ? '★' : '☆';
      MLForge.ui.updateBookmarkBadge();
      MLForge.ui.showToast(isAdded ? `Saved "${title}" to bookmarks` : `Removed from bookmarks`, isAdded ? 'success' : 'info');
    }
  };
})();
