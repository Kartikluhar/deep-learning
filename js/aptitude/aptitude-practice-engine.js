/**
 * MLForge Aptitude — Practice & Quiz Engine
 * Supports Topic-wise, Module-wise, Mixed, Difficulty-tiered, Retry-Incorrect, and Bookmarked quizzes.
 * Handles both 4-option MCQ and Numerical answer questions with tolerance checking,
 * optional timer, instant feedback toggle, score/accuracy/time summary, review, and Retry Incorrect.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.practice = (function () {
  let state = {
    active: false,
    questions: [],
    answers: {},      // { qid: value }
    checked: {},      // { qid: true }
    qStartTime: 0,
    qTimes: {},       // { qid: seconds }
    startTime: 0,
    timerId: null,
    timeLeftSec: 0,
    timed: false,
    instant: true,
    submitted: false,
    title: 'Aptitude Practice'
  };

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function isCorrect(q, userVal) {
    if (userVal === undefined || userVal === null || String(userVal).trim() === '') return false;
    if (q.type === 'numerical') {
      const num = parseFloat(String(userVal).replace(/[,₹%\s]/g, ''));
      if (!Number.isFinite(num)) return false;
      const tol = Number.isFinite(q.tolerance) ? q.tolerance : 0.01;
      return Math.abs(num - Number(q.correctAnswer)) <= tol;
    }
    return Number(userVal) === Number(q.correctAnswer);
  }

  function renderSetup(container, preset) {
    stopTimer();
    const meta = MLForge.aptitude.meta;
    const allQs = meta.getAllQuestions();
    const incorrectIds = MLForge.aptitude.storage.getIncorrectQuestions();
    const bkmkIds = MLForge.aptitude.storage.getBookmarkedQuestions();
    const allLessons = meta.getAllLessons();

    const preMod = (preset && preset.module) || 'all';
    const preTopic = (preset && preset.topicId) || 'all';
    const preDiff = (preset && preset.difficulty) || 'all';

    container.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <div class="apt-hero-badge">MCQ + Numerical • Instant Feedback or Timed</div>
        <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.4rem;">Practice &amp; Quiz Arena</h1>
        <p style="color:var(--text-secondary);max-width:780px;margin:0;">
          Choose a topic, module, difficulty level, or mixed test across <strong>${allQs.length} verified questions</strong>. Retry your past incorrect questions anytime to turn weak areas into strengths!
        </p>
      </div>

      <div class="apt-grid-2" style="margin-bottom:1.5rem;">
        <div class="apt-card">
          <div>
            <h3 style="margin:0 0 1rem 0;font-size:1.1rem;font-weight:700;">Configure Your Practice Session</h3>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label" for="apt-pq-mod">Module</label>
                <select id="apt-pq-mod" class="form-select">
                  <option value="all" ${preMod === 'all' ? 'selected' : ''}>All Modules (Mixed Test)</option>
                  ${meta.MODULES.map(m => `<option value="${m.number}" ${String(preMod) === String(m.number) ? 'selected' : ''}>M${m.number}: ${m.shortTitle}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="apt-pq-diff">Difficulty</label>
                <select id="apt-pq-diff" class="form-select">
                  <option value="all" ${preDiff === 'all' ? 'selected' : ''}>All Levels</option>
                  <option value="Beginner" ${preDiff === 'Beginner' ? 'selected' : ''}>Beginner</option>
                  <option value="Intermediate" ${preDiff === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                  <option value="Advanced" ${preDiff === 'Advanced' ? 'selected' : ''}>Advanced</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="apt-pq-topic">Topic</label>
              <select id="apt-pq-topic" class="form-select">
                <option value="all" ${preTopic === 'all' ? 'selected' : ''}>All Topics in Selected Module</option>
                ${allLessons.map(l => `<option value="${l.id}" data-mod="${l.moduleNumber}" ${preTopic === l.id ? 'selected' : ''}>M${l.moduleNumber}.${l.lessonNumber} ${meta.escapeHtml(l.title)}</option>`).join('')}
              </select>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label" for="apt-pq-count">Questions</label>
                <select id="apt-pq-count" class="form-select">
                  <option value="5">5 Questions</option>
                  <option value="10" selected>10 Questions</option>
                  <option value="15">15 Questions</option>
                  <option value="20">20 Questions</option>
                  <option value="999">All Matching</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="apt-pq-type">Question Type</label>
                <select id="apt-pq-type" class="form-select">
                  <option value="all">MCQ + Numerical</option>
                  <option value="mcq">MCQ Only</option>
                  <option value="numerical">Numerical Only</option>
                </select>
              </div>
            </div>
            <div style="display:flex;gap:1.25rem;flex-wrap:wrap;margin:0.5rem 0 1.1rem;">
              <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.86rem;cursor:pointer;color:var(--text-main);">
                <input type="checkbox" id="apt-pq-instant" checked style="accent-color:var(--color-apt-primary);"> Instant Answer Checking
              </label>
              <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.86rem;cursor:pointer;color:var(--text-main);">
                <input type="checkbox" id="apt-pq-timed" style="accent-color:var(--color-apt-primary);"> Timed Test (60s/question)
              </label>
            </div>
            <button id="apt-pq-start-btn" class="btn apt-btn-primary" style="width:100%;">Start Practice Session &rarr;</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:1rem;">
          <div class="apt-card">
            <div>
              <span class="apt-badge-advanced">Targeted Revision</span>
              <h3 style="margin:0.5rem 0 0.35rem;font-size:1.08rem;">Retry Incorrect Questions (${incorrectIds.length})</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Every question you answer wrong is saved here automatically until you solve it correctly!</p>
            </div>
            <button id="apt-pq-retry-btn" class="btn btn-secondary btn-sm" ${incorrectIds.length === 0 ? 'disabled' : ''}>Retry Incorrect Queue &rarr;</button>
          </div>

          <div class="apt-card">
            <div>
              <span class="apt-badge-sky">Saved</span>
              <h3 style="margin:0.5rem 0 0.35rem;font-size:1.08rem;">Bookmarked Questions (${bkmkIds.length})</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">Practice the tricky questions you pinned while studying lessons or mocks.</p>
            </div>
            <button id="apt-pq-bkmk-btn" class="btn btn-secondary btn-sm" ${bkmkIds.length === 0 ? 'disabled' : ''}>Practice Bookmarked &rarr;</button>
          </div>

          <div class="apt-card">
            <div>
              <span class="apt-badge">Quick Start</span>
              <h3 style="margin:0.5rem 0 0.35rem;font-size:1.08rem;">Daily Mixed 10-Question Drill</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin:0;">A balanced timed warmup across Quant, Reasoning, Verbal, and DI.</p>
            </div>
            <button id="apt-pq-daily-btn" class="btn btn-secondary btn-sm">Launch Daily Timed 10 &rarr;</button>
          </div>
        </div>
      </div>
    `;

    const modSel = document.getElementById('apt-pq-mod');
    const topicSel = document.getElementById('apt-pq-topic');
    modSel.addEventListener('change', () => {
      const m = modSel.value;
      Array.from(topicSel.options).forEach(opt => {
        if (opt.value === 'all') return;
        opt.hidden = m !== 'all' && opt.getAttribute('data-mod') !== m;
      });
      if (topicSel.selectedOptions[0] && topicSel.selectedOptions[0].hidden) topicSel.value = 'all';
    });

    document.getElementById('apt-pq-start-btn').addEventListener('click', () => {
      const m = modSel.value;
      const t = topicSel.value;
      const d = document.getElementById('apt-pq-diff').value;
      const ty = document.getElementById('apt-pq-type').value;
      const cnt = Number(document.getElementById('apt-pq-count').value);
      const instant = document.getElementById('apt-pq-instant').checked;
      const timed = document.getElementById('apt-pq-timed').checked;

      let pool = allQs.filter(q => {
        if (m !== 'all' && String(q.moduleNumber) !== String(m)) return false;
        if (t !== 'all' && q.topicId !== t) return false;
        if (d !== 'all' && q.difficulty !== d) return false;
        if (ty !== 'all' && q.type !== ty) return false;
        return true;
      });
      if (!pool.length) {
        MLForge.ui.showToast('No questions match those exact filters. Try broadening Difficulty or Type.', 'error');
        return;
      }
      pool = shuffle(pool).slice(0, cnt);
      const title = t !== 'all' ? (meta.getLessonById(t)?.title || 'Topic Practice') : (m !== 'all' ? `Module ${m} Quiz` : 'Mixed Aptitude Test');
      startSession(container, pool, { title, instant, timed, timeLimitSec: pool.length * 60 });
    });

    document.getElementById('apt-pq-retry-btn').addEventListener('click', () => {
      const qs = incorrectIds.map(id => meta.getQuestionById(id)).filter(Boolean);
      if (qs.length) startSession(container, shuffle(qs), { title: 'Retry Incorrect Questions', instant: true, timed: false });
    });

    document.getElementById('apt-pq-bkmk-btn').addEventListener('click', () => {
      const qs = bkmkIds.map(id => meta.getQuestionById(id)).filter(Boolean);
      if (qs.length) startSession(container, shuffle(qs), { title: 'Bookmarked Questions', instant: true, timed: false });
    });

    document.getElementById('apt-pq-daily-btn').addEventListener('click', () => {
      startSession(container, shuffle(allQs).slice(0, 10), { title: 'Daily Mixed Timed Drill', instant: false, timed: true, timeLimitSec: 600 });
    });

    // If caller passed autoStart directly
    if (preset && preset.autoStart && preTopic !== 'all') {
      const qs = allQs.filter(q => q.topicId === preTopic);
      if (qs.length) startSession(container, qs, { title: meta.getLessonById(preTopic)?.title || 'Topic Practice', instant: true, timed: false });
    }
  }

  function startSession(container, questions, opts) {
    stopTimer();
    state = {
      active: true,
      questions,
      answers: {},
      checked: {},
      qTimes: {},
      qStartTime: Date.now(),
      startTime: Date.now(),
      timerId: null,
      timeLeftSec: opts.timeLimitSec || questions.length * 60,
      timed: Boolean(opts.timed),
      instant: opts.instant !== false,
      submitted: false,
      title: opts.title || 'Practice Quiz'
    };

    renderSession(container);

    if (state.timed) {
      state.timerId = setInterval(() => {
        state.timeLeftSec -= 1;
        const tEl = document.getElementById('apt-pq-timer');
        if (tEl) {
          tEl.textContent = formatTime(Math.max(0, state.timeLeftSec));
          if (state.timeLeftSec <= 60) tEl.classList.add('warning');
        }
        if (state.timeLeftSec <= 0) {
          stopTimer();
          submitSession(container);
        }
      }, 1000);
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderSession(container) {
    const meta = MLForge.aptitude.meta;
    const store = MLForge.aptitude.storage;

    const correctCount = state.submitted ? state.questions.filter(q => isCorrect(q, state.answers[q.id])).length : 0;
    const total = state.questions.length;
    const acc = total ? Math.round((correctCount / total) * 100) : 0;
    const elapsed = Math.round((Date.now() - state.startTime) / 1000);
    const wrongQs = state.submitted ? state.questions.filter(q => !isCorrect(q, state.answers[q.id])) : [];

    container.innerHTML = `
      <div class="apt-mock-topbar">
        <div>
          <div style="font-size:0.74rem;color:var(--text-muted);text-transform:uppercase;font-weight:700;">Practice Session</div>
          <h2 style="margin:0;font-size:1.25rem;font-weight:800;">${meta.escapeHtml(state.title)} (${total} Qs)</h2>
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
          ${state.timed && !state.submitted ? `<div class="apt-timer-pill ${state.timeLeftSec <= 60 ? 'warning' : ''}" id="apt-pq-timer">${formatTime(state.timeLeftSec)}</div>` : ''}
          <button id="apt-pq-back-btn" class="btn btn-secondary btn-sm">&larr; New Quiz</button>
          ${!state.submitted ? `<button id="apt-pq-submit-btn" class="btn apt-btn-primary btn-sm">Submit &amp; Score</button>` : ''}
        </div>
      </div>

      ${state.submitted ? `
        <div class="apt-section-block" style="border-color:var(--color-apt-primary);">
          <h2 style="margin-bottom:0.75rem;">Session Results</h2>
          <div class="apt-stats-grid" style="margin-bottom:1rem;">
            <div class="apt-stat-card"><div class="apt-stat-val" style="color:#10b981;">${correctCount}/${total}</div><div class="apt-stat-label">Score</div></div>
            <div class="apt-stat-card"><div class="apt-stat-val" style="color:var(--color-apt-accent);">${acc}%</div><div class="apt-stat-label">Accuracy</div></div>
            <div class="apt-stat-card"><div class="apt-stat-val" style="color:#0ea5e9;">${formatTime(elapsed)}</div><div class="apt-stat-label">Time Taken</div></div>
            <div class="apt-stat-card"><div class="apt-stat-val" style="color:#f43f5e;">${wrongQs.length}</div><div class="apt-stat-label">To Review</div></div>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            ${wrongQs.length ? `<button id="apt-pq-retry-wrong-btn" class="btn apt-btn-primary btn-sm">Retry ${wrongQs.length} Incorrect Questions</button>` : '<span class="apt-badge-beginner">Perfect Score!</span>'}
            <button id="apt-pq-another-btn" class="btn btn-secondary btn-sm">Start Another Quiz</button>
          </div>
        </div>
      ` : ''}

      <div id="apt-pq-list">
        ${state.questions.map((q, idx) => renderQuestionCard(q, idx, meta, store)).join('')}
      </div>

      ${!state.submitted ? `
        <div style="text-align:center;margin:1.5rem 0;">
          <button id="apt-pq-submit-bottom" class="btn apt-btn-primary">Submit Practice Session (${total} Qs)</button>
        </div>
      ` : ''}
    `;

    // Events
    document.getElementById('apt-pq-back-btn').addEventListener('click', () => renderSetup(container));
    const subBtn = document.getElementById('apt-pq-submit-btn');
    const subBot = document.getElementById('apt-pq-submit-bottom');
    if (subBtn) subBtn.addEventListener('click', () => submitSession(container));
    if (subBot) subBot.addEventListener('click', () => submitSession(container));

    const rwBtn = document.getElementById('apt-pq-retry-wrong-btn');
    if (rwBtn) rwBtn.addEventListener('click', () => startSession(container, wrongQs, { title: 'Retry Incorrect', instant: true, timed: false }));
    const anBtn = document.getElementById('apt-pq-another-btn');
    if (anBtn) anBtn.addEventListener('click', () => renderSetup(container));

    container.querySelectorAll('.apt-pq-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.submitted) return;
        const qid = btn.getAttribute('data-qid');
        const val = Number(btn.getAttribute('data-idx'));
        if (state.instant && state.checked[qid]) return;
        state.answers[qid] = val;
        if (state.instant) {
          state.checked[qid] = true;
          const q = state.questions.find(x => x.id === qid);
          store.recordQuestionResult(q, isCorrect(q, val), Math.round((Date.now() - state.qStartTime) / 1000));
        }
        renderSession(container);
      });
    });

    container.querySelectorAll('.apt-pq-num-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-qid');
        const inp = document.getElementById(`apt-num-${qid}`);
        if (!inp) return;
        state.answers[qid] = inp.value.trim();
        if (state.instant && !state.checked[qid]) {
          state.checked[qid] = true;
          const q = state.questions.find(x => x.id === qid);
          store.recordQuestionResult(q, isCorrect(q, state.answers[qid]), Math.round((Date.now() - state.qStartTime) / 1000));
        }
        renderSession(container);
      });
    });

    container.querySelectorAll('.apt-pq-num-inp').forEach(inp => {
      inp.addEventListener('input', () => {
        state.answers[inp.getAttribute('data-qid')] = inp.value.trim();
      });
    });

    container.querySelectorAll('.apt-pq-bkmk').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-qid');
        const title = btn.getAttribute('data-title');
        const added = store.toggleQuestionBookmark(qid, title);
        btn.textContent = added ? '★ Saved' : '☆ Save';
        MLForge.ui.showToast(added ? 'Question bookmarked!' : 'Bookmark removed.', 'info');
      });
    });

    if (MLForge.math) MLForge.math.render(container);
  }

  function renderQuestionCard(q, idx, meta, store) {
    const userVal = state.answers[q.id];
    const showResult = state.submitted || (state.instant && state.checked[q.id]);
    const ok = showResult ? isCorrect(q, userVal) : false;
    const isBkmk = store.isQuestionBookmarked(q.id);
    const visual = q.chartSpec ? MLForge.aptitude.diagrams.renderChart(q.chartSpec) : (q.diagramId ? MLForge.aptitude.diagrams.render(q.diagramId) : '');

    return `
      <div class="apt-question-card">
        <div class="apt-q-meta">
          <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
            <span class="apt-badge">Q${idx + 1}</span>
            ${meta.difficultyBadge(q.difficulty)}
            ${meta.originBadge(q.origin)}
            <span class="apt-subtopic-pill">${meta.escapeHtml(q.topicName || '')}</span>
            <span class="apt-subtopic-pill">⏱ ${q.recommendedTimeSec || 45}s</span>
          </div>
          <button class="btn btn-sm btn-ghost apt-pq-bkmk" data-qid="${q.id}" data-title="${meta.escapeHtml(q.question.slice(0, 60))}">${isBkmk ? '★ Saved' : '☆ Save'}</button>
        </div>

        ${visual}
        <div class="apt-q-text">${meta.escapeHtml(q.question)}</div>

        ${q.type === 'numerical' ? `
          <div style="display:flex;gap:0.6rem;align-items:center;flex-wrap:wrap;">
            <input type="text" id="apt-num-${q.id}" data-qid="${q.id}" class="form-input font-mono apt-pq-num-inp" style="max-width:220px;" placeholder="Enter numeric answer" value="${meta.escapeHtml(userVal || '')}" ${showResult ? 'disabled' : ''}>
            ${!showResult ? `<button class="btn btn-sm btn-secondary apt-pq-num-btn" data-qid="${q.id}">${state.instant ? 'Check Answer' : 'Save Value'}</button>` : ''}
            ${showResult ? `<span class="${ok ? 'apt-badge-beginner' : 'apt-badge-advanced'}">${ok ? '✓ Correct' : `✗ Answer: ${q.correctAnswer}`}</span>` : ''}
          </div>
        ` : `
          <div class="apt-options-list">
            ${(q.options || []).map((opt, oi) => {
              let cls = 'apt-option-btn apt-pq-opt';
              if (showResult) {
                if (oi === q.correctAnswer) cls += ' correct';
                else if (oi === userVal && userVal !== q.correctAnswer) cls += ' incorrect';
              } else if (oi === userVal) {
                cls += ' selected';
              }
              return `
                <button class="${cls}" data-qid="${q.id}" data-idx="${oi}" ${showResult ? 'disabled' : ''}>
                  <span class="apt-opt-letter">${String.fromCharCode(65 + oi)}</span>
                  <span>${meta.escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `}

        ${showResult ? `
          <div class="apt-explanation-box" style="border-left-color:${ok ? '#10b981' : '#f43f5e'};">
            <strong style="color:${ok ? '#10b981' : '#f43f5e'};">${ok ? '✓ Correct!' : '✗ Not quite.'}</strong>
            ${q.type === 'numerical' ? ` Correct answer: <strong>${q.correctAnswer}</strong>.` : ` Correct option: <strong>${String.fromCharCode(65 + q.correctAnswer)}</strong>.`}
            <div style="margin-top:0.35rem;"><strong>Explanation:</strong> ${meta.escapeHtml(q.explanation)}</div>
            <div style="margin-top:0.3rem;font-size:0.75rem;color:var(--text-muted);">${meta.escapeHtml(q.sourceNote || '')}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function submitSession(container) {
    if (state.submitted) return;
    stopTimer();
    const store = MLForge.aptitude.storage;
    state.submitted = true;
    let correct = 0;
    const avgQTime = Math.round((Date.now() - state.startTime) / 1000 / Math.max(1, state.questions.length));
    state.questions.forEach(q => {
      const ok = isCorrect(q, state.answers[q.id]);
      if (ok) correct += 1;
      if (!state.checked[q.id]) {
        store.recordQuestionResult(q, ok, avgQTime);
      }
    });
    const total = state.questions.length;
    const acc = total ? Math.round((correct / total) * 100) : 0;
    store.saveQuizResult({
      title: state.title,
      score: correct,
      total,
      accuracy: acc,
      timeSec: Math.round((Date.now() - state.startTime) / 1000),
      mode: state.timed ? 'Timed' : 'Practice'
    });
    renderSession(container);
    MLForge.ui.showToast(`Quiz submitted! Score: ${correct}/${total} (${acc}%)`, 'success');
  }

  return { renderSetup, startSession, isCorrect };
})();
