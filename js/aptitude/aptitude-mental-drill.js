/**
 * MLForge Aptitude — Interactive Mental Math Speed Drill (Module 7)
 * Live 60-second timed arithmetic practice covering +, −, ×, ÷, Squares, Cubes, and % ↔ Fraction.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.drill = (function () {
  let timer = null;
  let score = 0;
  let streak = 0;
  let timeLeft = 60;
  let current = null;
  let mode = 'mixed';
  let running = false;

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    running = false;
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function makeProblem(selectedMode) {
    const pick = selectedMode === 'mixed'
      ? ['add', 'mul', 'div', 'square', 'cube', 'pct'][rand(0, 5)]
      : selectedMode;

    if (pick === 'add') {
      const a = rand(120, 899), b = rand(15, 299);
      return Math.random() > 0.5
        ? { text: `${a} + ${b}`, ans: a + b, tip: 'Add hundreds, then tens, then units.' }
        : { text: `1000 − ${a}`, ans: 1000 - a, tip: 'All from 9, last from 10!' };
    }
    if (pick === 'mul') {
      const r = rand(1, 3);
      if (r === 1) { const n = rand(12, 89); return { text: `${n} × 11`, ans: n * 11, tip: 'Put digit sum in the middle (carry if ≥10).' }; }
      if (r === 2) { const n = rand(4, 24) * 4; return { text: `${n} × 25`, ans: n * 25, tip: 'Divide by 4, then ×100.' }; }
      const a = rand(91, 99), b = rand(91, 99);
      return { text: `${a} × ${b}`, ans: a * b, tip: 'Base-100: (100−d₁−d₂) | (d₁×d₂).' };
    }
    if (pick === 'div') {
      const n = rand(12, 95) * 5;
      return { text: `${n} ÷ 5`, ans: n / 5, tip: 'Double it, then divide by 10!' };
    }
    if (pick === 'square') {
      if (Math.random() > 0.4) { const t = rand(1, 9); const n = t * 10 + 5; return { text: `${n}²`, ans: n * n, tip: `${t}×${t + 1}, then attach 25.` }; }
      const n = rand(11, 25); return { text: `${n}²`, ans: n * n, tip: 'Know squares 1–25 by heart!' };
    }
    if (pick === 'cube') {
      const n = rand(2, 12); return { text: `${n}³`, ans: n * n * n, tip: 'Memorize cubes 1–12.' };
    }
    const pairs = [[10, 40], [25, 80], [20, 150], [50, 74], [12.5, 64], [15, 200], [25, 160], [5, 180]];
    const [p, v] = pairs[rand(0, pairs.length - 1)];
    return { text: `${p}% of ${v}`, ans: (p * v) / 100, tip: 'Try swapping x% of y = y% of x!' };
  }

  function render(container) {
    stop();
    const best = MLForge.aptitude.storage.getDrillBest();
    container.innerHTML = `
      <div style="margin-bottom:1.5rem;">
        <div class="apt-hero-badge">Module 7 Interactive Tool • 60-Second Sprint</div>
        <h1 style="font-size:2rem;font-weight:800;margin-bottom:0.4rem;">Mental Math Speed Drill</h1>
        <p style="color:var(--text-secondary);max-width:740px;margin:0;">
          Practice fast addition, subtraction, multiplication, division, squares, cubes, and percentage shortcuts with instant hints. Personal Best: <strong style="color:var(--color-apt-accent);" id="apt-drill-best">${best}</strong>
        </p>
      </div>

      <div class="apt-section-block">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
          <div class="apt-filter-tabs" style="margin-bottom:0;" id="apt-drill-modes">
            ${[['mixed','Mixed'],['add','+ / −'],['mul','× Tricks'],['div','÷ 5'],['square','Squares'],['cube','Cubes'],['pct','% Tricks']]
              .map(([k, lbl]) => `<button class="apt-filter-btn ${mode === k ? 'active' : ''}" data-m="${k}">${lbl}</button>`).join('')}
          </div>
          <div style="display:flex;gap:0.65rem;align-items:center;">
            <span class="apt-badge-beginner" id="apt-drill-score">Score: 0</span>
            <span class="apt-badge-sky" id="apt-drill-streak">Streak: 0</span>
            <span class="apt-timer-pill" id="apt-drill-timer">60s</span>
          </div>
        </div>

        <div class="apt-drill-display" id="apt-drill-stage">
          <div class="apt-drill-problem">Ready?</div>
          <button id="apt-drill-start-btn" class="btn apt-btn-primary">Start 60-Second Drill &rarr;</button>
        </div>

        <div id="apt-drill-feedback" style="min-height:24px;font-size:0.88rem;text-align:center;color:var(--text-secondary);"></div>
      </div>
    `;

    container.querySelectorAll('#apt-drill-modes .apt-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-m');
        container.querySelectorAll('#apt-drill-modes .apt-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (running) showNext();
      });
    });

    document.getElementById('apt-drill-start-btn').addEventListener('click', start);

    function showNext() {
      current = makeProblem(mode);
      const stage = document.getElementById('apt-drill-stage');
      if (!stage) return;
      stage.innerHTML = `
        <div class="apt-drill-problem">${current.text} = ?</div>
        <div style="display:flex;gap:0.6rem;justify-content:center;flex-wrap:wrap;">
          <input type="number" step="any" id="apt-drill-inp" class="form-input font-mono" style="max-width:190px;text-align:center;font-size:1.15rem;" placeholder="Answer" autofocus>
          <button id="apt-drill-submit" class="btn apt-btn-primary">Check</button>
          <button id="apt-drill-skip" class="btn btn-secondary">Skip</button>
        </div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.75rem;">Tip: ${current.tip}</div>
      `;
      const inp = document.getElementById('apt-drill-inp');
      setTimeout(() => inp && inp.focus(), 20);
      const check = () => {
        if (!running) return;
        const val = parseFloat(inp.value);
        const fb = document.getElementById('apt-drill-feedback');
        if (Number.isFinite(val) && Math.abs(val - current.ans) < 0.01) {
          score += 1;
          streak += 1;
          if (fb) fb.innerHTML = `<span style="color:#10b981;font-weight:700;">✓ Correct! (${current.text} = ${current.ans})</span>`;
        } else {
          streak = 0;
          if (fb) fb.innerHTML = `<span style="color:#f43f5e;font-weight:700;">✗ ${current.text} = ${current.ans}.</span>`;
        }
        document.getElementById('apt-drill-score').textContent = `Score: ${score}`;
        document.getElementById('apt-drill-streak').textContent = `Streak: ${streak}`;
        showNext();
      };
      document.getElementById('apt-drill-submit').addEventListener('click', check);
      document.getElementById('apt-drill-skip').addEventListener('click', () => { streak = 0; document.getElementById('apt-drill-streak').textContent = 'Streak: 0'; showNext(); });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    }

    function start() {
      stop();
      score = 0;
      streak = 0;
      timeLeft = 60;
      running = true;
      document.getElementById('apt-drill-score').textContent = 'Score: 0';
      document.getElementById('apt-drill-streak').textContent = 'Streak: 0';
      document.getElementById('apt-drill-timer').textContent = '60s';
      document.getElementById('apt-drill-timer').classList.remove('warning');
      showNext();
      timer = setInterval(() => {
        timeLeft -= 1;
        const tEl = document.getElementById('apt-drill-timer');
        if (tEl) {
          tEl.textContent = `${timeLeft}s`;
          if (timeLeft <= 10) tEl.classList.add('warning');
        }
        if (timeLeft <= 0) {
          stop();
          MLForge.aptitude.storage.setDrillBest(score);
          const bestEl = document.getElementById('apt-drill-best');
          if (bestEl) bestEl.textContent = MLForge.aptitude.storage.getDrillBest();
          const stage = document.getElementById('apt-drill-stage');
          if (stage) {
            stage.innerHTML = `
              <div class="apt-drill-problem" style="color:var(--color-apt-accent);">Time's Up! Score: ${score}</div>
              <button id="apt-drill-again" class="btn apt-btn-primary">Play Again &rarr;</button>
            `;
            document.getElementById('apt-drill-again').addEventListener('click', start);
          }
          MLForge.ui.showToast(`Drill complete! You solved ${score} correctly.`, 'success');
        }
      }, 1000);
    }
  }

  return { render, stop };
})();
