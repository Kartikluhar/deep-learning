/**
 * MLForge Aptitude View Router & Page Renderer
 * Renders: Dashboard, Roadmap, Modules Catalog, 11-Section Lesson Reader,
 * Practice & Quiz Arena, Mock Tests Hub & Runner, Formula & Shortcut Reference,
 * Placement & 10 Company Categories Hub, Mental Math Speed Drill, and Progress Analytics.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.router = (function () {
  let contentArea = null;

  function init() {
    contentArea = document.getElementById('content-area');
  }

  function handleRoute(subparts = []) {
    if (!contentArea) contentArea = document.getElementById('content-area');
    const sub = subparts[0] || 'dashboard';
    const param = subparts[1] || null;

    // Stop any running timers when leaving interactive views
    if (sub !== 'mock-tests' && sub !== 'mock' && MLForge.aptitude.mock) {
      MLForge.aptitude.mock.stopTimer();
    }
    if (sub !== 'mental-math' && MLForge.aptitude.drill) {
      MLForge.aptitude.drill.stop();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateSidebarActive(sub, param);

    switch (sub) {
      case 'dashboard': renderDashboard(); break;
      case 'roadmap': renderRoadmap(); break;
      case 'modules': renderModules(param); break;
      case 'topic': renderLesson(param); break;
      case 'practice':
        MLForge.aptitude.practice.renderSetup(contentArea, param ? { topicId: param, autoStart: true } : null);
        break;
      case 'mock-tests':
        MLForge.aptitude.mock.renderHub(contentArea);
        break;
      case 'mock':
        if (param) MLForge.aptitude.mock.startMock(contentArea, param);
        else MLForge.aptitude.mock.renderHub(contentArea);
        break;
      case 'formulas': renderFormulas(); break;
      case 'placement': renderPlacementHub(); break;
      case 'mental-math': MLForge.aptitude.drill.render(contentArea); break;
      case 'progress': renderProgress(); break;
      default: renderDashboard(); break;
    }

    finalize();
  }

  function finalize() {
    if (MLForge.ui && MLForge.ui.updateContextPanel) MLForge.ui.updateContextPanel();
    if (MLForge.math && contentArea) MLForge.math.render(contentArea);
  }

  function updateSidebarActive(sub, param) {
    document.querySelectorAll('.sidebar-aptitude-sub-item, .nav-item').forEach(el => el.classList.remove('active'));
    const map = {
      dashboard: 'nav-apt-dashboard',
      roadmap: 'nav-apt-roadmap',
      modules: 'nav-apt-modules',
      practice: 'nav-apt-practice',
      'mock-tests': 'nav-apt-mocks',
      mock: 'nav-apt-mocks',
      formulas: 'nav-apt-formulas',
      placement: 'nav-apt-placement',
      'mental-math': 'nav-apt-drill',
      progress: 'nav-apt-progress'
    };
    const navId = map[sub];
    if (navId) {
      const el = document.getElementById(navId);
      if (el) el.classList.add('active');
    }
    if (sub === 'topic' && param) {
      const t = document.querySelector(`.sidebar-aptitude-sub-item[data-topic-id="${param}"]`);
      if (t) t.classList.add('active');
    }
  }

  // =========================================================================
  // 1. DASHBOARD
  // =========================================================================
  function renderDashboard() {
    const meta = MLForge.aptitude.meta;
    const store = MLForge.aptitude.storage;
    const lessons = meta.getAllLessons();
    const qs = meta.getAllQuestions();
    const mocks = (MLForge.aptitude.data && MLForge.aptitude.data.mocks) || [];
    const doneCount = store.getCompletedTopics().length;
    const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;
    const last = store.getLastTopic();
    const subtopicTotal = meta.getTotalSubtopics();

    contentArea.innerHTML = `
      <section class="apt-hero">
        <div class="apt-hero-badge">Beginner to Placement Level • Simple English</div>
        <h1 class="apt-hero-title">Complete <span>Aptitude</span> Learning Platform</h1>
        <p class="apt-hero-desc">
          Learn Quantitative Aptitude, Logical Reasoning, Verbal Ability, Data Interpretation, Analytical Reasoning, Placement Strategy, and Mental Math from zero—with step-by-step worked examples, SVG diagrams, ${qs.length}+ verified questions, and full timed mock tests.
        </p>
        <div class="apt-hero-actions">
          <a href="#aptitude/roadmap" class="btn apt-btn-primary">Start Learning Roadmap &rarr;</a>
          <a href="#aptitude/practice" class="btn btn-secondary">Practice Arena</a>
          <a href="#aptitude/mock-tests" class="btn btn-secondary">Mock Tests (${mocks.length})</a>
          <a href="#aptitude/formulas" class="btn btn-ghost" style="border:1px solid var(--border-subtle);">Formula Reference</a>
        </div>
      </section>

      <div class="apt-flow-bar" aria-label="Recommended Learning Flow">
        ${meta.LEARNING_FLOW.map((step, i) => `
          <span class="apt-flow-step"><span class="apt-flow-step-num">${i + 1}</span>${step}</span>
          ${i < meta.LEARNING_FLOW.length - 1 ? '<span class="apt-flow-arrow">&rarr;</span>' : ''}
        `).join('')}
      </div>

      <section class="apt-stats-grid">
        <div class="apt-stat-card">
          <div class="apt-stat-val" style="color:var(--color-apt-accent);">${doneCount}/${lessons.length}</div>
          <div class="apt-stat-label">Lessons Done (${pct}%)</div>
          <div class="apt-progress-wrap"><div class="apt-progress-fill" style="width:${pct}%;"></div></div>
        </div>
        <div class="apt-stat-card">
          <div class="apt-stat-val" style="color:#0ea5e9;">7</div>
          <div class="apt-stat-label">Modules (${subtopicTotal}+ Subtopics)</div>
        </div>
        <div class="apt-stat-card">
          <div class="apt-stat-val" style="color:#10b981;">${qs.length}+</div>
          <div class="apt-stat-label">Verified Practice Qs</div>
        </div>
        <div class="apt-stat-card">
          <div class="apt-stat-val" style="color:#f59e0b;">${mocks.length}</div>
          <div class="apt-stat-label">Timed Mock Tests</div>
        </div>
      </section>

      ${last ? `
        <section class="apt-section-block" style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--color-apt-accent);">Continue Where You Left Off</div>
            <div style="font-size:1.08rem;font-weight:700;color:var(--text-main);">Module ${last.moduleNumber}: ${meta.escapeHtml(last.title)}</div>
          </div>
          <a href="#aptitude/topic/${last.id}" class="btn apt-btn-primary btn-sm">Resume Lesson &rarr;</a>
        </section>
      ` : ''}

      <section style="margin-bottom:2rem;">
        <div class="section-header">
          <h2 class="section-title">All 7 Aptitude Modules</h2>
          <a href="#aptitude/modules" class="btn btn-sm btn-ghost">Browse All ${lessons.length} Lessons &rarr;</a>
        </div>
        <div class="apt-grid">
          ${meta.MODULES.map(m => {
            const mLessons = meta.getLessonsByModule(m.number);
            const mDone = mLessons.filter(l => store.isTopicCompleted(l.id)).length;
            const mPct = mLessons.length ? Math.round((mDone / mLessons.length) * 100) : 0;
            return `
              <div class="apt-card">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                    <span class="apt-badge" style="color:${m.color};background:${m.color}22;">Module ${m.number}</span>
                    <span style="font-size:0.74rem;color:var(--text-muted);font-family:var(--font-mono);">${mDone}/${mLessons.length} done</span>
                  </div>
                  <h3 style="font-size:1.06rem;font-weight:700;margin:0 0 0.35rem;">${m.title}</h3>
                  <p style="font-size:0.83rem;color:var(--text-secondary);line-height:1.5;margin:0;">${m.description}</p>
                  <div class="apt-progress-wrap"><div class="apt-progress-fill" style="width:${mPct}%;"></div></div>
                </div>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                  <a href="#aptitude/modules/${m.number}" class="btn btn-secondary btn-sm">Open Lessons (${mLessons.length})</a>
                  ${m.number === 6 ? `<a href="#aptitude/placement" class="btn btn-ghost btn-sm">10 Companies &rarr;</a>` : m.number === 7 ? `<a href="#aptitude/mental-math" class="btn btn-ghost btn-sm">Speed Drill &rarr;</a>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section>
        <div class="section-header"><h2 class="section-title">Practice, Tests &amp; Quick Tools</h2></div>
        <div class="apt-grid">
          <a href="#aptitude/mock-tests" class="apt-card" style="text-decoration:none;"><div><span class="apt-badge-advanced">Exam Mode</span><h3 style="margin:0.5rem 0 0.35rem;color:var(--text-main);">Mock Tests Simulator</h3><p style="margin:0;font-size:0.83rem;color:var(--text-secondary);">Quant, LR, Verbal, DI, Complete Aptitude, and illustrative company tests with timer &amp; palette.</p></div></a>
          <a href="#aptitude/formulas" class="apt-card" style="text-decoration:none;"><div><span class="apt-badge-sky">14 Categories</span><h3 style="margin:0.5rem 0 0.35rem;color:var(--text-main);">Formula &amp; Shortcut Sheet</h3><p style="margin:0;font-size:0.83rem;color:var(--text-secondary);">Search formulas, copy LaTeX, bookmark cards, and revise fractions↔%, squares, cubes &amp; primes.</p></div></a>
          <a href="#aptitude/mental-math" class="apt-card" style="text-decoration:none;"><div><span class="apt-badge-beginner">60s Sprint</span><h3 style="margin:0.5rem 0 0.35rem;color:var(--text-main);">Mental Math Speed Drill</h3><p style="margin:0;font-size:0.83rem;color:var(--text-secondary);">Build rapid calculation habits with daily timed +, −, ×, ÷, square, cube, and % sprints.</p></div></a>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 2. ROADMAP
  // =========================================================================
  function renderRoadmap() {
    const meta = MLForge.aptitude.meta;
    const store = MLForge.aptitude.storage;

    contentArea.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <div class="apt-hero-badge">Zero to Placement Ready</div>
        <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.4rem;">Complete Aptitude Roadmap</h1>
        <p style="color:var(--text-secondary);max-width:800px;margin:0;">Work smoothly from Module 1 through Module 7. Every lesson covers Beginner, Intermediate, and Advanced examples in very simple English.</p>
      </div>
      ${meta.MODULES.map(m => {
        const ls = meta.getLessonsByModule(m.number);
        const done = ls.filter(l => store.isTopicCompleted(l.id)).length;
        const pct = ls.length ? Math.round((done / ls.length) * 100) : 0;
        return `
          <section class="apt-section-block">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.9rem;">
              <div>
                <span class="apt-badge" style="color:${m.color};background:${m.color}22;margin-bottom:0.35rem;">Module ${m.number}</span>
                <h2 style="margin:0.2rem 0 0.25rem;">${m.title}</h2>
                <p style="margin:0;font-size:0.86rem;">${m.description}</p>
              </div>
              <div style="min-width:155px;text-align:right;">
                <strong style="font-family:var(--font-mono);color:var(--color-apt-accent);">${done}/${ls.length} (${pct}%)</strong>
                <div class="apt-progress-wrap" style="margin-top:0.35rem;"><div class="apt-progress-fill" style="width:${pct}%;"></div></div>
              </div>
            </div>
            <div class="apt-grid" style="grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:0.55rem;">
              ${ls.map(l => {
                const isDone = store.isTopicCompleted(l.id);
                return `
                  <a href="#aptitude/topic/${l.id}" style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.72rem;border-radius:8px;background:var(--bg-app);border:1px solid var(--border-subtle);text-decoration:none;font-size:0.82rem;color:var(--text-main);">
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.number}.${l.lessonNumber} ${meta.escapeHtml(l.title)}</span>
                    <span style="color:${isDone ? '#10b981' : 'var(--text-muted)'};font-weight:700;margin-left:0.4rem;">${isDone ? '✓' : '→'}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}
    `;
  }

  // =========================================================================
  // 3. MODULES & LESSONS CATALOG
  // =========================================================================
  function renderModules(filterMod) {
    const meta = MLForge.aptitude.meta;
    const store = MLForge.aptitude.storage;
    const lessons = meta.getAllLessons();
    let activeMod = filterMod && filterMod !== 'all' ? String(filterMod) : 'all';

    contentArea.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.25rem;">
        <div>
          <div class="apt-hero-badge">${meta.MODULES.length} Modules • ${lessons.length} Lessons</div>
          <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.25rem;">Modules &amp; Topics</h1>
          <p style="color:var(--text-secondary);margin:0;">Filter by module or search any topic or subtopic.</p>
        </div>
        <input type="text" id="apt-mod-search" class="form-input" placeholder="Search topic (e.g., HCF, Syllogism, Pie Chart)..." style="max-width:300px;">
      </div>

      <div class="apt-filter-tabs" id="apt-mod-tabs">
        <button class="apt-filter-btn ${activeMod === 'all' ? 'active' : ''}" data-m="all">All (${lessons.length})</button>
        ${meta.MODULES.map(m => `<button class="apt-filter-btn ${activeMod === String(m.number) ? 'active' : ''}" data-m="${m.number}">M${m.number}: ${m.shortTitle}</button>`).join('')}
      </div>

      <div class="apt-grid" id="apt-lessons-grid">
        ${lessons.map(l => {
          const isDone = store.isTopicCompleted(l.id);
          const searchStr = `${l.title} ${l.summary} ${(l.subtopics || []).join(' ')}`.toLowerCase();
          return `
            <div class="apt-card apt-lesson-card" data-mod="${l.moduleNumber}" data-search="${meta.escapeHtml(searchStr)}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
                  <span class="apt-badge">M${l.moduleNumber}.${l.lessonNumber}</span>
                  ${isDone ? '<span class="apt-badge-beginner">✓ Done</span>' : `<span style="font-size:0.74rem;color:var(--text-muted);">${l.readTime}</span>`}
                </div>
                <h3 style="font-size:1.02rem;font-weight:700;margin:0 0 0.35rem;">${meta.escapeHtml(l.title)}</h3>
                <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.48;margin:0 0 0.5rem;">${meta.escapeHtml(l.summary)}</p>
                <div style="font-size:0.72rem;color:var(--text-muted);">${(l.subtopics || []).length} subtopic(s)</div>
              </div>
              <a href="#aptitude/topic/${l.id}" class="btn btn-secondary btn-sm">Read Lesson &rarr;</a>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const sInp = document.getElementById('apt-mod-search');
    function apply() {
      const q = (sInp.value || '').trim().toLowerCase();
      document.querySelectorAll('#apt-lessons-grid .apt-lesson-card').forEach(c => {
        const okM = activeMod === 'all' || c.getAttribute('data-mod') === activeMod;
        const okQ = !q || (c.getAttribute('data-search') || '').includes(q);
        c.style.display = (okM && okQ) ? 'flex' : 'none';
      });
    }
    document.querySelectorAll('#apt-mod-tabs .apt-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#apt-mod-tabs .apt-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeMod = btn.getAttribute('data-m');
        apply();
      });
    });
    sInp.addEventListener('input', apply);
    apply();
  }

  // =========================================================================
  // 4. 11-SECTION LESSON READER
  // =========================================================================
  function renderLesson(id) {
    const meta = MLForge.aptitude.meta;
    const store = MLForge.aptitude.storage;
    const lessons = meta.getAllLessons();
    const idx = lessons.findIndex(l => l.id === id);
    const l = idx >= 0 ? lessons[idx] : lessons[0];
    if (!l) return renderDashboard();

    store.markTopicVisited(l);
    const prev = idx > 0 ? lessons[idx - 1] : null;
    const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    const isDone = store.isTopicCompleted(l.id);
    const isBkmk = store.isTopicBookmarked(l.id);
    const diagHtml = l.chartSpec ? MLForge.aptitude.diagrams.renderChart(l.chartSpec) : (l.diagramId ? MLForge.aptitude.diagrams.render(l.diagramId) : '');
    const pQs = (l.practiceQuestionIds || []).map(qid => meta.getQuestionById(qid)).filter(Boolean);

    const exBlock = (list) => (list && list.length) ? list.map((ex, i) => `
      <div class="apt-example-card">
        <div class="apt-example-q">Example ${i + 1}: ${meta.escapeHtml(ex.question)}</div>
        <ul class="apt-example-steps">
          ${(ex.solutionSteps || []).map((st, si) => `<li><strong>Step ${si + 1}:</strong> ${meta.escapeHtml(st)}</li>`).join('')}
        </ul>
        <div class="apt-answer-box">Answer: ${meta.escapeHtml(ex.answer)}</div>
        ${ex.note ? `<div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.45rem;"><em>Note:</em> ${meta.escapeHtml(ex.note)}</div>` : ''}
      </div>
    `).join('') : '<p style="font-size:0.85rem;color:var(--text-muted);">No examples at this level yet.</p>';

    contentArea.innerHTML = `
      <article class="apt-lesson-view">
        <div class="apt-lesson-header">
          <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:0.6rem;">
            <a href="#aptitude/dashboard" style="color:var(--text-muted);text-decoration:none;">Aptitude</a> /
            <a href="#aptitude/modules/${l.moduleNumber}" style="color:var(--text-muted);text-decoration:none;">Module ${l.moduleNumber}: ${meta.escapeHtml(l.moduleTitle)}</a> /
            <span style="color:var(--color-apt-accent);">${l.moduleNumber}.${l.lessonNumber}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;">
            <div style="flex:1;min-width:250px;">
              <h1 style="font-size:1.95rem;font-weight:800;margin:0 0 0.4rem;line-height:1.22;">${meta.escapeHtml(l.title)}</h1>
              <p style="margin:0;color:var(--text-secondary);font-size:0.96rem;line-height:1.6;">${meta.escapeHtml(l.summary)}</p>
              <div class="apt-subtopic-pills">
                ${(l.subtopics || []).map(st => `<span class="apt-subtopic-pill">${meta.escapeHtml(st)}</span>`).join('')}
              </div>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button id="apt-ls-done-btn" class="btn btn-sm ${isDone ? 'apt-btn-primary' : 'btn-secondary'}" style="${isDone ? 'background:#10b981;border-color:#10b981;' : ''}">${isDone ? '✓ Completed' : 'Mark Complete'}</button>
              <button id="apt-ls-bkmk-btn" class="btn btn-sm btn-secondary">${isBkmk ? '★ Bookmarked' : '☆ Bookmark'}</button>
            </div>
          </div>
        </div>

        <!-- 1. Introduction -->
        <section class="apt-section-block" id="sec-intro">
          <h2><span class="apt-section-num">1</span> Introduction</h2>
          ${l.introduction}
          ${diagHtml}
          ${l.extraHtml || ''}
        </section>

        <!-- 2. Why Learn It? -->
        <section class="apt-section-block" id="sec-why">
          <h2><span class="apt-section-num">2</span> Why Learn It?</h2>
          ${l.whyLearnIt}
        </section>

        <!-- 3. Basic Concepts -->
        <section class="apt-section-block" id="sec-concepts">
          <h2><span class="apt-section-num">3</span> Basic Concepts (Simple English)</h2>
          ${(l.basicConcepts || []).map(c => `
            <div class="apt-concept-card">
              <div class="apt-concept-title">${meta.escapeHtml(c.subtopic)}</div>
              <p style="margin:0;font-size:0.92rem;">${c.explanation}</p>
              ${c.analogy ? `<div class="apt-analogy"><strong>Real-Life Example:</strong> ${meta.escapeHtml(c.analogy)}</div>` : ''}
            </div>
          `).join('')}
        </section>

        <!-- 4. Important Formulas -->
        <section class="apt-section-block" id="sec-formulas">
          <h2><span class="apt-section-num">4</span> Important Formulas &amp; Rules</h2>
          ${(l.formulas || []).map(f => `
            <div class="apt-formula-card">
              <div style="font-weight:700;color:var(--text-main);font-size:0.95rem;">${meta.escapeHtml(f.name)}</div>
              <div class="apt-formula-expr">$$${f.latex}$$</div>
              ${f.variables && f.variables.length ? `
                <div class="symbol-def-list" style="margin-bottom:0.5rem;">
                  ${f.variables.map(v => `<div class="symbol-item"><span class="symbol-key">${meta.escapeHtml(v.sym)}</span><span class="symbol-desc">${meta.escapeHtml(v.desc)}</span></div>`).join('')}
                </div>` : ''}
              <div style="font-size:0.86rem;color:var(--text-secondary);"><strong>Why it works:</strong> ${meta.escapeHtml(f.whyItWorks)}</div>
            </div>
          `).join('')}
        </section>

        <!-- 5. Step-by-Step Explanation -->
        <section class="apt-section-block" id="sec-steps">
          <h2><span class="apt-section-num">5</span> Step-by-Step Explanation</h2>
          ${(l.stepByStep || []).map(sb => `
            <div class="apt-concept-card">
              <div class="apt-concept-title">${meta.escapeHtml(sb.title)}</div>
              <ol style="margin:0.35rem 0 0;padding-left:1.35rem;">
                ${(sb.steps || []).map(st => `<li>${meta.escapeHtml(st)}</li>`).join('')}
              </ol>
            </div>
          `).join('')}
        </section>

        <!-- 6. Solved Examples (Beginner / Intermediate / Advanced) -->
        <section class="apt-section-block" id="sec-examples">
          <h2><span class="apt-section-num">6</span> Solved Examples (3 Difficulty Levels)</h2>
          <div class="apt-diff-tabs" id="apt-ex-tabs">
            <button class="apt-diff-tab active" data-d="beginner">Beginner (${(l.solvedExamples.beginner || []).length})</button>
            <button class="apt-diff-tab" data-d="intermediate">Intermediate (${(l.solvedExamples.intermediate || []).length})</button>
            <button class="apt-diff-tab" data-d="advanced">Advanced (${(l.solvedExamples.advanced || []).length})</button>
          </div>
          <div class="apt-diff-pane active" id="apt-pane-beginner">${exBlock(l.solvedExamples.beginner)}</div>
          <div class="apt-diff-pane" id="apt-pane-intermediate">${exBlock(l.solvedExamples.intermediate)}</div>
          <div class="apt-diff-pane" id="apt-pane-advanced">${exBlock(l.solvedExamples.advanced)}</div>
        </section>

        <!-- 7. Shortcuts & Tricks -->
        <section class="apt-section-block" id="sec-shortcuts">
          <h2><span class="apt-section-num">7</span> Shortcuts and Tricks</h2>
          ${(l.shortcuts || []).map(s => `
            <div class="apt-callout-tip">
              <div style="font-weight:800;margin-bottom:0.3rem;">⚡ ${meta.escapeHtml(s.title)}</div>
              <div><strong>Normal way:</strong> ${meta.escapeHtml(s.normalMethod)}</div>
              <div><strong>Shortcut:</strong> ${meta.escapeHtml(s.shortcutMethod)}</div>
              <div style="font-size:0.83rem;margin-top:0.25rem;color:var(--text-secondary);"><strong>When to use:</strong> ${meta.escapeHtml(s.whenToUse)} — <em>${meta.escapeHtml(s.example)}</em></div>
            </div>
          `).join('')}
        </section>

        <!-- 8. Common Mistakes -->
        <section class="apt-section-block" id="sec-mistakes">
          <h2><span class="apt-section-num">8</span> Common Mistakes to Avoid</h2>
          ${(l.commonMistakes || []).map(cm => `
            <div class="apt-callout-warning">
              <div><strong>Mistake:</strong> ${meta.escapeHtml(cm.mistake)}</div>
              <div style="font-size:0.85rem;color:var(--text-secondary);"><strong>Why it’s wrong:</strong> ${meta.escapeHtml(cm.whyWrong)}</div>
              <div style="margin-top:0.25rem;color:#34d399;"><strong>Fix:</strong> ${meta.escapeHtml(cm.fix)}</div>
            </div>
          `).join('')}
        </section>

        <!-- 9. Practice Questions -->
        <section class="apt-section-block" id="sec-practice">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem;">
            <h2 style="margin:0;"><span class="apt-section-num">9</span> Practice Questions (${pQs.length})</h2>
            <a href="#aptitude/practice/${l.id}" class="btn apt-btn-primary btn-sm">Launch Interactive Quiz &rarr;</a>
          </div>
          ${pQs.length ? pQs.map((pq, qi) => `
            <details class="apt-concept-card" style="cursor:pointer;">
              <summary style="font-weight:600;color:var(--text-main);font-size:0.9rem;">
                ${meta.difficultyBadge(pq.difficulty)} &nbsp; Q${qi + 1}: ${meta.escapeHtml(pq.question)}
              </summary>
              <div style="margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid var(--border-subtle);font-size:0.86rem;color:var(--text-secondary);">
                <strong style="color:#10b981;">Answer: ${pq.type === 'numerical' ? pq.correctAnswer : `${String.fromCharCode(65 + pq.correctAnswer)}: ${meta.escapeHtml(pq.options[pq.correctAnswer])}`}</strong>
                <div style="margin-top:0.25rem;">${meta.escapeHtml(pq.explanation)}</div>
              </div>
            </details>
          `).join('') : '<p>Use the Practice Arena button above to quiz on this module.</p>'}
        </section>

        <!-- 10. Real Exam Questions -->
        <section class="apt-section-block" id="sec-exam">
          <h2><span class="apt-section-num">10</span> Real Exam-Style Questions</h2>
          ${(l.examQuestions || []).map((eq, ei) => `
            <div class="apt-example-card">
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.5rem;">
                ${meta.originBadge(eq.origin || 'exam-style')}
                ${meta.difficultyBadge(eq.difficulty)}
                <span class="apt-subtopic-pill">${meta.escapeHtml(eq.sourceNote || 'Illustrative exam-style question')}</span>
              </div>
              <div class="apt-example-q">${meta.escapeHtml(eq.question)}</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.4rem;margin-bottom:0.6rem;font-size:0.85rem;">
                ${(eq.options || []).map((o, oi) => `<div style="padding:0.4rem 0.65rem;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:6px;"><strong>${String.fromCharCode(65 + oi)}.</strong> ${meta.escapeHtml(o)}</div>`).join('')}
              </div>
              <details>
                <summary style="color:var(--color-apt-accent);font-weight:700;font-size:0.84rem;cursor:pointer;">Show Answer &amp; Explanation</summary>
                <div style="margin-top:0.45rem;font-size:0.86rem;color:var(--text-secondary);">
                  <strong style="color:#10b981;">Correct: ${String.fromCharCode(65 + eq.correctAnswer)}</strong> — ${meta.escapeHtml(eq.explanation)}
                </div>
              </details>
            </div>
          `).join('')}
        </section>

        <!-- 11. Quick Revision -->
        <section class="apt-section-block" id="sec-rev">
          <h2><span class="apt-section-num">11</span> Quick Revision</h2>
          <ul style="margin:0;">
            ${(l.quickRevision || []).map(r => `<li>${meta.escapeHtml(r)}</li>`).join('')}
          </ul>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-top:1.35rem;padding-top:1rem;border-top:1px solid var(--border-subtle);">
            ${prev ? `<a href="#aptitude/topic/${prev.id}" class="btn btn-secondary btn-sm">&larr; ${meta.escapeHtml(prev.title)}</a>` : '<span></span>'}
            ${next ? `<a href="#aptitude/topic/${next.id}" class="btn apt-btn-primary btn-sm">${meta.escapeHtml(next.title)} &rarr;</a>` : `<a href="#aptitude/mock-tests" class="btn apt-btn-primary btn-sm">Attempt Mock Tests &rarr;</a>`}
          </div>
        </section>
      </article>
    `;

    // Difficulty tab switcher
    contentArea.querySelectorAll('#apt-ex-tabs .apt-diff-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        contentArea.querySelectorAll('#apt-ex-tabs .apt-diff-tab').forEach(t => t.classList.remove('active'));
        contentArea.querySelectorAll('.apt-diff-pane').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const target = document.getElementById(`apt-pane-${tab.getAttribute('data-d')}`);
        if (target) target.classList.add('active');
      });
    });

    document.getElementById('apt-ls-done-btn').addEventListener('click', () => {
      const added = store.toggleTopicCompleted(l.id, l.title);
      MLForge.ui.showToast(added ? 'Lesson marked completed!' : 'Marked incomplete.', added ? 'success' : 'info');
      if (MLForge.aptitude.app) MLForge.aptitude.app.updateSidebarCheckmarks();
      renderLesson(l.id);
      finalize();
    });

    document.getElementById('apt-ls-bkmk-btn').addEventListener('click', () => {
      const added = store.toggleTopicBookmark(l.id, l.title);
      MLForge.ui.showToast(added ? 'Lesson bookmarked!' : 'Bookmark removed.', 'info');
      renderLesson(l.id);
      finalize();
    });
  }

  // =========================================================================
  // 5. FORMULA & SHORTCUT REFERENCE
  // =========================================================================
  function renderFormulas() {
    const formulas = (MLForge.aptitude.data && MLForge.aptitude.data.formulas) || [];
    const tables = (MLForge.aptitude.data && MLForge.aptitude.data.formulaTables) || {};
    const cats = ['All', ...new Set(formulas.map(f => f.category))];
    const store = MLForge.aptitude.storage;

    contentArea.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.25rem;">
        <div>
          <div class="apt-hero-badge">14 Categories • Quick Revision Tables</div>
          <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.25rem;">Formula &amp; Shortcut Reference</h1>
          <p style="color:var(--text-secondary);margin:0;">Find, copy, and bookmark essential aptitude formulas in seconds.</p>
        </div>
        <input type="text" id="apt-f-search" class="form-input" placeholder="Search formula (e.g., clock, compound, circle)..." style="max-width:300px;">
      </div>

      <div class="apt-filter-tabs" id="apt-f-cats">
        ${cats.map((c, i) => `<button class="apt-filter-btn ${i === 0 ? 'active' : ''}" data-c="${c}">${c}</button>`).join('')}
      </div>

      <div class="apt-grid" id="apt-f-grid" style="margin-bottom:2rem;">
        ${formulas.map(f => {
          const isB = store.isFormulaBookmarked(f.id);
          return `
            <div class="apt-card apt-f-card" data-cat="${f.category}" data-search="${(f.title + ' ' + f.category + ' ' + f.tip).toLowerCase()}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
                  <span class="apt-badge">${f.category}</span>
                  <div style="display:flex;gap:0.25rem;">
                    <button class="btn-icon-only apt-f-copy" data-latex="${MLForge.aptitude.meta.escapeHtml(f.latex)}" title="Copy LaTeX">⧉</button>
                    <button class="btn-icon-only apt-f-bkmk" data-id="${f.id}" data-title="${MLForge.aptitude.meta.escapeHtml(f.title)}" title="Bookmark">${isB ? '★' : '☆'}</button>
                  </div>
                </div>
                <h3 style="font-size:0.98rem;font-weight:700;margin:0 0 0.4rem;">${f.title}</h3>
                <div class="apt-formula-expr">$$${f.latex}$$</div>
                <p style="font-size:0.81rem;color:var(--text-secondary);margin:0;">${f.tip}</p>
              </div>
              <a href="#aptitude/topic/${f.topicId}" style="font-size:0.78rem;color:var(--color-apt-accent);font-weight:700;text-decoration:none;">Full Lesson &rarr;</a>
            </div>
          `;
        }).join('')}
      </div>

      <section class="apt-section-block">
        <h2>Quick Memory Tables</h2>
        <h3 style="font-size:0.95rem;margin-bottom:0.5rem;">Fractions ↔ Percentages</h3>
        <div class="apt-grid" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:0.5rem;margin-bottom:1.2rem;">
          ${(tables.fractionsToPct || []).map(([fr, pc]) => `<div style="padding:0.45rem 0.6rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:6px;text-align:center;font-family:var(--font-mono);font-size:0.82rem;"><strong>${fr}</strong> = ${pc}</div>`).join('')}
        </div>
        <h3 style="font-size:0.95rem;margin-bottom:0.5rem;">Squares (1–30)</h3>
        <div class="apt-grid" style="grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:0.45rem;margin-bottom:1.2rem;">
          ${(tables.squares || []).map(([n, sq]) => `<div style="padding:0.35rem 0.5rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:6px;text-align:center;font-family:var(--font-mono);font-size:0.8rem;">${n}² = <strong>${sq}</strong></div>`).join('')}
        </div>
        <h3 style="font-size:0.95rem;margin-bottom:0.5rem;">Cubes (1–20)</h3>
        <div class="apt-grid" style="grid-template-columns:repeat(auto-fill,minmax(115px,1fr));gap:0.45rem;margin-bottom:1.2rem;">
          ${(tables.cubes || []).map(([n, cu]) => `<div style="padding:0.35rem 0.5rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:6px;text-align:center;font-family:var(--font-mono);font-size:0.8rem;">${n}³ = <strong>${cu}</strong></div>`).join('')}
        </div>
        <h3 style="font-size:0.95rem;margin-bottom:0.4rem;">All 25 Prime Numbers (1 to 100)</h3>
        <div style="font-family:var(--font-mono);font-size:0.88rem;color:var(--text-main);padding:0.75rem 1rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:8px;">
          ${(tables.primesTo100 || []).join(', ')}
        </div>
      </section>
    `;

    let activeCat = 'All';
    const inp = document.getElementById('apt-f-search');
    const apply = () => {
      const q = (inp.value || '').trim().toLowerCase();
      document.querySelectorAll('.apt-f-card').forEach(c => {
        const okC = activeCat === 'All' || c.getAttribute('data-cat') === activeCat;
        const okQ = !q || (c.getAttribute('data-search') || '').includes(q);
        c.style.display = (okC && okQ) ? 'flex' : 'none';
      });
    };
    document.querySelectorAll('#apt-f-cats .apt-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#apt-f-cats .apt-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.getAttribute('data-c');
        apply();
      });
    });
    inp.addEventListener('input', apply);

    contentArea.querySelectorAll('.apt-f-copy').forEach(btn => {
      btn.addEventListener('click', () => MLForge.ui.copyToClipboard(btn.getAttribute('data-latex'), 'Formula LaTeX copied!'));
    });
    contentArea.querySelectorAll('.apt-f-bkmk').forEach(btn => {
      btn.addEventListener('click', () => {
        const added = store.toggleFormulaBookmark(btn.getAttribute('data-id'), btn.getAttribute('data-title'));
        btn.textContent = added ? '★' : '☆';
        MLForge.ui.showToast(added ? 'Formula bookmarked!' : 'Removed bookmark.', 'info');
      });
    });
  }

  // =========================================================================
  // 6. PLACEMENT & 10 COMPANY CATEGORIES HUB
  // =========================================================================
  function renderPlacementHub() {
    const companies = (MLForge.aptitude.data && MLForge.aptitude.data.companies) || [];
    const plmLessons = MLForge.aptitude.meta.getLessonsByModule(6);

    contentArea.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <div class="apt-hero-badge">Module 6 • Campus Placement &amp; 10 Company Categories</div>
        <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.4rem;">Placement-Specific Aptitude Hub</h1>
        <p style="color:var(--text-secondary);max-width:820px;margin:0;">Prepare strategically for college placement tests, time-bound sections, and IT recruitment rounds.</p>
      </div>

      <div class="apt-callout-info" style="margin-bottom:1.5rem;">
        <strong>Honest Disclaimer:</strong> All 10 company categories below are <strong>illustrative, editable preparation templates</strong> (stored in <code>js/aptitude/aptitude-data-placement.js</code>). Real company test formats, durations, and marking schemes change regularly—always verify the official exam invitation before test day.
      </div>

      <h2 style="font-size:1.25rem;font-weight:800;margin-bottom:0.9rem;">Company-Specific Preparation Categories (10)</h2>
      <div class="apt-grid" style="margin-bottom:2rem;">
        ${companies.map(c => `
          <div class="apt-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
                <span class="apt-badge-sky">${c.patternStatus.toUpperCase()}</span>
                <span style="font-size:0.72rem;color:var(--text-muted);">${c.category}</span>
              </div>
              <h3 style="font-size:1.1rem;font-weight:800;margin:0 0 0.5rem;">${c.name}</h3>
              <div style="font-size:0.78rem;font-weight:700;color:var(--text-main);margin-bottom:0.25rem;">Key Focus Areas</div>
              <ul style="font-size:0.8rem;color:var(--text-secondary);padding-left:1.1rem;margin:0 0 0.65rem;">
                ${c.focusAreas.map(f => `<li>${f}</li>`).join('')}
              </ul>
              <div style="font-size:0.78rem;font-weight:700;color:var(--text-main);margin-bottom:0.2rem;">Prep Tips</div>
              <ul style="font-size:0.79rem;color:var(--text-secondary);padding-left:1.1rem;margin:0;">
                ${c.prepTips.map(t => `<li>${t}</li>`).join('')}
              </ul>
            </div>
            <a href="#aptitude/mock/${c.suggestedMockId}" class="btn btn-secondary btn-sm" style="width:100%;">Try Illustrative Mock &rarr;</a>
          </div>
        `).join('')}
      </div>

      <h2 style="font-size:1.25rem;font-weight:800;margin-bottom:0.9rem;">Placement Strategy Lessons (${plmLessons.length})</h2>
      <div class="apt-grid">
        ${plmLessons.map(l => `
          <a href="#aptitude/topic/${l.id}" class="apt-card" style="text-decoration:none;">
            <div>
              <span class="apt-badge">6.${l.lessonNumber}</span>
              <h3 style="font-size:0.98rem;font-weight:700;color:var(--text-main);margin:0.45rem 0 0.3rem;">${l.title}</h3>
              <p style="font-size:0.81rem;color:var(--text-secondary);margin:0;">${l.summary}</p>
            </div>
          </a>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // 7. PROGRESS & ANALYTICS DASHBOARD
  // =========================================================================
  function renderProgress() {
    const meta = MLForge.aptitude.meta;
    const store = MLForge.aptitude.storage;
    const lessons = meta.getAllLessons();
    const completed = store.getCompletedTopics();
    const inProg = store.getInProgressTopics();
    const quizHist = store.getQuizHistory();
    const mockHist = store.getMockHistory();
    const incorrectIds = store.getIncorrectQuestions();
    const bkmkTopics = store.getBookmarkedTopics();
    const bkmkQs = store.getBookmarkedQuestions();
    const timeline = store.getTimeline();
    const { strong, weak } = store.getStrongAndWeakTopics(2);
    const overallPct = lessons.length ? Math.round((completed.length / lessons.length) * 100) : 0;

    contentArea.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem;">
        <div>
          <div class="apt-hero-badge">Saved Locally in Browser (LocalStorage)</div>
          <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.35rem;">My Aptitude Progress &amp; Analytics</h1>
          <p style="color:var(--text-secondary);margin:0;">Track mastery, strong/weak topics, quiz &amp; mock scores, bookmarked questions, and learning history.</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button id="apt-exp-btn" class="btn btn-secondary btn-sm">Export JSON</button>
          <label class="btn btn-secondary btn-sm" style="cursor:pointer;">Import JSON<input type="file" id="apt-imp-inp" accept=".json" style="display:none;"></label>
          <button id="apt-rst-btn" class="btn btn-ghost btn-sm" style="color:#f43f5e;">Reset Progress</button>
        </div>
      </div>

      <div class="apt-stats-grid">
        <div class="apt-stat-card"><div class="apt-stat-val" style="color:#10b981;">${completed.length}/${lessons.length}</div><div class="apt-stat-label">Completed (${overallPct}%)</div><div class="apt-progress-wrap"><div class="apt-progress-fill" style="width:${overallPct}%;"></div></div></div>
        <div class="apt-stat-card"><div class="apt-stat-val" style="color:#0ea5e9;">${inProg.length}</div><div class="apt-stat-label">In Progress</div></div>
        <div class="apt-stat-card"><div class="apt-stat-val" style="color:var(--color-apt-accent);">${quizHist.length + mockHist.length}</div><div class="apt-stat-label">Quizzes &amp; Mocks Taken</div></div>
        <div class="apt-stat-card"><div class="apt-stat-val" style="color:#f43f5e;">${incorrectIds.length}</div><div class="apt-stat-label">Incorrect Queue</div></div>
      </div>

      <div class="apt-grid-2" style="margin-bottom:1.5rem;">
        <div class="apt-section-block" style="margin-bottom:0;">
          <h2>Strong Topics (≥ 75% Accuracy)</h2>
          ${strong.length ? strong.map(s => `<div style="display:flex;justify-content:space-between;padding:0.45rem 0.65rem;background:var(--bg-app);border-radius:6px;margin-bottom:0.4rem;font-size:0.86rem;"><span>${meta.escapeHtml(s.topicName)}</span><span class="apt-badge-beginner">${s.accuracy}% (${s.correct}/${s.attempts})</span></div>`).join('') : '<p style="font-size:0.85rem;">Solve at least 2 questions per topic to unlock strong topic detection.</p>'}
        </div>
        <div class="apt-section-block" style="margin-bottom:0;">
          <h2>Weak Topics (&lt; 60% Accuracy)</h2>
          ${weak.length ? weak.map(w => `<div style="display:flex;justify-content:space-between;align-items:center;padding:0.45rem 0.65rem;background:var(--bg-app);border-radius:6px;margin-bottom:0.4rem;font-size:0.86rem;"><a href="#aptitude/topic/${w.topicId}" style="color:var(--text-main);text-decoration:none;font-weight:600;">${meta.escapeHtml(w.topicName)}</a><span class="apt-badge-advanced">${w.accuracy}% (${w.correct}/${w.attempts})</span></div>`).join('') : '<p style="font-size:0.85rem;">No weak topics flagged right now—keep practicing!</p>'}
        </div>
      </div>

      <section class="apt-section-block">
        <h2>Module-Wise Progress</h2>
        ${meta.MODULES.map(m => {
          const ls = meta.getLessonsByModule(m.number);
          const done = ls.filter(l => completed.includes(l.id)).length;
          const pct = ls.length ? Math.round((done / ls.length) * 100) : 0;
          return `<div style="margin-bottom:0.75rem;"><div style="display:flex;justify-content:space-between;font-size:0.86rem;"><strong>M${m.number}: ${m.title}</strong><span style="font-family:var(--font-mono);color:var(--text-muted);">${done}/${ls.length} (${pct}%)</span></div><div class="apt-progress-wrap" style="margin-top:0.3rem;"><div class="apt-progress-fill" style="width:${pct}%;"></div></div></div>`;
        }).join('')}
      </section>

      <div class="apt-grid-2">
        <section class="apt-section-block" style="margin-bottom:0;">
          <h2>Bookmarked Items (${bkmkTopics.length + bkmkQs.length})</h2>
          <p style="font-size:0.84rem;">Lessons bookmarked: <strong>${bkmkTopics.length}</strong> | Questions bookmarked: <strong>${bkmkQs.length}</strong></p>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <a href="#bookmarks" class="btn btn-secondary btn-sm">Global Bookmarks</a>
            <a href="#aptitude/practice" class="btn btn-secondary btn-sm">Practice Saved / Incorrect</a>
          </div>
        </section>

        <section class="apt-section-block" style="margin-bottom:0;">
          <h2>Learning History Timeline</h2>
          ${timeline.length ? `<ul style="padding-left:1.1rem;font-size:0.83rem;margin:0;max-height:200px;overflow-y:auto;">${timeline.slice(0, 12).map(t => `<li>${meta.escapeHtml(t.text)} <span style="color:var(--text-muted);font-size:0.74rem;">(${new Date(t.timestamp).toLocaleDateString()})</span></li>`).join('')}</ul>` : '<p style="font-size:0.84rem;">Your completed lessons, quizzes, and mock tests will appear here.</p>'}
        </section>
      </div>
    `;

    document.getElementById('apt-exp-btn').addEventListener('click', () => {
      const blob = new Blob([store.exportAll()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'mlforge-aptitude-backup.json';
      a.click();
      MLForge.ui.showToast('Progress exported!', 'success');
    });

    document.getElementById('apt-imp-inp').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          store.importAll(reader.result);
          MLForge.ui.showToast('Progress imported!', 'success');
          if (MLForge.aptitude.app) MLForge.aptitude.app.updateSidebarCheckmarks();
          renderProgress();
        } catch (err) {
          MLForge.ui.showToast('Invalid backup file.', 'error');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('apt-rst-btn').addEventListener('click', () => {
      if (confirm('Reset all Aptitude progress, scores, and bookmarks? This cannot be undone.')) {
        store.resetAll();
        if (MLForge.aptitude.app) MLForge.aptitude.app.updateSidebarCheckmarks();
        MLForge.ui.showToast('Aptitude progress reset.', 'info');
        renderProgress();
      }
    });
  }

  return { init, handleRoute };
})();
