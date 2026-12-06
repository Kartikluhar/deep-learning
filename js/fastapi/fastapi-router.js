/**
 * MLForge FastAPI View Router & Dynamic Page Renderer
 * Renders: Overview Dashboard, 26-Module Roadmap, Module Listing, 16-Section Topic Pages,
 * 10 Interactive Tools, 7 Architecture Diagrams, 21 Practical Projects,
 * Interview Preparation, Coding Practice Lab, and Progress Tracker.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};

MLForge.fastapi.router = (function () {
  let contentArea = null;

  function init() {
    contentArea = document.getElementById('content-area');
  }

  function getAllModules() {
    const d = (MLForge.fastapi && MLForge.fastapi.data) ? MLForge.fastapi.data : {};
    return [
      ...(d.modulesPart1 || []),
      ...(d.modulesPart2 || []),
      ...(d.modulesPart3 || []),
      ...(d.modulesPart4 || [])
    ];
  }

  function handleRoute(subparts = []) {
    if (!contentArea) contentArea = document.getElementById('content-area');
    const subroute = subparts[0] || 'dashboard';
    const param = subparts[1] || null;

    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateSidebarActive(subroute, param);

    const modules = getAllModules();
    const directMod = modules.find(m => m.id === subroute);
    if (directMod) {
      renderTopic(directMod.id);
      finalizeView();
      return;
    }

    switch (subroute) {
      case 'dashboard':
        renderDashboard();
        break;
      case 'roadmap':
        renderRoadmap();
        break;
      case 'modules':
        renderModules();
        break;
      case 'topic':
      case 'module':
        renderTopic(param || (modules[0] && modules[0].id));
        break;
      case 'playground':
      case 'tools':
        renderPlayground();
        break;
      case 'diagrams':
        renderDiagrams();
        break;
      case 'projects':
        renderProjects();
        break;
      case 'interview':
        renderInterview();
        break;
      case 'practice':
        renderPractice();
        break;
      case 'progress':
        renderProgress();
        break;
      default:
        renderDashboard();
        break;
    }

    finalizeView();
  }

  function finalizeView() {
    if (MLForge.ui && MLForge.ui.updateContextPanel) {
      MLForge.ui.updateContextPanel();
    }
    if (MLForge.math && contentArea) {
      MLForge.math.render(contentArea);
    }
  }

  function updateSidebarActive(subroute, param) {
    document.querySelectorAll('.sidebar-fastapi-sub-item, .nav-item').forEach(el => {
      el.classList.remove('active');
    });

    const routeMap = {
      'dashboard': 'nav-fastapi-dashboard',
      'roadmap': 'nav-fastapi-roadmap',
      'modules': 'nav-fastapi-modules',
      'playground': 'nav-fastapi-playground',
      'tools': 'nav-fastapi-playground',
      'projects': 'nav-fastapi-projects',
      'interview': 'nav-fastapi-interview',
      'practice': 'nav-fastapi-practice',
      'progress': 'nav-fastapi-progress'
    };

    const targetId = routeMap[subroute];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.classList.add('active');
    }

    if (subroute === 'topic' || subroute === 'module') {
      const id = param || 'module-1-intro';
      const subItem = document.querySelector(`.sidebar-fastapi-sub-item[data-topic-id="${id}"]`);
      if (subItem) subItem.classList.add('active');
    }
  }

  function phaseBadgeClass(phase) {
    if (phase === 'Beginner') return 'fastapi-badge-beginner';
    if (phase === 'Intermediate') return 'fastapi-badge-intermediate';
    return 'fastapi-badge-advanced';
  }

  // =========================================================================
  // VIEW 1: FASTAPI OVERVIEW DASHBOARD
  // =========================================================================
  function renderDashboard() {
    const modules = getAllModules();
    const projects = MLForge.fastapi.data.projects || [];
    const exercises = MLForge.fastapi.data.exercises || [];
    const stats = MLForge.fastapi.storage.getStats(modules.length, exercises.length, projects.length);
    const lastTopic = stats.lastTopic || modules[0];

    contentArea.innerHTML = `
      <section class="fastapi-hero">
        <div class="fastapi-hero-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          FastAPI Backend Course (Simple English)
        </div>
        <h1 class="fastapi-hero-title">Learn <span>FastAPI</span> Step by Step</h1>
        <p class="fastapi-hero-desc">
          You already know Python. Now let's learn how to build real backend APIs using very simple English and daily-life examples. No confusing jargon—we start from your first API and go all the way to databases, login security, Docker, and AI model serving.
        </p>
        <div class="fastapi-hero-actions">
          <a href="#fastapi/topic/${lastTopic.id}" class="btn btn-primary" style="background: var(--color-fastapi-primary); border: none;">
            ${stats.lastTopic ? 'Continue: ' : 'Start Module 1: '}${lastTopic.title} &rarr;
          </a>
          <a href="#fastapi/roadmap" class="btn btn-secondary">26-Module Roadmap</a>
          <a href="#fastapi/playground" class="btn btn-secondary">10 Interactive Tools</a>
          <a href="#fastapi/projects" class="btn btn-secondary">21 Real Projects</a>
          <a href="#fastapi/practice" class="btn btn-secondary">Coding Practice</a>
          <a href="#fastapi/interview" class="btn btn-secondary">Interview Prep</a>
        </div>
      </section>

      <!-- Stats Grid -->
      <section class="fastapi-stats-grid">
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #14b8a6;">${stats.completedTopicsCount} / ${stats.totalModules}</div>
          <div class="fastapi-stat-label">Modules Completed</div>
          <div class="fastapi-progress-wrap"><div class="fastapi-progress-fill" style="width: ${stats.progressPercent}%;"></div></div>
        </div>
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #10b981;">${stats.completedProjectsCount} / ${stats.totalProjects}</div>
          <div class="fastapi-stat-label">Projects Built</div>
          <a href="#fastapi/projects" style="font-size: 0.76rem; color: #14b8a6; margin-top: 0.45rem; text-decoration: none;">Open project blueprints &rarr;</a>
        </div>
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #38bdf8;">${stats.completedExercisesCount} / ${stats.totalExercises}</div>
          <div class="fastapi-stat-label">Exercises Solved</div>
          <a href="#fastapi/practice" style="font-size: 0.76rem; color: #38bdf8; margin-top: 0.45rem; text-decoration: none;">Go to coding practice &rarr;</a>
        </div>
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #f59e0b;">${stats.bookmarksCount}</div>
          <div class="fastapi-stat-label">Saved Bookmarks</div>
          <a href="#fastapi/progress" style="font-size: 0.76rem; color: #f59e0b; margin-top: 0.45rem; text-decoration: none;">Track full progress &rarr;</a>
        </div>
      </section>

      <!-- Platform Highlights -->
      <section style="margin-bottom: 2.25rem;">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 1rem;">Learning Hubs Inside FastAPI</h2>
        <div class="fastapi-grid">
          <a href="#fastapi/roadmap" class="fastapi-card" style="text-decoration: none;">
            <div>
              <span class="fastapi-badge">26 Modules</span>
              <h3 style="font-size: 1.08rem; font-weight: 700; color: var(--text-main); margin: 0.5rem 0 0.35rem;">Structured Learning Roadmap</h3>
              <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">Follow 4 progressive phases from ASGI fundamentals and Pydantic v2 to Microservices and ML deployment with per-module checklists.</p>
            </div>
            <span style="color: #14b8a6; font-size: 0.82rem; font-weight: 700;">View Roadmap &rarr;</span>
          </a>

          <a href="#fastapi/playground" class="fastapi-card" style="text-decoration: none;">
            <div>
              <span class="fastapi-badge">10 Interactive Tools</span>
              <h3 style="font-size: 1.08rem; font-weight: 700; color: var(--text-main); margin: 0.5rem 0 0.35rem;">Interactive Engineering Playground</h3>
              <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">Test HTTP status codes, simulate 422 Pydantic validation errors, decode JWTs, build routers, and calculate pagination live.</p>
            </div>
            <span style="color: #14b8a6; font-size: 0.82rem; font-weight: 700;">Launch Tools &rarr;</span>
          </a>

          <a href="#fastapi/projects" class="fastapi-card" style="text-decoration: none;">
            <div>
              <span class="fastapi-badge">21 Real Projects</span>
              <h3 style="font-size: 1.08rem; font-weight: 700; color: var(--text-main); margin: 0.5rem 0 0.35rem;">Beginner to Production Projects</h3>
              <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">Full DB designs, folder structures, endpoints, code, testing, and deployment guides (Student API, JWT System, AI Resume &amp; ML APIs).</p>
            </div>
            <span style="color: #14b8a6; font-size: 0.82rem; font-weight: 700;">Build Projects &rarr;</span>
          </a>

          <a href="#fastapi/diagrams" class="fastapi-card" style="text-decoration: none;">
            <div>
              <span class="fastapi-badge">7 Visual Diagrams</span>
              <h3 style="font-size: 1.08rem; font-weight: 700; color: var(--text-main); margin: 0.5rem 0 0.35rem;">Architecture &amp; Flow Diagrams</h3>
              <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">Visual blueprints for Request Lifecycle, Dependency Injection, JWT Flow, DB Pooling, Middleware Onion, Celery, and Microservices.</p>
            </div>
            <span style="color: #14b8a6; font-size: 0.82rem; font-weight: 700;">Inspect Diagrams &rarr;</span>
          </a>

          <a href="#fastapi/interview" class="fastapi-card" style="text-decoration: none;">
            <div>
              <span class="fastapi-badge">20+ Q&amp;As + MCQs</span>
              <h3 style="font-size: 1.08rem; font-weight: 700; color: var(--text-main); margin: 0.5rem 0 0.35rem;">Interview Preparation Hub</h3>
              <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">Master Beginner, Intermediate, Advanced, Production, and real-world debugging scenarios with code examples and follow-up traps.</p>
            </div>
            <span style="color: #14b8a6; font-size: 0.82rem; font-weight: 700;">Prepare Now &rarr;</span>
          </a>

          <a href="#fastapi/practice" class="fastapi-card" style="text-decoration: none;">
            <div>
              <span class="fastapi-badge">14 Core Areas</span>
              <h3 style="font-size: 1.08rem; font-weight: 700; color: var(--text-main); margin: 0.5rem 0 0.35rem;">Hands-On Coding Practice</h3>
              <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">Solve Easy, Medium, and Hard FastAPI coding drills covering endpoints, Pydantic, SQLAlchemy, Auth, Middleware, Async, and Pytest.</p>
            </div>
            <span style="color: #14b8a6; font-size: 0.82rem; font-weight: 700;">Start Coding &rarr;</span>
          </a>
        </div>
      </section>

      <!-- Quick Curriculum Preview -->
      <section>
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
          <h2 style="font-size: 1.3rem; font-weight: 800; margin: 0;">All 26 Modules at a Glance</h2>
          <a href="#fastapi/modules" class="btn btn-sm btn-secondary">Filter &amp; Search Modules &rarr;</a>
        </div>
        <div class="fastapi-grid">
          ${modules.slice(0, 6).map(m => renderModuleCard(m)).join('')}
        </div>
      </section>
    `;
    bindCardBookmarks();
  }

  function renderModuleCard(m) {
    const isDone = MLForge.fastapi.storage.isTopicCompleted(m.id);
    const isBkmk = MLForge.fastapi.storage.isBookmarked(m.id);
    const cl = MLForge.fastapi.storage.getModuleChecklistProgress(m.id, (m.checklist || []).length);

    return `
      <div class="fastapi-card" data-phase="${m.phase}">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; gap: 0.4rem;">
            <span class="${phaseBadgeClass(m.phase)}">Module ${m.moduleNumber} &bull; ${m.phase}</span>
            <div style="display: flex; align-items: center; gap: 0.4rem;">
              <span style="font-size: 0.74rem; color: var(--text-muted);">⏱ ${m.readTime}</span>
              <button class="btn-icon-only fa-card-bkmk" data-id="${m.id}" data-title="${m.title}" title="Bookmark">${isBkmk ? '★' : '☆'}</button>
            </div>
          </div>
          <a href="#fastapi/topic/${m.id}" style="text-decoration: none;">
            <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">${m.title}</h3>
            <p style="font-size: 0.83rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">${m.summary}</p>
          </a>
        </div>
        <div>
          <div style="display: flex; justify-content: space-between; font-size: 0.73rem; color: var(--text-muted); margin-bottom: 0.25rem;">
            <span>Checklist: ${cl.done}/${cl.total}</span>
            <span>${cl.percent}%</span>
          </div>
          <div class="fastapi-progress-wrap" style="margin-top: 0; margin-bottom: 0.75rem;">
            <div class="fastapi-progress-fill" style="width: ${cl.percent}%;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            ${isDone ? '<span style="color: #10b981; font-size: 0.78rem; font-weight: 700;">Completed ✓</span>' : '<span style="font-size: 0.75rem; color: var(--text-muted);">In Curriculum</span>'}
            <a href="#fastapi/topic/${m.id}" style="color: #14b8a6; font-size: 0.82rem; font-weight: 700; text-decoration: none;">Open Lesson &rarr;</a>
          </div>
        </div>
      </div>
    `;
  }

  function bindCardBookmarks() {
    document.querySelectorAll('.fa-card-bkmk').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const title = btn.getAttribute('data-title');
        const added = MLForge.fastapi.storage.toggleBookmark({ id, title, category: 'FastAPI Module', link: `#fastapi/topic/${id}` });
        btn.textContent = added ? '★' : '☆';
        if (MLForge.ui) MLForge.ui.showToast(added ? 'Bookmarked module!' : 'Bookmark removed.', 'info');
      });
    });
  }

  // =========================================================================
  // VIEW 2: LEARNING ROADMAP (4 PHASES, 26 MODULES + CHECKLISTS)
  // =========================================================================
  function renderRoadmap() {
    const modules = getAllModules();
    const phases = [
      { key: "Beginner", label: "Phase 1: FastAPI Basics (Modules 1–5)", desc: "Learn how FastAPI works, how to set up folders, create URL routes, check input data with Pydantic, and send clean responses." },
      { key: "Intermediate", label: "Phase 2: Real Backend Features (Modules 6–15, 17–18)", desc: "Learn Dependency Injection, SQL databases and Alembic, full CRUD apps, login with JWT & passwords, Middleware, Error Handling, File Uploads, Background Tasks, Async, Calling External APIs, API Docs, and Testing." },
      { key: "Advanced", label: "Phase 3: Real-Time, Security & Clean Code (Modules 16, 19–22)", desc: "Learn live chat with WebSockets, API security rules, making APIs faster with Redis caching, and organizing big projects cleanly." },
      { key: "Production & AI", label: "Phase 4: Going Live, Microservices & AI/ML (Modules 23–26)", desc: "Learn Docker and Nginx deployment, logs and monitoring, splitting apps into Microservices, and serving Machine Learning models." }
    ];

    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <div class="fastapi-hero-badge">Beginner -> Production Backend Engineer</div>
        <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">FastAPI Learning Roadmap (26 Modules)</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">
          Track every module and interactive sub-skill checklist as you progress from your first FastAPI endpoint to deploying scalable microservices and ML models.
        </p>
      </div>

      ${phases.map(ph => {
        const phaseMods = modules.filter(m => m.phase === ph.key);
        const doneCount = phaseMods.filter(m => MLForge.fastapi.storage.isTopicCompleted(m.id)).length;
        const pct = phaseMods.length ? Math.round((doneCount / phaseMods.length) * 100) : 0;

        return `
          <section class="fastapi-section-block" style="margin-bottom: 1.75rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1rem;">
              <div>
                <h2 style="margin-bottom: 0.25rem;">${ph.label}</h2>
                <p style="font-size: 0.875rem; color: var(--text-secondary); margin: 0;">${ph.desc}</p>
              </div>
              <div style="min-width: 150px; text-align: right;">
                <strong style="color: #14b8a6; font-family: var(--font-mono);">${doneCount}/${phaseMods.length} Done (${pct}%)</strong>
                <div class="fastapi-progress-wrap" style="margin-top: 0.35rem;"><div class="fastapi-progress-fill" style="width: ${pct}%;"></div></div>
              </div>
            </div>
            <div class="fastapi-grid">
              ${phaseMods.map(m => renderModuleCard(m)).join('')}
            </div>
          </section>
        `;
      }).join('')}
    `;
    bindCardBookmarks();
  }

  // =========================================================================
  // VIEW 3: MODULE LISTING PAGE (FILTER + SEARCH)
  // =========================================================================
  function renderModules() {
    const modules = getAllModules();

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <div class="fastapi-hero-badge">Complete 26-Module Curriculum</div>
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.35rem;">All FastAPI Modules (${modules.length})</h1>
            <p style="color: var(--text-secondary); margin: 0;">Search any topic (e.g. Pydantic, Alembic, JWT, Celery, WebSockets, Pytest, ML).</p>
          </div>
          <input type="text" id="fa-mod-search" class="form-input" placeholder="Search modules..." style="max-width: 290px;">
        </div>
      </div>

      <div class="fastapi-filter-tabs" id="fa-mod-phase-tabs">
        <button class="fastapi-filter-btn active" data-phase="all">All (${modules.length})</button>
        <button class="fastapi-filter-btn" data-phase="Beginner">Beginner</button>
        <button class="fastapi-filter-btn" data-phase="Intermediate">Intermediate</button>
        <button class="fastapi-filter-btn" data-phase="Advanced">Advanced</button>
        <button class="fastapi-filter-btn" data-phase="Production & AI">Production &amp; AI</button>
      </div>

      <div class="fastapi-grid" id="fa-modules-grid">
        ${modules.map(m => renderModuleCard(m)).join('')}
      </div>
    `;

    const searchEl = document.getElementById('fa-mod-search');
    const gridEl = document.getElementById('fa-modules-grid');
    let activePhase = 'all';

    function filter() {
      const q = (searchEl.value || '').toLowerCase().trim();
      gridEl.querySelectorAll('.fastapi-card').forEach(card => {
        const ph = card.getAttribute('data-phase');
        const txt = card.textContent.toLowerCase();
        const show = (activePhase === 'all' || ph === activePhase) && (!q || txt.includes(q));
        card.style.display = show ? 'flex' : 'none';
      });
    }

    searchEl.addEventListener('input', filter);
    document.querySelectorAll('#fa-mod-phase-tabs .fastapi-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#fa-mod-phase-tabs .fastapi-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activePhase = btn.getAttribute('data-phase');
        filter();
      });
    });

    bindCardBookmarks();
  }

  // =========================================================================
  // VIEW 4: INDIVIDUAL TOPIC LEARNING PAGE (16-SECTION STRUCTURE)
  // =========================================================================
  function renderTopic(topicId) {
    const modules = getAllModules();
    const idx = Math.max(0, modules.findIndex(m => m.id === topicId));
    const m = modules[idx];
    const prev = idx > 0 ? modules[idx - 1] : null;
    const next = idx < modules.length - 1 ? modules[idx + 1] : null;

    MLForge.fastapi.storage.setLastTopic(m);
    const isCompleted = MLForge.fastapi.storage.isTopicCompleted(m.id);
    const isBookmarked = MLForge.fastapi.storage.isBookmarked(m.id);
    const cl = MLForge.fastapi.storage.getModuleChecklistProgress(m.id, (m.checklist || []).length);

    contentArea.innerHTML = `
      <div class="fastapi-topic-view fastapi-topic-body">
        <nav style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 1rem; display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center;">
          <a href="#fastapi/dashboard" style="color: var(--text-muted); text-decoration: none;">FastAPI</a>
          <span>/</span>
          <a href="#fastapi/modules" style="color: #14b8a6; text-decoration: none;">Modules</a>
          <span>/</span>
          <span style="color: var(--text-main); font-weight: 600;">Module ${m.moduleNumber}: ${m.title}</span>
        </nav>

        <!-- 1. Topic Title & Action Bar -->
        <div class="fastapi-topic-header">
          <div class="fastapi-topic-meta">
            <span class="fastapi-badge">Module ${m.moduleNumber} of ${modules.length}</span>
            <span class="${phaseBadgeClass(m.phase)}">${m.phase}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">⏱ ${m.readTime}</span>
            <button class="btn btn-secondary btn-sm" id="fa-topic-bkmk-btn">${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}</button>
            <button class="btn btn-secondary btn-sm" id="fa-topic-complete-btn" style="${isCompleted ? 'border-color: #10b981; color: #10b981;' : ''}">
              ${isCompleted ? 'Completed ✓' : 'Mark Module Completed'}
            </button>
          </div>
          <h1 style="font-size: 2.05rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem; letter-spacing: -0.02em;">
            Module ${m.moduleNumber}: ${m.title}
          </h1>
          <p style="font-size: 1.02rem; color: var(--text-secondary); margin: 0;">${m.summary}</p>
        </div>

        <!-- 1. What is it? -->
        <section class="fastapi-section-block">
          <h2>1. What is it?</h2>
          ${m.whatIsIt}
        </section>

        <!-- 2. Why do we need it? -->
        <section class="fastapi-section-block">
          <h2>2. Why do we need it?</h2>
          ${m.whyUseIt}
        </section>

        <!-- 3. Real-Life Example -->
        <section class="fastapi-section-block">
          <h2>3. Real-Life Example</h2>
          ${m.easyExplanation}
        </section>

        <!-- 4. How does it work? (+ Diagram & Comparisons) -->
        <section class="fastapi-section-block">
          <h2>4. How does it work?</h2>
          ${m.howItWorks}
          ${m.diagramId && MLForge.fastapi.diagrams ? MLForge.fastapi.diagrams.renderDiagram(m.diagramId) : ''}
          ${m.subtopicsHtml || ''}
        </section>

        <!-- 5. Practical Example & 7. Output -->
        <section class="fastapi-section-block">
          <h2>5. Practical Example</h2>
          ${m.intro ? `<p>${m.intro}</p>` : ''}
          ${(m.codeExamples || []).map((ex, eIdx) => `
            ${ex.goal ? `<div class="fastapi-callout" style="margin: 0.75rem 0;"><strong>What we are building:</strong> ${ex.goal}</div>` : ''}
            ${MLForge.fastapi.highlight.renderBlock(ex.code, ex.lang || 'python', ex.label)}
            ${(ex.method || ex.url || ex.requestBody || ex.statusCode || ex.input || ex.output) ? `
              <div class="fastapi-output-box" style="margin-top: 0.5rem; margin-bottom: 1.25rem;">
                <h3 style="margin-top: 0; margin-bottom: 0.6rem; font-size: 1rem;">${eIdx === 0 ? '7. Output (What Happens When We Run This)' : 'Expected Output'}</h3>
                ${(ex.method || ex.url || ex.statusCode) ? `
                  <div style="display: flex; flex-wrap: wrap; gap: 0.65rem; align-items: center; margin-bottom: 0.6rem; font-size: 0.85rem;">
                    ${ex.method ? `<span class="http-badge http-${ex.method.toLowerCase()}">${ex.method}</span>` : ''}
                    ${ex.url ? `<code>${MLForge.fastapi.highlight.escapeHtml(ex.url)}</code>` : ''}
                    ${ex.statusCode ? `<span class="fastapi-badge">${MLForge.fastapi.highlight.escapeHtml(ex.statusCode)}</span>` : ''}
                  </div>
                ` : ''}
                ${ex.input && !ex.url ? `<div style="font-size: 0.83rem; font-family: var(--font-mono); color: #38bdf8; margin-bottom: 0.45rem;"><strong>Command / Input:</strong> ${MLForge.fastapi.highlight.escapeHtml(ex.input)}</div>` : ''}
                ${ex.requestBody ? MLForge.fastapi.highlight.renderBlock(ex.requestBody, 'json', 'Request Body Sent by Client') : ''}
                ${ex.output ? MLForge.fastapi.highlight.renderBlock(ex.output, ex.outputLang || 'json', 'Response / Terminal Output') : ''}
              </div>
            ` : ''}
          `).join('')}
        </section>

        <!-- 6. Code Explanation -->
        <section class="fastapi-section-block">
          <h2>6. Code Explanation (Line by Line)</h2>
          ${m.flowSummary ? `<div class="fastapi-callout" style="margin-bottom: 1rem;"><strong>How the Request Travels:</strong> ${m.flowSummary}</div>` : ''}
          <div class="fastapi-line-explain">
            ${(m.lineByLine || []).map(item => `
              <div class="fastapi-line-item">
                <code class="fastapi-line-code">${MLForge.fastapi.highlight.escapeHtml(item.code)}</code>
                <div class="fastapi-line-desc">${item.explanation}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 8. When should we use it? -->
        <section class="fastapi-section-block">
          <h2>8. When should we use it?</h2>
          <p>${m.realWorldUseCase}</p>
        </section>

        <!-- 9. Common Mistakes -->
        <section class="fastapi-section-block">
          <h2>9. Common Mistakes &amp; Good Habits</h2>
          <div class="fastapi-callout-warning">
            <strong>Common Mistakes Beginners Make:</strong>
            <ul style="margin-top: 0.5rem; margin-bottom: 0;">
              ${(m.commonMistakes || []).map(cm => `<li>${cm}</li>`).join('')}
            </ul>
          </div>
          <div class="fastapi-callout-tip">
            <strong>Good Habits to Follow:</strong>
            <ul style="margin-top: 0.5rem; margin-bottom: 0;">
              ${(m.bestPractices || []).map(bp => `<li>${bp}</li>`).join('')}
            </ul>
          </div>
        </section>

        <!-- 10. Quick Revision -->
        <section class="fastapi-section-block">
          <h2>10. Quick Revision</h2>
          <div class="fastapi-callout">
            <strong>Remember These Key Points:</strong>
            <ul style="margin-top: 0.5rem; margin-bottom: 0;">
              ${(m.quickRevision || m.checklist || []).map(pt => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
        </section>

        <!-- Related Concepts -->
        <section class="fastapi-section-block">
          <h2>Related Topics</h2>
          <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
            ${(m.relatedConcepts || []).map(rc => `
              <a href="#fastapi/topic/${rc.id}" class="btn btn-secondary btn-sm">${rc.label} &rarr;</a>
            `).join('')}
            <a href="#fastapi/playground" class="btn btn-secondary btn-sm">Interactive Learning Tools &rarr;</a>
          </div>
        </section>

        <!-- Interview Questions -->
        <section class="fastapi-section-block">
          <h2>Interview Questions</h2>
          ${(m.interviewQuestions || []).map(iq => `
            <div class="fastapi-qa-card">
              <div class="fastapi-qa-q" onclick="this.parentElement.classList.toggle('open')">
                <span>${iq.q}</span>
                <span style="font-size: 1.2rem; font-weight: 700;">+</span>
              </div>
              <div class="fastapi-qa-a">
                <p style="margin-bottom: 0.6rem;"><strong>Simple Answer:</strong> ${iq.a}</p>
                ${iq.followUp ? `<div class="fastapi-callout" style="margin: 0;"><strong>Follow-Up Question:</strong> ${iq.followUp}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </section>

        <!-- Practice Exercises + Module Checklist -->
        <section class="fastapi-section-block">
          <h2>Practice Exercises &amp; Progress Checklist (${cl.percent}%)</h2>
          ${(m.exercises || []).map(ex => {
            const exDone = MLForge.fastapi.storage.isExerciseCompleted(ex.id);
            return `
              <div style="background: var(--bg-app); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.4rem;">
                  <strong>${ex.title} <span class="fastapi-badge" style="margin-left: 0.4rem;">${ex.difficulty}</span></strong>
                  <button class="btn btn-sm btn-secondary fa-mod-ex-btn" data-ex-id="${ex.id}" style="${exDone ? 'border-color: #10b981; color: #10b981;' : ''}">
                    ${exDone ? 'Solved ✓' : 'Mark Exercise Done'}
                  </button>
                </div>
                <p style="font-size: 0.88rem; margin-bottom: 0.4rem;">${ex.prompt}</p>
                <div style="font-size: 0.8rem; color: var(--text-muted);"><strong>Hint:</strong> ${ex.hint}</div>
              </div>
            `;
          }).join('')}

          <h3 style="margin-top: 1.25rem;">Module Mastery Checklist</h3>
          <div style="display: flex; flex-direction: column; gap: 0.45rem;">
            ${(m.checklist || []).map((item, cIdx) => {
              const checked = isCompleted || MLForge.fastapi.storage.isChecklistItemDone(m.id, cIdx);
              return `
                <label style="display: flex; align-items: center; gap: 0.6rem; padding: 0.55rem 0.75rem; background: var(--bg-app); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.88rem; color: var(--text-main);">
                  <input type="checkbox" class="fa-checklist-cb" data-mod="${m.id}" data-idx="${cIdx}" ${checked ? 'checked' : ''} style="accent-color: #10b981; width: 16px; height: 16px;">
                  <span>${item}</span>
                </label>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 16. Previous and Next Topic Navigation -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--border-subtle); flex-wrap: wrap; gap: 1rem;">
          ${prev ? `
            <a href="#fastapi/topic/${prev.id}" class="btn btn-secondary" style="text-decoration: none;">
              &larr; Module ${prev.moduleNumber}: ${prev.title}
            </a>
          ` : '<div></div>'}
          ${next ? `
            <a href="#fastapi/topic/${next.id}" class="btn btn-primary" style="background: var(--color-fastapi-primary); border: none; text-decoration: none;">
              Module ${next.moduleNumber}: ${next.title} &rarr;
            </a>
          ` : `
            <a href="#fastapi/projects" class="btn btn-primary" style="background: var(--color-fastapi-primary); border: none; text-decoration: none;">
              Build Capstone Projects &rarr;
            </a>
          `}
        </div>
      </div>
    `;

    document.getElementById('fa-topic-complete-btn').addEventListener('click', () => {
      const done = MLForge.fastapi.storage.toggleTopicCompleted(m.id);
      if (MLForge.ui) MLForge.ui.showToast(done ? 'Module completed!' : 'Module unmarked.', 'success');
      if (MLForge.fastapi.app) MLForge.fastapi.app.updateSidebarCounts();
      renderTopic(m.id);
    });

    document.getElementById('fa-topic-bkmk-btn').addEventListener('click', () => {
      const added = MLForge.fastapi.storage.toggleBookmark({ id: m.id, title: m.title, category: 'FastAPI Module', link: `#fastapi/topic/${m.id}` });
      if (MLForge.ui) MLForge.ui.showToast(added ? 'Bookmarked module!' : 'Bookmark removed.', 'info');
      renderTopic(m.id);
    });

    document.querySelectorAll('.fa-checklist-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        MLForge.fastapi.storage.toggleChecklistItem(cb.getAttribute('data-mod'), Number(cb.getAttribute('data-idx')));
        renderTopic(m.id);
      });
    });

    document.querySelectorAll('.fa-mod-ex-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.getAttribute('data-ex-id');
        const done = MLForge.fastapi.storage.toggleExerciseCompleted(exId);
        if (MLForge.ui) MLForge.ui.showToast(done ? 'Exercise marked solved!' : 'Exercise unmarked.', 'info');
        renderTopic(m.id);
      });
    });
  }

  // =========================================================================
  // VIEW 5: INTERACTIVE TOOLS PLAYGROUND
  // =========================================================================
  function renderPlayground() {
    if (MLForge.fastapi.tools && MLForge.fastapi.tools.renderAll) {
      MLForge.fastapi.tools.renderAll(contentArea);
    }
  }

  // =========================================================================
  // VIEW 6: ARCHITECTURE DIAGRAMS
  // =========================================================================
  function renderDiagrams() {
    const all = MLForge.fastapi.diagrams ? MLForge.fastapi.diagrams.getAllDiagrams() : [];
    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <div class="fastapi-hero-badge">Visual Architecture Blueprints</div>
        <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">FastAPI Architecture Diagrams (${all.length})</h1>
        <p style="color: var(--text-secondary); max-width: 800px;">Visual flows for FastAPI internals, Dependency Injection, JWT authentication, DB pooling, Middleware onion, Celery, and Microservices.</p>
      </div>
      ${all.map(d => MLForge.fastapi.diagrams.renderDiagram(d.id)).join('')}
    `;
  }

  // =========================================================================
  // VIEW 7: PRACTICAL PROJECTS (21 END-TO-END PROJECTS)
  // =========================================================================
  function renderProjects() {
    const projects = MLForge.fastapi.data.projects || [];

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <div class="fastapi-hero-badge">Hands-On Portfolio Builders</div>
        <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">FastAPI Practical Projects (${projects.length})</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">Step-by-step project guides written in simple English—with database tables, folder layouts, endpoints, sample JSON, code, login rules, testing, and deployment steps.</p>
      </div>

      <div class="fastapi-filter-tabs" id="fa-proj-tier-tabs">
        <button class="fastapi-filter-btn active" data-tier="all">All Projects (21)</button>
        <button class="fastapi-filter-btn" data-tier="Beginner">Beginner (5)</button>
        <button class="fastapi-filter-btn" data-tier="Intermediate">Intermediate (8)</button>
        <button class="fastapi-filter-btn" data-tier="Advanced">Advanced (8)</button>
      </div>

      <div id="fa-projects-list" style="display: flex; flex-direction: column; gap: 1.75rem;">
        ${projects.map(p => {
          const done = MLForge.fastapi.storage.isProjectCompleted(p.id);
          return `
            <div class="fastapi-tool-card fa-proj-card" data-tier="${p.tier}" id="${p.id}">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem;">
                <div>
                  <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.35rem; flex-wrap: wrap;">
                    <span class="${phaseBadgeClass(p.tier)}">${p.tier}</span>
                    <span class="fastapi-badge">Project #${p.number}</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">⏱ ${p.time}</span>
                  </div>
                  <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); margin: 0;">${p.title}</h2>
                </div>
                <button class="btn btn-secondary btn-sm fa-proj-toggle-btn" data-id="${p.id}" style="${done ? 'border-color: #10b981; color: #10b981;' : ''}">
                  ${done ? 'Built ✓' : 'Mark Project Built'}
                </button>
              </div>

              <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">${p.overview}</p>

              <div class="fastapi-callout" style="margin: 0.85rem 0;">
                <strong>Stack:</strong> ${p.techStack.map(t => `<span class="fastapi-badge" style="margin-right: 4px;">${t}</span>`).join('')}<br>
                <strong>Requirements:</strong> <code>${p.requirements.join(', ')}</code><br>
                <strong>Database Design:</strong> ${p.dbDesign}
              </div>

              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin: 1rem 0;">
                <div>
                  <h4 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 0.4rem;">Key Features</h4>
                  <ul style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 1.2rem; margin: 0;">
                    ${p.features.map(f => `<li>${f}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <h4 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 0.4rem;">Folder Structure</h4>
                  ${MLForge.fastapi.highlight.renderBlock(p.folderStructure, 'text', 'Project Layout')}
                </div>
              </div>

              <h4 style="font-size: 0.92rem; font-weight: 700; margin-bottom: 0.4rem;">API Endpoints</h4>
              <div class="fastapi-table-wrap">
                <table class="fastapi-table">
                  <thead><tr><th>Method</th><th>Path</th><th>Purpose</th></tr></thead>
                  <tbody>
                    ${p.endpoints.map(ep => `<tr><td><span class="http-badge http-${ep.method.toLowerCase()}">${ep.method}</span></td><td><code>${ep.path}</code></td><td>${ep.desc}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>

              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;">
                <div>${MLForge.fastapi.highlight.renderBlock(p.reqExample, 'json', 'Request Example')}</div>
                <div>${MLForge.fastapi.highlight.renderBlock(p.resExample, 'json', 'Response Example')}</div>
              </div>

              <h4 style="font-size: 0.92rem; font-weight: 700; margin: 0.75rem 0 0.4rem;">Step-by-Step Implementation Guide</h4>
              <ol style="font-size: 0.87rem; color: var(--text-secondary); padding-left: 1.35rem;">
                ${p.steps.map(st => `<li>${st}</li>`).join('')}
              </ol>

              ${MLForge.fastapi.highlight.renderBlock(p.codeSnippet, 'python', 'Core Implementation Snippet')}

              <div class="fastapi-callout-tip" style="margin-bottom: 0;">
                <strong>Authentication:</strong> ${p.authReq}<br>
                <strong>Testing:</strong> ${p.testing}<br>
                <strong>Deployment:</strong> ${p.deployment}<br>
                <strong>Real-World Use Cases:</strong> ${p.realWorldUseCases}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.querySelectorAll('#fa-proj-tier-tabs .fastapi-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#fa-proj-tier-tabs .fastapi-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tier = btn.getAttribute('data-tier');
        document.querySelectorAll('.fa-proj-card').forEach(card => {
          card.style.display = (tier === 'all' || card.getAttribute('data-tier') === tier) ? 'block' : 'none';
        });
      });
    });

    document.querySelectorAll('.fa-proj-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const done = MLForge.fastapi.storage.toggleProjectCompleted(id);
        btn.textContent = done ? 'Built ✓' : 'Mark Project Built';
        btn.style.borderColor = done ? '#10b981' : '';
        btn.style.color = done ? '#10b981' : '';
        if (MLForge.ui) MLForge.ui.showToast(done ? 'Project marked built!' : 'Project unmarked.', 'success');
      });
    });
  }

  // =========================================================================
  // VIEW 8: INTERVIEW PREPARATION
  // =========================================================================
  function renderInterview() {
    const data = MLForge.fastapi.data.interview || { questions: [], mcqs: [] };

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <div class="fastapi-hero-badge">Backend Interview Readiness</div>
        <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">FastAPI Interview Preparation</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">Master core concepts, real-world production scenarios, follow-up questions, and test yourself with instant MCQs.</p>
      </div>

      <section style="margin-bottom: 2.5rem;">
        <h2 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 1rem;">Quick Interactive MCQ Check (${data.mcqs.length})</h2>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${data.mcqs.map((mcq, idx) => `
            <div class="fastapi-tool-card" id="${mcq.id}" style="margin-bottom: 0; padding: 1.2rem;">
              <div style="font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">Q${idx + 1}. ${mcq.question}</div>
              <div style="display: flex; flex-direction: column; gap: 0.45rem;" class="fa-mcq-wrap" data-ans="${mcq.answer}" data-exp="${MLForge.fastapi.highlight.escapeHtml(mcq.explanation)}">
                ${mcq.options.map((opt, oi) => `
                  <button class="btn btn-secondary fa-mcq-opt" data-idx="${oi}" style="justify-content: flex-start; text-align: left;">
                    <strong style="margin-right: 0.4rem;">${['A', 'B', 'C', 'D'][oi]}.</strong> ${opt}
                  </button>
                `).join('')}
              </div>
              <div class="fa-mcq-fb" style="display: none; margin-top: 0.85rem; padding: 0.7rem 0.9rem; border-radius: var(--radius-sm); font-size: 0.85rem;"></div>
            </div>
          `).join('')}
        </div>
      </section>

      <section>
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1rem;">
          <h2 style="font-size: 1.35rem; font-weight: 800; margin: 0;">Interview Questions (${data.questions.length})</h2>
          <div class="fastapi-filter-tabs" style="margin-bottom: 0;" id="fa-iq-tabs">
            <button class="fastapi-filter-btn active" data-lvl="all">All</button>
            <button class="fastapi-filter-btn" data-lvl="Beginner">Beginner</button>
            <button class="fastapi-filter-btn" data-lvl="Intermediate">Intermediate</button>
            <button class="fastapi-filter-btn" data-lvl="Advanced">Advanced</button>
            <button class="fastapi-filter-btn" data-lvl="Production">Production</button>
            <button class="fastapi-filter-btn" data-lvl="Scenario">Scenarios</button>
          </div>
        </div>
        <div id="fa-iq-list">
          ${data.questions.map(q => `
            <div class="fastapi-qa-card fa-iq-item" data-lvl="${q.level}">
              <div class="fastapi-qa-q" onclick="this.parentElement.classList.toggle('open')">
                <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
                  <span class="${phaseBadgeClass(q.level)}">${q.level}</span>
                  <span class="fastapi-badge">${q.category}</span>
                  <span>${q.question}</span>
                </div>
                <span style="font-size: 1.2rem; font-weight: 700;">+</span>
              </div>
              <div class="fastapi-qa-a">
                <p style="margin-bottom: 0.75rem;"><strong>Simple Answer:</strong> ${q.shortAnswer}</p>
                ${q.example ? MLForge.fastapi.highlight.renderBlock(q.example, 'python', 'Code Example') : ''}
                ${q.followUp ? `<div class="fastapi-callout" style="margin: 0;"><strong>Follow-Up Question:</strong> ${q.followUp}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;

    document.querySelectorAll('.fa-mcq-wrap').forEach(wrap => {
      const ans = Number(wrap.getAttribute('data-ans'));
      const exp = wrap.getAttribute('data-exp');
      const card = wrap.closest('.fastapi-tool-card');
      const fb = card.querySelector('.fa-mcq-fb');

      wrap.querySelectorAll('.fa-mcq-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.getAttribute('data-idx'));
          wrap.querySelectorAll('.fa-mcq-opt').forEach(b => { b.disabled = true; });
          fb.style.display = 'block';
          if (picked === ans) {
            btn.style.background = 'rgba(16,185,129,0.22)';
            btn.style.borderColor = '#10b981';
            fb.style.background = 'rgba(16,185,129,0.1)';
            fb.innerHTML = `<strong style="color: #34d399;">Correct ✓</strong> — ${exp}`;
            MLForge.fastapi.storage.saveQuizScore(card.id, 1, 1);
          } else {
            btn.style.background = 'rgba(244,63,94,0.22)';
            btn.style.borderColor = '#f43f5e';
            const rightBtn = wrap.querySelector(`[data-idx="${ans}"]`);
            if (rightBtn) { rightBtn.style.background = 'rgba(16,185,129,0.22)'; rightBtn.style.borderColor = '#10b981'; }
            fb.style.background = 'rgba(244,63,94,0.1)';
            fb.innerHTML = `<strong style="color: #fb7185;">Incorrect.</strong> ${exp}`;
            MLForge.fastapi.storage.saveQuizScore(card.id, 0, 1);
          }
        });
      });
    });

    document.querySelectorAll('#fa-iq-tabs .fastapi-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#fa-iq-tabs .fastapi-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const lvl = btn.getAttribute('data-lvl');
        document.querySelectorAll('.fa-iq-item').forEach(el => {
          el.style.display = (lvl === 'all' || el.getAttribute('data-lvl') === lvl) ? 'block' : 'none';
        });
      });
    });
  }

  // =========================================================================
  // VIEW 9: CODING PRACTICE LAB
  // =========================================================================
  function renderPractice() {
    const exercises = MLForge.fastapi.data.exercises || [];

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <div class="fastapi-hero-badge">Hands-On FastAPI Drills</div>
        <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">FastAPI Coding Practice (${exercises.length} Exercises)</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">Practice endpoints, validation, Pydantic v2, CRUD, SQLAlchemy, JWT Auth, RBAC, Middleware, Exceptions, Uploads, BackgroundTasks, Async, and Pytest across Easy, Medium, and Hard levels.</p>
      </div>

      <div class="fastapi-filter-tabs" id="fa-ex-diff-tabs">
        <button class="fastapi-filter-btn active" data-diff="all">All (${exercises.length})</button>
        <button class="fastapi-filter-btn" data-diff="Easy">Easy</button>
        <button class="fastapi-filter-btn" data-diff="Medium">Medium</button>
        <button class="fastapi-filter-btn" data-diff="Hard">Hard</button>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.5rem;" id="fa-ex-list">
        ${exercises.map((ex, i) => {
          const done = MLForge.fastapi.storage.isExerciseCompleted(ex.id);
          const diffCls = ex.difficulty === 'Easy' ? 'fastapi-badge-beginner' : (ex.difficulty === 'Medium' ? 'fastapi-badge-intermediate' : 'fastapi-badge-advanced');
          return `
            <div class="fastapi-tool-card fa-ex-card" data-diff="${ex.difficulty}" id="${ex.id}">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 0.65rem;">
                <div>
                  <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.35rem;">
                    <span class="${diffCls}">${ex.difficulty}</span>
                    <span class="fastapi-badge">${ex.category}</span>
                  </div>
                  <h2 style="font-size: 1.2rem; font-weight: 700; margin: 0;">${i + 1}. ${ex.title}</h2>
                </div>
                <button class="btn btn-secondary btn-sm fa-ex-done-btn" data-id="${ex.id}" style="${done ? 'border-color: #10b981; color: #10b981;' : ''}">
                  ${done ? 'Solved ✓' : 'Mark Completed'}
                </button>
              </div>
              <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.85rem;">${ex.prompt}</p>
              <label class="form-label">Your Solution Workspace</label>
              <textarea class="form-textarea font-mono" rows="6">${ex.starterCode}</textarea>
              <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.75rem;">
                <button type="button" class="btn btn-secondary btn-sm fa-ex-hint-btn">Show Hint</button>
                <button type="button" class="btn btn-primary btn-sm fa-ex-sol-btn" style="background: var(--color-fastapi-primary); border: none;">Reveal Solution &amp; Output</button>
              </div>
              <div class="fa-ex-hint-box fastapi-callout-analogy" style="display: none;"><strong>Hint:</strong> ${ex.hint}</div>
              <div class="fa-ex-sol-box" style="display: none; margin-top: 0.85rem;">
                ${MLForge.fastapi.highlight.renderBlock(ex.solution, 'python', 'Reference Solution')}
                <div style="font-size: 0.84rem; font-family: var(--font-mono); color: #10b981;"><strong>Expected Result:</strong> ${ex.expectedOutput}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.querySelectorAll('#fa-ex-diff-tabs .fastapi-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#fa-ex-diff-tabs .fastapi-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const d = btn.getAttribute('data-diff');
        document.querySelectorAll('.fa-ex-card').forEach(c => {
          c.style.display = (d === 'all' || c.getAttribute('data-diff') === d) ? 'block' : 'none';
        });
      });
    });

    document.querySelectorAll('.fa-ex-card').forEach(card => {
      card.querySelector('.fa-ex-hint-btn').addEventListener('click', () => {
        const box = card.querySelector('.fa-ex-hint-box');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
      });
      card.querySelector('.fa-ex-sol-btn').addEventListener('click', () => {
        const box = card.querySelector('.fa-ex-sol-box');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
      });
      card.querySelector('.fa-ex-done-btn').addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const done = MLForge.fastapi.storage.toggleExerciseCompleted(id);
        e.currentTarget.textContent = done ? 'Solved ✓' : 'Mark Completed';
        e.currentTarget.style.borderColor = done ? '#10b981' : '';
        e.currentTarget.style.color = done ? '#10b981' : '';
        if (MLForge.ui) MLForge.ui.showToast(done ? 'Exercise solved!' : 'Exercise unmarked.', 'success');
      });
    });
  }

  // =========================================================================
  // VIEW 10: PROGRESS & BOOKMARKS TRACKER
  // =========================================================================
  function renderProgress() {
    const modules = getAllModules();
    const projects = MLForge.fastapi.data.projects || [];
    const exercises = MLForge.fastapi.data.exercises || [];
    const stats = MLForge.fastapi.storage.getStats(modules.length, exercises.length, projects.length);
    const bookmarks = MLForge.fastapi.storage.getBookmarks();

    contentArea.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;">
        <div>
          <div class="fastapi-hero-badge">Browser-Local Learning Tracker</div>
          <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.4rem;">My FastAPI Learning Progress</h1>
          <p style="color: var(--text-secondary); margin: 0;">Track completed modules, per-module checklists, solved exercises, built projects, and bookmarked lessons.</p>
        </div>
        <button id="fa-reset-progress-btn" class="btn btn-secondary btn-sm" style="color: #fb7185; border-color: rgba(244,63,94,0.4);">Reset FastAPI Progress</button>
      </div>

      <section class="fastapi-stats-grid">
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #14b8a6;">${stats.progressPercent}%</div>
          <div class="fastapi-stat-label">Overall Mastery</div>
          <div class="fastapi-progress-wrap"><div class="fastapi-progress-fill" style="width: ${stats.progressPercent}%;"></div></div>
        </div>
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #10b981;">${stats.completedTopicsCount} / ${stats.totalModules}</div>
          <div class="fastapi-stat-label">Modules Done</div>
        </div>
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #38bdf8;">${stats.completedExercisesCount} / ${stats.totalExercises}</div>
          <div class="fastapi-stat-label">Exercises Solved</div>
        </div>
        <div class="fastapi-stat-card">
          <div class="fastapi-stat-val" style="color: #f59e0b;">${stats.completedProjectsCount} / ${stats.totalProjects}</div>
          <div class="fastapi-stat-label">Projects Built</div>
        </div>
      </section>

      <section style="margin-bottom: 2.5rem;">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 1rem;">Bookmarked Topics (${bookmarks.length})</h2>
        ${bookmarks.length ? `
          <div class="fastapi-grid">
            ${bookmarks.map(b => `
              <div class="fastapi-card">
                <div>
                  <span class="fastapi-badge">${b.category}</span>
                  <h3 style="font-size: 1rem; font-weight: 700; margin: 0.5rem 0;">${b.title}</h3>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <a href="${b.link}" style="color: #14b8a6; font-weight: 700; font-size: 0.82rem; text-decoration: none;">Open Lesson &rarr;</a>
                  <button class="btn-icon-only fa-prog-rm-bkmk" data-id="${b.id}" style="color: #fb7185;">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<div class="fastapi-callout">No FastAPI topics bookmarked yet. Click the star (☆) on any module card or lesson header!</div>`}
      </section>

      <section>
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 1rem;">Module Completion Breakdown (26 Modules)</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 0.75rem;">
          ${modules.map(m => {
            const done = MLForge.fastapi.storage.isTopicCompleted(m.id);
            const cl = MLForge.fastapi.storage.getModuleChecklistProgress(m.id, (m.checklist || []).length);
            return `
              <a href="#fastapi/topic/${m.id}" style="text-decoration: none; background: var(--bg-card); border: 1px solid ${done ? '#10b981' : 'var(--border-subtle)'}; border-radius: var(--radius-sm); padding: 0.8rem 1rem; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                <div>
                  <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-main);">M${m.moduleNumber}: ${m.title}</div>
                  <div style="font-size: 0.73rem; color: var(--text-muted);">Checklist ${cl.percent}%</div>
                </div>
                <span style="color: ${done ? '#10b981' : 'var(--text-muted)'}; font-weight: 800;">${done ? '✓' : '○'}</span>
              </a>
            `;
          }).join('')}
        </div>
      </section>
    `;

    document.getElementById('fa-reset-progress-btn').addEventListener('click', () => {
      MLForge.fastapi.storage.resetProgress();
      if (MLForge.fastapi.app) MLForge.fastapi.app.updateSidebarCounts();
      if (MLForge.ui) MLForge.ui.showToast('FastAPI progress reset.', 'info');
      renderProgress();
    });

    document.querySelectorAll('.fa-prog-rm-bkmk').forEach(btn => {
      btn.addEventListener('click', () => {
        MLForge.fastapi.storage.toggleBookmark({ id: btn.getAttribute('data-id') });
        renderProgress();
      });
    });
  }

  return {
    init,
    handleRoute,
    getAllModules
  };
})();
