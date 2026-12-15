/**
 * MLForge Machine Learning & Deep Learning View Router & Page Renderer
 * Renders: ML Dashboard, Level-Wise Roadmap, Modules & Lessons Catalog,
 * 14-Section Lesson Reader, Interactive ML Labs, 15 Real-World Projects,
 * Quizzes & Practice Exercises, Interview Prep Bank, and Progress Tracker.
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};

MLForge.ml.router = (function () {
  let contentArea = null;

  function init() {
    contentArea = document.getElementById('content-area');
  }

  const MODULE_META = [
    { moduleNumber: 1, title: 'Machine Learning Foundations', level: 'Beginner', summary: 'AI vs ML vs DL vs Data Science, how ML learns from data, ML types, lifecycle, and real-world applications.' },
    { moduleNumber: 2, title: 'Mathematics for Machine Learning', level: 'Beginner', summary: 'Math notation, linear algebra, statistics, probability & Bayes, calculus intuition, gradients, and gradient descent.' },
    { moduleNumber: 3, title: 'Python for Machine Learning', level: 'Beginner', summary: 'Python basics, functions & OOP, data structures, file/exception handling, virtual environments, Jupyter & Colab.' },
    { moduleNumber: 4, title: 'Python Libraries for ML', level: 'Beginner', summary: 'NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, SciPy, and Statsmodels essentials.' },
    { moduleNumber: 5, title: 'Data Collection & Understanding', level: 'Beginner', summary: 'Data sources, CSV/Excel/JSON/SQL loading, REST APIs & web data, features, targets, structured vs unstructured data.' },
    { moduleNumber: 6, title: 'Data Preprocessing', level: 'Intermediate', summary: 'Cleaning, missing values, duplicates & outliers, encoding, scaling, splitting, data leakage prevention, and text/date basics.' },
    { moduleNumber: 7, title: 'Exploratory Data Analysis (EDA)', level: 'Intermediate', summary: 'Univariate, bivariate, and multivariate analysis, visualizations, correlation vs causation, and EDA checklists.' },
    { moduleNumber: 8, title: 'Supervised Learning', level: 'Intermediate', summary: 'Linear, Multiple, Polynomial, Ridge/Lasso, Logistic Regression, KNN, Trees, Random Forest, SVM, Naive Bayes & Boosting.' },
    { moduleNumber: 9, title: 'Unsupervised Learning', level: 'Intermediate', summary: 'Clustering evaluation, K-Means, Hierarchical, DBSCAN, PCA, t-SNE, and Apriori association rules.' },
    { moduleNumber: 10, title: 'Model Training & Evaluation', level: 'Intermediate', summary: 'Baselines, error analysis, loss functions, bias-variance, cross-validation, tuning, regression & classification metrics.' },
    { moduleNumber: 11, title: 'Feature Engineering & Selection', level: 'Advanced', summary: 'Feature creation, power transformations, feature selection/importance, SMOTE & imbalance handling, and Pipelines.' },
    { moduleNumber: 12, title: 'Advanced Machine Learning', level: 'Advanced', summary: 'Ensemble stacking, SHAP & LIME interpretability, anomaly detection, time series forecasting, RecSys, and NLP embeddings.' },
    { moduleNumber: 13, title: 'Deep Learning Foundations', level: 'Advanced', summary: 'Perceptrons, activations, forward/backpropagation, optimizers, CNNs, RNNs/LSTMs, Transformers, and PyTorch/TensorFlow.' },
    { moduleNumber: 14, title: 'Model Deployment & MLOps', level: 'Production', summary: 'Pickle/Joblib/ONNX, FastAPI ML APIs, Docker for ML, MLflow tracking & versioning, drift monitoring, and cloud pipelines.' }
  ];

  function getAllLessons() {
    const d = (MLForge.ml && MLForge.ml.data) ? MLForge.ml.data : {};
    const raw = [
      ...(d.curriculumPart1 || []),
      ...(d.curriculumPart2 || []),
      ...(d.curriculumPart3 || []),
      ...(d.curriculumPart4 || []),
      ...(d.curriculumPart5 || [])
    ];
    const metaMap = new Map(MODULE_META.map(m => [m.moduleNumber, m]));
    return raw.map(lesson => {
      const meta = metaMap.get(lesson.moduleNumber);
      return Object.assign({}, lesson, {
        moduleTitle: lesson.moduleTitle || (meta ? meta.title : `Module ${lesson.moduleNumber}`)
      });
    }).sort((a, b) => (a.lessonNumber || 0) - (b.lessonNumber || 0));
  }

  function getAllModules() {
    const lessons = getAllLessons();
    return MODULE_META.map(meta => ({
      moduleNumber: meta.moduleNumber,
      title: meta.title,
      level: meta.level,
      summary: meta.summary,
      lessons: lessons.filter(l => l.moduleNumber === meta.moduleNumber)
    }));
  }

  function getLevelBadgeClass(level) {
    const l = (level || 'Beginner').toLowerCase();
    if (l === 'intermediate') return 'ml-badge-intermediate';
    if (l === 'advanced') return 'ml-badge-advanced';
    if (l === 'production' || l === 'capstone') return 'ml-badge-production';
    return 'ml-badge-beginner';
  }

  function handleRoute(subparts = []) {
    if (!contentArea) contentArea = document.getElementById('content-area');
    const subroute = subparts[0] || 'dashboard';
    const param = subparts[1] || null;

    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateSidebarActive(subroute, param);

    const lessons = getAllLessons();
    const directLesson = lessons.find(l => l.id === subroute);
    if (directLesson) {
      renderTopic(directLesson.id);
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
        renderModules(param);
        break;
      case 'topic':
      case 'lesson':
        renderTopic(param || (lessons[0] && lessons[0].id));
        break;
      case 'labs':
        renderLabs(param || 'gradient-descent');
        break;
      case 'projects':
        renderProjects(param);
        break;
      case 'project':
        renderProjectDetail(param);
        break;
      case 'quizzes':
      case 'practice':
        renderQuizzes(param);
        break;
      case 'interview':
        renderInterview(param);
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
    document.querySelectorAll('.sidebar-ml-sub-item, .nav-item').forEach(el => {
      el.classList.remove('active');
    });

    const map = {
      dashboard: 'nav-ml-dashboard',
      roadmap: 'nav-ml-roadmap',
      modules: 'nav-ml-modules',
      labs: 'nav-ml-labs',
      projects: 'nav-ml-projects',
      project: 'nav-ml-projects',
      quizzes: 'nav-ml-quizzes',
      practice: 'nav-ml-quizzes',
      interview: 'nav-ml-interview',
      progress: 'nav-ml-progress'
    };

    const navId = map[subroute];
    if (navId) {
      const el = document.getElementById(navId);
      if (el) el.classList.add('active');
    }

    if (subroute === 'topic' || subroute === 'lesson') {
      const target = document.querySelector(`.sidebar-ml-sub-item[data-lesson-id="${param}"]`);
      if (target) target.classList.add('active');
    }
  }

  // =========================================================================
  // VIEW 1: ML DASHBOARD
  // =========================================================================
  function renderDashboard() {
    const modules = getAllModules();
    const lessons = getAllLessons();
    const projects = (MLForge.ml.data && MLForge.ml.data.projects) ? MLForge.ml.data.projects : [];
    const quizzes = (MLForge.ml.data && MLForge.ml.data.quizzes) ? MLForge.ml.data.quizzes : [];

    const completedLessons = MLForge.ml.storage.getCompletedLessons();
    const completedProjects = MLForge.ml.storage.getCompletedProjects();
    const quizScores = MLForge.ml.storage.getQuizScores();
    const correctQuizzes = Object.values(quizScores).filter(q => q && q.correct).length;
    const pct = lessons.length ? Math.round((completedLessons.length / lessons.length) * 100) : 0;
    const lastLesson = MLForge.ml.storage.getLastLesson();

    const levels = [
      { name: 'Beginner', mods: 'Modules 1–5', desc: 'ML foundations, essential math, Python workflows, NumPy/Pandas/Sklearn, and data collection.', color: '#10b981' },
      { name: 'Intermediate', mods: 'Modules 6–10', desc: 'Data cleaning, preprocessing, leakage prevention, EDA, Supervised & Unsupervised algorithms, and evaluation.', color: '#f59e0b' },
      { name: 'Advanced', mods: 'Modules 11–13', desc: 'Feature engineering, SMOTE, Pipelines, Ensembles, SHAP/LIME, Time Series, RecSys & Deep Learning.', color: '#f43f5e' },
      { name: 'Production & MLOps', mods: 'Modules 14–15', desc: 'Joblib/ONNX, FastAPI ML APIs, Docker, MLflow tracking, drift monitoring & 15 real-world projects.', color: '#06b6d4' }
    ];

    contentArea.innerHTML = `
      <section class="ml-hero">
        <div class="ml-hero-badge">Zero to Production • Simple English Curriculum</div>
        <h1 class="ml-hero-title">Master <span>Machine Learning &amp; Deep Learning</span> Step by Step</h1>
        <p class="ml-hero-desc">
          Learn from absolute zero to production MLOps across ${modules.length} structured modules (${lessons.length} deep lessons), 6 interactive browser labs, ${projects.length} real-world projects, and ${quizzes.length}+ interactive quizzes—written in plain, beginner-friendly English.
        </p>
        <div class="ml-hero-actions">
          <a href="#ml/roadmap" class="btn btn-primary" style="background: var(--color-ml-primary); border: none;">Start Learning Roadmap &rarr;</a>
          <a href="#ml/labs" class="btn btn-secondary">Try Interactive Labs (6)</a>
          <a href="#ml/projects" class="btn btn-ghost" style="border: 1px solid var(--border-subtle);">Real-World Projects (${projects.length})</a>
        </div>
      </section>

      <section class="ml-stats-grid">
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color: #818cf8;">${completedLessons.length}/${lessons.length}</div>
          <div class="ml-stat-label">Lessons Completed (${pct}%)</div>
          <div class="ml-progress-wrap"><div class="ml-progress-fill" style="width: ${pct}%;"></div></div>
        </div>
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color: #34d399;">${completedProjects.length}/${projects.length}</div>
          <div class="ml-stat-label">Projects Completed</div>
        </div>
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color: #38bdf8;">6</div>
          <div class="ml-stat-label">Interactive Browser Labs</div>
        </div>
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color: #fbbf24;">${correctQuizzes}/${quizzes.length}</div>
          <div class="ml-stat-label">Quizzes Mastered</div>
        </div>
      </section>

      ${lastLesson ? `
        <section class="ml-section-block" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;color:#818cf8;margin-bottom:0.25rem;">Continue Where You Left Off</div>
            <div style="font-size:1.08rem;font-weight:700;color:var(--text-main);">Module ${lastLesson.moduleNumber}: ${lastLesson.title}</div>
          </div>
          <a href="#ml/topic/${lastLesson.id}" class="btn btn-primary btn-sm" style="background: var(--color-ml-primary); border: none;">Resume Lesson &rarr;</a>
        </section>
      ` : ''}

      <section style="margin-bottom: 2rem;">
        <div class="section-header">
          <h2 class="section-title">4-Stage Mastery Progression</h2>
          <a href="#ml/roadmap" class="btn btn-sm btn-ghost">Full Roadmap &rarr;</a>
        </div>
        <div class="ml-grid">
          ${levels.map(lv => `
            <div class="ml-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
                  <span class="ml-badge" style="color:${lv.color};">${lv.name}</span>
                  <span style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);">${lv.mods}</span>
                </div>
                <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:0.4rem;">${lv.name} Track</h3>
                <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.5;margin:0;">${lv.desc}</p>
              </div>
              <a href="#ml/modules" class="btn btn-sm btn-secondary">Browse Modules &rarr;</a>
            </div>
          `).join('')}
        </div>
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Hands-On Tools &amp; Practice</h2>
        </div>
        <div class="ml-grid">
          <a href="#ml/labs/gradient-descent" class="ml-card" style="text-decoration:none;">
            <div>
              <span class="ml-badge">6 Visual Labs</span>
              <h3 style="font-size:1.05rem;font-weight:700;margin:0.5rem 0 0.35rem;color:var(--text-main);">Interactive ML &amp; Math Labs</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Experiment with Gradient Descent, Overfitting curves, Activation derivatives, ROC thresholds, K-Means, and Data Leakage.</p>
            </div>
          </a>
          <a href="#ml/projects" class="ml-card" style="text-decoration:none;">
            <div>
              <span class="ml-badge-beginner">${projects.length} Blueprints</span>
              <h3 style="font-size:1.05rem;font-weight:700;margin:0.5rem 0 0.35rem;color:var(--text-main);">Real-World ML Projects</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Build Student Score, House Price, Churn, Credit Risk, Fraud, CNN Image, and End-to-End FastAPI+Docker+MLflow apps.</p>
            </div>
          </a>
          <a href="#ml/quizzes" class="ml-card" style="text-decoration:none;">
            <div>
              <span class="ml-badge-intermediate">${quizzes.length}+ Challenges</span>
              <h3 style="font-size:1.05rem;font-weight:700;margin:0.5rem 0 0.35rem;color:var(--text-main);">Quizzes &amp; Coding Practice</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Test your understanding with instant-feedback quizzes and step-by-step Python ML coding exercises.</p>
            </div>
          </a>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // VIEW 2: ROADMAP
  // =========================================================================
  function renderRoadmap() {
    const modules = getAllModules();
    const groups = [
      { level: 'Beginner', title: 'Stage 1: Beginner Foundations (Modules 1–5)', desc: 'Build rock-solid foundations in ML concepts, math intuition, Python, NumPy/Pandas/Scikit-learn, and data collection.' },
      { level: 'Intermediate', title: 'Stage 2: Core Machine Learning (Modules 6–10)', desc: 'Master preprocessing, leakage-free splitting, EDA, supervised & unsupervised algorithms, and model evaluation.' },
      { level: 'Advanced', title: 'Stage 3: Feature Engineering, Advanced ML & Deep Learning (Modules 11–13)', desc: 'Level up with feature engineering, SMOTE, Pipelines, Ensembles, SHAP/LIME, Time Series, RecSys, CNNs, LSTMs, and Transformers.' },
      { level: 'Production', title: 'Stage 4: Production Deployment & MLOps (Module 14)', desc: 'Package models with Joblib/ONNX, serve via FastAPI + Docker, track experiments in MLflow, and monitor drift.' }
    ];

    contentArea.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <div class="ml-hero-badge">Complete Zero-to-Advanced Path</div>
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.45rem;">Machine Learning &amp; Deep Learning Roadmap</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">
          Follow the modules in order. Every lesson includes simple English explanations, real-life analogies, math formulas, runnable Python, and hands-on assignments.
        </p>
      </div>

      ${groups.map(g => {
        const mods = modules.filter(m => m.level === g.level);
        const modLessons = mods.flatMap(m => m.lessons || []);
        const doneCount = modLessons.filter(l => MLForge.ml.storage.isLessonCompleted(l.id)).length;
        const pct = modLessons.length ? Math.round((doneCount / modLessons.length) * 100) : 0;

        return `
          <section class="ml-section-block">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;margin-bottom:1.1rem;">
              <div>
                <h2 style="margin-bottom:0.25rem;">${g.title}</h2>
                <p style="margin:0;font-size:0.88rem;">${g.desc}</p>
              </div>
              <div style="min-width:155px;text-align:right;">
                <strong style="color:#a5b4fc;font-family:var(--font-mono);">${doneCount}/${modLessons.length} Lessons (${pct}%)</strong>
                <div class="ml-progress-wrap" style="margin-top:0.35rem;"><div class="ml-progress-fill" style="width:${pct}%;"></div></div>
              </div>
            </div>

            <div class="ml-grid">
              ${mods.map(m => {
                const mLessons = m.lessons || [];
                const mDone = mLessons.filter(l => MLForge.ml.storage.isLessonCompleted(l.id)).length;
                return `
                  <div class="ml-card">
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                        <span class="${getLevelBadgeClass(m.level)}">Module ${m.moduleNumber}</span>
                        <span style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);">${mDone}/${mLessons.length} done</span>
                      </div>
                      <h3 style="font-size:1.04rem;font-weight:700;margin-bottom:0.35rem;">${m.title}</h3>
                      <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:0.75rem;line-height:1.45;">${m.summary}</p>
                      <div style="display:flex;flex-direction:column;gap:0.3rem;">
                        ${mLessons.map(ls => {
                          const isDone = MLForge.ml.storage.isLessonCompleted(ls.id);
                          return `
                            <a href="#ml/topic/${ls.id}" style="display:flex;justify-content:space-between;align-items:center;padding:0.35rem 0.55rem;border-radius:6px;background:var(--bg-app);border:1px solid var(--border-subtle);text-decoration:none;font-size:0.8rem;color:var(--text-main);">
                              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ls.lessonNumber}. ${ls.title}</span>
                              <span style="color:${isDone ? '#10b981' : 'var(--text-muted)'};font-weight:700;flex-shrink:0;margin-left:0.4rem;">${isDone ? '✓' : '→'}</span>
                            </a>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}

      <section class="ml-section-block" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
        <div>
          <h2 style="margin-bottom:0.25rem;">Stage 5: Real-World Capstone Projects (Module 15)</h2>
          <p style="margin:0;">Apply everything you learned across 15 guided projects from Beginner Regression to End-to-End FastAPI + Docker + MLflow.</p>
        </div>
        <a href="#ml/projects" class="btn btn-primary" style="background: var(--color-ml-primary); border: none;">Open All 15 Projects &rarr;</a>
      </section>
    `;
  }

  // =========================================================================
  // VIEW 3: MODULES & LESSONS LISTING
  // =========================================================================
  function renderModules(filterLevel) {
    const lessons = getAllLessons();
    const modules = getAllModules();

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <div class="ml-hero-badge">${modules.length} Modules • ${lessons.length} Lessons</div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>
            <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.3rem;">Modules &amp; Lessons Catalog</h1>
            <p style="color: var(--text-secondary); margin: 0;">Filter by difficulty level or search any ML, math, Python, Deep Learning, or MLOps topic.</p>
          </div>
          <input type="text" id="ml-mod-search" class="form-input" placeholder="Filter lessons (e.g. XGBoost, PCA, CNN)..." style="max-width:300px;">
        </div>
      </div>

      <div class="ml-filter-tabs" id="ml-level-tabs">
        <button class="ml-filter-btn ${!filterLevel || filterLevel === 'all' ? 'active' : ''}" data-level="all">All (${lessons.length})</button>
        <button class="ml-filter-btn ${filterLevel === 'Beginner' ? 'active' : ''}" data-level="Beginner">Beginner</button>
        <button class="ml-filter-btn ${filterLevel === 'Intermediate' ? 'active' : ''}" data-level="Intermediate">Intermediate</button>
        <button class="ml-filter-btn ${filterLevel === 'Advanced' ? 'active' : ''}" data-level="Advanced">Advanced</button>
        <button class="ml-filter-btn ${filterLevel === 'Production' ? 'active' : ''}" data-level="Production">Production / MLOps</button>
      </div>

      <div class="ml-grid" id="ml-lessons-grid">
        ${lessons.map(l => renderLessonCard(l)).join('')}
      </div>
    `;

    let activeLevel = filterLevel && filterLevel !== 'all' ? filterLevel : 'all';
    const searchInput = document.getElementById('ml-mod-search');

    function applyFilter() {
      const q = (searchInput.value || '').trim().toLowerCase();
      document.querySelectorAll('#ml-lessons-grid .ml-lesson-card').forEach(card => {
        const lvl = card.getAttribute('data-level');
        const txt = card.getAttribute('data-search') || '';
        const matchLvl = activeLevel === 'all' || lvl === activeLevel;
        const matchQ = !q || txt.includes(q);
        card.style.display = (matchLvl && matchQ) ? 'flex' : 'none';
      });
    }

    document.querySelectorAll('#ml-level-tabs .ml-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ml-level-tabs .ml-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeLevel = btn.getAttribute('data-level');
        applyFilter();
      });
    });

    searchInput.addEventListener('input', applyFilter);
    bindLessonCardBookmarks();
    applyFilter();
  }

  function renderLessonCard(l) {
    const isDone = MLForge.ml.storage.isLessonCompleted(l.id);
    const isBkmk = MLForge.ml.storage.isBookmarked(l.id);
    const searchStr = `${l.title} ${l.summary} ${l.moduleTitle} ${l.level}`.toLowerCase();
    return `
      <div class="ml-card ml-lesson-card" data-level="${l.level}" data-search="${MLForge.ml.highlight.escapeHtml(searchStr)}">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.5rem;">
            <span class="${getLevelBadgeClass(l.level)}">M${l.moduleNumber} • ${l.level}</span>
            <div style="display:flex;align-items:center;gap:0.35rem;">
              ${isDone ? '<span class="ml-badge-beginner" style="font-size:0.68rem;">✓ Done</span>' : ''}
              <button class="btn-icon-only ml-card-bkmk" data-id="${l.id}" data-title="${MLForge.ml.highlight.escapeHtml(l.title)}" title="Bookmark Lesson">${isBkmk ? '★' : '☆'}</button>
            </div>
          </div>
          <h3 style="font-size:1.04rem;font-weight:700;margin-bottom:0.35rem;">${l.lessonNumber}. ${l.title}</h3>
          <p style="font-size:0.83rem;color:var(--text-secondary);line-height:1.5;margin:0;">${l.summary}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.5rem;border-top:1px solid var(--border-subtle);">
          <span style="font-size:0.75rem;color:var(--text-muted);">${l.readTime || '12 min'}</span>
          <a href="#ml/topic/${l.id}" style="color:#a5b4fc;font-size:0.82rem;font-weight:700;text-decoration:none;">Open Lesson &rarr;</a>
        </div>
      </div>
    `;
  }

  function bindLessonCardBookmarks() {
    document.querySelectorAll('.ml-card-bkmk').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const title = btn.getAttribute('data-title');
        const added = MLForge.ml.storage.toggleBookmark({ id, title, category: 'ML Lesson', link: `#ml/topic/${id}` });
        btn.textContent = added ? '★' : '☆';
        if (MLForge.ui) MLForge.ui.showToast(added ? 'Lesson bookmarked!' : 'Bookmark removed.', 'info');
      });
    });
  }

  // =========================================================================
  // VIEW 4: 14-SECTION LESSON DETAIL VIEW
  // =========================================================================
  function renderTopic(lessonId) {
    const lessons = getAllLessons();
    const idx = lessons.findIndex(l => l.id === lessonId);
    const lesson = idx >= 0 ? lessons[idx] : lessons[0];
    if (!lesson) {
      contentArea.innerHTML = `<div class="ml-section-block"><h2>Lesson not found</h2><a href="#ml/roadmap" class="btn btn-primary">Back to Roadmap</a></div>`;
      return;
    }

    MLForge.ml.storage.setLastLesson(lesson);
    const prev = idx > 0 ? lessons[idx - 1] : null;
    const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    const isCompleted = MLForge.ml.storage.isLessonCompleted(lesson.id);
    const isBookmarked = MLForge.ml.storage.isBookmarked(lesson.id);

    const diagramHtml = (lesson.diagramId && MLForge.ml.diagrams) ? MLForge.ml.diagrams.render(lesson.diagramId) : '';
    const visualHtml = lesson.visualHtml || '';

    contentArea.innerHTML = `
      <div class="ml-topic-view">
        <div class="ml-topic-header">
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.65rem;">
            <a href="#ml/dashboard" style="color:var(--text-muted);text-decoration:none;">ML Hub</a> /
            <a href="#ml/roadmap" style="color:var(--text-muted);text-decoration:none;">Module ${lesson.moduleNumber}: ${lesson.moduleTitle}</a> /
            <span style="color:#a5b4fc;">Lesson ${lesson.lessonNumber}</span>
          </div>

          <div class="ml-topic-meta">
            <span class="${getLevelBadgeClass(lesson.level)}">${lesson.level}</span>
            <span class="ml-badge">Module ${lesson.moduleNumber}</span>
            <span class="ml-badge">${lesson.readTime || '12 min'}</span>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;">
            <div style="flex:1;min-width:260px;">
              <h1 style="font-size:2rem;font-weight:800;color:var(--text-main);margin-bottom:0.5rem;line-height:1.25;">${lesson.title}</h1>
              <p style="font-size:1rem;color:var(--text-secondary);line-height:1.6;margin:0;">${lesson.summary}</p>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button id="ml-lesson-complete-btn" class="btn btn-sm ${isCompleted ? 'btn-primary' : 'btn-secondary'}" style="${isCompleted ? 'background:#10b981;border-color:#10b981;' : ''}">
                ${isCompleted ? '✓ Completed' : 'Mark Complete'}
              </button>
              <button id="ml-lesson-bkmk-btn" class="btn btn-sm btn-secondary">
                ${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
              </button>
            </div>
          </div>
        </div>

        <!-- 1. What is this concept? -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">1</span> What Is This Concept?</h2>
          ${lesson.whatIsIt}
        </section>

        <!-- 2. Why do we need it? -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">2</span> Why Do We Need It?</h2>
          ${lesson.whyNeedIt}
        </section>

        <!-- 3. How does it work? -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">3</span> How Does It Work?</h2>
          ${lesson.howItWorks}
        </section>

        <!-- 4. Real-World Example -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">4</span> Simple Real-World Example</h2>
          <div class="ml-callout-analogy">${lesson.realWorldExample}</div>
        </section>

        <!-- 5. Visual Explanation / Diagram -->
        ${(diagramHtml || visualHtml) ? `
          <section class="ml-section-block">
            <h2><span class="ml-section-num">5</span> Visual Explanation &amp; Diagram</h2>
            ${diagramHtml}
            ${visualHtml}
          </section>
        ` : ''}

        <!-- 6. Mathematical Explanation -->
        ${lesson.mathExplanation ? `
          <section class="ml-section-block">
            <h2><span class="ml-section-num">6</span> Mathematical Explanation</h2>
            <div class="ml-math-box">${lesson.mathExplanation}</div>
          </section>
        ` : ''}

        <!-- 7. Python Code Example -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">7</span> Python Implementation</h2>
          ${MLForge.ml.highlight.renderBlock(lesson.pythonCode, lesson.codeLang || 'python', `${lesson.codeLang === 'dockerfile' ? 'DOCKERFILE' : 'PYTHON'} • RUNNABLE EXAMPLE`)}
        </section>

        <!-- 8. Line-by-Line Code Explanation -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">8</span> Line-by-Line Code Explanation</h2>
          <div class="ml-line-explain">
            ${(lesson.codeLineByLine || []).map(item => `
              <div class="ml-line-item">
                <div class="ml-line-code">${MLForge.ml.highlight.escapeHtml(item.code)}</div>
                <div class="ml-line-desc">${item.desc}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 9. Practical Example -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">9</span> Practical Example &amp; Output</h2>
          <div class="ml-callout">${lesson.practicalExample}</div>
        </section>

        <!-- 10. Common Mistakes -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">10</span> Common Mistakes &amp; How to Avoid Them</h2>
          ${(lesson.commonMistakes || []).map(cm => `
            <div class="ml-callout-warning">
              <div><strong>Mistake:</strong> ${cm.mistake}</div>
              <div style="margin-top:0.35rem;color:#6ee7b7;"><strong>How to Fix:</strong> ${cm.fix}</div>
            </div>
          `).join('')}
        </section>

        <!-- 11. Real-World Applications -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">11</span> Where Is It Used in the Real World?</h2>
          <ul>
            ${(lesson.whereUsed || []).map(u => `<li>${u}</li>`).join('')}
          </ul>
        </section>

        <!-- 12. Interview Questions -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">12</span> Interview Questions &amp; Simple Answers</h2>
          ${(lesson.interviewQuestions || []).map(iq => `
            <div class="ml-qa-card">
              <div class="ml-qa-q" onclick="this.parentElement.classList.toggle('open')">
                <span>${iq.q}</span>
                <span style="font-size:1.15rem;font-weight:700;">+</span>
              </div>
              <div class="ml-qa-a">
                <p style="margin:0;"><strong>Answer:</strong> ${iq.a}</p>
              </div>
            </div>
          `).join('')}
        </section>

        <!-- 13. Practice Questions, Mini Assignment & Mastery Checklist -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">13</span> Practice Questions, Mini Assignment &amp; Checklist</h2>

          <h3>Quick Practice Questions (Click to Reveal Answer)</h3>
          ${(lesson.practiceQuestions || []).map(pq => `
            <div class="ml-qa-card">
              <div class="ml-qa-q" onclick="this.parentElement.classList.toggle('open')">
                <span>${pq.q}</span>
                <span style="font-size:0.8rem;color:#a5b4fc;">Reveal</span>
              </div>
              <div class="ml-qa-a">
                <p style="margin:0;">${pq.a}</p>
              </div>
            </div>
          `).join('')}

          ${lesson.miniAssignment ? `
            <div class="ml-callout-tip" style="margin-top:1.1rem;">
              <div style="font-weight:700;margin-bottom:0.3rem;">Mini Assignment: ${lesson.miniAssignment.title}</div>
              <p style="margin:0 0 0.4rem 0;color:var(--text-main);">${lesson.miniAssignment.task}</p>
              <div style="font-size:0.84rem;color:var(--text-secondary);"><strong>Hint:</strong> ${lesson.miniAssignment.hint}</div>
            </div>
          ` : ''}

          ${lesson.checklist && lesson.checklist.length ? `
            <h3 style="margin-top:1.1rem;">Lesson Mastery Checklist</h3>
            <div style="display:flex;flex-direction:column;gap:0.45rem;">
              ${lesson.checklist.map((item, cIdx) => {
                const checked = isCompleted || MLForge.ml.storage.isChecklistItemDone(lesson.id, cIdx);
                return `
                  <label style="display:flex;align-items:center;gap:0.6rem;padding:0.55rem 0.75rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);cursor:pointer;font-size:0.88rem;color:var(--text-main);">
                    <input type="checkbox" class="ml-checklist-cb" data-lesson="${lesson.id}" data-idx="${cIdx}" ${checked ? 'checked' : ''} style="accent-color:#10b981;width:16px;height:16px;">
                    <span>${item}</span>
                  </label>
                `;
              }).join('')}
            </div>
          ` : ''}
        </section>

        <!-- 14. Related Topics & Navigation -->
        <section class="ml-section-block">
          <h2><span class="ml-section-num">14</span> Related Topics &amp; Next Steps</h2>
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:1.25rem;">
            ${(lesson.relatedTopicIds || []).map(rid => {
              const target = lessons.find(x => x.id === rid);
              return target ? `<a href="#ml/topic/${target.id}" class="btn btn-secondary btn-sm">${target.title} &rarr;</a>` : '';
            }).join('')}
            <a href="#ml/labs" class="btn btn-secondary btn-sm">Open Interactive Labs &rarr;</a>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:1rem;border-top:1px solid var(--border-subtle);flex-wrap:wrap;gap:0.75rem;">
            ${prev ? `<a href="#ml/topic/${prev.id}" class="btn btn-secondary">&larr; ${prev.lessonNumber}. ${prev.title}</a>` : '<div></div>'}
            ${next ? `<a href="#ml/topic/${next.id}" class="btn btn-primary" style="background:var(--color-ml-primary);border:none;">${next.lessonNumber}. ${next.title} &rarr;</a>` : `<a href="#ml/projects" class="btn btn-primary" style="background:var(--color-ml-primary);border:none;">Build Real-World Projects &rarr;</a>`}
          </div>
        </section>
      </div>
    `;

    document.getElementById('ml-lesson-complete-btn').addEventListener('click', () => {
      const done = MLForge.ml.storage.toggleLessonCompleted(lesson.id);
      if (MLForge.ui) MLForge.ui.showToast(done ? 'Lesson marked completed!' : 'Lesson marked incomplete.', done ? 'success' : 'info');
      if (MLForge.ml.app) MLForge.ml.app.updateSidebarCounts();
      renderTopic(lesson.id);
      finalizeView();
    });

    document.getElementById('ml-lesson-bkmk-btn').addEventListener('click', () => {
      const added = MLForge.ml.storage.toggleBookmark({ id: lesson.id, title: lesson.title, category: 'ML Lesson', link: `#ml/topic/${lesson.id}` });
      if (MLForge.ui) MLForge.ui.showToast(added ? 'Bookmarked lesson!' : 'Bookmark removed.', 'info');
      renderTopic(lesson.id);
      finalizeView();
    });

    document.querySelectorAll('.ml-checklist-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        MLForge.ml.storage.toggleChecklistItem(cb.getAttribute('data-lesson'), Number(cb.getAttribute('data-idx')));
      });
    });
  }

  // =========================================================================
  // VIEW 5: INTERACTIVE LABS
  // =========================================================================
  function renderLabs(tab) {
    contentArea.innerHTML = MLForge.ml.labs.renderLabsPage(tab);
    MLForge.ml.labs.mountLab(tab);

    document.querySelectorAll('#ml-lab-tabs .ml-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-lab');
        window.location.hash = `#ml/labs/${nextTab}`;
      });
    });
  }

  // =========================================================================
  // VIEW 6: REAL-WORLD PROJECTS (15 PROJECTS)
  // =========================================================================
  function renderProjects(filterTier) {
    const projects = (MLForge.ml.data && MLForge.ml.data.projects) ? MLForge.ml.data.projects : [];
    const doneList = MLForge.ml.storage.getCompletedProjects();

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.75rem;">
        <div class="ml-hero-badge">Portfolio Blueprints • Beginner to Production</div>
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.45rem;">Real-World Machine Learning Projects (${projects.length})</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">
          Every project includes problem framing, dataset specifications, folder structure, complete runnable Python code, evaluation metrics, common troubleshooting fixes, and deployment steps.
        </p>
      </div>

      <div class="ml-filter-tabs" id="ml-proj-tabs">
        <button class="ml-filter-btn ${!filterTier || filterTier === 'all' ? 'active' : ''}" data-tier="all">All Projects (${projects.length})</button>
        <button class="ml-filter-btn ${filterTier === 'Beginner' ? 'active' : ''}" data-tier="Beginner">Beginner</button>
        <button class="ml-filter-btn ${filterTier === 'Intermediate' ? 'active' : ''}" data-tier="Intermediate">Intermediate</button>
        <button class="ml-filter-btn ${filterTier === 'Advanced' ? 'active' : ''}" data-tier="Advanced">Advanced</button>
        <button class="ml-filter-btn ${filterTier === 'Capstone' ? 'active' : ''}" data-tier="Capstone">Capstone</button>
      </div>

      <div class="ml-grid" id="ml-projects-grid">
        ${projects.map(p => {
          const isDone = doneList.includes(p.id);
          return `
            <div class="ml-card ml-proj-card" data-tier="${p.tier}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.5rem;">
                  <span class="${getLevelBadgeClass(p.tier)}">Project ${p.number} • ${p.tier}</span>
                  ${isDone ? '<span class="ml-badge-beginner" style="font-size:0.68rem;">✓ Built</span>' : `<span style="font-size:0.75rem;color:var(--text-muted);">${p.duration}</span>`}
                </div>
                <h3 style="font-size:1.08rem;font-weight:700;margin-bottom:0.35rem;">${p.title}</h3>
                <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.5;margin-bottom:0.65rem;">${p.summary}</p>
                <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
                  ${(p.libraries || []).slice(0, 4).map(lib => `<span class="ml-badge" style="font-size:0.68rem;">${lib}</span>`).join('')}
                </div>
              </div>
              <a href="#ml/project/${p.id}" class="btn btn-sm btn-primary" style="background:var(--color-ml-primary);border:none;">Open Full Project Blueprint &rarr;</a>
            </div>
          `;
        }).join('')}
      </div>
    `;

    let active = filterTier || 'all';
    function apply() {
      document.querySelectorAll('#ml-projects-grid .ml-proj-card').forEach(card => {
        card.style.display = (active === 'all' || card.getAttribute('data-tier') === active) ? 'flex' : 'none';
      });
    }

    document.querySelectorAll('#ml-proj-tabs .ml-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ml-proj-tabs .ml-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        active = btn.getAttribute('data-tier');
        apply();
      });
    });
    apply();
  }

  function renderProjectDetail(projectId) {
    const projects = (MLForge.ml.data && MLForge.ml.data.projects) ? MLForge.ml.data.projects : [];
    const p = projects.find(x => x.id === projectId) || projects[0];
    if (!p) {
      renderProjects();
      return;
    }
    const isDone = MLForge.ml.storage.isProjectCompleted(p.id);

    contentArea.innerHTML = `
      <div class="ml-topic-view">
        <div class="ml-topic-header">
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.65rem;">
            <a href="#ml/projects" style="color:#a5b4fc;text-decoration:none;">&larr; All ML Projects</a> / Project ${p.number}
          </div>
          <div class="ml-topic-meta">
            <span class="${getLevelBadgeClass(p.tier)}">${p.tier}</span>
            <span class="ml-badge">${p.duration}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;">
            <div style="flex:1;min-width:260px;">
              <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.5rem;">${p.number}. ${p.title}</h1>
              <p style="font-size:1rem;color:var(--text-secondary);margin:0;">${p.summary}</p>
            </div>
            <button id="ml-proj-done-btn" class="btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}" style="${isDone ? 'background:#10b981;border-color:#10b981;' : ''}">
              ${isDone ? '✓ Project Completed' : 'Mark Project Built'}
            </button>
          </div>
        </div>

        <section class="ml-section-block">
          <h2>Problem Statement &amp; Expected Outcome</h2>
          ${p.problemStatement}
          <div class="ml-callout-tip" style="margin-top:0.85rem;">
            <strong>Expected Outcome:</strong> ${p.expectedOutcome}
          </div>
        </section>

        <section class="ml-section-block">
          <h2>Required Concepts, Libraries &amp; Dataset</h2>
          <p><strong>Concepts Needed:</strong> ${(p.requiredConcepts || []).join(' • ')}</p>
          <p><strong>Libraries &amp; Tools:</strong> ${(p.libraries || []).map(l => `<code>${l}</code>`).join(', ')}</p>
          <div class="ml-table-wrap">
            <table class="ml-table">
              <tbody>
                <tr><th>Dataset</th><td>${p.datasetInfo.name}</td></tr>
                <tr><th>Source</th><td>${p.datasetInfo.source}</td></tr>
                <tr><th>Size</th><td>${p.datasetInfo.size}</td></tr>
                <tr><th>Key Features</th><td>${p.datasetInfo.features}</td></tr>
                <tr><th>Target Variable</th><td>${p.datasetInfo.target}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="ml-section-block">
          <h2>Recommended Folder Structure &amp; Implementation Stages</h2>
          ${MLForge.ml.highlight.renderBlock(p.folderStructure, 'bash', 'PROJECT STRUCTURE')}
          <div style="display:flex;flex-direction:column;gap:0.55rem;margin-top:0.85rem;">
            ${(p.implementationStages || []).map((st, idx) => `
              <div style="padding:0.7rem 0.95rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);">
                <strong style="color:#a5b4fc;">Stage ${idx + 1}: ${st.stage}</strong>
                <div style="font-size:0.86rem;color:var(--text-secondary);margin-top:0.2rem;">${st.detail}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="ml-section-block">
          <h2>Complete Python Implementation</h2>
          ${MLForge.ml.highlight.renderBlock(p.pythonCode, 'python', `${p.title.toUpperCase()} • PYTHON`)}
          <h3 style="margin-top:1.1rem;">Important Code Sections Explained</h3>
          <div class="ml-line-explain">
            ${(p.codeExplanation || []).map(ce => `
              <div class="ml-line-item">
                <div class="ml-line-code">${MLForge.ml.highlight.escapeHtml(ce.section)}</div>
                <div class="ml-line-desc">${ce.explanation}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="ml-section-block">
          <h2>Evaluation, Interpretation &amp; Common Errors</h2>
          ${p.evaluationAndResults}
          <h3 style="margin-top:1rem;">Common Errors &amp; Solutions</h3>
          ${(p.commonErrors || []).map(err => `
            <div class="ml-callout-warning">
              <div><strong>Error:</strong> ${err.error}</div>
              <div style="margin-top:0.3rem;color:#6ee7b7;"><strong>Solution:</strong> ${err.solution}</div>
            </div>
          `).join('')}
        </section>

        <section class="ml-section-block">
          <h2>Ideas for Improvement &amp; Deployment Guide</h2>
          <ul>
            ${(p.improvements || []).map(imp => `<li>${imp}</li>`).join('')}
          </ul>
          <div class="ml-callout" style="margin-top:0.85rem;">
            <strong>Deployment Guide:</strong> ${p.deploymentGuide}
          </div>
        </section>
      </div>
    `;

    document.getElementById('ml-proj-done-btn').addEventListener('click', () => {
      const done = MLForge.ml.storage.toggleProjectCompleted(p.id);
      if (MLForge.ui) MLForge.ui.showToast(done ? 'Project marked built!' : 'Project unmarked.', done ? 'success' : 'info');
      renderProjectDetail(p.id);
      finalizeView();
    });
  }

  // =========================================================================
  // VIEW 7: QUIZZES & PRACTICE EXERCISES
  // =========================================================================
  function renderQuizzes() {
    const quizzes = (MLForge.ml.data && MLForge.ml.data.quizzes) ? MLForge.ml.data.quizzes : [];
    const exercises = (MLForge.ml.data && MLForge.ml.data.exercises) ? MLForge.ml.data.exercises : [];
    const saved = MLForge.ml.storage.getQuizScores();
    const solvedEx = MLForge.ml.storage.getCompletedExercises();

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.75rem;">
        <div class="ml-hero-badge">Active Recall • Immediate Feedback</div>
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.45rem;">ML Quizzes &amp; Coding Practice Lab</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">
          Test your understanding across Beginner, Intermediate, Advanced, and Production topics, then solve hands-on Python ML exercises.
        </p>
      </div>

      <div class="ml-filter-tabs" id="ml-quiz-mode-tabs">
        <button class="ml-filter-btn active" data-mode="quizzes">Interactive Quizzes (${quizzes.length})</button>
        <button class="ml-filter-btn" data-mode="exercises">Coding Exercises (${exercises.length})</button>
      </div>

      <div id="ml-quizzes-panel">
        <div class="ml-filter-tabs" id="ml-quiz-tier-tabs">
          <button class="ml-filter-btn active" data-tier="all">All Tiers</button>
          <button class="ml-filter-btn" data-tier="Beginner">Beginner</button>
          <button class="ml-filter-btn" data-tier="Intermediate">Intermediate</button>
          <button class="ml-filter-btn" data-tier="Advanced">Advanced</button>
          <button class="ml-filter-btn" data-tier="Production">Production</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:1.15rem;" id="ml-quiz-list">
          ${quizzes.map((q, idx) => {
            const prevAns = saved[q.id];
            return `
              <div class="ml-section-block ml-quiz-card" data-tier="${q.tier}" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
                  <div style="display:flex;gap:0.45rem;align-items:center;">
                    <span class="${getLevelBadgeClass(q.tier)}">${q.tier}</span>
                    <span class="ml-badge">${q.category}</span>
                    ${prevAns ? `<span class="ml-badge" style="color:${prevAns.correct ? '#34d399' : '#fb7185'};">${prevAns.correct ? '✓ Previously Correct' : '✗ Review'}</span>` : ''}
                  </div>
                  <span style="font-size:0.78rem;color:var(--text-muted);">Question ${idx + 1} of ${quizzes.length}</span>
                </div>
                <h3 style="margin-top:0;font-size:1.05rem;margin-bottom:0.85rem;">${q.question}</h3>
                <div style="display:flex;flex-direction:column;gap:0.45rem;">
                  ${q.options.map((opt, oIdx) => `
                    <button class="btn btn-secondary ml-quiz-opt" data-qid="${q.id}" data-oidx="${oIdx}" style="justify-content:flex-start;text-align:left;padding:0.7rem 1rem;font-weight:500;">
                      <strong style="margin-right:0.5rem;color:#a5b4fc;">${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                    </button>
                  `).join('')}
                </div>
                <div id="ml-qfb-${q.id}" style="display:none;margin-top:0.85rem;padding:0.85rem 1rem;border-radius:8px;font-size:0.86rem;line-height:1.5;"></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div id="ml-exercises-panel" style="display:none;">
        <div style="display:flex;flex-direction:column;gap:1.15rem;">
          ${exercises.map(ex => {
            const isSolved = solvedEx.includes(ex.id);
            return `
              <div class="ml-section-block" style="margin-bottom:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
                  <div style="display:flex;gap:0.45rem;align-items:center;">
                    <span class="${getLevelBadgeClass(ex.tier)}">${ex.tier}</span>
                    <span class="ml-badge">${ex.module}</span>
                  </div>
                  <button class="btn btn-sm ${isSolved ? 'btn-primary' : 'btn-secondary'} ml-ex-solve-btn" data-exid="${ex.id}" style="${isSolved ? 'background:#10b981;border-color:#10b981;' : ''}">
                    ${isSolved ? '✓ Solved' : 'Mark Solved'}
                  </button>
                </div>
                <h3 style="margin-top:0.25rem;">${ex.title}</h3>
                <p>${ex.prompt}</p>
                <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:0.75rem;"><strong>Hint:</strong> ${ex.hint}</div>
                <details>
                  <summary style="cursor:pointer;color:#a5b4fc;font-weight:700;font-size:0.86rem;">Show Reference Python Solution</summary>
                  <div style="margin-top:0.65rem;">${MLForge.ml.highlight.renderBlock(ex.solutionCode, 'python', 'SOLUTION')}</div>
                </details>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Mode tabs
    document.querySelectorAll('#ml-quiz-mode-tabs .ml-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ml-quiz-mode-tabs .ml-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.getAttribute('data-mode');
        document.getElementById('ml-quizzes-panel').style.display = mode === 'quizzes' ? 'block' : 'none';
        document.getElementById('ml-exercises-panel').style.display = mode === 'exercises' ? 'block' : 'none';
      });
    });

    // Tier filter for quizzes
    document.querySelectorAll('#ml-quiz-tier-tabs .ml-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ml-quiz-tier-tabs .ml-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tier = btn.getAttribute('data-tier');
        document.querySelectorAll('#ml-quiz-list .ml-quiz-card').forEach(card => {
          card.style.display = (tier === 'all' || card.getAttribute('data-tier') === tier) ? 'block' : 'none';
        });
      });
    });

    // Quiz answer checking
    quizzes.forEach(q => {
      const btns = document.querySelectorAll(`.ml-quiz-opt[data-qid="${q.id}"]`);
      const fb = document.getElementById(`ml-qfb-${q.id}`);
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.getAttribute('data-oidx'));
          const ok = picked === q.correctIndex;
          MLForge.ml.storage.saveQuizAnswer(q.id, ok);

          btns.forEach(b => { b.disabled = true; b.style.opacity = '0.65'; });
          const correctBtn = document.querySelector(`.ml-quiz-opt[data-qid="${q.id}"][data-oidx="${q.correctIndex}"]`);
          if (correctBtn) {
            correctBtn.style.opacity = '1';
            correctBtn.style.borderColor = '#10b981';
            correctBtn.style.background = 'rgba(16,185,129,0.16)';
          }
          if (!ok) {
            btn.style.opacity = '1';
            btn.style.borderColor = '#f43f5e';
            btn.style.background = 'rgba(244,63,94,0.16)';
          }
          fb.style.display = 'block';
          fb.style.border = `1px solid ${ok ? '#10b981' : '#f43f5e'}`;
          fb.style.background = ok ? 'rgba(16,185,129,0.10)' : 'rgba(244,63,94,0.10)';
          fb.innerHTML = `<strong style="color:${ok ? '#34d399' : '#fb7185'};">${ok ? '✓ Correct!' : '✗ Not quite.'}</strong> ${q.explanation}`;
        });
      });
    });

    // Exercise solve toggle
    document.querySelectorAll('.ml-ex-solve-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-exid');
        const done = MLForge.ml.storage.toggleExerciseCompleted(id);
        btn.textContent = done ? '✓ Solved' : 'Mark Solved';
        btn.className = `btn btn-sm ${done ? 'btn-primary' : 'btn-secondary'} ml-ex-solve-btn`;
        btn.style.cssText = done ? 'background:#10b981;border-color:#10b981;' : '';
        if (MLForge.ui) MLForge.ui.showToast(done ? 'Exercise marked solved!' : 'Exercise unmarked.', 'info');
      });
    });
  }

  // =========================================================================
  // VIEW 8: INTERVIEW PREP BANK
  // =========================================================================
  function renderInterview() {
    const questions = (MLForge.ml.data && MLForge.ml.data.interviewQuestions) ? MLForge.ml.data.interviewQuestions : [];
    const cats = Array.from(new Set(questions.map(q => q.category)));

    contentArea.innerHTML = `
      <div style="margin-bottom: 1.75rem;">
        <div class="ml-hero-badge">Interview Readiness • Clear Answers &amp; Common Traps</div>
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.45rem;">ML &amp; Deep Learning Interview Preparation (${questions.length})</h1>
        <p style="color: var(--text-secondary); max-width: 820px;">
          Click any question to read a clear simple-English explanation, a likely interviewer follow-up, and the trap most candidates fall into.
        </p>
      </div>

      <div class="ml-filter-tabs" id="ml-iq-cat-tabs">
        <button class="ml-filter-btn active" data-cat="all">All Categories (${questions.length})</button>
        ${cats.map(c => `<button class="ml-filter-btn" data-cat="${c}">${c}</button>`).join('')}
      </div>

      <div id="ml-iq-list">
        ${questions.map(q => `
          <div class="ml-qa-card ml-iq-item" data-cat="${q.category}">
            <div class="ml-qa-q" onclick="this.parentElement.classList.toggle('open')">
              <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <span class="${getLevelBadgeClass(q.tier)}">${q.tier}</span>
                <span class="ml-badge">${q.category}</span>
                <span>${q.question}</span>
              </div>
              <span style="font-size:1.2rem;font-weight:700;">+</span>
            </div>
            <div class="ml-qa-a">
              <p style="margin-bottom:0.65rem;"><strong>Simple Answer:</strong> ${q.answer}</p>
              ${q.followUp ? `<div class="ml-callout" style="margin:0.5rem 0;"><strong>Follow-Up Question:</strong> ${q.followUp}</div>` : ''}
              ${q.commonTrap ? `<div class="ml-callout-warning" style="margin:0.5rem 0 0 0;"><strong>Common Trap:</strong> ${q.commonTrap}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.querySelectorAll('#ml-iq-cat-tabs .ml-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#ml-iq-cat-tabs .ml-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-cat');
        document.querySelectorAll('#ml-iq-list .ml-iq-item').forEach(item => {
          item.style.display = (cat === 'all' || item.getAttribute('data-cat') === cat) ? 'block' : 'none';
        });
      });
    });
  }

  // =========================================================================
  // VIEW 9: MY PROGRESS
  // =========================================================================
  function renderProgress() {
    const modules = getAllModules();
    const lessons = getAllLessons();
    const projects = (MLForge.ml.data && MLForge.ml.data.projects) ? MLForge.ml.data.projects : [];
    const quizzes = (MLForge.ml.data && MLForge.ml.data.quizzes) ? MLForge.ml.data.quizzes : [];
    const exercises = (MLForge.ml.data && MLForge.ml.data.exercises) ? MLForge.ml.data.exercises : [];

    const doneLessons = MLForge.ml.storage.getCompletedLessons();
    const doneProjects = MLForge.ml.storage.getCompletedProjects();
    const doneExercises = MLForge.ml.storage.getCompletedExercises();
    const bookmarks = MLForge.ml.storage.getBookmarks();
    const quizScores = MLForge.ml.storage.getQuizScores();
    const correctQuizzes = Object.values(quizScores).filter(q => q && q.correct).length;
    const overallPct = lessons.length ? Math.round((doneLessons.length / lessons.length) * 100) : 0;

    contentArea.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
        <div>
          <div class="ml-hero-badge">100% Local Browser Persistence</div>
          <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.35rem;">My Machine Learning Progress</h1>
          <p style="color:var(--text-secondary);margin:0;">Track lesson completion across all 14 modules, projects, exercises, quiz accuracy, and bookmarks.</p>
        </div>
        <button id="ml-reset-progress-btn" class="btn btn-secondary btn-sm" style="border-color:rgba(244,63,94,0.4);color:#fb7185;">Reset ML Progress</button>
      </div>

      <section class="ml-stats-grid">
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color:#818cf8;">${overallPct}%</div>
          <div class="ml-stat-label">${doneLessons.length}/${lessons.length} Lessons Done</div>
          <div class="ml-progress-wrap"><div class="ml-progress-fill" style="width:${overallPct}%;"></div></div>
        </div>
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color:#34d399;">${doneProjects.length}/${projects.length}</div>
          <div class="ml-stat-label">Projects Built</div>
        </div>
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color:#38bdf8;">${doneExercises.length}/${exercises.length}</div>
          <div class="ml-stat-label">Coding Exercises Solved</div>
        </div>
        <div class="ml-stat-card">
          <div class="ml-stat-val" style="color:#fbbf24;">${correctQuizzes}/${quizzes.length}</div>
          <div class="ml-stat-label">Quizzes Answered Correctly</div>
        </div>
      </section>

      <section class="ml-section-block">
        <h2>Module-by-Module Completion</h2>
        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          ${modules.map(m => {
            const mLessons = m.lessons || [];
            const mDone = mLessons.filter(l => doneLessons.includes(l.id)).length;
            const mPct = mLessons.length ? Math.round((mDone / mLessons.length) * 100) : 0;
            return `
              <div style="padding:0.75rem 1rem;background:var(--bg-app);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <strong style="font-size:0.9rem;">Module ${m.moduleNumber}: ${m.title}</strong>
                  <span style="font-size:0.8rem;font-family:var(--font-mono);color:#a5b4fc;">${mDone}/${mLessons.length} (${mPct}%)</span>
                </div>
                <div class="ml-progress-wrap" style="margin-top:0.45rem;"><div class="ml-progress-fill" style="width:${mPct}%;"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="ml-section-block">
        <h2>Bookmarked ML Lessons (${bookmarks.length})</h2>
        ${bookmarks.length === 0 ? `<p style="margin:0;">No ML lessons bookmarked yet. Star any lesson to save it here.</p>` : `
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
            ${bookmarks.map(b => `<a href="${b.link}" class="btn btn-secondary btn-sm">${b.title} &rarr;</a>`).join('')}
          </div>
        `}
      </section>
    `;

    document.getElementById('ml-reset-progress-btn').addEventListener('click', () => {
      MLForge.ml.storage.resetAllProgress();
      if (MLForge.ml.app) MLForge.ml.app.updateSidebarCounts();
      if (MLForge.ui) MLForge.ui.showToast('ML learning progress reset.', 'info');
      renderProgress();
      finalizeView();
    });
  }

  return {
    init,
    handleRoute,
    getAllModules,
    getAllLessons
  };
})();
