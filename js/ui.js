/**
 * MLForge UI Helper & State Controller
 */

window.MLForge = window.MLForge || {};

MLForge.ui = (function () {
  let toastContainer = null;

  function init() {
    toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    // Apply saved theme
    const savedTheme = MLForge.storage.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Update bookmark count
    updateBookmarkBadge();
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    MLForge.storage.setTheme(next);
    updateThemeIcon(next);
    showToast(`Switched to ${next} theme`, 'info', 2000);
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    if (theme === 'dark') {
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>`;
      btn.setAttribute('title', 'Switch to light theme');
      btn.setAttribute('aria-label', 'Switch to light theme');
    } else {
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
      btn.setAttribute('title', 'Switch to dark theme');
      btn.setAttribute('aria-label', 'Switch to dark theme');
    }
  }

  function showToast(message, type = 'info', duration = 3000) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else if (type === 'error') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    } else {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `${iconSvg} <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 200);
    }, duration);
  }

  function copyToClipboard(text, successMessage = 'Copied to clipboard!') {
    if (!navigator.clipboard) {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMessage, 'success');
      } catch (e) {
        showToast('Failed to copy', 'error');
      }
      document.body.removeChild(ta);
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      showToast(successMessage, 'success');
    }).catch(err => {
      console.error('Copy failed:', err);
      showToast('Could not copy to clipboard', 'error');
    });
  }

  function updateBookmarkBadge() {
    const countBadge = document.getElementById('bookmark-count-badge');
    if (!countBadge) return;
    const bookmarks = MLForge.storage.getBookmarks();
    countBadge.textContent = bookmarks.length;
    countBadge.style.display = bookmarks.length > 0 ? 'flex' : 'none';
  }

  function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    sidebar.classList.toggle('collapsed');
  }

  function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (!sidebar || !overlay) return;
    const isOpen = sidebar.classList.toggle('mobile-open');
    if (isOpen) {
      overlay.classList.add('active');
    } else {
      overlay.classList.remove('active');
    }
  }

  function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (overlay) overlay.classList.remove('active');
  }

  function updateContextPanel(content) {
    const panel = document.getElementById('context-panel');
    if (!panel) return;
    if (!content) {
      const isDSA = (window.location.hash || '').startsWith('#dsa');
      const isGit = (window.location.hash || '').startsWith('#git');
      const isSysDesign = (window.location.hash || '').startsWith('#sysdesign');
      const isSQL = (window.location.hash || '').startsWith('#sql');
      const isDevOps = (window.location.hash || '').startsWith('#devops');
      const isFastAPI = (window.location.hash || '').startsWith('#fastapi');
      const isML = (window.location.hash || '').startsWith('#ml');
      const isGenAI = (window.location.hash || '').startsWith('#genai');
      const isAptitude = (window.location.hash || '').startsWith('#aptitude');

      if (isGenAI) {
        const lastGenAI = (MLForge.genai && MLForge.genai.storage) ? MLForge.genai.storage.getLastLesson() : null;
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e879f9" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              AI &amp; GenAI Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #f0abfc; margin-bottom: 0.5rem;">Quick Navigation</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">GenAI Shortcut</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G I</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Roadmap (24)</span> <a href="#genai/roadmap" style="color: #f0abfc;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Interactive Labs (6)</span> <a href="#genai/labs" style="color: #f0abfc;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Comparisons (18)</span> <a href="#genai/comparisons" style="color: #f0abfc;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Models Explorer</span> <a href="#genai/models" style="color: #f0abfc;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Projects (27)</span> <a href="#genai/projects" style="color: #f0abfc;">Open &rarr;</a></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Golden GenAI Habits</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Prompt → RAG → Fine-Tune:</strong> Always climb the ladder from simplest to heaviest.</li>
              <li>• <strong>Eval Before Shipping:</strong> Keep a golden dataset + faithfulness checks in CI.</li>
              <li>• <strong>Protect Keys &amp; Tools:</strong> Keep API keys server-side; enforce least-privilege + human approval on agents.</li>
              <li>• <strong>Hybrid Retrieval:</strong> Combine BM25 + dense vectors + reranking for production RAG.</li>
            </ul>
          </div>
          ${lastGenAI ? `
            <div class="card" style="padding: 1rem;">
              <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #38bdf8; margin-bottom: 0.4rem;">Last Visited Lesson</div>
              <a href="#genai/topic/${lastGenAI.id}" style="font-size: 0.84rem; font-weight: 600; color: var(--text-main); text-decoration: none;">M${lastGenAI.moduleNumber}: ${lastGenAI.title} &rarr;</a>
            </div>
          ` : ''}
        `;
        return;
      }

      if (isAptitude) {
        const lastApt = (MLForge.aptitude && MLForge.aptitude.storage) ? MLForge.aptitude.storage.getLastTopic() : null;
        const incCount = (MLForge.aptitude && MLForge.aptitude.storage) ? MLForge.aptitude.storage.getIncorrectQuestions().length : 0;
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              Aptitude Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #fb923c; margin-bottom: 0.5rem;">Quick Navigation</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Aptitude Shortcut</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G Q</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Roadmap (82)</span> <a href="#aptitude/roadmap" style="color: #fb923c;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Practice Arena</span> <a href="#aptitude/practice" style="color: #fb923c;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Mock Tests (8)</span> <a href="#aptitude/mock-tests" style="color: #fb923c;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Formulas (14)</span> <a href="#aptitude/formulas" style="color: #fb923c;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Mental Math Drill</span> <a href="#aptitude/mental-math" style="color: #fb923c;">Open &rarr;</a></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Exam Speed Habits</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Accuracy First:</strong> Avoid rushing—wrong answers hurt double with negative marking.</li>
              <li>• <strong>Two-Pass Rule:</strong> Clear ≤45s easy questions first; mark hard ones for Pass 2.</li>
              <li>• <strong>Draw Sketches:</strong> Always draw Seating, Directions, and Family Trees.</li>
              <li>• <strong>Incorrect Queue:</strong> ${incCount} question(s) waiting for retry.</li>
            </ul>
          </div>
          ${lastApt ? `
            <div class="card" style="padding: 1rem;">
              <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #38bdf8; margin-bottom: 0.4rem;">Last Visited Lesson</div>
              <a href="#aptitude/topic/${lastApt.id}" style="font-size: 0.84rem; font-weight: 600; color: var(--text-main); text-decoration: none;">M${lastApt.moduleNumber}: ${lastApt.title} &rarr;</a>
            </div>
          ` : ''}
        `;
        return;
      }

      if (isML) {
        const lastML = (MLForge.ml && MLForge.ml.storage) ? MLForge.ml.storage.getLastLesson() : null;
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#818cf8" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/></svg>
              ML &amp; DL Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #a5b4fc; margin-bottom: 0.5rem;">Quick Navigation</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">ML Shortcut</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G M</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Roadmap</span> <a href="#ml/roadmap" style="color: #a5b4fc;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Interactive Labs (6)</span> <a href="#ml/labs" style="color: #a5b4fc;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Projects (15)</span> <a href="#ml/projects" style="color: #a5b4fc;">Open &rarr;</a></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Golden ML Habits</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Split First:</strong> Never fit scalers, encoders, or imputers on the full dataset before splitting.</li>
              <li>• <strong>Baseline First:</strong> Beat a simple <code>Dummy</code> or linear model before trying complex ensembles or deep nets.</li>
              <li>• <strong>Pick the Right Metric:</strong> Use PR-AUC / F1 on imbalanced classes instead of Accuracy.</li>
              <li>• <strong>Save the Full Pipeline:</strong> Bundle preprocessing + model together with <code>joblib</code>.</li>
            </ul>
          </div>
          ${lastML ? `
            <div class="card" style="padding: 1rem;">
              <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #38bdf8; margin-bottom: 0.4rem;">Last Visited Lesson</div>
              <a href="#ml/topic/${lastML.id}" style="font-size: 0.84rem; font-weight: 600; color: var(--text-main); text-decoration: none;">M${lastML.moduleNumber}: ${lastML.title} &rarr;</a>
            </div>
          ` : ''}
        `;
        return;
      }

      if (isFastAPI) {
        const lastMod = (MLForge.fastapi && MLForge.fastapi.storage) ? MLForge.fastapi.storage.getLastTopic() : null;
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              FastAPI Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #14b8a6; margin-bottom: 0.5rem;">Quick Navigation</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Roadmap (26)</span> <a href="#fastapi/roadmap" style="color: #14b8a6;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Interactive Tools (10)</span> <a href="#fastapi/playground" style="color: #14b8a6;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Projects (21)</span> <a href="#fastapi/projects" style="color: #14b8a6;">Open &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Diagrams (7)</span> <a href="#fastapi/diagrams" style="color: #14b8a6;">Open &rarr;</a></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Golden FastAPI Rules</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Never Block Event Loop:</strong> Keep blocking sync code in regular <code>def</code> routes; use <code>await</code> only with async drivers (<code>httpx</code>, <code>asyncpg</code>).</li>
              <li>• <strong>Pydantic v2:</strong> Use <code>ConfigDict</code>, <code>@field_validator</code>, and <code>.model_dump(exclude_unset=True)</code>.</li>
              <li>• <strong>SQLAlchemy 2.0:</strong> Use <code>DeclarativeBase</code>, <code>Mapped</code>, <code>select()</code>, and <code>selectinload()</code>.</li>
              <li>• <strong>Lifespan:</strong> Load ML models and HTTPX pools in <code>@asynccontextmanager lifespan</code>.</li>
            </ul>
          </div>
          ${lastMod ? `
            <div class="card" style="padding: 1rem;">
              <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #38bdf8; margin-bottom: 0.4rem;">Last Visited Module</div>
              <a href="#fastapi/topic/${lastMod.id}" style="font-size: 0.84rem; font-weight: 600; color: var(--text-main); text-decoration: none;">M${lastMod.moduleNumber}: ${lastMod.title} &rarr;</a>
            </div>
          ` : ''}
        `;
        return;
      }

      if (isDevOps) {
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
              Cloud &amp; DevOps Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-devops-primary, #6366f1); margin-bottom: 0.5rem;">DevOps Quick Tools</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Diagrams (15)</span> <a href="#devops/diagrams" style="color: #6366f1;">View &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Tutorials (12)</span> <a href="#devops/tutorials" style="color: #6366f1;">View &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Projects (21)</span> <a href="#devops/projects" style="color: #6366f1;">View &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Calculators (10)</span> <a href="#devops/calculators" style="color: #6366f1;">View &rarr;</a></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Cheat Sheets</span> <a href="#devops/cheatsheets" style="color: #6366f1;">View &rarr;</a></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Golden DevOps Principles</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Immutable Infrastructure:</strong> Don't patch live servers in production. Rebuild and redeploy container images.</li>
              <li>• <strong>Automate Everything:</strong> If you perform a manual task more than twice, write a script or GitHub Actions workflow.</li>
              <li>• <strong>Design for Failure:</strong> Assume every node, disk, and AZ will fail. Use Multi-AZ and health probes.</li>
              <li>• <strong>Never Hardcode Secrets:</strong> Use AWS Secrets Manager, GitHub Secrets, or environment variables.</li>
            </ul>
          </div>
        `;
        return;
      }

      if (isSQL) {
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
              SQL Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-sql-primary, #0ea5e9); margin-bottom: 0.5rem;">Quick SQL Shortcuts</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Playground</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Run: Ctrl+Enter</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Cheatsheet</span> <a href="#sql/cheatsheet" style="color: #0ea5e9;">View &rarr;</a></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Golden Rules of SQL</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>NULL checks:</strong> Always use <code>IS NULL</code>; never <code>= NULL</code>.</li>
              <li>• <strong>WHERE vs HAVING:</strong> WHERE filters raw rows; HAVING filters grouped aggregates.</li>
              <li>• <strong>Safe Updates:</strong> Always specify a WHERE clause before executing UPDATE or DELETE.</li>
              <li>• <strong>Parameterized Queries:</strong> Never concatenate user input directly into SQL strings.</li>
            </ul>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #38bdf8; margin-bottom: 0.5rem;">Sandbox Tables Loaded</div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; font-size: 0.75rem; font-family: var(--font-mono);">
              <span class="badge" style="background: var(--bg-badge);">employees</span>
              <span class="badge" style="background: var(--bg-badge);">departments</span>
              <span class="badge" style="background: var(--bg-badge);">orders</span>
              <span class="badge" style="background: var(--bg-badge);">order_items</span>
              <span class="badge" style="background: var(--bg-badge);">customers</span>
              <span class="badge" style="background: var(--bg-badge);">products</span>
              <span class="badge" style="background: var(--bg-badge);">students</span>
              <span class="badge" style="background: var(--bg-badge);">courses</span>
            </div>
          </div>
        `;
        return;
      }

      if (isSysDesign) {
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              System Design Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-sysdesign-amber); margin-bottom: 0.5rem;">System Design Shortcuts</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">SD Dashboard</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G S</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Diagram Playground</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G P</kbd></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #10b981; margin-bottom: 0.5rem;">Golden Architectural Rules</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Estimate First:</strong> Always calculate Back-of-the-Envelope RPS and Storage before choosing components.</li>
              <li>• <strong>Design for Failure:</strong> Assume every network link, cache node, and disk will fail at 3 AM.</li>
              <li>• <strong>Measure Tail Latency:</strong> Monitor p99 and p99.9, never mean or average latency.</li>
              <li>• <strong>Cache Invalidation:</strong> In Cache-Aside, always update DB then DELETE the cache key.</li>
            </ul>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: #0ea5e9; margin-bottom: 0.5rem;">Recent System Design Activity</div>
            <div id="panel-sysdesign-recent-list" style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.825rem;">
              <!-- Populated below -->
            </div>
          </div>
        `;

        const recentListEl = document.getElementById('panel-sysdesign-recent-list');
        if (recentListEl && window.MLForge.sysdesign && window.MLForge.sysdesign.storage) {
          const recentItems = MLForge.sysdesign.storage.getRecentTopics();
          if (!recentItems.length) {
            recentListEl.innerHTML = `<span style="color: var(--text-muted); font-size: 0.75rem;">No recent System Design lessons viewed yet.</span>`;
          } else {
            recentListEl.innerHTML = recentItems.slice(0, 4).map(r => `
              <a href="${r.link}" style="display: flex; align-items: center; justify-content: space-between; padding: 0.35rem 0.5rem; border-radius: 4px; background: var(--bg-badge); color: var(--text-main); text-decoration: none;">
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;">${r.title}</span>
                <span class="badge badge-sysdesign-amber" style="font-size: 0.6rem;">${r.type}</span>
              </a>
            `).join('');
          }
        }
        return;
      }

      if (isGit) {
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><line x1="1.05" y1="12" x2="7" y2="12"/><line x1="17.01" y1="12" x2="22.96" y2="12"/></svg>
              Git Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-violet); margin-bottom: 0.5rem;">Git Shortcuts</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Git Dashboard</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G G</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Git Commands</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G K</kbd></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-emerald); margin-bottom: 0.5rem;">Golden Rules of Git</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Pull before Push:</strong> Always update local main with <code>git pull --ff-only</code> before creating branches.</li>
              <li>• <strong>Never Push Secrets:</strong> Ensure <code>.env</code> and API keys are strictly in <code>.gitignore</code> before running <code>git add .</code>.</li>
              <li>• <strong>Never Rebase Shared History:</strong> Rebase only private local branches before opening a PR.</li>
            </ul>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-cyan); margin-bottom: 0.5rem;">Recent Git Activity</div>
            <div id="panel-git-recent-list" style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.825rem;">
              <!-- Populated below -->
            </div>
          </div>
        `;

        const recentListEl = document.getElementById('panel-git-recent-list');
        if (recentListEl && window.MLForge.git && window.MLForge.git.storage) {
          const recentItems = MLForge.git.storage.getRecent();
          if (!recentItems.length) {
            recentListEl.innerHTML = `<span style="color: var(--text-muted); font-size: 0.75rem;">No recent Git lessons viewed yet.</span>`;
          } else {
            recentListEl.innerHTML = recentItems.slice(0, 4).map(r => `
              <a href="${r.link}" style="display: flex; align-items: center; justify-content: space-between; padding: 0.35rem 0.5rem; border-radius: 4px; background: var(--bg-badge); color: var(--text-main); text-decoration: none;">
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;">${r.title}</span>
                <span class="badge git-badge-purple" style="font-size: 0.6rem;">${r.type}</span>
              </a>
            `).join('');
          }
        }
        return;
      }

      if (isDSA) {
        panel.innerHTML = `
          <div class="context-panel-header">
            <div class="context-panel-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              DSA Companion
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-emerald); margin-bottom: 0.5rem;">DSA Shortcuts</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Omnisearch</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">DSA Dashboard</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G A</kbd></div>
              <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Problem Bank</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G B</kbd></div>
            </div>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-cyan); margin-bottom: 0.5rem;">Interview Rules of Thumb</div>
            <ul style="font-size: 0.8rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.5rem; line-height: 1.4;">
              <li>• <strong>Constraints $N \le 10^5$:</strong> Target an $O(N)$ or $O(N \log N)$ algorithm. An $O(N^2)$ solution will time out.</li>
              <li>• <strong>Sorted Input:</strong> Think Binary Search or Two Pointers before allocating extra hash map memory.</li>
              <li>• <strong>Subarrays:</strong> Think Sliding Window (if values positive) or Prefix Sum + Hash Map (if negatives present).</li>
            </ul>
          </div>
          <div class="card" style="padding: 1rem;">
            <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-violet); margin-bottom: 0.5rem;">Recent DSA Activity</div>
            <div id="panel-dsa-recent-list" style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.825rem;">
              <!-- Populated below -->
            </div>
          </div>
        `;

        const recentListEl = document.getElementById('panel-dsa-recent-list');
        if (recentListEl && window.MLForge.dsa && window.MLForge.dsa.storage) {
          const recentProbs = MLForge.dsa.storage.getRecentProblems();
          if (!recentProbs.length) {
            recentListEl.innerHTML = `<span style="color: var(--text-muted); font-size: 0.75rem;">No recent problems viewed yet.</span>`;
          } else {
            recentListEl.innerHTML = recentProbs.slice(0, 4).map(p => `
              <a href="#dsa/problem/${p.id}" style="display: flex; align-items: center; justify-content: space-between; padding: 0.35rem 0.5rem; border-radius: 4px; background: var(--bg-badge); color: var(--text-main); text-decoration: none;">
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 170px;">${p.title}</span>
                <span class="badge ${p.difficulty === 'Easy' ? 'badge-easy' : p.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'}" style="font-size: 0.6rem;">${p.difficulty}</span>
              </a>
            `).join('');
          }
        }
        return;
      }

      // Default shortcuts & tips
      panel.innerHTML = `
        <div class="context-panel-header">
          <div class="context-panel-title">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            Quick Workspace
          </div>
        </div>
        <div class="card" style="padding: 1rem;">
          <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-cyan); margin-bottom: 0.5rem;">Global Shortcuts</div>
          <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Open Search</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">Ctrl+K</kbd></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Toggle Theme</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">T</kbd></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Go to Dashboard</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G D</kbd></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">ML &amp; DL Hub</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G M</kbd></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">DSA Dashboard</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G A</kbd></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Git Dashboard</span> <kbd style="background: var(--bg-badge); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); font-size: 0.7rem;">G G</kbd></div>
          </div>
        </div>
        <div class="card" style="padding: 1rem;">
          <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-violet); margin-bottom: 0.5rem;">Quick Navigation</div>
          <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.8rem;">
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">ML Roadmap (14 Mods)</span> <a href="#ml/roadmap" style="color: #a5b4fc;">Open &rarr;</a></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">Interactive ML Labs</span> <a href="#ml/labs" style="color: #818cf8;">Open &rarr;</a></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">DSA Problem Bank</span> <a href="#dsa/problem-bank" style="color: var(--color-accent-emerald);">Open &rarr;</a></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">SQL Playground</span> <a href="#sql/playground" style="color: var(--color-accent-cyan);">Open &rarr;</a></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">System Design Canvas</span> <a href="#sysdesign/playground" style="color: var(--color-sysdesign-amber);">Open &rarr;</a></div>
            <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-secondary);">FastAPI Hub</span> <a href="#fastapi/dashboard" style="color: #14b8a6;">Open &rarr;</a></div>
          </div>
        </div>
        <div class="card" style="padding: 1rem;">
          <div style="font-size: 0.775rem; font-weight: 700; text-transform: uppercase; color: var(--color-accent-emerald); margin-bottom: 0.5rem;">Recently Used</div>
          <div id="panel-recent-list" style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.825rem;">
            <!-- Dynamically populated -->
          </div>
        </div>
      `;
      renderPanelRecentList();
    } else {
      panel.innerHTML = content;
    }

    if (window.MLForge && MLForge.math) {
      MLForge.math.render(panel);
    }
  }

  function renderPanelRecentList() {
    const listEl = document.getElementById('panel-recent-list');
    if (!listEl) return;
    const recent = MLForge.storage.getRecent();
    if (!recent.length) {
      listEl.innerHTML = `<span style="color: var(--text-muted); font-size: 0.75rem;">No tools used yet.</span>`;
      return;
    }
    listEl.innerHTML = recent.slice(0, 5).map(r => `
      <a href="${r.link}" style="display: flex; align-items: center; justify-content: space-between; padding: 0.35rem 0.5rem; border-radius: 4px; background: var(--bg-badge); color: var(--text-main); text-decoration: none;">
        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 190px;">${r.title}</span>
        <span class="badge badge-blue" style="font-size: 0.6rem;">${r.type}</span>
      </a>
    `).join('');
  }

  return {
    init,
    toggleTheme,
    showToast,
    copyToClipboard,
    updateBookmarkBadge,
    toggleSidebar,
    toggleMobileMenu,
    closeMobileMenu,
    updateContextPanel
  };
})();
