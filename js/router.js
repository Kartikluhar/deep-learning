/**
 * MLForge Client-Side View Router & Dynamic Page Renderer
 * Comprehensive implementation of all workspace views.
 */

window.MLForge = window.MLForge || {};

MLForge.router = (function () {
  let contentArea = null;
  let activeCurriculumSection = 'all';

  function init() {
    contentArea = document.getElementById('content-area');
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  function handleRoute() {
    const hash = window.location.hash || '#dashboard';
    const parts = hash.slice(1).split('/');
    const route = parts[0] || 'dashboard';
    const param = parts[1] || null;

    updateSidebarActiveState(route, param);
    MLForge.ui.closeMobileMenu();

    switch (route) {
      case 'dashboard':
        renderDashboard();
        break;
      case 'calculators':
        renderCalculators(param);
        break;
      case 'playground':
        renderPlaygrounds(param);
        break;
      case 'topics':
        if (param) {
          const allTopics = (MLForge.data && MLForge.data.topics) ? MLForge.data.topics : [];
          const found = allTopics.find(t => t.id === param);
          if (found) {
            activeCurriculumSection = found.section;
          }
        }
        renderTopics(param);
        break;
      case 'formulas':
        renderFormulas(param);
        break;
      case 'code':
        renderCodeExamples(param);
        break;
      case 'bookmarks':
        renderBookmarks();
        break;
      case 'math-verification':
        renderMathVerification();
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
      default:
        renderDashboard();
        break;
    }

    if (!param) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    MLForge.ui.updateContextPanel();

    if (window.MLForge && window.MLForge.math) {
      window.MLForge.math.render(contentArea);
    }
  }

  function updateSidebarActiveState(route, param) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });

    if (route === 'topics') {
      const allTopics = (MLForge.data && MLForge.data.topics) ? MLForge.data.topics : [];
      const current = allTopics.find(t => t.id === param) || allTopics[0];
      const section = current ? current.section : 'Machine Learning';

      if (section === 'Deep Learning') {
        const dlNav = document.getElementById('nav-topic-dl');
        if (dlNav) dlNav.classList.add('active');
      } else if (section === 'Mathematics') {
        const mathNav = document.getElementById('nav-topic-math');
        if (mathNav) mathNav.classList.add('active');
      } else {
        const mlNav = document.getElementById('nav-topic-ml');
        if (mlNav) mlNav.classList.add('active');
      }
    } else {
      document.querySelectorAll('.nav-item').forEach(item => {
        const href = item.getAttribute('href') || '';
        if (href.startsWith(`#${route}`)) {
          item.classList.add('active');
        }
      });
    }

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
      <!-- Hero Banner -->
      <section class="dashboard-hero">
        <div class="hero-glow-blob"></div>
        <div class="hero-content">
          <div class="hero-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
            MLForge • Clear AI/ML Learning Platform
          </div>
          <h1 class="hero-title">Learn AI & Machine Learning in <span>Simple English</span></h1>
          <p class="hero-subtitle">
            Understand how artificial intelligence, neural networks, algorithms, and math actually work. Everything is explained step by step with daily life examples, interactive visual tools, and clear formulas anyone can follow.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="MLForge.search.open()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Quick Search (Ctrl+K)
            </button>
            <a href="#playground/neuron" class="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Try Visual Playgrounds
            </a>
            <a href="#calculators" class="btn btn-ghost" style="border: 1px solid var(--border-subtle);">
              Explore Calculators
            </a>
          </div>
        </div>
      </section>

      <!-- Stats Grid -->
      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
          </div>
          <div>
            <div class="stat-value">21+</div>
            <div class="stat-label">Step-by-Step Calculators</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon cyan">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          </div>
          <div>
            <div class="stat-value">6</div>
            <div class="stat-label">Interactive Playgrounds</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon violet">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          </div>
          <div>
            <div class="stat-value">22</div>
            <div class="stat-label">Formulas Explained Simply</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon emerald">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          </div>
          <div>
            <div class="stat-value">100%</div>
            <div class="stat-label">Fast, Private & In Browser</div>
          </div>
        </div>
      </section>

      <!-- Live Interactive Dashboard Concept Preview -->
      <section class="mini-concept-box">
        <div class="mini-concept-header">
          <div>
            <h3 style="font-size: 1.05rem; font-weight: 700;">Live Example: How an Artificial Neuron Calculates an Output</h3>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Move the slider to change the input signal (x) and see the neuron calculate its output in real time.</p>
          </div>
          <a href="#playground/neuron" class="btn btn-sm btn-secondary">Open Full Playground ↗</a>
        </div>
        <div class="mini-concept-body">
          <div>
            <div class="form-group">
              <div class="form-label"><span>Input Signal (x)</span> <span id="dash-mini-x-val" class="range-val">1.5</span></div>
              <input type="range" id="dash-mini-x" class="range-input" min="-4" max="4" step="0.2" value="1.5">
            </div>
            <div style="font-size: 0.825rem; color: var(--text-secondary); line-height: 1.5;">
              Weighted Sum: <code style="color: var(--color-accent-cyan);">z = 1.2x - 0.4</code><br>
              Sigmoid Output: <code id="dash-mini-output" style="color: #10b981; font-weight: 700;">σ(z) = 0.8022</code>
            </div>
          </div>
          <svg id="dash-mini-svg" viewBox="0 0 320 120" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 120px; background: var(--bg-app); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);"></svg>
        </div>
      </section>

      <!-- FastAPI Backend Engineering Highlight -->
      <section style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(0, 150, 136, 0.14) 0%, rgba(16, 185, 129, 0.08) 100%); border: 1px solid rgba(20, 184, 166, 0.32); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span class="badge" style="background: rgba(20, 184, 166, 0.2); color: #14b8a6; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">NEW BACKEND TRACK</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Beginner to Production &amp; AI/ML Serving</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">FastAPI Production Backend Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master ASGI, Pydantic v2, Dependency Injection, SQLAlchemy 2.0 + Alembic, JWT &amp; Argon2 Auth, WebSockets, Pytest, Docker, Microservices, and AI/ML Model Serving across 26 modules, 10 interactive tools, and 21 real projects.</p>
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
            <span class="badge" style="background: rgba(20, 184, 166, 0.2); color: #14b8a6; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">NEW MAJOR SECTION</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Dual Specialization Tracks</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Data Science &amp; Data Engineering Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master the complete spectrum from exploratory analytics, statistics, Pandas, and ML modeling to production pipelines, Spark, Airflow, Kafka, and Cloud Lakehouses with 23 in-depth topics, 22 interactive tools, and 33 real-world projects.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#dsde/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #0d9488 0%, #f97316 100%); border: none;">
            Explore DS &amp; DE Hub →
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
            <span class="badge badge-cyan" style="font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;">NEW MAJOR TRACK</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Production-Ready Curriculum</span>
          </div>
          <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">Cloud Computing & DevOps Platform</h2>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">Master AWS, Docker, Kubernetes, Linux, CI/CD, Nginx, Terraform, and Observability with 34+ visual topics, 12 production deployment guides, 21 practical projects, and 10 interactive cloud cost calculators.</p>
        </div>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="#devops/dashboard" class="btn btn-primary" style="background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%); border: none;">
            Explore Cloud & DevOps →
          </a>
          <a href="#devops/calculators" class="btn btn-secondary">
            Cloud Calculators
          </a>
        </div>
      </section>

      <!-- Quick Access Featured Calculators -->
      <section style="margin-bottom: 2.5rem;">
        <div class="section-header">
          <h2 class="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-primary);"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/></svg>
            Popular AI & ML Calculators
          </h2>
          <a href="#calculators" class="btn btn-sm btn-ghost">View All Calculators →</a>
        </div>

        <div class="dashboard-tools-grid">
          <a href="#calculators/neuron-calc" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-cyan">Neural Network</span>
              <button class="btn-icon-only bookmark-toggle-btn" data-id="neuron-calc" data-type="calculator" data-title="Neuron Output Calculator" onclick="event.preventDefault(); MLForge.router.toggleBookmark(this);">
                ${MLForge.storage.isBookmarked('neuron-calc') ? '★' : '☆'}
              </button>
            </div>
            <h3 class="card-title">Neuron Output Calculator</h3>
            <p class="card-subtitle">Calculate the weighted sum and see how activation functions like Sigmoid, ReLU, and Tanh determine the output.</p>
          </a>

          <a href="#calculators/classification-metrics-calc" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-blue">Machine Learning</span>
              <button class="btn-icon-only bookmark-toggle-btn" data-id="classification-metrics-calc" data-type="calculator" data-title="Classification & Confusion Matrix" onclick="event.preventDefault(); MLForge.router.toggleBookmark(this);">
                ${MLForge.storage.isBookmarked('classification-metrics-calc') ? '★' : '☆'}
              </button>
            </div>
            <h3 class="card-title">Confusion Matrix & Metrics</h3>
            <p class="card-subtitle">Enter True and False counts to calculate Accuracy, Precision, Recall, and F1-Score step by step.</p>
          </a>

          <a href="#calculators/tensor-shape-calc" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-violet">Deep Learning</span>
              <button class="btn-icon-only bookmark-toggle-btn" data-id="tensor-shape-calc" data-type="calculator" data-title="Tensor Shape Calculator" onclick="event.preventDefault(); MLForge.router.toggleBookmark(this);">
                ${MLForge.storage.isBookmarked('tensor-shape-calc') ? '★' : '☆'}
              </button>
            </div>
            <h3 class="card-title">CNN Output Shape Calculator</h3>
            <p class="card-subtitle">Calculate the new image height and width after applying a convolution filter with stride and padding.</p>
          </a>

          <a href="#calculators/vram-estimator-calc" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-amber">Hardware & Memory</span>
              <button class="btn-icon-only bookmark-toggle-btn" data-id="vram-estimator-calc" data-type="calculator" data-title="GPU VRAM & Memory Estimator" onclick="event.preventDefault(); MLForge.router.toggleBookmark(this);">
                ${MLForge.storage.isBookmarked('vram-estimator-calc') ? '★' : '☆'}
              </button>
            </div>
            <h3 class="card-title">GPU VRAM Memory Estimator</h3>
            <p class="card-subtitle">Estimate how many gigabytes of GPU memory your model needs for training or serving with different precisions.</p>
          </a>

          <a href="#calculators/loss-calc" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-rose">Loss Functions</span>
              <button class="btn-icon-only bookmark-toggle-btn" data-id="loss-calc" data-type="calculator" data-title="Loss Function Calculator" onclick="event.preventDefault(); MLForge.router.toggleBookmark(this);">
                ${MLForge.storage.isBookmarked('loss-calc') ? '★' : '☆'}
              </button>
            </div>
            <h3 class="card-title">Loss Function Calculator</h3>
            <p class="card-subtitle">Calculate prediction mistakes using Mean Squared Error (MSE), Huber loss, or Binary Cross-Entropy.</p>
          </a>

          <a href="#calculators/gradient-descent-calc" class="card card-interactive">
            <div class="card-header">
              <span class="badge badge-emerald">Optimization</span>
              <button class="btn-icon-only bookmark-toggle-btn" data-id="gradient-descent-calc" data-type="calculator" data-title="Gradient Descent Calculator" onclick="event.preventDefault(); MLForge.router.toggleBookmark(this);">
                ${MLForge.storage.isBookmarked('gradient-descent-calc') ? '★' : '☆'}
              </button>
            </div>
            <h3 class="card-title">Gradient Descent Step Calculator</h3>
            <p class="card-subtitle">Calculate how weights update to reduce errors: New Weight = Old Weight − (Learning Rate × Gradient).</p>
          </a>
        </div>
      </section>

      <!-- Featured Topics & Formulas Section -->
      <section class="dashboard-dual-columns">
        <div>
          <div class="section-header">
            <h2 class="section-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-violet);"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/></svg>
              Core Topics Explained
            </h2>
            <a href="#topics" class="btn btn-sm btn-ghost">All Topics →</a>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${(MLForge.data.topics || []).slice(0, 4).map(t => `
              <a href="#topics/${t.id}" class="card card-interactive" style="padding: 1rem;">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.25rem;">
                  <span style="font-weight: 600; font-size: 0.95rem; color: var(--text-main); word-break: break-word;">${t.title}</span>
                  <span class="badge badge-blue" style="font-size: 0.65rem; flex-shrink: 0;">${t.section}</span>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.4;">${t.summary}</p>
              </a>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="section-header">
            <h2 class="section-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-cyan);"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Quick Formula Reference
            </h2>
            <a href="#formulas" class="btn btn-sm btn-ghost">Formula Library →</a>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${(MLForge.data.formulas || []).slice(0, 4).map(f => `
              <div class="card" style="padding: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.35rem;">
                  <span style="font-weight: 600; font-size: 0.9rem; color: var(--text-main); word-break: break-word;">${f.name}</span>
                  <a href="#calculators/${f.calculatorId}" class="btn btn-sm btn-ghost" style="padding: 2px 6px; font-size: 0.7rem; color: var(--color-accent-cyan); flex-shrink: 0;">Calc ↗</a>
                </div>
                <div class="math-block" style="padding: 0.45rem 0.75rem; font-size: 0.9rem; margin: 0.35rem 0;">\\[${f.latex || f.expression}\\]</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${f.whenToUse.slice(0, 80)}...</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;

    initDashboardMiniWidget();
  }

  function initDashboardMiniWidget() {
    const slider = document.getElementById('dash-mini-x');
    const valReadout = document.getElementById('dash-mini-x-val');
    const outReadout = document.getElementById('dash-mini-output');
    const svg = document.getElementById('dash-mini-svg');

    if (!slider || !svg) return;

    function updateMini() {
      const x = Number(slider.value);
      valReadout.textContent = x.toFixed(1);
      const z = 1.2 * x - 0.4;
      const a = 1 / (1 + Math.exp(-z));
      outReadout.textContent = `σ(${z.toFixed(2)}) = ${a.toFixed(4)}`;

      const color = a > 0.5 ? '#10b981' : '#38bdf8';
      svg.innerHTML = `
        <line x1="40" y1="60" x2="160" y2="60" stroke="#38bdf8" stroke-width="${Math.max(2, Math.abs(x)*2.5)}" stroke-linecap="round"/>
        <line x1="160" y1="60" x2="280" y2="60" stroke="${color}" stroke-width="${Math.max(2, a*8)}" stroke-linecap="round"/>
        <circle cx="40" cy="60" r="18" fill="#111827" stroke="#38bdf8" stroke-width="2"/>
        <text x="40" y="64" font-family="monospace" font-size="11" fill="#fff" text-anchor="middle">${x.toFixed(1)}</text>
        <circle cx="160" cy="60" r="32" fill="#111827" stroke="${color}" stroke-width="2.5"/>
        <text x="160" y="58" font-family="sans-serif" font-size="9" fill="#94a3b8" text-anchor="middle">z = ${z.toFixed(1)}</text>
        <text x="160" y="72" font-family="monospace" font-size="11" fill="#f1f5f9" font-weight="700" text-anchor="middle">σ(z)</text>
        <circle cx="280" cy="60" r="22" fill="#111827" stroke="${color}" stroke-width="2"/>
        <text x="280" y="65" font-family="monospace" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">${a.toFixed(2)}</text>
      `;
    }

    slider.addEventListener('input', updateMini);
    updateMini();
  }

  // =========================================================================
  // View 2: Calculators
  // =========================================================================
  function renderCalculators(activeId) {
    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">AI & Machine Learning Calculators</h1>
        <p style="color: var(--text-secondary); max-width: 780px;">
          Interactive step-by-step mathematical calculators. Enter your own numbers to see the exact calculations, step-by-step arithmetic, and results explained in plain English.
        </p>
      </div>

      <!-- Category Filter Tabs -->
      <div class="calc-nav-tabs">
        <button class="calc-nav-btn active" data-filter="all">All Calculators</button>
        <button class="calc-nav-btn" data-filter="nn">Neural Networks</button>
        <button class="calc-nav-btn" data-filter="ml">Machine Learning</button>
        <button class="calc-nav-btn" data-filter="math">Mathematics & Probability</button>
        <button class="calc-nav-btn" data-filter="planning">Project Planning & GPU</button>
      </div>

      <div id="calculators-container" style="display: flex; flex-direction: column; gap: 2rem;">
        <!-- 1. Neuron Output Calculator -->
        <div class="calculator-wrapper" id="neuron-calc" data-cat="nn">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-cyan" style="margin-bottom: 0.4rem;">Neural Network</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Neuron Output & Activation Calculator</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Calculate a single neuron's weighted sum and its final output after applying an activation function.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="neuron-calc" data-type="calculator" data-title="Neuron Output Calculator">
              ${MLForge.storage.isBookmarked('neuron-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[z = \\sum_{i=1}^n w_i x_i + b \\quad\\implies\\quad a = f(z)\\]
          </div>
          <div class="form-grid-3">
            <div class="form-group">
              <label class="form-label">Inputs (x) (comma-separated)</label>
              <input type="text" id="c-neuron-inputs" class="form-input font-mono" value="2.0, -1.0, 3.5">
              <span class="input-hint">The incoming numbers entering the neuron</span>
            </div>
            <div class="form-group">
              <label class="form-label">Weights (w) (comma-separated)</label>
              <input type="text" id="c-neuron-weights" class="form-input font-mono" value="0.5, 2.0, -0.4">
              <span class="input-hint">Importance factor for each input</span>
            </div>
            <div class="form-group">
              <label class="form-label">Bias Offset (b)</label>
              <input type="number" id="c-neuron-bias" class="form-input font-mono" value="1.2" step="0.1">
              <span class="input-hint">Number added to shift the total</span>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">Activation Function f(z)</label>
              <select id="c-neuron-act" class="form-select">
                <option value="sigmoid" selected>Sigmoid: outputs a probability between 0 and 1</option>
                <option value="relu">ReLU: max(0, z) — keeps positives, changes negatives to 0</option>
                <option value="tanh">Tanh: smooth S-curve between -1 and +1</option>
                <option value="leaky_relu">Leaky ReLU: keeps a tiny slope (0.01) for negatives</option>
                <option value="linear">Linear: keeps raw weighted sum without change</option>
              </select>
            </div>
            <div style="display: flex; align-items: flex-end; margin-bottom: 1rem;">
              <button id="c-neuron-btn" class="btn btn-primary" style="width: 100%;">Calculate Output Step-by-Step</button>
            </div>
          </div>
          <div id="c-neuron-result"></div>
        </div>

        <!-- 2. Classification Metrics & Confusion Matrix -->
        <div class="calculator-wrapper" id="classification-metrics-calc" data-cat="ml">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-blue" style="margin-bottom: 0.4rem;">Machine Learning</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Confusion Matrix & Accuracy Metrics</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Enter correct and incorrect prediction counts to see Accuracy, Precision, Recall, and F1-Score.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="classification-metrics-calc" data-type="calculator" data-title="Classification Metrics">
              ${MLForge.storage.isBookmarked('classification-metrics-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[\\text{Precision} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}, \\quad \\text{Recall} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}, \\quad F_1 = 2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}\\]
          </div>
          <div class="form-grid-4">
            <div class="form-group">
              <label class="form-label">True Positives (TP)</label>
              <input type="number" id="c-cm-tp" class="form-input font-mono" value="85" min="0">
              <span class="input-hint">Correct positive alarms</span>
            </div>
            <div class="form-group">
              <label class="form-label">False Positives (FP)</label>
              <input type="number" id="c-cm-fp" class="form-input font-mono" value="15" min="0">
              <span class="input-hint">False alarms</span>
            </div>
            <div class="form-group">
              <label class="form-label">False Negatives (FN)</label>
              <input type="number" id="c-cm-fn" class="form-input font-mono" value="10" min="0">
              <span class="input-hint">Missed positive cases</span>
            </div>
            <div class="form-group">
              <label class="form-label">True Negatives (TN)</label>
              <input type="number" id="c-cm-tn" class="form-input font-mono" value="90" min="0">
              <span class="input-hint">Correct negative cases</span>
            </div>
          </div>
          <button id="c-cm-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Evaluate All Metrics</button>
          <div id="c-cm-result"></div>
        </div>

        <!-- 3. CNN Tensor Shape Calculator -->
        <div class="calculator-wrapper" id="tensor-shape-calc" data-cat="nn">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-violet" style="margin-bottom: 0.4rem;">Deep Learning</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">CNN 2D Convolution / Pooling Output Size</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Calculate the new image width and height after sliding a convolutional filter or pooling window.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="tensor-shape-calc" data-type="calculator" data-title="Tensor Shape Calculator">
              ${MLForge.storage.isBookmarked('tensor-shape-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[O = \\left\\lfloor \\frac{\\text{Input} - \\text{Kernel} + 2 \\cdot \\text{Padding}}{\\text{Stride}} \\right\\rfloor + 1\\]
          </div>
          <div class="form-grid-4">
            <div class="form-group">
              <label class="form-label">Input Height (pixels)</label>
              <input type="number" id="c-ts-h" class="form-input font-mono" value="224" min="1">
            </div>
            <div class="form-group">
              <label class="form-label">Input Width (pixels)</label>
              <input type="number" id="c-ts-w" class="form-input font-mono" value="224" min="1">
            </div>
            <div class="form-group">
              <label class="form-label">Filter Size (K × K)</label>
              <input type="number" id="c-ts-k" class="form-input font-mono" value="7" min="1">
            </div>
            <div class="form-group">
              <label class="form-label">Stride (pixel jump)</label>
              <input type="number" id="c-ts-s" class="form-input font-mono" value="2" min="1">
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">Padding (border pixels)</label>
              <input type="number" id="c-ts-p" class="form-input font-mono" value="3" min="0">
            </div>
            <div style="display: flex; align-items: flex-end; margin-bottom: 1rem;">
              <button id="c-ts-btn" class="btn btn-primary" style="width: 100%;">Calculate Output Dimensions</button>
            </div>
          </div>
          <div id="c-ts-result"></div>
        </div>

        <!-- 4. Loss Function Calculator -->
        <div class="calculator-wrapper" id="loss-calc" data-cat="nn">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-rose" style="margin-bottom: 0.4rem;">Loss Functions</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Loss Function Calculator (Prediction Error)</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Compare true answers against model predictions to calculate Mean Squared Error, Huber loss, or Cross-Entropy.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="loss-calc" data-type="calculator" data-title="Loss Function Calculator">
              ${MLForge.storage.isBookmarked('loss-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[\\text{MSE} = \\frac{1}{n}\\sum_{i=1}^n (y_i - \\hat{y}_i)^2, \\quad \\text{BCE} = -\\frac{1}{n}\\sum_{i=1}^n \\left[y_i \\ln(p_i) + (1-y_i)\\ln(1-p_i)\\right]\\]
          </div>
          <div class="form-grid-3">
            <div class="form-group">
              <label class="form-label">True Answers y (comma-separated)</label>
              <input type="text" id="c-loss-true" class="form-input font-mono" value="1.0, 0.0, 1.0, 1.0">
            </div>
            <div class="form-group">
              <label class="form-label">Predictions ŷ (comma-separated)</label>
              <input type="text" id="c-loss-pred" class="form-input font-mono" value="0.9, 0.1, 0.8, 0.4">
            </div>
            <div class="form-group">
              <label class="form-label">Error Formula (Loss)</label>
              <select id="c-loss-type" class="form-select">
                <option value="bce" selected>Binary Cross-Entropy (for yes/no classification)</option>
                <option value="mse">Mean Squared Error (MSE for regression prices)</option>
                <option value="mae">Mean Absolute Error (MAE - average absolute gap)</option>
                <option value="huber">Huber Loss (gentle with wild outliers)</option>
              </select>
            </div>
          </div>
          <button id="c-loss-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Compute Loss Step-by-Step</button>
          <div id="c-loss-result"></div>
        </div>

        <!-- 5. GPU VRAM & Memory Estimator -->
        <div class="calculator-wrapper" id="vram-estimator-calc" data-cat="planning">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-amber" style="margin-bottom: 0.4rem;">Project Planning & Hardware</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">GPU VRAM Memory Estimator</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Estimate how many gigabytes of graphics card memory your model needs to train or make predictions.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="vram-estimator-calc" data-type="calculator" data-title="GPU VRAM Estimator">
              ${MLForge.storage.isBookmarked('vram-estimator-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[\\text{VRAM} \\approx (\\text{Params} \\times \\text{Bytes}) + \\text{Gradients} + \\text{Moments (Adam = 8B)} + \\text{Context Buffer}\\]
          </div>
          <div class="form-grid-4">
            <div class="form-group">
              <label class="form-label">Model Parameters (Billions)</label>
              <input type="number" id="c-vram-params" class="form-input font-mono" value="7.0" step="0.5" min="0.1">
              <span class="input-hint">e.g. 7.0 for a 7B LLM</span>
            </div>
            <div class="form-group">
              <label class="form-label">Number Precision</label>
              <select id="c-vram-prec" class="form-select">
                <option value="fp16" selected>FP16 / BF16 (2 bytes per weight)</option>
                <option value="fp32">FP32 Full (4 bytes per weight)</option>
                <option value="int8">INT8 Quantized (1 byte per weight)</option>
                <option value="int4">INT4 Quantized (0.5 byte per weight)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Task Type</label>
              <select id="c-vram-mode" class="form-select">
                <option value="inference" selected>Inference (Running predictions)</option>
                <option value="training">Training (Weights + Gradients + Adam)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Batch Size</label>
              <input type="number" id="c-vram-batch" class="form-input font-mono" value="1" min="1">
              <span class="input-hint">Examples processed together</span>
            </div>
          </div>
          <button id="c-vram-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Estimate Required VRAM</button>
          <div id="c-vram-result"></div>
        </div>

        <!-- 6. Gradient Descent Calculator -->
        <div class="calculator-wrapper" id="gradient-descent-calc" data-cat="nn">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-emerald" style="margin-bottom: 0.4rem;">Optimization</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Gradient Descent Step Calculator</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Calculate how a weight changes in one optimization step: New Weight = Old Weight − (Learning Rate × Gradient).</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="gradient-descent-calc" data-type="calculator" data-title="Gradient Descent Calculator">
              ${MLForge.storage.isBookmarked('gradient-descent-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[\\theta_{\\text{new}} = \\theta_{\\text{old}} - \\eta \\nabla J(\\theta), \\quad v_t = \\gamma v_{t-1} + \\eta \\nabla J(\\theta)\\]
          </div>
          <div class="form-grid-4">
            <div class="form-group">
              <label class="form-label">Current Weight (θ_old)</label>
              <input type="number" id="c-gd-param" class="form-input font-mono" value="2.5" step="0.1">
            </div>
            <div class="form-group">
              <label class="form-label">Gradient Slope (∇J)</label>
              <input type="number" id="c-gd-grad" class="form-input font-mono" value="1.8" step="0.1">
              <span class="input-hint">Direction and steepness of error</span>
            </div>
            <div class="form-group">
              <label class="form-label">Learning Rate (η)</label>
              <input type="number" id="c-gd-lr" class="form-input font-mono" value="0.1" step="0.01">
              <span class="input-hint">How big a step to take</span>
            </div>
            <div class="form-group">
              <label class="form-label">Momentum Factor (γ)</label>
              <input type="number" id="c-gd-mom" class="form-input font-mono" value="0.9" step="0.05">
              <span class="input-hint">Carry-over velocity (0 to 1)</span>
            </div>
          </div>
          <button id="c-gd-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Compute New Weight Step</button>
          <div id="c-gd-result"></div>
        </div>

        <!-- 7. Bayes' Theorem Calculator -->
        <div class="calculator-wrapper" id="bayes-calc" data-cat="math">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-cyan" style="margin-bottom: 0.4rem;">Probability & Math</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Bayes' Rule Probability Calculator</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Calculate the updated probability of an event after observing new test results or evidence.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="bayes-calc" data-type="calculator" data-title="Bayes Theorem Calculator">
              ${MLForge.storage.isBookmarked('bayes-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)} = \\frac{P(B|A) \\cdot P(A)}{P(B|A)P(A) + P(B|\\neg A)P(\\neg A)}\\]
          </div>
          <div class="form-grid-3">
            <div class="form-group">
              <label class="form-label">Prior Probability P(A)</label>
              <input type="number" id="c-bayes-prior" class="form-input font-mono" value="0.01" step="0.001">
              <span class="input-hint">e.g. 0.01 (1% base rate)</span>
            </div>
            <div class="form-group">
              <label class="form-label">Test Sensitivity P(B|A)</label>
              <input type="number" id="c-bayes-sens" class="form-input font-mono" value="0.95" step="0.01">
              <span class="input-hint">True positive detection rate (95%)</span>
            </div>
            <div class="form-group">
              <label class="form-label">False Alarm Rate P(B|¬A)</label>
              <input type="number" id="c-bayes-fp" class="form-input font-mono" value="0.05" step="0.01">
              <span class="input-hint">False positive rate on healthy people (5%)</span>
            </div>
          </div>
          <button id="c-bayes-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Calculate Updated Probability P(A|B)</button>
          <div id="c-bayes-result"></div>
        </div>

        <!-- 8. Train / Val / Test Split Calculator -->
        <div class="calculator-wrapper" id="dataset-split-calc" data-cat="planning">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-amber" style="margin-bottom: 0.4rem;">Project Planning</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Dataset Split Planner (Train, Val, Test)</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Partition your dataset into exact sample counts totaling 100%.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="dataset-split-calc" data-type="calculator" data-title="Dataset Split Planner">
              ${MLForge.storage.isBookmarked('dataset-split-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[N_{\\text{total}} = N_{\\text{train}} + N_{\\text{val}} + N_{\\text{test}}, \\quad \\text{Ratio}_{\\text{train}} + \\text{Ratio}_{\\text{val}} + \\text{Ratio}_{\\text{test}} = 100\\%\\]
          </div>
          <div class="form-grid-4">
            <div class="form-group">
              <label class="form-label">Total Examples in Dataset</label>
              <input type="number" id="c-split-total" class="form-input font-mono" value="50000" min="1">
            </div>
            <div class="form-group">
              <label class="form-label">Train % (to learn)</label>
              <input type="number" id="c-split-train" class="form-input font-mono" value="70" min="1" max="98">
            </div>
            <div class="form-group">
              <label class="form-label">Validation % (to tune)</label>
              <input type="number" id="c-split-val" class="form-input font-mono" value="15" min="1" max="98">
            </div>
            <div class="form-group">
              <label class="form-label">Test % (final exam)</label>
              <input type="number" id="c-split-test" class="form-input font-mono" value="15" min="1" max="98">
            </div>
          </div>
          <button id="c-split-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Compute Split Counts</button>
          <div id="c-split-result"></div>
        </div>

        <!-- 9. Cosine Similarity Calculator -->
        <div class="calculator-wrapper" id="cosine-calc" data-cat="math">
          <div class="calc-header-meta">
            <div>
              <span class="badge badge-violet" style="margin-bottom: 0.4rem;">Mathematics & Embeddings</span>
              <h2 style="font-size: 1.35rem; font-weight: 700;">Cosine Similarity Calculator</h2>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">Measure how closely two vector embeddings point in the same direction.</p>
            </div>
            <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="cosine-calc" data-type="calculator" data-title="Cosine Similarity Calculator">
              ${MLForge.storage.isBookmarked('cosine-calc') ? '★' : '☆'}
            </button>
          </div>
          <div class="calc-formula-ref">
            \\[\\cos(\\theta) = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\| \\, \\|\\mathbf{v}\\|} = \\frac{\\sum_{i=1}^n u_i v_i}{\\sqrt{\\sum_{i=1}^n u_i^2} \\cdot \\sqrt{\\sum_{i=1}^n v_i^2}}\\]
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">Vector A (comma-separated numbers)</label>
              <input type="text" id="c-cos-a" class="form-input font-mono" value="1.0, 2.0, 3.0, 0.5">
            </div>
            <div class="form-group">
              <label class="form-label">Vector B (comma-separated numbers)</label>
              <input type="text" id="c-cos-b" class="form-input font-mono" value="2.0, 4.0, 6.0, 1.0">
            </div>
          </div>
          <button id="c-cos-btn" class="btn btn-primary" style="margin-bottom: 1rem;">Calculate Cosine Similarity</button>
          <div id="c-cos-result"></div>
        </div>
      </div>
    `;

    bindCalculatorActions();
    bindCalculatorFilters();

    // If activeId specified, scroll to it smoothly
    if (activeId) {
      setTimeout(() => {
        const target = document.getElementById(activeId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.style.boxShadow = "0 0 20px var(--color-primary-glow)";
          setTimeout(() => target.style.boxShadow = "", 2000);
        }
      }, 100);
    }
  }

  function bindCalculatorFilters() {
    const filterBtns = document.querySelectorAll('.calc-nav-btn');
    const calcWrappers = document.querySelectorAll('.calculator-wrapper');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        const filter = btn.getAttribute('data-filter');

        calcWrappers.forEach(cw => {
          const cat = cw.getAttribute('data-cat');
          if (filter === 'all' || cat === filter) {
            cw.style.display = 'block';
          } else {
            cw.style.display = 'none';
          }
        });
      });
    });
  }

  function bindCalculatorActions() {
    // 1. Neuron Output
    const nBtn = document.getElementById('c-neuron-btn');
    if (nBtn) {
      const calcNeuron = () => {
        try {
          const inVals = document.getElementById('c-neuron-inputs').value.split(',').map(s => s.trim());
          const wVals = document.getElementById('c-neuron-weights').value.split(',').map(s => s.trim());
          const bias = document.getElementById('c-neuron-bias').value;
          const act = document.getElementById('c-neuron-act').value;

          const res = MLForge.calculators.nn.calculateNeuronOutput(inVals, wVals, bias, act);
          renderCalcResult('c-neuron-result', res.output.toFixed(4), "Activated Output a = f(z)", res.steps);
          MLForge.storage.addRecent({ id: 'neuron-calc', title: 'Neuron Output Calculator', type: 'calculator', link: '#calculators/neuron-calc' });
        } catch (e) {
          renderCalcError('c-neuron-result', e.message);
        }
      };
      nBtn.addEventListener('click', calcNeuron);
      calcNeuron(); // run once on load
    }

    // 2. Classification Metrics
    const cmBtn = document.getElementById('c-cm-btn');
    if (cmBtn) {
      const calcCM = () => {
        try {
          const tp = document.getElementById('c-cm-tp').value;
          const fp = document.getElementById('c-cm-fp').value;
          const fn = document.getElementById('c-cm-fn').value;
          const tn = document.getElementById('c-cm-tn').value;

          const res = MLForge.calculators.ml.calculateClassificationMetrics(tp, tn, fp, fn);
          renderCalcResult('c-cm-result', res.f1.toFixed(4), "F1-Score (Harmonic Mean)", res.steps);
          MLForge.storage.addRecent({ id: 'classification-metrics-calc', title: 'Classification Metrics', type: 'calculator', link: '#calculators/classification-metrics-calc' });
        } catch (e) {
          renderCalcError('c-cm-result', e.message);
        }
      };
      cmBtn.addEventListener('click', calcCM);
      calcCM();
    }

    // 3. Tensor Shape
    const tsBtn = document.getElementById('c-ts-btn');
    if (tsBtn) {
      const calcTS = () => {
        try {
          const h = document.getElementById('c-ts-h').value;
          const w = document.getElementById('c-ts-w').value;
          const k = document.getElementById('c-ts-k').value;
          const s = document.getElementById('c-ts-s').value;
          const p = document.getElementById('c-ts-p').value;

          const res = MLForge.calculators.nn.calculateConvOutputShape(h, w, k, s, p);
          renderCalcResult('c-ts-result', res.shapeStr, "Output Spatial Resolution (H_out × W_out)", res.steps);
          MLForge.storage.addRecent({ id: 'tensor-shape-calc', title: 'Tensor Shape Calculator', type: 'calculator', link: '#calculators/tensor-shape-calc' });
        } catch (e) {
          renderCalcError('c-ts-result', e.message);
        }
      };
      tsBtn.addEventListener('click', calcTS);
      calcTS();
    }

    // 4. Loss Function
    const lossBtn = document.getElementById('c-loss-btn');
    if (lossBtn) {
      const calcLoss = () => {
        try {
          const yt = document.getElementById('c-loss-true').value.split(',').map(s => s.trim());
          const yp = document.getElementById('c-loss-pred').value.split(',').map(s => s.trim());
          const type = document.getElementById('c-loss-type').value;

          const res = MLForge.calculators.nn.calculateLoss(yt, yp, type);
          renderCalcResult('c-loss-result', res.loss.toFixed(4), `Computed ${type.toUpperCase()} Loss`, res.steps);
          MLForge.storage.addRecent({ id: 'loss-calc', title: 'Loss Function Calculator', type: 'calculator', link: '#calculators/loss-calc' });
        } catch (e) {
          renderCalcError('c-loss-result', e.message);
        }
      };
      lossBtn.addEventListener('click', calcLoss);
      calcLoss();
    }

    // 5. GPU VRAM
    const vramBtn = document.getElementById('c-vram-btn');
    if (vramBtn) {
      const calcVRAM = () => {
        try {
          const p = document.getElementById('c-vram-params').value;
          const prec = document.getElementById('c-vram-prec').value;
          const mode = document.getElementById('c-vram-mode').value;
          const b = document.getElementById('c-vram-batch').value;

          const res = MLForge.calculators.planning.estimateVRAM(p, prec, mode, b);
          renderCalcResult('c-vram-result', `${res.recommendedGPU_VRAM} GB`, "Recommended Minimum GPU VRAM", res.steps);
          MLForge.storage.addRecent({ id: 'vram-estimator-calc', title: 'GPU VRAM Estimator', type: 'calculator', link: '#calculators/vram-estimator-calc' });
        } catch (e) {
          renderCalcError('c-vram-result', e.message);
        }
      };
      vramBtn.addEventListener('click', calcVRAM);
      calcVRAM();
    }

    // 6. Gradient Descent
    const gdBtn = document.getElementById('c-gd-btn');
    if (gdBtn) {
      const calcGD = () => {
        try {
          const p = document.getElementById('c-gd-param').value;
          const g = document.getElementById('c-gd-grad').value;
          const lr = document.getElementById('c-gd-lr').value;
          const mom = document.getElementById('c-gd-mom').value;

          const res = MLForge.calculators.nn.calculateGradientStep(p, g, lr, mom);
          renderCalcResult('c-gd-result', res.newParam.toFixed(4), "Updated Parameter θ_new", res.steps);
          MLForge.storage.addRecent({ id: 'gradient-descent-calc', title: 'Gradient Descent Step', type: 'calculator', link: '#calculators/gradient-descent-calc' });
        } catch (e) {
          renderCalcError('c-gd-result', e.message);
        }
      };
      gdBtn.addEventListener('click', calcGD);
      calcGD();
    }

    // 7. Bayes
    const bayesBtn = document.getElementById('c-bayes-btn');
    if (bayesBtn) {
      const calcBayes = () => {
        try {
          const prior = document.getElementById('c-bayes-prior').value;
          const sens = document.getElementById('c-bayes-sens').value;
          const fp = document.getElementById('c-bayes-fp').value;

          const res = MLForge.calculators.ml.calculateBayes(prior, sens, null, fp);
          renderCalcResult('c-bayes-result', `${(res.posterior * 100).toFixed(2)}%`, `Posterior Probability P(A|B) (${res.posterior.toFixed(4)})`, res.steps);
          MLForge.storage.addRecent({ id: 'bayes-calc', title: 'Bayes Theorem Calculator', type: 'calculator', link: '#calculators/bayes-calc' });
        } catch (e) {
          renderCalcError('c-bayes-result', e.message);
        }
      };
      bayesBtn.addEventListener('click', calcBayes);
      calcBayes();
    }

    // 8. Split
    const splitBtn = document.getElementById('c-split-btn');
    if (splitBtn) {
      const calcSplit = () => {
        try {
          const tot = document.getElementById('c-split-total').value;
          const tr = document.getElementById('c-split-train').value;
          const val = document.getElementById('c-split-val').value;
          const te = document.getElementById('c-split-test').value;

          const res = MLForge.calculators.nn.calculateDatasetSplit(tot, tr, val, te);
          renderCalcResult('c-split-result', `${res.trainCount.toLocaleString()} Train`, "Partition Distribution", res.steps);
          MLForge.storage.addRecent({ id: 'dataset-split-calc', title: 'Dataset Split Planner', type: 'calculator', link: '#calculators/dataset-split-calc' });
        } catch (e) {
          renderCalcError('c-split-result', e.message);
        }
      };
      splitBtn.addEventListener('click', calcSplit);
      calcSplit();
    }

    // 9. Cosine
    const cosBtn = document.getElementById('c-cos-btn');
    if (cosBtn) {
      const calcCos = () => {
        try {
          const va = document.getElementById('c-cos-a').value.split(',').map(s => s.trim());
          const vb = document.getElementById('c-cos-b').value.split(',').map(s => s.trim());

          const res = MLForge.calculators.ml.calculateCosineSimilarity(va, vb);
          renderCalcResult('c-cos-result', res.similarity.toFixed(4), "Cosine Similarity Score", res.steps);
          MLForge.storage.addRecent({ id: 'cosine-calc', title: 'Cosine Similarity', type: 'calculator', link: '#calculators/cosine-calc' });
        } catch (e) {
          renderCalcError('c-cos-result', e.message);
        }
      };
      cosBtn.addEventListener('click', calcCos);
      calcCos();
    }
  }

  function renderCalcResult(targetId, primaryVal, label, steps = []) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.innerHTML = `
      <div class="calc-result-box">
        <div class="calc-result-header">
          <div>
            <div style="font-size: 0.775rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 600;">${label}</div>
            <div class="calc-primary-val">${primaryVal}</div>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="MLForge.ui.copyToClipboard('${primaryVal}', 'Result copied!')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            Copy Value
          </button>
        </div>
        ${steps.length > 0 ? `
          <div class="calc-steps">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.05em;">Step-by-step Math:</div>
            ${steps.map(s => `
              <div class="step-row">
                <div class="step-label">${s.label}</div>
                <div class="step-calc">${s.calc}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
    if (window.MLForge && window.MLForge.math) {
      window.MLForge.math.render(el);
    }
  }

  function renderCalcError(targetId, errMsg) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.innerHTML = `
      <div style="padding: 1rem; border-radius: var(--radius-md); background: rgba(244, 63, 94, 0.1); border: 1px solid rgba(244, 63, 94, 0.3); color: var(--color-accent-rose); font-size: 0.85rem; margin-top: 1rem;">
        ⚠️ <strong>Calculation Error:</strong> ${errMsg}
      </div>
    `;
  }

  // =========================================================================
  // View 3: Visual Playgrounds
  // =========================================================================
  function renderPlaygrounds(activeId = 'neuron') {
    const validTabs = ['neuron', 'activation', 'gradient-descent', 'cnn', 'architecture', 'fit'];
    let tab = activeId;
    if (!validTabs.includes(tab)) tab = 'neuron';

    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">Interactive Visual Learning Playgrounds</h1>
        <p style="color: var(--text-secondary); max-width: 780px;">
          Build deep intuition by interacting directly with mathematical concepts. Drag sliders, alter loss curves, manipulate neural topologies, and observe live updates without page reloads.
        </p>
      </div>

      <!-- Playground Tab Bar -->
      <div class="tab-bar">
        <button class="tab-btn ${tab === 'neuron' ? 'active' : ''}" onclick="window.location.hash='#playground/neuron'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>
          Neuron Playground
        </button>
        <button class="tab-btn ${tab === 'activation' ? 'active' : ''}" onclick="window.location.hash='#playground/activation'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18c6 0 6-12 12-12s6 12 6 12"/></svg>
          Activation Explorer
        </button>
        <button class="tab-btn ${tab === 'gradient-descent' ? 'active' : ''}" onclick="window.location.hash='#playground/gradient-descent'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          Gradient Descent
        </button>
        <button class="tab-btn ${tab === 'cnn' ? 'active' : ''}" onclick="window.location.hash='#playground/cnn'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>
          CNN Convolution Visualizer
        </button>
        <button class="tab-btn ${tab === 'architecture' ? 'active' : ''}" onclick="window.location.hash='#playground/architecture'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          Architecture Builder
        </button>
        <button class="tab-btn ${tab === 'fit' ? 'active' : ''}" onclick="window.location.hash='#playground/fit'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/></svg>
          Overfitting vs Underfitting
        </button>
      </div>

      <div id="playground-mount-point"></div>
    `;

    setTimeout(() => {
      if (tab === 'neuron') {
        MLForge.viz.neuron.render('playground-mount-point');
        MLForge.storage.addRecent({ id: 'pg-neuron', title: 'Neuron Playground', type: 'playground', link: '#playground/neuron' });
      } else if (tab === 'activation') {
        MLForge.viz.activation.render('playground-mount-point');
        MLForge.storage.addRecent({ id: 'pg-activation', title: 'Activation Explorer', type: 'playground', link: '#playground/activation' });
      } else if (tab === 'gradient-descent') {
        MLForge.viz.gradientDescent.render('playground-mount-point');
        MLForge.storage.addRecent({ id: 'pg-gd', title: 'Gradient Descent Playground', type: 'playground', link: '#playground/gradient-descent' });
      } else if (tab === 'cnn') {
        MLForge.viz.cnn.render('playground-mount-point');
        MLForge.storage.addRecent({ id: 'pg-cnn', title: 'CNN Visualizer', type: 'playground', link: '#playground/cnn' });
      } else if (tab === 'architecture') {
        MLForge.viz.archBuilder.render('playground-mount-point');
        MLForge.storage.addRecent({ id: 'pg-arch', title: 'Architecture Builder', type: 'playground', link: '#playground/architecture' });
      } else if (tab === 'fit') {
        MLForge.viz.fitExplorer.render('playground-mount-point');
        MLForge.storage.addRecent({ id: 'pg-fit', title: 'Fit Explorer', type: 'playground', link: '#playground/fit' });
      }
    }, 50);
  }

  // =========================================================================
  // View 4: Topics
  // =========================================================================
  function renderTopics(activeId) {
    const topics = (MLForge.data && MLForge.data.topics) ? MLForge.data.topics : [];
    let currentTopic = topics.find(t => t.id === activeId);

    if (currentTopic) {
      activeCurriculumSection = currentTopic.section;
    } else {
      if (activeCurriculumSection !== 'all') {
        currentTopic = topics.find(t => t.section === activeCurriculumSection) || topics[0];
      } else {
        currentTopic = topics[0];
      }
    }

    const filteredTopics = activeCurriculumSection === 'all'
      ? topics
      : topics.filter(t => t.section === activeCurriculumSection);

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">Knowledge & Theory Reference</h1>
        <p style="color: var(--text-secondary); max-width: 780px;">
          Engineered explanations of Machine Learning, Deep Learning, and Mathematical foundations with explicit definitions, step-by-step algorithms, pros/cons, and implementations.
        </p>
      </div>

      <!-- Curriculum Section Switcher Tabs -->
      <div class="topic-section-tabs">
        <button class="topic-section-btn ${activeCurriculumSection === 'all' ? 'active' : ''}" data-section="all">
          <span>All Topics</span>
          <span class="badge badge-subtle">${topics.length}</span>
        </button>
        <button class="topic-section-btn ${activeCurriculumSection === 'Machine Learning' ? 'active' : ''}" data-section="Machine Learning">
          <span>Machine Learning</span>
          <span class="badge badge-blue">${topics.filter(t => t.section === 'Machine Learning').length}</span>
        </button>
        <button class="topic-section-btn ${activeCurriculumSection === 'Deep Learning' ? 'active' : ''}" data-section="Deep Learning">
          <span>Deep Learning</span>
          <span class="badge badge-violet">${topics.filter(t => t.section === 'Deep Learning').length}</span>
        </button>
        <button class="topic-section-btn ${activeCurriculumSection === 'Mathematics' ? 'active' : ''}" data-section="Mathematics">
          <span>Mathematics for AI</span>
          <span class="badge badge-amber">${topics.filter(t => t.section === 'Mathematics').length}</span>
        </button>
      </div>

      <div class="topic-browser">
        <!-- Sidebar Navigation / Mobile Swipe Ribbon -->
        <div class="topic-list-nav" id="topic-list-nav">
          <div style="font-size: 0.725rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); padding: 0.25rem 0.5rem 0.5rem;">
            ${activeCurriculumSection === 'all' ? `All Modules (${topics.length})` : `${activeCurriculumSection} (${filteredTopics.length})`}
          </div>
          ${filteredTopics.map(t => `
            <a href="#topics/${t.id}" class="topic-nav-link ${t.id === currentTopic.id ? 'active' : ''}">
              <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${t.title}</span>
              <span class="badge ${t.section === 'Deep Learning' ? 'badge-violet' : t.section === 'Mathematics' ? 'badge-amber' : 'badge-blue'}" style="font-size: 0.6rem;">${t.category}</span>
            </a>
          `).join('')}
        </div>

        <!-- Topic Reader Article -->
        <article class="topic-article">
          <div class="topic-article-header">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.5rem;">
              <span class="badge ${currentTopic.section === 'Deep Learning' ? 'badge-violet' : currentTopic.section === 'Mathematics' ? 'badge-amber' : 'badge-blue'}">${currentTopic.section} • ${currentTopic.category}</span>
              <button class="btn btn-sm btn-secondary" onclick="MLForge.router.toggleBookmark(this)" data-id="${currentTopic.id}" data-type="topic" data-title="${currentTopic.title}">
                ${MLForge.storage.isBookmarked(currentTopic.id) ? '★ Bookmarked' : '☆ Bookmark Topic'}
              </button>
            </div>
            <h1 class="topic-h1">${currentTopic.title}</h1>
            <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.6;">${currentTopic.summary}</p>
          </div>

          <!-- 1. Simple Definition -->
          <section>
            <h2 class="topic-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-cyan);"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              1. Simple Definition
            </h2>
            <p class="topic-paragraph">${currentTopic.definition}</p>
          </section>

          <!-- 2. Why Do We Need It? -->
          <section>
            <h2 class="topic-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-amber);"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
              2. Why Do We Need It?
            </h2>
            <p class="topic-paragraph">${currentTopic.whyWeNeedIt || currentTopic.problemSolved}</p>
          </section>

          <!-- 3. Simple Real-Life Example -->
          ${currentTopic.realLifeExample ? `
            <section>
              <div class="topic-example-box">
                <div class="topic-example-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
                  3. Simple Real-Life Example
                </div>
                <div class="topic-example-content">${currentTopic.realLifeExample}</div>
              </div>
            </section>
          ` : ''}

          <!-- 4. How Does It Work? -->
          <section>
            <h2 class="topic-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-primary);"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              4. How Does It Work?
            </h2>
            <div style="display: flex; flex-direction: column; gap: 0.6rem; margin: 1rem 0;">
              ${(currentTopic.howItWorks || []).map(step => `
                <div class="topic-step-item">
                  ${step}
                </div>
              `).join('')}
            </div>
          </section>

          <!-- 5. Mathematical Formulas & Symbols -->
          ${currentTopic.formulas && currentTopic.formulas.length > 0 ? `
            <section>
              <h2 class="topic-section-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-violet);"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                5. Formula & Symbols Explained
              </h2>
              ${currentTopic.formulas.map(f => `
                <div class="card" style="margin-bottom: 1rem; padding: 1.25rem;">
                  <div style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">${f.name}</div>
                  <div class="math-block" style="margin: 0.65rem 0;">\\[${f.exp}\\]</div>
                  ${f.explanation ? `<p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.65rem;">${f.explanation}</p>` : ''}
                  ${f.symbols && f.symbols.length > 0 ? `
                    <div style="margin-top: 0.5rem; border-top: 1px solid var(--border-subtle); padding-top: 0.5rem;">
                      <div style="font-size: 0.725rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.35rem;">In simple words:</div>
                      <div class="symbol-def-list">
                        ${f.symbols.map(s => `
                          <div class="symbol-item">
                            <span class="symbol-key">\\(${s.key}\\)</span>
                            <span class="symbol-desc">${s.desc}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </section>
          ` : ''}

          <!-- 6. Small Numerical Example -->
          ${currentTopic.numericalExample ? `
            <section>
              <div class="topic-numerical-box">
                <div class="topic-numerical-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/></svg>
                  6. Small Numerical Example: ${currentTopic.numericalExample.title}
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.4rem;">
                  ${currentTopic.numericalExample.steps.map(step => `
                    <div class="topic-numerical-step">${step}</div>
                  `).join('')}
                </div>
              </div>
            </section>
          ` : ''}

          <!-- 7. When Do We Use It? -->
          ${currentTopic.whenToUse && currentTopic.whenToUse.length > 0 ? `
            <section>
              <h2 class="topic-section-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-emerald);"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                7. When Do We Use It?
              </h2>
              <ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9rem; color: var(--text-secondary); margin: 0.75rem 0;">
                ${currentTopic.whenToUse.map(u => `<li style="line-height: 1.5;">• ${u}</li>`).join('')}
              </ul>
            </section>
          ` : ''}

          <!-- Concept Comparison Table (When Applicable) -->
          ${currentTopic.comparison ? `
            <section>
              <h2 class="topic-section-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-cyan);"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                Concept Comparison: ${currentTopic.comparison.title}
              </h2>
              <div class="topic-comparison-card">
                <table class="topic-comparison-table">
                  <thead>
                    <tr>
                      ${currentTopic.comparison.headers.map(h => `<th>${h}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${currentTopic.comparison.rows.map(row => `
                      <tr>
                        ${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : ''}

          <!-- Advanced / Technical Details (Expandable) -->
          ${currentTopic.technicalDetails ? `
            <details class="topic-tech-details">
              <summary class="topic-tech-summary">
                <span>🔧 Technical Details & Deep Dive (For Advanced Developers)</span>
                <span style="font-size: 0.8rem; color: var(--text-muted);">Click to expand ▼</span>
              </summary>
              <div class="topic-tech-body">
                ${currentTopic.technicalDetails}
              </div>
            </details>
          ` : ''}

          <!-- Pros and Cons -->
          <div class="pro-con-grid">
            <div class="pro-box">
              <div class="box-title">Key Advantages</div>
              <ul style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.85rem; color: var(--text-secondary);">
                ${(currentTopic.pros || []).map(p => `<li>• ${p}</li>`).join('')}
              </ul>
            </div>
            <div class="con-box">
              <div class="box-title">Watch-outs & Limitations</div>
              <ul style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.85rem; color: var(--text-secondary);">
                ${(currentTopic.cons || []).map(c => `<li>• ${c}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- Code Implementation Snippet & Guide -->
          ${currentTopic.codeSnippet ? `
            <section>
              <div style="display: flex; flex-wrap: wrap; gap: 0.65rem; align-items: center; justify-content: space-between; margin-top: 1.5rem; width: 100%; min-width: 0;">
                <h2 class="topic-section-title" style="margin: 0; min-width: 0; flex: 1 1 180px;">Python Code Example</h2>
                <button class="btn btn-sm btn-ghost" style="flex-shrink: 0;" onclick="MLForge.ui.copyToClipboard(document.getElementById('topic-code-block').innerText, 'Code copied!')">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  Copy Snippet
                </button>
              </div>
              <div class="code-container">
                <div class="code-header">
                  <span class="code-lang">Python</span>
                  <span>Practical Example</span>
                </div>
                <pre class="code-pre" id="topic-code-block"><code>${currentTopic.codeSnippet}</code></pre>
              </div>
              ${currentTopic.codeExplanation ? `
                <div class="topic-code-guide">
                  <div class="topic-code-guide-title">What this code does:</div>
                  <p style="color: var(--text-secondary); margin: 0;">${currentTopic.codeExplanation}</p>
                </div>
              ` : ''}
            </section>
          ` : ''}
        </article>
      </div>
    `;

    bindTopicSectionTabs();

    setTimeout(() => {
      const activeLink = document.querySelector('.topic-nav-link.active');
      if (activeLink) {
        activeLink.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
      const activeSecBtn = document.querySelector('.topic-section-btn.active');
      if (activeSecBtn) {
        activeSecBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }, 60);

    MLForge.storage.addRecent({ id: currentTopic.id, title: currentTopic.title, type: 'topic', link: `#topics/${currentTopic.id}` });
  }

  function bindTopicSectionTabs() {
    const sectionBtns = document.querySelectorAll('.topic-section-btn');
    sectionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sec = btn.getAttribute('data-section');
        activeCurriculumSection = sec;
        const allTopics = (MLForge.data && MLForge.data.topics) ? MLForge.data.topics : [];

        let targetTopic = null;
        if (sec === 'all') {
          targetTopic = allTopics[0];
        } else {
          targetTopic = allTopics.find(t => t.section === sec) || allTopics[0];
        }

        if (targetTopic) {
          window.location.hash = `#topics/${targetTopic.id}`;
        }
      });
    });
  }

  // =========================================================================
  // View 5: Formulas Library
  // =========================================================================
  function renderFormulas(activeId) {
    const formulas = MLForge.data.formulas || [];

    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">Searchable Formula Library</h1>
        <p style="color: var(--text-secondary); max-width: 780px;">
          Comprehensive mathematical formulas spanning Machine Learning, Deep Learning, Statistics, and Linear Algebra. Each entry includes symbol definitions, usage rules, worked examples, common mistakes, and direct links to calculation tools.
        </p>
      </div>

      <div class="formula-cards-grid">
        ${formulas.map(f => `
          <div class="card" id="formula-${f.id}">
            <div class="formula-card-top">
              <span class="badge ${f.category === 'Deep Learning' ? 'badge-violet' : f.category === 'Machine Learning' ? 'badge-cyan' : 'badge-amber'}">${f.category}</span>
              <div style="display: flex; gap: 0.35rem;">
                <button class="btn-icon-only" onclick="MLForge.ui.copyToClipboard('${(f.latex || f.expression).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}', 'Formula LaTeX copied!')" title="Copy LaTeX Formula">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
                <button class="btn-icon-only" onclick="MLForge.router.toggleBookmark(this)" data-id="${f.id}" data-type="formula" data-title="${f.name}" title="Bookmark Formula">
                  ${MLForge.storage.isBookmarked(f.id) ? '★' : '☆'}
                </button>
              </div>
            </div>

            <h3 class="formula-name">${f.name}</h3>
            <div class="math-block">\\[${f.latex || f.expression}\\]</div>

            <div style="margin-bottom: 0.75rem;">
              <span style="font-size: 0.725rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted);">Symbols:</span>
              <div class="symbol-def-list">
                ${f.symbols.map(s => `
                  <div class="symbol-item">
                    <span class="symbol-key">\\(${s.key}\\)</span>
                    <span class="symbol-desc">${s.desc}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.4; margin-bottom: 0.5rem;">
              <strong>When to use:</strong> ${f.whenToUse}
            </div>

            <div style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.4; margin-bottom: 0.5rem;">
              <strong>Numerical example:</strong> ${f.example}
            </div>

            <div style="font-size: 0.775rem; color: var(--color-accent-rose); line-height: 1.4; margin-bottom: 1rem;">
              <strong>Common pitfall:</strong> ${f.pitfalls}
            </div>

            <a href="#calculators/${f.calculatorId}" class="btn btn-sm btn-primary" style="width: 100%;">
              Open Calculator ↗
            </a>
          </div>
        `).join('')}
      </div>
    `;

    if (activeId) {
      setTimeout(() => {
        const el = document.getElementById(`formula-${activeId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }

  // =========================================================================
  // View 6: Code Examples
  // =========================================================================
  function renderCodeExamples(activeId) {
    const codes = MLForge.data.codeExamples || [];

    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">Developer Code & Implementation Reference</h1>
        <p style="color: var(--text-secondary); max-width: 780px;">
          Clean, production-tested Python code examples explained in simple English. Each example includes what the code does, inputs, outputs, and line-by-line guidance.
        </p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 2rem;">
        ${codes.map(c => `
          <div class="card" id="code-${c.id}">
            <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem;">
              <div style="min-width: 0; flex: 1;">
                <span class="badge ${c.category === 'PyTorch' ? 'badge-rose' : c.category === 'Deployment' ? 'badge-emerald' : 'badge-cyan'}" style="margin-bottom: 0.35rem;">${c.category}</span>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); word-break: break-word;">${c.title}</h3>
              </div>
              <button class="btn btn-sm btn-secondary" style="flex-shrink: 0;" onclick="MLForge.ui.copyToClipboard(document.getElementById('code-pre-${c.id}').innerText, 'Code copied!')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                Copy Code
              </button>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem; line-height: 1.5; word-break: break-word;">${c.description}</p>

            ${c.explanation ? `
              <div class="topic-example-box" style="margin: 0.75rem 0; padding: 0.85rem 1rem;">
                <div class="topic-example-title" style="font-size: 0.85rem;">How it works in simple English:</div>
                <div class="topic-example-content" style="font-size: 0.85rem;">${c.explanation}</div>
              </div>
            ` : ''}

            ${c.inputs || c.outputs ? `
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.75rem; margin-bottom: 0.75rem;">
                ${c.inputs ? `
                  <div style="padding: 0.65rem 0.85rem; background: var(--bg-app); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); font-size: 0.8rem;">
                    <strong style="color: var(--color-accent-cyan);">Inputs:</strong> ${c.inputs}
                  </div>
                ` : ''}
                ${c.outputs ? `
                  <div style="padding: 0.65rem 0.85rem; background: var(--bg-app); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); font-size: 0.8rem;">
                    <strong style="color: var(--color-accent-emerald);">Outputs:</strong> ${c.outputs}
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem; word-break: break-word;">
              Required packages: <code style="color: var(--color-accent-cyan); word-break: break-word;">${c.requirements}</code>
            </div>

            <div class="code-container">
              <div class="code-header">
                <span class="code-lang">${c.language}</span>
                <span>Python Reference</span>
              </div>
              <pre class="code-pre" id="code-pre-${c.id}"><code>${c.code}</code></pre>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    if (activeId) {
      setTimeout(() => {
        const el = document.getElementById(`code-${activeId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }

  // =========================================================================
  // View 7: Bookmarks
  // =========================================================================
  function renderBookmarks() {
    const bookmarks = MLForge.storage.getBookmarks();

    contentArea.innerHTML = `
      <div class="bookmarks-header">
        <div>
          <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.5rem;">Saved Bookmarks & Favorites</h1>
          <p style="color: var(--text-secondary); max-width: 650px;">
            Your bookmarked calculators, formulas, and topics are preserved securely in your browser's LocalStorage.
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
            Click the star icon (☆) on any calculator, formula, or topic to pin it here for instantaneous access.
          </p>
          <a href="#calculators" class="btn btn-primary">Browse Calculators</a>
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

  // =========================================================================
  // View 8: Math Verification Suite
  // =========================================================================
  function renderMathVerification() {
    const isKatexLoaded = typeof window.katex !== 'undefined';

    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.5rem;">
          <h1 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.02em;">Math Rendering Verification Suite</h1>
          <span class="badge ${isKatexLoaded ? 'badge-emerald' : 'badge-rose'}">
            ${isKatexLoaded ? 'KaTeX Active' : 'KaTeX Offline'}
          </span>
          <span class="badge badge-blue">Auto-Render Engine</span>
        </div>
        <p style="color: var(--text-secondary); max-width: 820px; line-height: 1.6;">
          This verification suite validates mathematical typesetting across all mathematical notations required by MLForge: vectors, summations, products, matrices, piecewise functions, multi-line systems, limits, partial derivatives, and interactive inputs.
        </p>
      </div>

      <!-- Engine Status & Diagnostics Card -->
      <section class="card" style="margin-bottom: 2rem; padding: 1.25rem;">
        <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.5rem;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-accent-emerald);"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Typesetting Engine Diagnostics
        </h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; font-size: 0.85rem;">
          <div style="padding: 0.75rem; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="color: var(--text-muted); font-size: 0.75rem;">Rendering Engine</div>
            <div style="font-weight: 700; color: var(--text-main); font-size: 0.95rem;">KaTeX v0.16.8 + Auto-Render</div>
          </div>
          <div style="padding: 0.75rem; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="color: var(--text-muted); font-size: 0.75rem;">Display Delimiters</div>
            <div style="font-weight: 700; color: var(--color-accent-cyan); font-family: monospace;">\\[...\\] &nbsp; $$...$$</div>
          </div>
          <div style="padding: 0.75rem; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="color: var(--text-muted); font-size: 0.75rem;">Inline Delimiters</div>
            <div style="font-weight: 700; color: var(--color-accent-violet); font-family: monospace;">\\(...\\) &nbsp; $...$</div>
          </div>
          <div style="padding: 0.75rem; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="color: var(--text-muted); font-size: 0.75rem;">Error Handling</div>
            <div style="font-weight: 700; color: var(--color-accent-emerald);">throwOnError: false (Safe)</div>
          </div>
        </div>
      </section>

      <!-- Interactive Live Formula Scratchpad -->
      <section class="card" style="margin-bottom: 2.5rem; border-color: var(--border-accent);">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
          <div>
            <h2 style="font-size: 1.2rem; font-weight: 700;">Live Interactive LaTeX Scratchpad</h2>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Type or paste any LaTeX equation below to inspect real-time typesetting.</p>
          </div>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <button class="btn btn-sm btn-ghost" data-math-preset="dot" style="font-size: 0.75rem; border: 1px solid var(--border-subtle);">Dot Product</button>
            <button class="btn btn-sm btn-ghost" data-math-preset="attention" style="font-size: 0.75rem; border: 1px solid var(--border-subtle);">Transformer Attention</button>
            <button class="btn btn-sm btn-ghost" data-math-preset="adam" style="font-size: 0.75rem; border: 1px solid var(--border-subtle);">Adam Multi-line</button>
            <button class="btn btn-sm btn-ghost" data-math-preset="matrix" style="font-size: 0.75rem; border: 1px solid var(--border-subtle);">Affine Matrix</button>
            <button class="btn btn-sm btn-ghost" data-math-preset="huber" style="font-size: 0.75rem; border: 1px solid var(--border-subtle);">Huber Piecewise</button>
          </div>
        </div>

        <div style="margin-bottom: 1rem;">
          <textarea id="live-math-input" class="form-input font-mono" rows="3" style="width: 100%; font-size: 0.9rem; padding: 0.75rem;" placeholder="Enter LaTeX here...">\\mathbf{u}\\cdot\\mathbf{v} = \\sum_{i=1}^{n} u_i v_i = \\|\\mathbf{u}\\| \\, \\|\\mathbf{v}\\| \\cos(\\theta)</textarea>
        </div>

        <div>
          <div style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted); margin-bottom: 0.4rem; letter-spacing: 0.05em;">Live Typeset Output:</div>
          <div id="live-math-preview" class="math-block" style="padding: 1.5rem; min-height: 70px; display: flex; align-items: center; justify-content: center; font-size: 1.15rem;"></div>
        </div>
      </section>

      <!-- Comprehensive Notations Verification Grid -->
      <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 1.25rem;">Standard AI/ML Mathematical Notation Matrix</h2>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
        <!-- Test Card 1: Vector Dot Product (Explicitly Requested) -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-cyan">Vectors & Dot Products</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Display Mode</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Vector Dot Product</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Algebraic sum of products and geometric cosine formulation with norms.</p>
          <div class="math-block">\\[\\mathbf{u}\\cdot\\mathbf{v} = \\sum_{i=1}^{n}u_i v_i = \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos(\\theta)\\]</div>
          <div style="margin-top: 0.75rem; font-size: 0.75rem; color: var(--text-muted); font-family: monospace; background: var(--bg-app); padding: 0.5rem; border-radius: var(--radius-sm); overflow-x: auto;">
            \\mathbf{u}\\cdot\\mathbf{v} = \\sum_{i=1}^{n}u_i v_i = \\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos(\\theta)
          </div>
        </div>

        <!-- Test Card 2: Fractions, Roots, Greek Letters & Limits -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-amber">Algebra & Greek</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Greek & Roots</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Greek Letters, Fractions & Roots</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
            Inline: \\(\\alpha, \\beta, \\theta, \\mu, \\sigma, \\lambda, \\eta, \\epsilon\\) and limit \\(\\lim_{x \\to \\infty} \\frac{1}{x} = 0\\).
          </p>
          <div class="math-block">\\[f(x; \\mu, \\sigma) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left( -\\frac{(x - \\mu)^2}{2\\sigma^2} \\right)\\]</div>
          <div style="margin-top: 0.75rem; font-size: 0.75rem; color: var(--text-muted); font-family: monospace; background: var(--bg-app); padding: 0.5rem; border-radius: var(--radius-sm); overflow-x: auto;">
            \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left( -\\frac{(x - \\mu)^2}{2\\sigma^2} \\right)
          </div>
        </div>

        <!-- Test Card 3: Gradients, Jacobians & Partial Derivatives -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-emerald">Calculus & Gradients</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Derivatives</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Gradient & Partial Derivatives</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Backpropagation chain rule through hidden layer activations.</p>
          <div class="math-block">\\[\\frac{\\partial L}{\\partial w_{ij}} = \\frac{\\partial L}{\\partial a_j} \\cdot \\frac{\\partial a_j}{\\partial z_j} \\cdot \\frac{\\partial z_j}{\\partial w_{ij}} = \\delta_j \\, x_i\\]</div>
          <div style="margin-top: 0.75rem; font-size: 0.75rem; color: var(--text-muted); font-family: monospace; background: var(--bg-app); padding: 0.5rem; border-radius: var(--radius-sm); overflow-x: auto;">
            \\frac{\\partial L}{\\partial w_{ij}} = \\delta_j \\, x_i, \\quad \\nabla J(\\theta)
          </div>
        </div>

        <!-- Test Card 4: Multi-line Aligned System (Adam Optimizer) -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-violet">Multi-line Aligned</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Adam Optimizer</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Multi-line Aligned Equations</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Adaptive moment estimation equations using aligned block environment.</p>
          <div class="math-block">\\[\\begin{aligned} m_t &= \\beta_1 m_{t-1} + (1 - \\beta_1) g_t \\\\ v_t &= \\beta_2 v_{t-1} + (1 - \\beta_2) g_t^2 \\\\ \\hat{m}_t &= \\frac{m_t}{1 - \\beta_1^t}, \\quad \\hat{v}_t = \\frac{v_t}{1 - \\beta_2^t} \\\\ \\theta_{t+1} &= \\theta_t - \\frac{\\eta}{\\sqrt{\\hat{v}_t} + \\epsilon} \\hat{m}_t \\end{aligned}\\]</div>
        </div>

        <!-- Test Card 5: Matrices and Affine Transformations -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-blue">Linear Algebra</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Matrices</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Matrix & Vector Formulations</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Linear transformation with weight matrix, input vector, and bias.</p>
          <div class="math-block">\\[\\mathbf{y} = \\mathbf{W}\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} w_{11} & w_{12} \\\\ w_{21} & w_{22} \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} + \\begin{bmatrix} b_1 \\\\ b_2 \\end{bmatrix}\\]</div>
        </div>

        <!-- Test Card 6: Piecewise Functions & Activation / Loss -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-rose">Piecewise Functions</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Huber Loss</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Piecewise Cases Notation</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Robust Huber loss switching between quadratic and linear penalties.</p>
          <div class="math-block">\\[L_\\delta(y, f(x)) = \\begin{cases} \\frac{1}{2}(y - f(x))^2 & \\text{for } |y - f(x)| \\le \\delta \\\\[6pt] \\delta\\left(|y - f(x)| - \\frac{1}{2}\\delta\\right) & \\text{otherwise} \\end{cases}\\]</div>
        </div>

        <!-- Test Card 7: Transformer Scaled Dot-Product Attention -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-violet">Transformers & NLP</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Attention Mechanism</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Scaled Dot-Product Attention</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Core mechanism of the Transformer architecture with Query, Key, and Value.</p>
          <div class="math-block">\\[\\text{Attention}(\\mathbf{Q}, \\mathbf{K}, \\mathbf{V}) = \\text{softmax}\\left( \\frac{\\mathbf{Q}\\mathbf{K}^T}{\\sqrt{d_k}} \\right) \\mathbf{V}\\]</div>
        </div>

        <!-- Test Card 8: Continuous Integrals & KL Divergence -->
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="badge badge-cyan">Integrals & Probability</span>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Continuous KL</span>
          </div>
          <h3 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.25rem;">Integrals & Relative Entropy</h3>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Kullback-Leibler divergence for continuous probability distributions.</p>
          <div class="math-block">\\[D_{\\text{KL}}(P \\parallel Q) = \\int_{-\\infty}^{\\infty} p(x) \\ln\\left( \\frac{p(x)}{q(x)} \\right) dx \\ge 0\\]</div>
        </div>
      </div>
    `;

    initMathVerificationScratchpad();
  }

  function initMathVerificationScratchpad() {
    const input = document.getElementById('live-math-input');
    const preview = document.getElementById('live-math-preview');
    if (!input || !preview) return;

    const presets = {
      dot: '\\mathbf{u}\\cdot\\mathbf{v} = \\sum_{i=1}^{n} u_i v_i = \\|\\mathbf{u}\\| \\, \\|\\mathbf{v}\\| \\cos(\\theta)',
      attention: '\\text{Attention}(\\mathbf{Q}, \\mathbf{K}, \\mathbf{V}) = \\text{softmax}\\left( \\frac{\\mathbf{Q}\\mathbf{K}^T}{\\sqrt{d_k}} \\right) \\mathbf{V}',
      adam: '\\begin{aligned} m_t &= \\beta_1 m_{t-1} + (1 - \\beta_1) g_t \\\\ v_t &= \\beta_2 v_{t-1} + (1 - \\beta_2) g_t^2 \\\\ \\hat{m}_t &= \\frac{m_t}{1 - \\beta_1^t}, \\quad \\hat{v}_t = \\frac{v_t}{1 - \\beta_2^t} \\\\ \\theta_{t+1} &= \\theta_t - \\frac{\\eta}{\\sqrt{\\hat{v}_t} + \\epsilon} \\hat{m}_t \\end{aligned}',
      matrix: '\\mathbf{y} = \\mathbf{W}\\mathbf{x} + \\mathbf{b} = \\begin{bmatrix} w_{11} & w_{12} \\\\ w_{21} & w_{22} \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} + \\begin{bmatrix} b_1 \\\\ b_2 \\end{bmatrix}',
      huber: 'L_\\delta(y, f(x)) = \\begin{cases} \\frac{1}{2}(y - f(x))^2 & \\text{for } |y - f(x)| \\le \\delta \\\\[6pt] \\delta\\left(|y - f(x)| - \\frac{1}{2}\\delta\\right) & \\text{otherwise} \\end{cases}'
    };

    function updatePreview() {
      const val = input.value.trim();
      if (!val) {
        preview.innerHTML = '<span style="color: var(--text-muted); font-size: 0.9rem;">Type an equation above...</span>';
        return;
      }
      preview.innerHTML = `\\[${val}\\]`;
      if (window.MLForge && window.MLForge.math) {
        window.MLForge.math.render(preview);
      }
    }

    input.addEventListener('input', updatePreview);
    document.querySelectorAll('[data-math-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-math-preset');
        if (presets[key]) {
          input.value = presets[key];
          updatePreview();
        }
      });
    });

    updatePreview();
  }

  return {
    init,
    toggleBookmark(btn) {
      const id = btn.getAttribute('data-id');
      const type = btn.getAttribute('data-type') || 'calculator';
      const title = btn.getAttribute('data-title') || id;
      const link = `#${type === 'formula' ? 'formulas' : type === 'topic' ? 'topics' : 'calculators'}/${id}`;

      const isAdded = MLForge.storage.toggleBookmark({ id, type, title, link });
      btn.textContent = isAdded ? '★' : '☆';
      MLForge.ui.updateBookmarkBadge();
      MLForge.ui.showToast(isAdded ? `Saved "${title}" to bookmarks` : `Removed from bookmarks`, isAdded ? 'success' : 'info');
    }
  };
})();
