/**
 * MLForge Aptitude — Mock Test Simulator Engine
 * Complete exam-grade interface:
 * - Configurable duration & negative marking
 * - Live countdown timer with 5-min warning & auto-submit
 * - Question Palette (Answered / Not Answered / Marked for Review / Answered & Marked / Not Visited)
 * - Previous / Next / Clear / Mark for Review / Submit Confirmation Modal
 * - Final Scorecard (Raw & Negative-adjusted score, Accuracy %, Topic breakdown, Time analysis)
 * - Solution Review with filter tabs & Retry Incorrect
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.mock = (function () {
  let state = null;
  let timerId = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderHub(container) {
    stopTimer();
    const mocks = (MLForge.aptitude.data && MLForge.aptitude.data.mocks) || [];
    const history = MLForge.aptitude.storage.getMockHistory();

    container.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <div class="apt-hero-badge">Exam Simulator • Timer • Palette • Negative Marking</div>
        <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.4rem;">Aptitude Mock Tests</h1>
        <p style="color:var(--text-secondary);max-width:800px;margin:0;">
          Simulate real timed placement tests with a live countdown clock, question palette, mark-for-review, optional negative marking, and deep post-test accuracy &amp; time analytics.
        </p>
      </div>

      <div class="apt-callout-info" style="margin-bottom:1.5rem;">
        <strong>Note on Company Mocks:</strong> Company-named tests are <strong>illustrative practice templates</strong> designed around commonly studied skills. Companies update their actual patterns over time—always verify official instructions before your test.
      </div>

      <div class="apt-grid" style="margin-bottom:2rem;">
        ${mocks.map(m => `
          <div class="apt-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.5rem;">
                <span class="${m.category === 'Full Length' ? 'apt-badge-beginner' : m.category === 'Company Placement' ? 'apt-badge-sky' : 'apt-badge'}">${m.badge}</span>
                <span style="font-size:0.75rem;color:var(--text-muted);">${m.questionCount} Qs • ${m.defaultDurationMin} min</span>
              </div>
              <h3 style="font-size:1.06rem;font-weight:700;margin:0 0 0.4rem;">${m.title}</h3>
              <p style="font-size:0.83rem;color:var(--text-secondary);line-height:1.5;margin:0 0 0.75rem;">${m.description}</p>
              <div class="form-grid-2" style="gap:0.5rem;">
                <div>
                  <label style="font-size:0.7rem;color:var(--text-muted);display:block;margin-bottom:0.2rem;">Duration (min)</label>
                  <input type="number" min="5" max="180" value="${m.defaultDurationMin}" id="mock-dur-${m.id}" class="form-input font-mono" style="padding:0.35rem 0.55rem;font-size:0.82rem;">
                </div>
                <div>
                  <label style="font-size:0.7rem;color:var(--text-muted);display:block;margin-bottom:0.2rem;">Negative Mark</label>
                  <select id="mock-neg-${m.id}" class="form-select" style="padding:0.35rem 0.55rem;font-size:0.82rem;">
                    <option value="0" ${m.defaultNegativeMark === 0 ? 'selected' : ''}>None (0)</option>
                    <option value="0.25" ${m.defaultNegativeMark === 0.25 ? 'selected' : ''}>−0.25</option>
                    <option value="0.33" ${m.defaultNegativeMark === 0.33 ? 'selected' : ''}>−0.33</option>
                    <option value="1" ${m.defaultNegativeMark === 1 ? 'selected' : ''}>−1.0</option>
                  </select>
                </div>
              </div>
            </div>
            <button class="btn apt-btn-primary btn-sm apt-launch-mock" data-mock-id="${m.id}" style="width:100%;">Start Mock Test &rarr;</button>
          </div>
        `).join('')}
      </div>

      ${history.length ? `
        <section class="apt-section-block">
          <h2>Recent Mock Test History</h2>
          <div class="apt-table-wrap">
            <table class="apt-table">
              <thead><tr><th>Mock Test</th><th>Score</th><th>Right / Wrong / Skip</th><th>Accuracy</th><th>Time</th><th>Date</th></tr></thead>
              <tbody>
                ${history.slice(0, 10).map(h => `
                  <tr>
                    <td style="color:var(--text-main);font-weight:600;">${MLForge.aptitude.meta.escapeHtml(h.title)}</td>
                    <td style="font-family:var(--font-mono);font-weight:700;color:var(--color-apt-accent);">${h.score} / ${h.maxScore}</td>
                    <td style="font-family:var(--font-mono);">${h.correct} / ${h.incorrect} / ${h.unattempted}</td>
                    <td>${h.accuracy}%</td>
                    <td>${formatTime(h.timeSec)}</td>
                    <td>${new Date(h.date).toLocaleDateString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}
    `;

    container.querySelectorAll('.apt-launch-mock').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mock-id');
        const dur = Math.max(1, Number(document.getElementById(`mock-dur-${id}`).value) || 20);
        const neg = Number(document.getElementById(`mock-neg-${id}`).value) || 0;
        startMock(container, id, { durationMin: dur, negativeMark: neg });
      });
    });
  }

  function startMock(container, mockId, customOpts) {
    stopTimer();
    const mocks = (MLForge.aptitude.data && MLForge.aptitude.data.mocks) || [];
    const bp = mocks.find(x => x.id === mockId) || mocks[0];
    if (!bp) return;

    const allQs = MLForge.aptitude.meta.getAllQuestions();
    const pool = allQs.filter(q => bp.modules.includes(q.moduleNumber));
    const selected = shuffle(pool).slice(0, Math.min(bp.questionCount, pool.length));
    const durationMin = (customOpts && customOpts.durationMin) || bp.defaultDurationMin;
    const negMark = (customOpts && customOpts.negativeMark !== undefined) ? customOpts.negativeMark : bp.defaultNegativeMark;

    state = {
      bp,
      questions: selected,
      currentIdx: 0,
      visited: { 0: true },
      answers: {},
      marked: {},
      timeSpent: {},
      lastTick: Date.now(),
      timeLeftSec: durationMin * 60,
      totalSec: durationMin * 60,
      negMark,
      submitted: false,
      reviewFilter: 'all'
    };

    renderRunner(container);
    timerId = setInterval(() => {
      state.timeLeftSec -= 1;
      const el = document.getElementById('apt-mock-timer');
      if (el) {
        el.textContent = formatTime(state.timeLeftSec);
        if (state.timeLeftSec <= 300) el.classList.add('warning');
      }
      if (state.timeLeftSec <= 0) {
        stopTimer();
        MLForge.ui.showToast('Time is up! Mock test submitted automatically.', 'info');
        finalizeMock(container);
      }
    }, 1000);
  }

  function recordCurrentTime() {
    if (!state || state.submitted) return;
    const now = Date.now();
    const delta = Math.max(0, Math.round((now - state.lastTick) / 1000));
    state.lastTick = now;
    state.timeSpent[state.currentIdx] = (state.timeSpent[state.currentIdx] || 0) + delta;
  }

  function getStatusClass(i) {
    const hasAns = state.answers[state.questions[i].id] !== undefined && String(state.answers[state.questions[i].id]).trim() !== '';
    const isMarked = Boolean(state.marked[i]);
    if (hasAns && isMarked) return 'answered-marked';
    if (isMarked) return 'marked';
    if (hasAns) return 'answered';
    if (state.visited[i]) return 'not-answered';
    return '';
  }

  function renderRunner(container) {
    if (state.submitted) {
      renderScorecard(container);
      return;
    }
    const meta = MLForge.aptitude.meta;
    const i = state.currentIdx;
    const q = state.questions[i];
    const userVal = state.answers[q.id];
    const visual = q.chartSpec ? MLForge.aptitude.diagrams.renderChart(q.chartSpec) : (q.diagramId ? MLForge.aptitude.diagrams.render(q.diagramId) : '');

    container.innerHTML = `
      <div class="apt-mock-topbar">
        <div>
          <div style="font-size:0.74rem;color:var(--text-muted);font-weight:700;text-transform:uppercase;">Live Mock Exam • Neg Mark: ${state.negMark === 0 ? 'None' : `−${state.negMark}`}</div>
          <h2 style="margin:0;font-size:1.18rem;font-weight:800;">${meta.escapeHtml(state.bp.title)}</h2>
        </div>
        <div style="display:flex;align-items:center;gap:0.7rem;flex-wrap:wrap;">
          <div class="apt-timer-pill ${state.timeLeftSec <= 300 ? 'warning' : ''}" id="apt-mock-timer">${formatTime(state.timeLeftSec)}</div>
          <button id="apt-mock-submit-btn" class="btn apt-btn-primary btn-sm">Submit Test</button>
        </div>
      </div>

      <div class="apt-mock-shell">
        <div class="apt-question-card" style="margin-bottom:0;">
          <div class="apt-q-meta">
            <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
              <span class="apt-badge">Question ${i + 1} of ${state.questions.length}</span>
              ${meta.difficultyBadge(q.difficulty)}
              <span class="apt-subtopic-pill">${meta.escapeHtml(q.topicName)}</span>
            </div>
            <span style="font-size:0.76rem;color:var(--text-muted);">Recommended: ${q.recommendedTimeSec || 45}s</span>
          </div>

          ${visual}
          <div class="apt-q-text">${meta.escapeHtml(q.question)}</div>

          ${q.type === 'numerical' ? `
            <input type="text" id="apt-mock-num-inp" class="form-input font-mono" style="max-width:240px;" placeholder="Type numerical answer" value="${meta.escapeHtml(userVal || '')}">
          ` : `
            <div class="apt-options-list">
              ${(q.options || []).map((opt, oi) => `
                <button class="apt-option-btn apt-mock-opt ${Number(userVal) === oi ? 'selected' : ''}" data-idx="${oi}">
                  <span class="apt-opt-letter">${String.fromCharCode(65 + oi)}</span>
                  <span>${meta.escapeHtml(opt)}</span>
                </button>
              `).join('')}
            </div>
          `}

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-top:1.35rem;padding-top:1rem;border-top:1px solid var(--border-subtle);">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button id="apt-mock-mark-btn" class="btn btn-secondary btn-sm">${state.marked[i] ? '★ Unmark Review' : '☆ Mark for Review'}</button>
              <button id="apt-mock-clear-btn" class="btn btn-ghost btn-sm">Clear Response</button>
            </div>
            <div style="display:flex;gap:0.5rem;">
              <button id="apt-mock-prev-btn" class="btn btn-secondary btn-sm" ${i === 0 ? 'disabled' : ''}>&larr; Previous</button>
              ${i < state.questions.length - 1
                ? `<button id="apt-mock-next-btn" class="btn apt-btn-primary btn-sm">Save &amp; Next &rarr;</button>`
                : `<button id="apt-mock-finish-btn" class="btn apt-btn-primary btn-sm">Finish &amp; Submit</button>`}
            </div>
          </div>
        </div>

        <aside class="apt-palette-card">
          <div style="font-size:0.85rem;font-weight:800;color:var(--text-main);">Question Palette</div>
          <div class="apt-palette-grid">
            ${state.questions.map((_, idx) => `<button class="apt-palette-btn ${getStatusClass(idx)} ${idx === i ? 'current' : ''}" data-go="${idx}">${idx + 1}</button>`).join('')}
          </div>
          <div class="apt-palette-legend">
            <div><span class="apt-legend-dot" style="background:#10b981;"></span>Answered</div>
            <div><span class="apt-legend-dot" style="background:#f43f5e;"></span>Skipped</div>
            <div><span class="apt-legend-dot" style="background:#0ea5e9;"></span>Review</div>
            <div><span class="apt-legend-dot" style="background:#8b5cf6;"></span>Ans + Review</div>
          </div>
          <button id="apt-mock-quit-btn" class="btn btn-ghost btn-sm" style="width:100%;margin-top:0.9rem;">Exit Without Saving</button>
        </aside>
      </div>
    `;

    // Bindings
    container.querySelectorAll('.apt-mock-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        state.answers[q.id] = Number(btn.getAttribute('data-idx'));
        renderRunner(container);
      });
    });

    const numInp = document.getElementById('apt-mock-num-inp');
    if (numInp) numInp.addEventListener('input', () => { state.answers[q.id] = numInp.value.trim(); });

    document.getElementById('apt-mock-mark-btn').addEventListener('click', () => {
      state.marked[i] = !state.marked[i];
      renderRunner(container);
    });
    document.getElementById('apt-mock-clear-btn').addEventListener('click', () => {
      delete state.answers[q.id];
      renderRunner(container);
    });
    document.getElementById('apt-mock-prev-btn').addEventListener('click', () => {
      if (i > 0) { recordCurrentTime(); state.currentIdx -= 1; state.visited[state.currentIdx] = true; renderRunner(container); }
    });
    const nextBtn = document.getElementById('apt-mock-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', () => { recordCurrentTime(); state.currentIdx += 1; state.visited[state.currentIdx] = true; renderRunner(container); });

    container.querySelectorAll('.apt-palette-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        recordCurrentTime();
        state.currentIdx = Number(btn.getAttribute('data-go'));
        state.visited[state.currentIdx] = true;
        renderRunner(container);
      });
    });

    const openConfirm = () => showConfirmModal(container);
    document.getElementById('apt-mock-submit-btn').addEventListener('click', openConfirm);
    const finBtn = document.getElementById('apt-mock-finish-btn');
    if (finBtn) finBtn.addEventListener('click', openConfirm);
    document.getElementById('apt-mock-quit-btn').addEventListener('click', () => { stopTimer(); window.location.hash = '#aptitude/mock-tests'; });

    if (MLForge.math) MLForge.math.render(container);
  }

  function showConfirmModal(container) {
    let ans = 0, mrk = 0;
    state.questions.forEach((q, idx) => {
      if (state.answers[q.id] !== undefined && String(state.answers[q.id]).trim() !== '') ans += 1;
      if (state.marked[idx]) mrk += 1;
    });
    const skip = state.questions.length - ans;

    const modal = document.createElement('div');
    modal.className = 'apt-modal-overlay';
    modal.innerHTML = `
      <div class="apt-modal-box">
        <h3 style="margin:0 0 0.65rem;font-size:1.25rem;font-weight:800;">Submit Mock Test?</h3>
        <p style="font-size:0.9rem;color:var(--text-secondary);margin:0 0 1rem;">Please review your status before submitting:</p>
        <div class="apt-stats-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:1.2rem;">
          <div class="apt-stat-card" style="padding:0.75rem;text-align:center;"><div class="apt-stat-val" style="color:#10b981;font-size:1.4rem;">${ans}</div><div class="apt-stat-label">Answered</div></div>
          <div class="apt-stat-card" style="padding:0.75rem;text-align:center;"><div class="apt-stat-val" style="color:#f43f5e;font-size:1.4rem;">${skip}</div><div class="apt-stat-label">Unattempted</div></div>
          <div class="apt-stat-card" style="padding:0.75rem;text-align:center;"><div class="apt-stat-val" style="color:#0ea5e9;font-size:1.4rem;">${mrk}</div><div class="apt-stat-label">Marked</div></div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button id="apt-m-cancel" class="btn btn-secondary btn-sm">Keep Working</button>
          <button id="apt-m-confirm" class="btn apt-btn-primary btn-sm">Yes, Submit Now</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('#apt-m-cancel').addEventListener('click', () => modal.remove());
    modal.querySelector('#apt-m-confirm').addEventListener('click', () => {
      modal.remove();
      finalizeMock(container);
    });
  }

  function finalizeMock(container) {
    recordCurrentTime();
    stopTimer();
    state.submitted = true;
    const store = MLForge.aptitude.storage;

    let correct = 0, incorrect = 0, unattempted = 0;
    const topicMap = {};
    state.questions.forEach((q, idx) => {
      const val = state.answers[q.id];
      const hasAns = val !== undefined && String(val).trim() !== '';
      const tName = q.topicName || 'General';
      if (!topicMap[tName]) topicMap[tName] = { total: 0, correct: 0, timeSec: 0 };
      topicMap[tName].total += 1;
      topicMap[tName].timeSec += state.timeSpent[idx] || 0;

      if (!hasAns) {
        unattempted += 1;
      } else if (MLForge.aptitude.practice.isCorrect(q, val)) {
        correct += 1;
        topicMap[tName].correct += 1;
        store.recordQuestionResult(q, true, state.timeSpent[idx] || 0);
      } else {
        incorrect += 1;
        store.recordQuestionResult(q, false, state.timeSpent[idx] || 0);
      }
    });

    const maxScore = state.questions.length;
    const rawScore = Number((correct - incorrect * state.negMark).toFixed(2));
    const attempted = correct + incorrect;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    const timeSec = state.totalSec - Math.max(0, state.timeLeftSec);

    state.summary = { correct, incorrect, unattempted, score: rawScore, maxScore, accuracy, timeSec, topicMap };
    store.saveMockResult({
      mockId: state.bp.id,
      title: state.bp.title,
      correct, incorrect, unattempted,
      score: rawScore, maxScore, accuracy, timeSec, negMark: state.negMark
    });
    renderScorecard(container);
    MLForge.ui.showToast(`Mock submitted! Score: ${rawScore}/${maxScore} (${accuracy}% accuracy)`, 'success');
  }

  function renderScorecard(container) {
    const meta = MLForge.aptitude.meta;
    const s = state.summary;
    const filter = state.reviewFilter || 'all';

    const items = state.questions.map((q, idx) => {
      const val = state.answers[q.id];
      const hasAns = val !== undefined && String(val).trim() !== '';
      const ok = hasAns && MLForge.aptitude.practice.isCorrect(q, val);
      const status = !hasAns ? 'unattempted' : ok ? 'correct' : 'incorrect';
      return { q, idx, val, ok, status, time: state.timeSpent[idx] || 0 };
    });
    const visible = items.filter(it => filter === 'all' || it.status === filter);
    const wrongOnly = items.filter(it => it.status === 'incorrect').map(it => it.q);

    container.innerHTML = `
      <div class="apt-section-block" style="border-color:var(--color-apt-primary);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
          <div>
            <span class="apt-badge">Mock Test Scorecard</span>
            <h1 style="margin:0.4rem 0 0;font-size:1.75rem;font-weight:800;">${meta.escapeHtml(state.bp.title)}</h1>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${wrongOnly.length ? `<button id="apt-sc-retry-btn" class="btn apt-btn-primary btn-sm">Retry ${wrongOnly.length} Incorrect</button>` : ''}
            <a href="#aptitude/mock-tests" class="btn btn-secondary btn-sm">All Mock Tests</a>
            <a href="#aptitude/progress" class="btn btn-ghost btn-sm">View Analytics &rarr;</a>
          </div>
        </div>

        <div class="apt-stats-grid">
          <div class="apt-stat-card"><div class="apt-stat-val" style="color:var(--color-apt-accent);">${s.score}/${s.maxScore}</div><div class="apt-stat-label">Final Score (Neg: −${state.negMark})</div></div>
          <div class="apt-stat-card"><div class="apt-stat-val" style="color:#10b981;">${s.accuracy}%</div><div class="apt-stat-label">Accuracy (Attempted)</div></div>
          <div class="apt-stat-card"><div class="apt-stat-val" style="color:#0ea5e9;">${formatTime(s.timeSec)}</div><div class="apt-stat-label">Time Taken</div></div>
          <div class="apt-stat-card"><div class="apt-stat-val" style="color:#f43f5e;">${s.correct} / ${s.incorrect} / ${s.unattempted}</div><div class="apt-stat-label">Right / Wrong / Skip</div></div>
        </div>

        <h3 style="font-size:1rem;margin:0.5rem 0 0.6rem;">Topic-Wise Breakdown</h3>
        <div class="apt-table-wrap">
          <table class="apt-table">
            <thead><tr><th>Topic</th><th>Correct / Total</th><th>Accuracy</th><th>Time Spent</th></tr></thead>
            <tbody>
              ${Object.keys(s.topicMap).map(tn => {
                const t = s.topicMap[tn];
                const acc = Math.round((t.correct / t.total) * 100);
                return `<tr><td style="color:var(--text-main);font-weight:600;">${meta.escapeHtml(tn)}</td><td>${t.correct} / ${t.total}</td><td>${acc}%</td><td>${formatTime(t.timeSec)}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="apt-filter-tabs" id="apt-sc-filters">
        <button class="apt-filter-btn ${filter === 'all' ? 'active' : ''}" data-f="all">All (${items.length})</button>
        <button class="apt-filter-btn ${filter === 'correct' ? 'active' : ''}" data-f="correct">Correct (${s.correct})</button>
        <button class="apt-filter-btn ${filter === 'incorrect' ? 'active' : ''}" data-f="incorrect">Incorrect (${s.incorrect})</button>
        <button class="apt-filter-btn ${filter === 'unattempted' ? 'active' : ''}" data-f="unattempted">Unattempted (${s.unattempted})</button>
      </div>

      ${visible.map(it => {
        const badgeCls = it.status === 'correct' ? 'apt-badge-beginner' : it.status === 'incorrect' ? 'apt-badge-advanced' : 'apt-badge';
        const userText = it.status === 'unattempted' ? 'Skipped' : (it.q.type === 'numerical' ? it.val : String.fromCharCode(65 + Number(it.val)));
        const ansText = it.q.type === 'numerical' ? it.q.correctAnswer : `${String.fromCharCode(65 + it.q.correctAnswer)}: ${it.q.options[it.q.correctAnswer]}`;
        return `
          <div class="apt-question-card">
            <div class="apt-q-meta">
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
                <span class="apt-badge">Q${it.idx + 1}</span>
                <span class="${badgeCls}">${it.status.toUpperCase()}</span>
                <span class="apt-subtopic-pill">${meta.escapeHtml(it.q.topicName)}</span>
                <span class="apt-subtopic-pill">⏱ ${it.time}s / ${it.q.recommendedTimeSec || 45}s</span>
              </div>
            </div>
            ${it.q.chartSpec ? MLForge.aptitude.diagrams.renderChart(it.q.chartSpec) : ''}
            <div class="apt-q-text">${meta.escapeHtml(it.q.question)}</div>
            <div style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:0.5rem;">
              Your Answer: <strong style="color:var(--text-main);">${meta.escapeHtml(userText)}</strong> &nbsp;|&nbsp; Correct: <strong style="color:#10b981;">${meta.escapeHtml(ansText)}</strong>
            </div>
            <div class="apt-explanation-box"><strong>Solution:</strong> ${meta.escapeHtml(it.q.explanation)}</div>
          </div>
        `;
      }).join('')}
    `;

    container.querySelectorAll('#apt-sc-filters .apt-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.reviewFilter = btn.getAttribute('data-f');
        renderScorecard(container);
      });
    });

    const rb = document.getElementById('apt-sc-retry-btn');
    if (rb) rb.addEventListener('click', () => {
      MLForge.aptitude.practice.startSession(container, wrongOnly, { title: `Retry Wrong: ${state.bp.title}`, instant: true, timed: false });
    });

    if (MLForge.math) MLForge.math.render(container);
  }

  return { renderHub, startMock, stopTimer };
})();
