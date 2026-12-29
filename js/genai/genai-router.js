/**
 * MLForge Artificial Intelligence & Generative AI View Router & Renderer
 * Renders: Dashboard, 24-Module Roadmap, Module Detail, 12-Section Lesson Reader,
 * 18 Comparisons, Extensible Models Explorer, 6 Interactive Labs,
 * 27 Practical Projects, Quizzes & Prompt Exercises, Interview Bank, and Progress.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};

MLForge.genai.router = (function () {
  let contentArea = null;

  function init() {
    contentArea = document.getElementById('content-area');
  }

  function esc(s) {
    return MLForge.genai.highlight.escapeHtml(s);
  }

  function getModules() {
    return (MLForge.genai.data && MLForge.genai.data.modules) ? MLForge.genai.data.modules : [];
  }

  function getAllLessons() {
    const d = MLForge.genai.data || {};
    const list = [
      ...(d.curriculumPart1 || []),
      ...(d.curriculumPart2 || []),
      ...(d.curriculumPart3 || []),
      ...(d.curriculumPart4 || []),
      ...(d.curriculumPart5 || []),
      ...(d.curriculumPart6 || [])
    ];
    const modMap = new Map(getModules().map(m => [m.moduleNumber, m]));
    return list.map(l => {
      const m = modMap.get(l.moduleNumber);
      return Object.assign({}, l, { moduleTitle: m ? m.title : `Module ${l.moduleNumber}` });
    }).sort((a, b) => (a.moduleNumber - b.moduleNumber) || ((a.lessonNumber || 0) - (b.lessonNumber || 0)));
  }

  function badgeClass(level) {
    const l = (level || 'Beginner').toLowerCase();
    if (l === 'intermediate') return 'genai-badge-intermediate';
    if (l === 'advanced') return 'genai-badge-advanced';
    if (l === 'production') return 'genai-badge-production';
    return 'genai-badge-beginner';
  }

  function handleRoute(subparts = []) {
    if (!contentArea) contentArea = document.getElementById('content-area');
    const sub = subparts[0] || 'dashboard';
    const param = subparts[1] || null;

    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateSidebarActive(sub, param);

    switch (sub) {
      case 'dashboard': renderDashboard(); break;
      case 'roadmap': renderRoadmap(); break;
      case 'modules': renderRoadmap(); break;
      case 'module': renderModuleDetail(Number(param) || 1); break;
      case 'topic':
      case 'lesson': renderTopic(param); break;
      case 'comparisons': renderComparisons(); break;
      case 'comparison': renderComparisonDetail(param); break;
      case 'models': renderModelsExplorer(); break;
      case 'labs': MLForge.genai.labs.render(contentArea, param || 'attention'); break;
      case 'projects': renderProjects(param); break;
      case 'project': renderProjectDetail(param); break;
      case 'quizzes':
      case 'practice': renderQuizzes(); break;
      case 'interview': renderInterview(); break;
      case 'progress': renderProgress(); break;
      default: renderDashboard(); break;
    }

    if (MLForge.ui && MLForge.ui.updateContextPanel) MLForge.ui.updateContextPanel();
    if (MLForge.math && contentArea) MLForge.math.render(contentArea);
  }

  function updateSidebarActive(sub, param) {
    document.querySelectorAll('.sidebar-genai-sub-item, .nav-item').forEach(el => el.classList.remove('active'));
    const map = {
      dashboard: 'nav-genai-dashboard',
      roadmap: 'nav-genai-roadmap',
      modules: 'nav-genai-roadmap',
      module: 'nav-genai-roadmap',
      comparisons: 'nav-genai-comparisons',
      comparison: 'nav-genai-comparisons',
      models: 'nav-genai-models',
      labs: 'nav-genai-labs',
      projects: 'nav-genai-projects',
      project: 'nav-genai-projects',
      quizzes: 'nav-genai-quizzes',
      practice: 'nav-genai-quizzes',
      interview: 'nav-genai-interview',
      progress: 'nav-genai-progress'
    };
    const id = map[sub];
    if (id && document.getElementById(id)) document.getElementById(id).classList.add('active');
    if ((sub === 'topic' || sub === 'lesson') && param) {
      const el = document.querySelector(`.sidebar-genai-sub-item[data-lesson-id="${param}"]`);
      if (el) el.classList.add('active');
    }
  }

  // ===================== VIEW 1: DASHBOARD =====================
  function renderDashboard() {
    const modules = getModules();
    const lessons = getAllLessons();
    const projects = (MLForge.genai.data.projects || []);
    const comparisons = (MLForge.genai.data.comparisons || []);
    const quizzes = (MLForge.genai.data.quizzes || []);

    const doneLessons = MLForge.genai.storage.getCompletedLessons().length;
    const doneProjects = MLForge.genai.storage.getCompletedProjects().length;
    const correctQuizzes = Object.values(MLForge.genai.storage.getQuizScores()).filter(q => q && q.correct).length;
    const pct = lessons.length ? Math.round((doneLessons / lessons.length) * 100) : 0;
    const last = MLForge.genai.storage.getLastLesson();

    const stages = [
      { name: 'Stage 1: Foundations', mods: 'Modules 1–4', desc: 'AI basics, search, linear algebra, probability, entropy, Python for AI apps, and classic NLP.' },
      { name: 'Stage 2: Core LLMs & Prompting', mods: 'Modules 5–9', desc: 'Transformers, Attention, GPT/BERT/T5, sampling, popular models, Prompt Engineering & LLM APIs.' },
      { name: 'Stage 3: RAG & Agents', mods: 'Modules 10–15', desc: 'Embeddings, Vector DBs, Naive & Advanced RAG, LangChain, LangGraph, AI Agents & MCP.' },
      { name: 'Stage 4: Customization & Apps', mods: 'Modules 16–20', desc: 'LoRA/QLoRA fine-tuning, Hugging Face, Multimodal AI, 15 GenAI tools & Full-Stack Apps.' },
      { name: 'Stage 5: Production & Frontier', mods: 'Modules 21–24', desc: 'RAGAS/DeepEval/Langfuse, OWASP AI security, vLLM/K8s scaling, reasoning & emerging AI.' }
    ];

    contentArea.innerHTML = `
      <section class="genai-hero">
        <div class="genai-hero-badge">Beginner to Production • Simple English</div>
        <h1 class="genai-hero-title">Artificial Intelligence &amp; <span>Generative AI</span></h1>
        <p class="genai-hero-desc">
          A complete 24-module roadmap from AI fundamentals to LLMs, RAG, LangChain, LangGraph, AI Agents, MCP, Fine-Tuning, Multimodal AI, Security, and Production Deployment—with interactive labs, ${comparisons.length} comparisons, and ${projects.length} real-world projects.
        </p>
        <div class="genai-hero-actions">
          <a href="#genai/roadmap" class="btn btn-primary" style="background:linear-gradient(135deg,#c026d3,#7c3aed);border:none;">Explore 24-Module Roadmap &rarr;</a>
          <a href="#genai/labs/attention" class="btn btn-secondary">Interactive Labs (6)</a>
          <a href="#genai/projects" class="btn btn-ghost" style="border:1px solid var(--border-subtle);">Practical Projects (${projects.length})</a>
        </div>
      </section>

      <section class="genai-stats-grid" aria-label="Progress Overview">
        <div class="genai-stat-card">
          <div class="genai-stat-val" style="color:var(--color-genai-text);">${doneLessons}/${lessons.length}</div>
          <div class="genai-stat-label">Core Lessons (${pct}%)</div>
          <div class="genai-progress-wrap"><div class="genai-progress-fill" style="width:${pct}%;"></div></div>
        </div>
        <div class="genai-stat-card">
          <div class="genai-stat-val" style="color:#38bdf8;">${modules.length}</div>
          <div class="genai-stat-label">Complete Modules</div>
        </div>
        <div class="genai-stat-card">
          <div class="genai-stat-val" style="color:#34d399;">${doneProjects}/${projects.length}</div>
          <div class="genai-stat-label">Projects Completed</div>
        </div>
        <div class="genai-stat-card">
          <div class="genai-stat-val" style="color:#fbbf24;">${correctQuizzes}/${quizzes.length}</div>
          <div class="genai-stat-label">Quizzes Mastered</div>
        </div>
      </section>

      ${last ? `
        <section class="genai-section-block" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--color-genai-text);">Continue Learning</div>
            <div style="font-size:1.05rem;font-weight:700;">Module ${last.moduleNumber}: ${esc(last.title)}</div>
          </div>
          <a href="#genai/topic/${last.id}" class="btn btn-primary btn-sm" style="background:var(--color-genai-primary);border:none;">Resume Lesson &rarr;</a>
        </section>
      ` : ''}

      <section style="margin-bottom:2rem;">
        <div class="section-header">
          <h2 class="section-title">5-Stage Learning Path</h2>
          <a href="#genai/roadmap" class="btn btn-sm btn-ghost">View All 24 Modules &rarr;</a>
        </div>
        <div class="genai-grid">
          ${stages.map(s => `
            <a href="#genai/roadmap" class="genai-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                  <span class="genai-badge">${s.mods}</span>
                </div>
                <h3 style="font-size:1.04rem;font-weight:700;margin-bottom:0.35rem;">${s.name}</h3>
                <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;line-height:1.5;">${s.desc}</p>
              </div>
            </a>
          `).join('')}
        </div>
      </section>

      <section>
        <div class="section-header"><h2 class="section-title">Explore Interactive Hubs</h2></div>
        <div class="genai-grid">
          <a href="#genai/labs/attention" class="genai-card">
            <div><span class="genai-badge">6 Interactive Labs</span><h3 style="margin:0.5rem 0 0.3rem;">Visual Playgrounds &amp; Calculators</h3><p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Attention heatmap, temperature/top-p sampler, chunking &amp; cosine vectors, prompt workbench, cost estimator &amp; strategy wizard.</p></div>
          </a>
          <a href="#genai/comparisons" class="genai-card">
            <div><span class="genai-badge-intermediate">${comparisons.length} Deep Guides</span><h3 style="margin:0.5rem 0 0.3rem;">Dedicated Comparisons</h3><p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">RAG vs Fine-Tuning, LangChain vs LangGraph, Ollama vs vLLM, MCP vs Function Calling, SSE vs WebSockets &amp; more.</p></div>
          </a>
          <a href="#genai/models" class="genai-card">
            <div><span class="genai-badge-production">Extensible Catalog</span><h3 style="margin:0.5rem 0 0.3rem;">Popular Models Explorer</h3><p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Compare GPT, Gemini, Claude, Llama, Mistral, DeepSeek, Qwen, Phi, Embeddings, Rerankers &amp; Multimodal models.</p></div>
          </a>
          <a href="#genai/projects" class="genai-card">
            <div><span class="genai-badge-beginner">${projects.length} Blueprints</span><h3 style="margin:0.5rem 0 0.3rem;">Practical Projects (Beg → Adv)</h3><p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">7 Beginner, 10 Intermediate &amp; 10 Advanced builds with architecture, code, expected output, errors &amp; upgrades.</p></div>
          </a>
          <a href="#genai/quizzes" class="genai-card">
            <div><span class="genai-badge">${quizzes.length} Questions + Exercises</span><h3 style="margin:0.5rem 0 0.3rem;">Quizzes &amp; Prompt Practice</h3><p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Instant-feedback knowledge checks and hands-on prompt writing exercises with model solutions.</p></div>
          </a>
          <a href="#genai/interview" class="genai-card">
            <div><span class="genai-badge-advanced">Interview Prep</span><h3 style="margin:0.5rem 0 0.3rem;">AI &amp; GenAI Interview Bank</h3><p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">High-frequency interview Q&amp;As across Transformers, RAG, Agents, MCP, Fine-Tuning, Security &amp; Scaling.</p></div>
          </a>
        </div>
      </section>
    `;
  }

  // ===================== VIEW 2: 24-MODULE ROADMAP =====================
  function renderRoadmap() {
    const modules = getModules();
    const lessons = getAllLessons();

    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <span class="genai-badge">Complete 24-Module Curriculum</span>
        <h1 style="font-size:1.95rem;font-weight:800;margin:0.6rem 0 0.4rem;">AI &amp; Generative AI Learning Roadmap</h1>
        <p style="color:var(--text-secondary);margin:0;">Every module maps directly to structured simple-English lessons, prerequisites, diagrams, code examples, and practical projects.</p>
      </header>

      <div class="genai-toolbar">
        <div class="genai-filter-group" role="group" aria-label="Filter modules by level">
          ${['All', 'Beginner', 'Intermediate', 'Advanced', 'Production'].map((lv, i) => `<button type="button" class="genai-filter-btn ${i === 0 ? 'active' : ''}" data-level="${lv}">${lv}</button>`).join('')}
        </div>
        <input type="search" class="genai-search-input" id="genai-mod-search" placeholder="Search modules or topics (e.g., RAG, MCP, LoRA)..." aria-label="Search modules or topics">
      </div>

      <div class="genai-grid" id="genai-mod-grid">
        ${modules.map(m => {
          const modLessons = lessons.filter(l => l.moduleNumber === m.moduleNumber);
          const doneCount = modLessons.filter(l => MLForge.genai.storage.isLessonCompleted(l.id)).length;
          const pct = modLessons.length ? Math.round((doneCount / modLessons.length) * 100) : 0;
          const searchStr = `${m.title} ${m.summary} ${m.stage} ${m.topics.join(' ')}`.toLowerCase();
          return `
            <article class="genai-card genai-mod-card" data-level="${m.level}" data-search="${esc(searchStr)}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
                  <span class="${badgeClass(m.level)}">M${m.moduleNumber} • ${m.level}</span>
                  <span style="font-size:0.74rem;color:var(--text-muted);">${m.topics.length} topics</span>
                </div>
                <h2 style="font-size:1.06rem;font-weight:800;margin-bottom:0.35rem;color:var(--text-main);">${esc(m.title)}</h2>
                <p style="font-size:0.83rem;color:var(--text-secondary);line-height:1.5;margin-bottom:0.5rem;">${esc(m.summary)}</p>
                <div class="genai-progress-wrap"><div class="genai-progress-fill" style="width:${pct}%;"></div></div>
                <div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.3rem;">${doneCount}/${modLessons.length} lessons completed</div>
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;padding-top:0.5rem;border-top:1px solid var(--border-subtle);">
                <a href="#genai/module/${m.moduleNumber}" class="btn btn-sm btn-secondary">Topic List</a>
                ${modLessons[0] ? `<a href="#genai/topic/${modLessons[0].id}" class="btn btn-sm btn-primary" style="background:var(--color-genai-primary);border:none;">Open Lesson &rarr;</a>` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    let activeLevel = 'All';
    const searchEl = document.getElementById('genai-mod-search');
    const apply = () => {
      const q = (searchEl.value || '').trim().toLowerCase();
      document.querySelectorAll('.genai-mod-card').forEach(card => {
        const lvOk = activeLevel === 'All' || card.getAttribute('data-level') === activeLevel;
        const qOk = !q || card.getAttribute('data-search').includes(q);
        card.style.display = (lvOk && qOk) ? 'flex' : 'none';
      });
    };
    contentArea.querySelectorAll('.genai-filter-btn').forEach(b => {
      b.addEventListener('click', () => {
        contentArea.querySelectorAll('.genai-filter-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        activeLevel = b.getAttribute('data-level');
        apply();
      });
    });
    searchEl.addEventListener('input', apply);
  }

  // ===================== VIEW 3: MODULE DETAIL =====================
  function renderModuleDetail(modNum) {
    const mod = getModules().find(m => m.moduleNumber === modNum) || getModules()[0];
    const modLessons = getAllLessons().filter(l => l.moduleNumber === mod.moduleNumber);

    contentArea.innerHTML = `
      <nav class="genai-breadcrumb" aria-label="Breadcrumb">
        <a href="#genai/dashboard">AI &amp; GenAI Hub</a> / <a href="#genai/roadmap">Roadmap</a> / <span>Module ${mod.moduleNumber}</span>
      </nav>
      <header class="genai-topic-header">
        <div class="genai-topic-meta">
          <span class="${badgeClass(mod.level)}">${mod.level}</span>
          <span class="genai-badge">${mod.stage}</span>
          <span class="genai-badge">${mod.topics.length} Syllabus Topics</span>
        </div>
        <h1 style="font-size:1.9rem;font-weight:800;margin-bottom:0.4rem;">Module ${mod.moduleNumber}: ${esc(mod.title)}</h1>
        <p style="color:var(--text-secondary);margin:0;">${esc(mod.summary)}</p>
        ${(mod.prerequisites && mod.prerequisites.length) ? `
          <div class="genai-crosslinks" style="margin-top:0.9rem;">
            <span style="font-size:0.78rem;color:var(--text-muted);align-self:center;">Helpful Links / Prerequisites:</span>
            ${mod.prerequisites.map(p => `<a href="${p.href}" class="genai-crosslink">${esc(p.label)} &rarr;</a>`).join('')}
          </div>
        ` : ''}
      </header>

      <section class="genai-section-block">
        <h2>Lessons in This Module (${modLessons.length})</h2>
        <div class="genai-grid">
          ${modLessons.map(l => {
            const done = MLForge.genai.storage.isLessonCompleted(l.id);
            return `
              <a href="#genai/topic/${l.id}" class="genai-card">
                <div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;">
                    <span class="${badgeClass(l.level)}">Lesson ${l.lessonNumber}</span>
                    <span style="font-size:0.74rem;color:${done ? '#34d399' : 'var(--text-muted)'};">${done ? '✓ Done' : l.readTime}</span>
                  </div>
                  <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.35rem;">${esc(l.title)}</h3>
                  <p style="font-size:0.83rem;color:var(--text-secondary);margin:0;">${esc(l.summary)}</p>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </section>

      <section class="genai-section-block">
        <h2>All Topics Covered in Module ${mod.moduleNumber}</h2>
        <div class="genai-topic-chips">
          ${mod.topics.map(t => `<span class="genai-chip">${esc(t)}</span>`).join('')}
        </div>
      </section>
    `;
  }

  // ===================== VIEW 4: 12-SECTION LESSON READER =====================
  function renderTopic(lessonId) {
    const lessons = getAllLessons();
    const idx = lessons.findIndex(l => l.id === lessonId);
    const lesson = idx >= 0 ? lessons[idx] : lessons[0];
    if (!lesson) return renderRoadmap();

    MLForge.genai.storage.setLastLesson(lesson);
    const prev = idx > 0 ? lessons[idx - 1] : null;
    const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    const done = MLForge.genai.storage.isLessonCompleted(lesson.id);
    const bkmk = MLForge.genai.storage.isBookmarked(lesson.id);
    const diagramHtml = (lesson.diagramId && MLForge.genai.diagrams) ? MLForge.genai.diagrams.render(lesson.diagramId) : '';
    let secNum = 0;
    const nextNum = () => ++secNum;

    contentArea.innerHTML = `
      <article class="genai-topic-view">
        <nav class="genai-breadcrumb" aria-label="Breadcrumb">
          <a href="#genai/dashboard">AI &amp; GenAI</a> /
          <a href="#genai/module/${lesson.moduleNumber}">Module ${lesson.moduleNumber}: ${esc(lesson.moduleTitle)}</a> /
          <span style="color:var(--color-genai-text);">Lesson ${lesson.lessonNumber}</span>
        </nav>

        <header class="genai-topic-header">
          <div class="genai-topic-meta">
            <span class="${badgeClass(lesson.level)}">${lesson.level}</span>
            <span class="genai-badge">Module ${lesson.moduleNumber}</span>
            <span class="genai-badge">${lesson.readTime || '14 min'}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;">
            <div style="flex:1;min-width:260px;">
              <h1 style="font-size:1.95rem;font-weight:800;line-height:1.25;margin-bottom:0.45rem;">${esc(lesson.title)}</h1>
              <p style="font-size:0.98rem;color:var(--text-secondary);line-height:1.6;margin:0;">${esc(lesson.summary)}</p>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" id="genai-complete-btn" class="btn btn-sm ${done ? 'btn-primary' : 'btn-secondary'}" style="${done ? 'background:#10b981;border-color:#10b981;' : ''}">${done ? '✓ Completed' : 'Mark Complete'}</button>
              <button type="button" id="genai-bkmk-btn" class="btn btn-sm btn-secondary">${bkmk ? '★ Bookmarked' : '☆ Bookmark'}</button>
            </div>
          </div>
          ${(lesson.prerequisites && lesson.prerequisites.length) ? `
            <div class="genai-crosslinks" style="margin-top:0.85rem;">
              <span style="font-size:0.78rem;color:var(--text-muted);align-self:center;">Cross-links:</span>
              ${lesson.prerequisites.map(p => `<a href="${p.href}" class="genai-crosslink">${esc(p.label)} &rarr;</a>`).join('')}
            </div>
          ` : ''}
          ${(lesson.topicsCovered && lesson.topicsCovered.length) ? `
            <div class="genai-topic-chips" style="margin-top:0.85rem;">
              ${lesson.topicsCovered.map(t => `<span class="genai-chip">${esc(t)}</span>`).join('')}
            </div>
          ` : ''}
        </header>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> What Is It?</h2>
          ${lesson.whatIsIt}
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> Why Do We Need It?</h2>
          ${lesson.whyNeedIt}
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> How Does It Work?</h2>
          ${lesson.howItWorks}
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> Real-World Example</h2>
          <div class="genai-callout-analogy">${lesson.realWorldExample}</div>
        </section>

        ${(diagramHtml || lesson.visualHtml) ? `
          <section class="genai-section-block">
            <h2><span class="genai-section-num">${nextNum()}</span> Visual Explanation</h2>
            ${diagramHtml}
            ${lesson.visualHtml || ''}
          </section>
        ` : ''}

        ${lesson.codeExample ? `
          <section class="genai-section-block">
            <h2><span class="genai-section-num">${nextNum()}</span> Code Example</h2>
            ${MLForge.genai.highlight.renderBlock(lesson.codeExample, lesson.codeLang || 'python')}
          </section>
          ${(lesson.codeExplanation && lesson.codeExplanation.length) ? `
            <section class="genai-section-block">
              <h2><span class="genai-section-num">${nextNum()}</span> Code Explanation (Line by Line)</h2>
              <div class="genai-line-explain">
                ${lesson.codeExplanation.map(item => `
                  <div class="genai-line-item">
                    <div class="genai-line-code">${esc(item.code)}</div>
                    <div class="genai-line-desc">${item.desc}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}
        ` : ''}

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> When Should We Use It?</h2>
          <ul>${(lesson.whenToUse || []).map(x => `<li>${x}</li>`).join('')}</ul>
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> Advantages &amp; Limitations</h2>
          <div class="genai-pros-cons">
            <div class="genai-pros">
              <h3 style="margin-top:0;color:#34d399;">Advantages</h3>
              <ul>${(lesson.advantages || []).map(x => `<li>${x}</li>`).join('')}</ul>
            </div>
            <div class="genai-cons">
              <h3 style="margin-top:0;color:#fb7185;">Limitations</h3>
              <ul>${(lesson.limitations || []).map(x => `<li>${x}</li>`).join('')}</ul>
            </div>
          </div>
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> Common Mistakes</h2>
          ${(lesson.commonMistakes || []).map(cm => `
            <div class="genai-callout-warning">
              <div><strong>Mistake:</strong> ${cm.mistake}</div>
              <div style="margin-top:0.35rem;color:#34d399;"><strong>Fix:</strong> ${cm.fix}</div>
            </div>
          `).join('')}
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> Interview Questions &amp; Answers</h2>
          <div class="genai-qa-list">
            ${(lesson.interviewQuestions || []).map(qa => `
              <details class="genai-qa-card">
                <summary>${qa.q}</summary>
                <div class="genai-qa-a">${qa.a}</div>
              </details>
            `).join('')}
          </div>
        </section>

        <section class="genai-section-block">
          <h2><span class="genai-section-num">${nextNum()}</span> Practice Questions</h2>
          <div class="genai-qa-list">
            ${(lesson.practiceQuestions || []).map(qa => `
              <details class="genai-qa-card">
                <summary>${qa.q}</summary>
                <div class="genai-qa-a">${qa.a}</div>
              </details>
            `).join('')}
          </div>
        </section>

        ${(lesson.checklist && lesson.checklist.length) ? `
          <section class="genai-section-block">
            <h2>Lesson Mastery Checklist</h2>
            <ul class="genai-checklist">
              ${lesson.checklist.map((item, i) => `
                <li>
                  <label>
                    <input type="checkbox" class="genai-chk-item" data-idx="${i}" ${MLForge.genai.storage.isChecklistItemDone(lesson.id, i) ? 'checked' : ''}>
                    <span>${esc(item)}</span>
                  </label>
                </li>
              `).join('')}
            </ul>
          </section>
        ` : ''}

        <nav class="genai-lesson-nav" aria-label="Lesson navigation">
          ${prev ? `<a href="#genai/topic/${prev.id}" class="btn btn-secondary">&larr; M${prev.moduleNumber}: ${esc(prev.title)}</a>` : `<span></span>`}
          ${next ? `<a href="#genai/topic/${next.id}" class="btn btn-primary" style="background:var(--color-genai-primary);border:none;">Next: M${next.moduleNumber}: ${esc(next.title)} &rarr;</a>` : `<a href="#genai/projects" class="btn btn-primary" style="background:#10b981;border:none;">Build Projects &rarr;</a>`}
        </nav>
      </article>
    `;

    document.getElementById('genai-complete-btn').addEventListener('click', (e) => {
      const nowDone = MLForge.genai.storage.toggleLessonCompleted(lesson.id);
      e.target.textContent = nowDone ? '✓ Completed' : 'Mark Complete';
      e.target.style.background = nowDone ? '#10b981' : '';
      e.target.style.borderColor = nowDone ? '#10b981' : '';
      if (MLForge.genai.app) MLForge.genai.app.updateSidebarCounts();
      if (MLForge.ui) MLForge.ui.showToast(nowDone ? 'Lesson marked complete!' : 'Marked incomplete.', 'success');
    });

    document.getElementById('genai-bkmk-btn').addEventListener('click', (e) => {
      const added = MLForge.genai.storage.toggleBookmark({ id: lesson.id, title: lesson.title, category: 'AI & GenAI', link: `#genai/topic/${lesson.id}` });
      e.target.textContent = added ? '★ Bookmarked' : '☆ Bookmark';
      if (MLForge.ui) MLForge.ui.showToast(added ? 'Bookmarked!' : 'Bookmark removed.', 'info');
    });

    contentArea.querySelectorAll('.genai-chk-item').forEach(cb => {
      cb.addEventListener('change', () => MLForge.genai.storage.toggleChecklistItem(lesson.id, Number(cb.getAttribute('data-idx'))));
    });
  }

  // ===================== VIEW 5: 18 COMPARISONS =====================
  function renderComparisons() {
    const items = MLForge.genai.data.comparisons || [];
    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <span class="genai-badge-intermediate">${items.length} Dedicated Guides</span>
        <h1 style="font-size:1.9rem;font-weight:800;margin:0.5rem 0 0.4rem;">Important AI &amp; GenAI Comparisons</h1>
        <p style="color:var(--text-secondary);margin:0;">Side-by-side simple-English tables answering the most common architecture &amp; interview trade-offs.</p>
      </header>
      <div class="genai-grid">
        ${items.map(c => `
          <a href="#genai/comparison/${c.id}" class="genai-card">
            <div>
              <span class="genai-badge">${esc(c.category)}</span>
              <h2 style="font-size:1.05rem;font-weight:800;margin:0.5rem 0 0.35rem;">${esc(c.title)}</h2>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">${esc(c.summary)}</p>
            </div>
            <span style="font-size:0.82rem;color:var(--color-genai-text);font-weight:700;">View Table &rarr;</span>
          </a>
        `).join('')}
      </div>
    `;
  }

  function renderComparisonDetail(id) {
    const items = MLForge.genai.data.comparisons || [];
    const c = items.find(x => x.id === id) || items[0];
    contentArea.innerHTML = `
      <nav class="genai-breadcrumb"><a href="#genai/dashboard">AI &amp; GenAI</a> / <a href="#genai/comparisons">Comparisons</a> / <span>${esc(c.title)}</span></nav>
      <article class="genai-section-block">
        <span class="genai-badge">${esc(c.category)}</span>
        <h1 style="font-size:1.85rem;font-weight:800;margin:0.6rem 0 0.4rem;">${esc(c.title)}</h1>
        <p style="color:var(--text-secondary);">${esc(c.summary)}</p>
        <div class="genai-table-wrap">
          <table class="genai-table">
            <thead><tr>${c.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${c.rows.map(r => `<tr>${r.map((cell, i) => `<td>${i === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="genai-callout-tip" style="margin-top:1rem;"><strong>When to Choose What:</strong> ${esc(c.whenToChoose)}</div>
        <div style="margin-top:1rem;"><a href="#genai/comparisons" class="btn btn-secondary btn-sm">&larr; All Comparisons</a></div>
      </article>
    `;
  }

  // ===================== VIEW 6: EXTENSIBLE MODELS EXPLORER =====================
  function renderModelsExplorer() {
    const models = MLForge.genai.data.modelsCatalog || [];
    const cats = ['All', ...Array.from(new Set(models.map(m => m.category)))];
    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <span class="genai-badge-production">Module 7 • Extensible Catalog</span>
        <h1 style="font-size:1.9rem;font-weight:800;margin:0.5rem 0 0.4rem;">Popular LLMs &amp; AI Models Explorer</h1>
        <p style="color:var(--text-secondary);margin:0;">Compare capabilities, context lengths, speed, strengths, and limitations. Append new entries in <code>genai-data-meta.js</code> anytime!</p>
      </header>
      <div class="genai-toolbar">
        <div class="genai-filter-group">
          ${cats.map((cat, i) => `<button type="button" class="genai-filter-btn ${i === 0 ? 'active' : ''}" data-cat="${esc(cat)}">${esc(cat)}</button>`).join('')}
        </div>
        <a href="#genai/labs/model-compare" class="btn btn-primary btn-sm" style="background:var(--color-genai-primary);border:none;">Monthly Cost Calculator &rarr;</a>
      </div>
      <div class="genai-grid">
        ${models.map(m => `
          <article class="genai-card genai-model-card" data-cat="${esc(m.category)}">
            <div>
              <div style="display:flex;justify-content:space-between;gap:0.4rem;margin-bottom:0.4rem;">
                <span class="genai-badge">${esc(m.license)}</span>
                <span style="font-size:0.74rem;color:var(--text-muted);">${esc(m.context)}</span>
              </div>
              <h2 style="font-size:1.05rem;font-weight:800;margin-bottom:0.2rem;">${esc(m.name)}</h2>
              <div style="font-size:0.78rem;color:var(--color-genai-text);margin-bottom:0.5rem;">${esc(m.provider)} • ${esc(m.speed)} • ${esc(m.quality)}</div>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0 0 0.4rem;"><strong>Strengths:</strong> ${esc(m.strengths)}</p>
              <p style="font-size:0.82rem;color:var(--text-muted);margin:0;"><strong>Limits:</strong> ${esc(m.limitations)}</p>
            </div>
          </article>
        `).join('')}
      </div>
    `;
    contentArea.querySelectorAll('.genai-filter-btn').forEach(b => {
      b.addEventListener('click', () => {
        contentArea.querySelectorAll('.genai-filter-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        const cat = b.getAttribute('data-cat');
        document.querySelectorAll('.genai-model-card').forEach(c => {
          c.style.display = (cat === 'All' || c.getAttribute('data-cat') === cat) ? 'flex' : 'none';
        });
      });
    });
  }

  // ===================== VIEW 7: 27 PRACTICAL PROJECTS =====================
  function renderProjects(initialTier) {
    const projects = MLForge.genai.data.projects || [];
    const tierFilter = initialTier ? initialTier[0].toUpperCase() + initialTier.slice(1).toLowerCase() : 'All';
    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <span class="genai-badge-beginner">${projects.length} Guided Builds</span>
        <h1 style="font-size:1.95rem;font-weight:800;margin:0.5rem 0 0.4rem;">Practical AI &amp; Generative AI Projects</h1>
        <p style="color:var(--text-secondary);margin:0;">7 Beginner, 10 Intermediate, and 10 Advanced projects—each with architecture flow, steps, code, expected output, common errors, and upgrades.</p>
      </header>
      <div class="genai-toolbar">
        <div class="genai-filter-group">
          ${['All', 'Beginner', 'Intermediate', 'Advanced'].map(t => `<button type="button" class="genai-filter-btn ${t === tierFilter ? 'active' : ''}" data-tier="${t}">${t} (${t === 'All' ? projects.length : projects.filter(p => p.tier === t).length})</button>`).join('')}
        </div>
        <input type="search" class="genai-search-input" id="genai-proj-search" placeholder="Search projects (e.g., RAG, MCP, Agent)..." aria-label="Search projects">
      </div>
      <div class="genai-grid">
        ${projects.map(p => {
          const done = MLForge.genai.storage.isProjectCompleted(p.id);
          return `
            <article class="genai-card genai-proj-card" data-tier="${p.tier}" data-search="${esc((p.title + ' ' + p.overview + ' ' + p.technologies.join(' ')).toLowerCase())}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                  <span class="${badgeClass(p.tier)}">${p.tier}</span>
                  ${done ? '<span class="genai-badge-beginner">✓ Built</span>' : ''}
                </div>
                <h2 style="font-size:1.05rem;font-weight:800;margin-bottom:0.35rem;">${esc(p.title)}</h2>
                <p style="font-size:0.84rem;color:var(--text-secondary);margin:0 0 0.6rem;">${esc(p.overview)}</p>
                <div class="genai-topic-chips">${p.technologies.slice(0, 4).map(t => `<span class="genai-chip">${esc(t)}</span>`).join('')}</div>
              </div>
              <a href="#genai/project/${p.id}" class="btn btn-sm btn-secondary">Open Blueprint &rarr;</a>
            </article>
          `;
        }).join('')}
      </div>
    `;
    let activeTier = tierFilter;
    const searchEl = document.getElementById('genai-proj-search');
    const apply = () => {
      const q = (searchEl.value || '').trim().toLowerCase();
      document.querySelectorAll('.genai-proj-card').forEach(c => {
        const okT = activeTier === 'All' || c.getAttribute('data-tier') === activeTier;
        const okQ = !q || c.getAttribute('data-search').includes(q);
        c.style.display = (okT && okQ) ? 'flex' : 'none';
      });
    };
    contentArea.querySelectorAll('.genai-filter-btn').forEach(b => {
      b.addEventListener('click', () => {
        contentArea.querySelectorAll('.genai-filter-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        activeTier = b.getAttribute('data-tier');
        apply();
      });
    });
    searchEl.addEventListener('input', apply);
    apply();
  }

  function renderProjectDetail(id) {
    const projects = MLForge.genai.data.projects || [];
    const p = projects.find(x => x.id === id) || projects[0];
    const done = MLForge.genai.storage.isProjectCompleted(p.id);
    contentArea.innerHTML = `
      <article class="genai-topic-view">
        <nav class="genai-breadcrumb"><a href="#genai/dashboard">AI &amp; GenAI</a> / <a href="#genai/projects">Projects</a> / <span>${esc(p.title)}</span></nav>
        <header class="genai-topic-header">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;">
            <div>
              <span class="${badgeClass(p.tier)}">${p.tier} Project</span>
              <h1 style="font-size:1.9rem;font-weight:800;margin:0.5rem 0 0.4rem;">${esc(p.title)}</h1>
              <p style="color:var(--text-secondary);margin:0;">${esc(p.overview)}</p>
            </div>
            <button type="button" id="genai-proj-done-btn" class="btn btn-sm ${done ? 'btn-primary' : 'btn-secondary'}" style="${done ? 'background:#10b981;border-color:#10b981;' : ''}">${done ? '✓ Built' : 'Mark Completed'}</button>
          </div>
        </header>

        <section class="genai-section-block">
          <h2>Problem It Solves</h2><p>${esc(p.problem)}</p>
          <h3>Concepts Required</h3><div class="genai-topic-chips">${p.concepts.map(c => `<span class="genai-chip">${esc(c)}</span>`).join('')}</div>
          <h3>Technologies Used</h3><div class="genai-topic-chips">${p.technologies.map(t => `<span class="genai-chip">${esc(t)}</span>`).join('')}</div>
        </section>

        <section class="genai-section-block">
          <h2>Architecture Flow</h2>
          <div class="genai-callout no-math" style="font-family:var(--font-mono);font-size:0.86rem;">${esc(p.architecture)}</div>
        </section>

        <section class="genai-section-block">
          <h2>Step-by-Step Implementation</h2>
          <ol>${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
          ${MLForge.genai.highlight.renderBlock(p.code, 'python', 'CORE IMPLEMENTATION SNIPPET')}
        </section>

        <section class="genai-section-block">
          <h2>Expected Output</h2>
          <pre class="genai-code-pre no-math" style="border-radius:8px;border:1px solid var(--border-subtle);">${esc(p.expectedOutput)}</pre>
        </section>

        <section class="genai-section-block">
          <h2>Common Errors &amp; Advanced Improvements</h2>
          <div class="genai-pros-cons">
            <div class="genai-cons"><h3 style="margin-top:0;color:#fb7185;">Common Errors</h3><ul>${p.commonErrors.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>
            <div class="genai-pros"><h3 style="margin-top:0;color:#34d399;">Improvements</h3><ul>${p.improvements.map(im => `<li>${esc(im)}</li>`).join('')}</ul></div>
          </div>
        </section>
      </article>
    `;
    document.getElementById('genai-proj-done-btn').addEventListener('click', (e) => {
      const now = MLForge.genai.storage.toggleProjectCompleted(p.id);
      e.target.textContent = now ? '✓ Built' : 'Mark Completed';
      e.target.style.background = now ? '#10b981' : '';
      e.target.style.borderColor = now ? '#10b981' : '';
      if (MLForge.ui) MLForge.ui.showToast(now ? 'Project completed!' : 'Project unmarked.', 'success');
    });
  }

  // ===================== VIEW 8: QUIZZES & PROMPT EXERCISES =====================
  function renderQuizzes() {
    const quizzes = MLForge.genai.data.quizzes || [];
    const exercises = MLForge.genai.data.promptExercises || [];
    const scores = MLForge.genai.storage.getQuizScores();
    const notes = MLForge.genai.storage.getPromptNotes();

    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <span class="genai-badge">Knowledge Check</span>
        <h1 style="font-size:1.9rem;font-weight:800;margin:0.5rem 0 0.4rem;">Quizzes &amp; Prompt Engineering Exercises</h1>
        <p style="color:var(--text-secondary);margin:0;">Test all 24 modules with instant feedback and practice writing production-grade prompts.</p>
      </header>

      <section class="genai-section-block">
        <h2>Prompt Writing Exercises (${exercises.length})</h2>
        ${exercises.map(ex => `
          <div class="genai-callout-analogy" style="margin-bottom:1rem;">
            <h3 style="margin-top:0;">${esc(ex.title)}</h3>
            <p>${esc(ex.task)}</p>
            <p style="font-size:0.84rem;"><strong>Sample Input:</strong> <code>${esc(ex.sampleInput)}</code></p>
            <textarea class="genai-ex-note" data-id="${ex.id}" rows="3" style="width:100%;padding:0.55rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:6px;color:var(--text-main);" placeholder="Draft your prompt here (auto-saved locally)...">${esc(notes[ex.id] || '')}</textarea>
            <details class="genai-qa-card" style="margin-top:0.6rem;">
              <summary>Reveal Strong Reference Prompt</summary>
              <div class="genai-qa-a"><pre style="white-space:pre-wrap;font-family:var(--font-mono);font-size:0.8rem;margin:0;">${esc(ex.strongSolution)}</pre></div>
            </details>
          </div>
        `).join('')}
      </section>

      <section class="genai-section-block">
        <h2>Module Quizzes (${quizzes.length} Questions)</h2>
        ${quizzes.map((q, idx) => {
          const prev = scores[q.id];
          return `
            <div style="padding:1rem 0;border-bottom:1px solid var(--border-subtle);" id="genai-q-${q.id}">
              <div style="display:flex;gap:0.45rem;margin-bottom:0.35rem;">
                <span class="${badgeClass(q.level)}">M${q.module} • ${q.level}</span>
                ${prev ? `<span class="${prev.correct ? 'genai-badge-beginner' : 'genai-badge-advanced'}">${prev.correct ? '✓ Correct' : 'Retry'}</span>` : ''}
              </div>
              <p style="font-weight:700;color:var(--text-main);margin-bottom:0.4rem;">${idx + 1}. ${esc(q.q)}</p>
              ${q.options.map((opt, oi) => `<button type="button" class="genai-quiz-option" data-qid="${q.id}" data-oi="${oi}" data-ans="${q.answer}">${esc(opt)}</button>`).join('')}
              <div class="genai-q-feedback" id="genai-qf-${q.id}" style="margin-top:0.5rem;font-size:0.84rem;display:none;"></div>
            </div>
          `;
        }).join('')}
      </section>
    `;

    contentArea.querySelectorAll('.genai-ex-note').forEach(ta => {
      ta.addEventListener('input', () => MLForge.genai.storage.savePromptNote(ta.getAttribute('data-id'), ta.value));
    });

    contentArea.querySelectorAll('.genai-quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-qid');
        const oi = Number(btn.getAttribute('data-oi'));
        const ans = Number(btn.getAttribute('data-ans'));
        const qObj = quizzes.find(x => x.id === qid);
        const box = document.getElementById(`genai-q-${qid}`);
        box.querySelectorAll('.genai-quiz-option').forEach(b => b.classList.remove('correct', 'wrong'));
        const ok = oi === ans;
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) box.querySelectorAll('.genai-quiz-option')[ans].classList.add('correct');
        const fb = document.getElementById(`genai-qf-${qid}`);
        fb.style.display = 'block';
        fb.style.color = ok ? '#34d399' : '#fb7185';
        fb.innerHTML = `<strong>${ok ? 'Correct!' : 'Not quite.'}</strong> ${esc(qObj.explain)}`;
        MLForge.genai.storage.saveQuizAnswer(qid, ok);
      });
    });
  }

  // ===================== VIEW 9: INTERVIEW BANK =====================
  function renderInterview() {
    const items = MLForge.genai.data.interviewBank || [];
    const cats = ['All', ...Array.from(new Set(items.map(i => i.cat)))];
    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <span class="genai-badge-advanced">${items.length} Curated Q&amp;As</span>
        <h1 style="font-size:1.9rem;font-weight:800;margin:0.5rem 0 0.4rem;">AI &amp; Generative AI Interview Prep</h1>
        <p style="color:var(--text-secondary);margin:0;">Practice crisp, plain-English answers interviewers actually look for across LLMs, RAG, Agents, MCP, Fine-Tuning, Security &amp; Scaling.</p>
      </header>
      <div class="genai-toolbar">
        <div class="genai-filter-group">
          ${cats.map((c, i) => `<button type="button" class="genai-filter-btn ${i === 0 ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
      </div>
      <div class="genai-qa-list">
        ${items.map(it => `
          <details class="genai-qa-card genai-iv-item" data-cat="${esc(it.cat)}">
            <summary><span><span class="genai-badge" style="margin-right:0.5rem;">${esc(it.cat)}</span>${esc(it.q)}</span></summary>
            <div class="genai-qa-a">${esc(it.a)}</div>
          </details>
        `).join('')}
      </div>
    `;
    contentArea.querySelectorAll('.genai-filter-btn').forEach(b => {
      b.addEventListener('click', () => {
        contentArea.querySelectorAll('.genai-filter-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        const cat = b.getAttribute('data-cat');
        document.querySelectorAll('.genai-iv-item').forEach(el => {
          el.style.display = (cat === 'All' || el.getAttribute('data-cat') === cat) ? 'block' : 'none';
        });
      });
    });
  }

  // ===================== VIEW 10: PROGRESS =====================
  function renderProgress() {
    const modules = getModules();
    const lessons = getAllLessons();
    const projects = MLForge.genai.data.projects || [];
    const doneL = MLForge.genai.storage.getCompletedLessons().length;
    const doneP = MLForge.genai.storage.getCompletedProjects().length;
    const quizVals = Object.values(MLForge.genai.storage.getQuizScores());
    const quizCorrect = quizVals.filter(x => x && x.correct).length;

    contentArea.innerHTML = `
      <header class="genai-topic-header">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>
            <span class="genai-badge">LocalStorage Tracker</span>
            <h1 style="font-size:1.9rem;font-weight:800;margin:0.4rem 0;">My AI &amp; Generative AI Progress</h1>
          </div>
          <button type="button" id="genai-reset-btn" class="btn btn-sm btn-secondary" style="border-color:#f43f5e;color:#fb7185;">Reset Progress</button>
        </div>
      </header>
      <section class="genai-stats-grid">
        <div class="genai-stat-card"><div class="genai-stat-val" style="color:var(--color-genai-text);">${doneL}/${lessons.length}</div><div class="genai-stat-label">Lessons Done</div></div>
        <div class="genai-stat-card"><div class="genai-stat-val" style="color:#34d399;">${doneP}/${projects.length}</div><div class="genai-stat-label">Projects Built</div></div>
        <div class="genai-stat-card"><div class="genai-stat-val" style="color:#fbbf24;">${quizCorrect}</div><div class="genai-stat-label">Quizzes Answered Correctly</div></div>
      </section>
      <section class="genai-section-block">
        <h2>Module-by-Module Completion (24 Modules)</h2>
        <div class="genai-table-wrap">
          <table class="genai-table">
            <thead><tr><th>Module</th><th>Level</th><th>Lessons Done</th><th>Progress</th></tr></thead>
            <tbody>
              ${modules.map(m => {
                const ml = lessons.filter(l => l.moduleNumber === m.moduleNumber);
                const dc = ml.filter(l => MLForge.genai.storage.isLessonCompleted(l.id)).length;
                const p = ml.length ? Math.round((dc / ml.length) * 100) : 0;
                return `<tr>
                  <td><a href="#genai/module/${m.moduleNumber}" style="color:var(--text-main);font-weight:700;text-decoration:none;">M${m.moduleNumber}: ${esc(m.title)}</a></td>
                  <td><span class="${badgeClass(m.level)}">${m.level}</span></td>
                  <td>${dc}/${ml.length}</td>
                  <td style="min-width:140px;"><div class="genai-progress-wrap"><div class="genai-progress-fill" style="width:${p}%;"></div></div></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
    document.getElementById('genai-reset-btn').addEventListener('click', () => {
      if (confirm('Reset all AI & Generative AI progress?')) {
        MLForge.genai.storage.resetAllProgress();
        if (MLForge.genai.app) MLForge.genai.app.updateSidebarCounts();
        renderProgress();
      }
    });
  }

  return { init, handleRoute, getAllLessons };
})();
