/**
 * MLForge Interactive Machine Learning & Deep Learning Browser Labs
 * Pure client-side JS + SVG/Canvas interactive mathematical & algorithmic demonstrators.
 * Does not pretend to execute Python in-browser.
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};

MLForge.ml.labs = (function () {
  let gdTimer = null;

  function renderLabsPage(activeTab = 'gradient-descent') {
    const valid = ['gradient-descent', 'polynomial-fit', 'activations-loss', 'confusion-roc', 'kmeans', 'split-leakage'];
    const tab = valid.includes(activeTab) ? activeTab : 'gradient-descent';

    if (gdTimer) {
      clearInterval(gdTimer);
      gdTimer = null;
    }

    return `
      <div style="margin-bottom: 1.75rem;">
        <div class="ml-hero-badge">Interactive Browser Labs • Pure JS Visualizers</div>
        <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.45rem;">Interactive Machine Learning Labs</h1>
        <p style="color: var(--text-secondary); max-width: 820px; line-height: 1.55;">
          Experiment directly with mathematical intuition—drag sliders, step through algorithms, and watch live plots and step-by-step arithmetic update in real time.
        </p>
      </div>

      <div class="ml-filter-tabs" id="ml-lab-tabs">
        <button class="ml-filter-btn ${tab === 'gradient-descent' ? 'active' : ''}" data-lab="gradient-descent">1. Gradient Descent</button>
        <button class="ml-filter-btn ${tab === 'polynomial-fit' ? 'active' : ''}" data-lab="polynomial-fit">2. Overfitting &amp; Regression</button>
        <button class="ml-filter-btn ${tab === 'activations-loss' ? 'active' : ''}" data-lab="activations-loss">3. Activations &amp; Loss</button>
        <button class="ml-filter-btn ${tab === 'confusion-roc' ? 'active' : ''}" data-lab="confusion-roc">4. Confusion Matrix &amp; ROC</button>
        <button class="ml-filter-btn ${tab === 'kmeans' ? 'active' : ''}" data-lab="kmeans">5. K-Means Stepper</button>
        <button class="ml-filter-btn ${tab === 'split-leakage' ? 'active' : ''}" data-lab="split-leakage">6. Split &amp; Data Leakage</button>
      </div>

      <div id="ml-lab-stage"></div>
    `;
  }

  function mountLab(tab = 'gradient-descent') {
    const stage = document.getElementById('ml-lab-stage');
    if (!stage) return;
    if (gdTimer) {
      clearInterval(gdTimer);
      gdTimer = null;
    }

    if (tab === 'gradient-descent') renderGradientDescentLab(stage);
    else if (tab === 'polynomial-fit') renderPolyFitLab(stage);
    else if (tab === 'activations-loss') renderActivationLossLab(stage);
    else if (tab === 'confusion-roc') renderConfusionRocLab(stage);
    else if (tab === 'kmeans') renderKMeansLab(stage);
    else if (tab === 'split-leakage') renderSplitLeakageLab(stage);

    if (window.MLForge && MLForge.math) {
      MLForge.math.render(stage);
    }
  }

  // =========================================================================
  // LAB 1: Gradient Descent Visualizer
  // =========================================================================
  function renderGradientDescentLab(stage) {
    stage.innerHTML = `
      <div class="ml-lab-card">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.35rem;">Gradient Descent Step-by-Step Visualizer</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          Watch how learning rate $\\eta$ controls whether optimization converges smoothly, crawls slowly, or overshoots and diverges!
        </p>

        <div class="ml-lab-grid">
          <div class="ml-lab-controls">
            <div class="form-group">
              <label class="form-label">Loss Surface</label>
              <select id="ml-gd-surface" class="form-select">
                <option value="convex">Convex Bowl: J(θ) = θ²</option>
                <option value="nonconvex">Wavy Non-Convex: J(θ) = 0.2θ² + 1.2sin(2θ)</option>
              </select>
            </div>
            <div class="form-group">
              <div class="form-label"><span>Learning Rate (η)</span> <span id="ml-gd-lr-val" class="range-val">0.15</span></div>
              <input type="range" id="ml-gd-lr" class="range-input" min="0.02" max="1.15" step="0.01" value="0.15">
              <span class="input-hint">Try η = 0.15 (smooth), η = 0.90 (bouncing), η = 1.08 (diverging!)</span>
            </div>
            <div class="form-group">
              <div class="form-label"><span>Starting Weight (θ₀)</span> <span id="ml-gd-init-val" class="range-val">-3.5</span></div>
              <input type="range" id="ml-gd-init" class="range-input" min="-4.0" max="4.0" step="0.1" value="-3.5">
            </div>
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              <button id="ml-gd-step-btn" class="btn btn-primary btn-sm" style="flex:1;">Step (+1)</button>
              <button id="ml-gd-run-btn" class="btn btn-secondary btn-sm" style="flex:1;">Auto Run</button>
              <button id="ml-gd-reset-btn" class="btn btn-ghost btn-sm" style="border:1px solid var(--border-subtle);">Reset</button>
            </div>
            <div id="ml-gd-status" class="ml-output-box" style="margin-top:0; font-size:0.83rem;"></div>
          </div>

          <div class="ml-lab-canvas-wrap">
            <svg id="ml-gd-svg" viewBox="0 0 560 300" style="width:100%; height:auto; display:block;"></svg>
            <div id="ml-gd-history" style="margin-top:0.85rem; font-family:var(--font-mono); font-size:0.78rem; color:var(--text-secondary); max-height:110px; overflow-y:auto;"></div>
          </div>
        </div>
      </div>
    `;

    let theta = -3.5;
    let steps = [];
    const surfaceSel = document.getElementById('ml-gd-surface');
    const lrInput = document.getElementById('ml-gd-lr');
    const initInput = document.getElementById('ml-gd-init');
    const svg = document.getElementById('ml-gd-svg');
    const statusEl = document.getElementById('ml-gd-status');
    const historyEl = document.getElementById('ml-gd-history');
    const runBtn = document.getElementById('ml-gd-run-btn');

    function lossFn(x) {
      return surfaceSel.value === 'convex' ? x * x : 0.25 * x * x + 1.2 * Math.sin(2 * x) + 1.3;
    }
    function gradFn(x) {
      return surfaceSel.value === 'convex' ? 2 * x : 0.5 * x + 2.4 * Math.cos(2 * x);
    }

    function mapX(x) { return 40 + ((x + 4.5) / 9) * 480; }
    function mapY(y) {
      const clamped = Math.min(Math.max(y, 0), 20);
      return 260 - (clamped / 20) * 230;
    }

    function draw() {
      let d = '';
      for (let i = 0; i <= 180; i++) {
        const x = -4.5 + (i / 180) * 9;
        const px = mapX(x).toFixed(1);
        const py = mapY(lossFn(x)).toFixed(1);
        d += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`);
      }

      const trail = steps.slice(-15).map((s, idx) => {
        const cx = mapX(Math.max(-4.5, Math.min(4.5, s.theta)));
        const cy = mapY(lossFn(s.theta));
        return `<circle cx="${cx}" cy="${cy}" r="${idx === steps.slice(-15).length - 1 ? 7 : 4}" fill="${idx === steps.slice(-15).length - 1 ? '#10b981' : '#f59e0b'}" opacity="${0.4 + 0.6 * (idx / 15)}"/>`;
      }).join('');

      const curX = mapX(Math.max(-4.5, Math.min(4.5, theta)));
      const curY = mapY(lossFn(theta));
      const grad = gradFn(theta);
      const loss = lossFn(theta);

      svg.innerHTML = `
        <line x1="40" y1="260" x2="520" y2="260" stroke="#475569" stroke-width="1.5"/>
        <line x1="280" y1="20" x2="280" y2="270" stroke="#334155" stroke-width="1" stroke-dasharray="4 3"/>
        <path d="${d}" fill="none" stroke="#818cf8" stroke-width="2.5"/>
        ${trail}
        <circle cx="${curX}" cy="${curY}" r="8" fill="#f43f5e" stroke="#ffffff" stroke-width="2"/>
        <text x="520" y="282" fill="#94a3b8" font-size="11" text-anchor="end">Weight (θ)</text>
        <text x="46" y="28" fill="#94a3b8" font-size="11">Loss J(θ)</text>
      `;

      const diverged = Math.abs(theta) > 12 || !Number.isFinite(theta);
      statusEl.innerHTML = `
        <div><strong>Step:</strong> ${steps.length}</div>
        <div><strong>θ:</strong> <span style="color:#38bdf8;">${Number.isFinite(theta) ? theta.toFixed(4) : 'Overflow'}</span></div>
        <div><strong>Loss J(θ):</strong> <span style="color:#a5b4fc;">${Number.isFinite(loss) ? loss.toFixed(4) : '∞'}</span></div>
        <div><strong>Slope ∇J(θ):</strong> ${Number.isFinite(grad) ? grad.toFixed(4) : '∞'}</div>
        ${diverged ? `<div style="color:#f43f5e;margin-top:0.35rem;font-weight:700;">⚠ Diverging! Learning rate η is too large.</div>` : ''}
      `;

      historyEl.innerHTML = steps.slice(-6).reverse().map(s =>
        `Step ${s.step}: θ = ${s.oldTheta.toFixed(3)} − ${s.lr} × (${s.grad.toFixed(3)}) = <strong>${s.theta.toFixed(4)}</strong> | Loss = ${s.loss.toFixed(4)}`
      ).join('<br>') || 'Click <strong>Step (+1)</strong> or <strong>Auto Run</strong> to begin descending.';
    }

    function stepOnce() {
      if (Math.abs(theta) > 50) {
        if (gdTimer) { clearInterval(gdTimer); gdTimer = null; runBtn.textContent = 'Auto Run'; }
        return;
      }
      const lr = Number(lrInput.value);
      const oldTheta = theta;
      const g = gradFn(oldTheta);
      theta = oldTheta - lr * g;
      steps.push({ step: steps.length + 1, oldTheta, grad: g, lr, theta, loss: lossFn(theta) });
      draw();
    }

    function reset() {
      if (gdTimer) { clearInterval(gdTimer); gdTimer = null; runBtn.textContent = 'Auto Run'; }
      theta = Number(initInput.value);
      steps = [];
      draw();
    }

    lrInput.addEventListener('input', () => { document.getElementById('ml-gd-lr-val').textContent = Number(lrInput.value).toFixed(2); });
    initInput.addEventListener('input', () => {
      document.getElementById('ml-gd-init-val').textContent = Number(initInput.value).toFixed(1);
      reset();
    });
    surfaceSel.addEventListener('change', reset);
    document.getElementById('ml-gd-step-btn').addEventListener('click', stepOnce);
    document.getElementById('ml-gd-reset-btn').addEventListener('click', reset);
    runBtn.addEventListener('click', () => {
      if (gdTimer) {
        clearInterval(gdTimer);
        gdTimer = null;
        runBtn.textContent = 'Auto Run';
      } else {
        runBtn.textContent = 'Pause';
        gdTimer = setInterval(stepOnce, 220);
      }
    });

    reset();
  }

  // =========================================================================
  // LAB 2: Polynomial Regression & Overfitting Explorer
  // =========================================================================
  function renderPolyFitLab(stage) {
    stage.innerHTML = `
      <div class="ml-lab-card">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.35rem;">Overfitting vs Underfitting Explorer</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          Fit a polynomial curve of degree $d$ to noisy data generated from a true smooth curve. Watch how Train Error keeps dropping while Test Error explodes when $d$ gets too high!
        </p>

        <div class="ml-lab-grid">
          <div class="ml-lab-controls">
            <div class="form-group">
              <div class="form-label"><span>Polynomial Degree (d)</span> <span id="ml-poly-deg-val" class="range-val">2</span></div>
              <input type="range" id="ml-poly-deg" class="range-input" min="1" max="8" step="1" value="2">
              <span class="input-hint">1 = Straight line (Underfit), 2–3 = Balanced, 7–8 = Memorizes noise (Overfit)</span>
            </div>
            <div class="form-group">
              <div class="form-label"><span>Data Noise Level</span> <span id="ml-poly-noise-val" class="range-val">0.20</span></div>
              <input type="range" id="ml-poly-noise" class="range-input" min="0.05" max="0.60" step="0.05" value="0.20">
            </div>
            <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;color:var(--text-main);cursor:pointer;">
              <input type="checkbox" id="ml-poly-showtest" checked style="accent-color:#6366f1;"> Show Unseen Test Points (Orange)
            </label>
            <div id="ml-poly-metrics" class="ml-output-box" style="margin-top:0;"></div>
          </div>

          <div class="ml-lab-canvas-wrap">
            <svg id="ml-poly-svg" viewBox="0 0 560 300" style="width:100%; height:auto; display:block;"></svg>
          </div>
        </div>
      </div>
    `;

    const trainX = [-0.9, -0.7, -0.5, -0.3, -0.1, 0.1, 0.3, 0.5, 0.7, 0.9];
    const noisePattern = [0.6, -0.8, 0.4, -0.5, 0.9, -0.4, 0.7, -0.9, 0.3, -0.6];
    const testX = [-0.8, -0.4, 0.0, 0.4, 0.8];
    const testNoise = [-0.5, 0.7, -0.6, 0.5, -0.7];

    function trueFn(x) { return 0.7 * x * x - 0.35 * x - 0.25; }

    function solvePoly(xs, ys, deg) {
      const m = deg + 1;
      const A = Array.from({ length: m }, () => Array(m).fill(0));
      const b = Array(m).fill(0);
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) {
          let sum = 0;
          for (let k = 0; k < xs.length; k++) sum += Math.pow(xs[k], i + j);
          A[i][j] = sum + (i === j ? 1e-6 : 0);
        }
        let s = 0;
        for (let k = 0; k < xs.length; k++) s += ys[k] * Math.pow(xs[k], i);
        b[i] = s;
      }
      // Gaussian elimination
      for (let i = 0; i < m; i++) {
        let maxR = i;
        for (let k = i + 1; k < m; k++) if (Math.abs(A[k][i]) > Math.abs(A[maxR][i])) maxR = k;
        [A[i], A[maxR]] = [A[maxR], A[i]];
        [b[i], b[maxR]] = [b[maxR], b[i]];
        const piv = A[i][i] || 1e-9;
        for (let k = i + 1; k < m; k++) {
          const factor = A[k][i] / piv;
          for (let j = i; j < m; j++) A[k][j] -= factor * A[i][j];
          b[k] -= factor * b[i];
        }
      }
      const w = Array(m).fill(0);
      for (let i = m - 1; i >= 0; i--) {
        let sum = b[i];
        for (let j = i + 1; j < m; j++) sum -= A[i][j] * w[j];
        w[i] = sum / (A[i][i] || 1e-9);
      }
      return w;
    }

    function evalPoly(w, x) {
      return w.reduce((acc, wi, idx) => acc + wi * Math.pow(x, idx), 0);
    }

    function update() {
      const deg = Number(document.getElementById('ml-poly-deg').value);
      const noise = Number(document.getElementById('ml-poly-noise').value);
      const showTest = document.getElementById('ml-poly-showtest').checked;
      document.getElementById('ml-poly-deg-val').textContent = deg;
      document.getElementById('ml-poly-noise-val').textContent = noise.toFixed(2);

      const trainY = trainX.map((x, i) => trueFn(x) + noise * noisePattern[i]);
      const testY = testX.map((x, i) => trueFn(x) + noise * testNoise[i]);
      const w = solvePoly(trainX, trainY, deg);

      const trainMSE = trainX.reduce((s, x, i) => s + Math.pow(evalPoly(w, x) - trainY[i], 2), 0) / trainX.length;
      const testMSE = testX.reduce((s, x, i) => s + Math.pow(evalPoly(w, x) - testY[i], 2), 0) / testX.length;

      const mapX = x => 45 + ((x + 1.05) / 2.1) * 470;
      const mapY = y => 150 - Math.max(-1.4, Math.min(1.4, y)) * 95;

      let curvePath = '';
      for (let i = 0; i <= 120; i++) {
        const x = -1.0 + (i / 120) * 2.0;
        const px = mapX(x).toFixed(1);
        const py = mapY(evalPoly(w, x)).toFixed(1);
        curvePath += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`);
      }

      let truePath = '';
      for (let i = 0; i <= 80; i++) {
        const x = -1.0 + (i / 80) * 2.0;
        const px = mapX(x).toFixed(1);
        const py = mapY(trueFn(x)).toFixed(1);
        truePath += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`);
      }

      const trainPts = trainX.map((x, i) => `<circle cx="${mapX(x)}" cy="${mapY(trainY[i])}" r="5" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5"/>`).join('');
      const testPts = showTest ? testX.map((x, i) => `<rect x="${mapX(x) - 4}" y="${mapY(testY[i]) - 4}" width="8" height="8" rx="1.5" fill="#f97316" stroke="#0f172a" stroke-width="1.5"/>`).join('') : '';

      document.getElementById('ml-poly-svg').innerHTML = `
        <line x1="45" y1="265" x2="515" y2="265" stroke="#475569" stroke-width="1.2"/>
        <path d="${truePath}" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4"/>
        <path d="${curvePath}" fill="none" stroke="#a855f7" stroke-width="2.8"/>
        ${trainPts}
        ${testPts}
        <text x="50" y="24" fill="#10b981" font-size="11">--- True Pattern</text>
        <text x="165" y="24" fill="#a855f7" font-size="11">── Fitted Model (deg=${deg})</text>
        <text x="345" y="24" fill="#38bdf8" font-size="11">● Train</text>
        <text x="415" y="24" fill="#f97316" font-size="11">■ Test</text>
      `;

      let verdict = '<span style="color:#10b981;font-weight:700;">Balanced Fit (Low Bias, Low Variance)</span>';
      if (deg === 1) verdict = '<span style="color:#f59e0b;font-weight:700;">Underfitting (High Bias — misses the curve)</span>';
      else if (deg >= 6) verdict = '<span style="color:#f43f5e;font-weight:700;">Overfitting (High Variance — memorizes noise!)</span>';

      document.getElementById('ml-poly-metrics').innerHTML = `
        <div style="font-size:0.84rem;line-height:1.6;">
          <div><strong>Diagnosis:</strong> ${verdict}</div>
          <div><strong>Train MSE:</strong> <span style="color:#38bdf8;font-family:var(--font-mono);">${trainMSE.toFixed(4)}</span></div>
          <div><strong>Test MSE:</strong> <span style="color:#f97316;font-family:var(--font-mono);">${testMSE.toFixed(4)}</span></div>
        </div>
      `;
    }

    ['ml-poly-deg', 'ml-poly-noise', 'ml-poly-showtest'].forEach(id => {
      document.getElementById(id).addEventListener('input', update);
      document.getElementById(id).addEventListener('change', update);
    });
    update();
  }

  // =========================================================================
  // LAB 3: Activation & Loss Function Lab
  // =========================================================================
  function renderActivationLossLab(stage) {
    stage.innerHTML = `
      <div class="ml-lab-card">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.35rem;">Activation Functions &amp; Loss Function Lab</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          Inspect activation curves and their derivatives $f'(z)$ (which control gradient flow during backpropagation), plus compute prediction loss step by step.
        </p>

        <div class="ml-lab-grid" style="margin-bottom:1.5rem;">
          <div class="ml-lab-controls">
            <div class="form-group">
              <label class="form-label">Activation Function</label>
              <select id="ml-act-fn" class="form-select">
                <option value="sigmoid">Sigmoid: σ(z) = 1 / (1 + e⁻ᶻ)</option>
                <option value="relu" selected>ReLU: max(0, z)</option>
                <option value="leaky">Leaky ReLU: max(0.1z, z)</option>
                <option value="tanh">Tanh: (eᶻ − e⁻ᶻ)/(eᶻ + e⁻ᶻ)</option>
                <option value="gelu">GELU (Transformer smooth ReLU)</option>
              </select>
            </div>
            <div class="form-group">
              <div class="form-label"><span>Input Signal (z)</span> <span id="ml-act-z-val" class="range-val">1.20</span></div>
              <input type="range" id="ml-act-z" class="range-input" min="-5" max="5" step="0.1" value="1.2">
            </div>
            <div id="ml-act-readout" class="ml-output-box" style="margin-top:0;font-size:0.84rem;"></div>
          </div>
          <div class="ml-lab-canvas-wrap">
            <svg id="ml-act-svg" viewBox="0 0 560 270" style="width:100%;height:auto;display:block;"></svg>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-subtle);margin:1.5rem 0;">

        <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:0.75rem;">Step-by-Step Loss Calculator</h3>
        <div class="form-grid-3">
          <div class="form-group">
            <label class="form-label">True Labels y (comma-separated)</label>
            <input type="text" id="ml-loss-y" class="form-input font-mono" value="1, 0, 1, 1">
          </div>
          <div class="form-group">
            <label class="form-label">Predictions ŷ (comma-separated)</label>
            <input type="text" id="ml-loss-p" class="form-input font-mono" value="0.9, 0.2, 0.75, 0.4">
          </div>
          <div class="form-group">
            <label class="form-label">Loss Formula</label>
            <select id="ml-loss-type" class="form-select">
              <option value="bce" selected>Binary Cross-Entropy (Classification)</option>
              <option value="mse">Mean Squared Error (MSE)</option>
              <option value="mae">Mean Absolute Error (MAE)</option>
              <option value="huber">Huber Loss (δ = 1.0)</option>
            </select>
          </div>
        </div>
        <div id="ml-loss-out" class="ml-output-box"></div>
      </div>
    `;

    function actVal(name, z) {
      if (name === 'sigmoid') return 1 / (1 + Math.exp(-z));
      if (name === 'relu') return Math.max(0, z);
      if (name === 'leaky') return z >= 0 ? z : 0.1 * z;
      if (name === 'tanh') return Math.tanh(z);
      return 0.5 * z * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (z + 0.044715 * Math.pow(z, 3))));
    }
    function actDeriv(name, z) {
      const h = 1e-4;
      return (actVal(name, z + h) - actVal(name, z - h)) / (2 * h);
    }

    function updateAct() {
      const fn = document.getElementById('ml-act-fn').value;
      const z = Number(document.getElementById('ml-act-z').value);
      document.getElementById('ml-act-z-val').textContent = z.toFixed(2);
      const y = actVal(fn, z);
      const dy = actDeriv(fn, z);

      const mapX = x => 40 + ((x + 5) / 10) * 480;
      const mapY = val => 165 - Math.max(-2, Math.min(4, val)) * 38;

      let pCurve = '', pDeriv = '';
      for (let i = 0; i <= 140; i++) {
        const xv = -5 + (i / 140) * 10;
        const px = mapX(xv).toFixed(1);
        pCurve += (i === 0 ? `M ${px} ${mapY(actVal(fn, xv)).toFixed(1)}` : ` L ${px} ${mapY(actVal(fn, xv)).toFixed(1)}`);
        pDeriv += (i === 0 ? `M ${px} ${mapY(actDeriv(fn, xv)).toFixed(1)}` : ` L ${px} ${mapY(actDeriv(fn, xv)).toFixed(1)}`);
      }

      document.getElementById('ml-act-svg').innerHTML = `
        <line x1="40" y1="165" x2="520" y2="165" stroke="#475569" stroke-width="1.2"/>
        <line x1="280" y1="15" x2="280" y2="255" stroke="#475569" stroke-width="1.2"/>
        <path d="${pDeriv}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
        <path d="${pCurve}" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
        <circle cx="${mapX(z)}" cy="${mapY(y)}" r="6" fill="#10b981" stroke="#ffffff" stroke-width="1.5"/>
        <text x="48" y="24" fill="#38bdf8" font-size="11">── f(z) Output</text>
        <text x="155" y="24" fill="#f59e0b" font-size="11">--- f'(z) Derivative (Gradient)</text>
      `;

      document.getElementById('ml-act-readout').innerHTML = `
        <div><strong>Output f(${z.toFixed(1)}):</strong> <span style="color:#38bdf8;font-family:var(--font-mono);">${y.toFixed(4)}</span></div>
        <div><strong>Slope f'(${z.toFixed(1)}):</strong> <span style="color:#f59e0b;font-family:var(--font-mono);">${dy.toFixed(4)}</span></div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.35rem;">
          ${Math.abs(dy) < 0.02 ? '⚠ Near-zero slope: gradients vanish here during backpropagation!' : 'Healthy gradient flow for weight updates.'}
        </div>
      `;
    }

    function updateLoss() {
      const ys = document.getElementById('ml-loss-y').value.split(',').map(s => Number(s.trim()));
      const ps = document.getElementById('ml-loss-p').value.split(',').map(s => Number(s.trim()));
      const type = document.getElementById('ml-loss-type').value;
      const out = document.getElementById('ml-loss-out');

      if (!ys.length || ys.length !== ps.length || ys.some(Number.isNaN) || ps.some(Number.isNaN)) {
        out.innerHTML = '<span style="color:#f43f5e;">Enter equal-length comma-separated numbers for y and ŷ.</span>';
        return;
      }

      const losses = ys.map((y, i) => {
        const p = ps[i];
        if (type === 'mse') return Math.pow(y - p, 2);
        if (type === 'mae') return Math.abs(y - p);
        if (type === 'huber') {
          const d = Math.abs(y - p);
          return d <= 1 ? 0.5 * d * d : d - 0.5;
        }
        const pc = Math.min(Math.max(p, 1e-12), 1 - 1e-12);
        return -(y * Math.log(pc) + (1 - y) * Math.log(1 - pc));
      });
      const avg = losses.reduce((a, b) => a + b, 0) / losses.length;
      out.innerHTML = `
        <div style="font-size:1.25rem;font-weight:800;color:#a5b4fc;font-family:var(--font-mono);margin-bottom:0.4rem;">
          ${type.toUpperCase()} Loss = ${avg.toFixed(4)}
        </div>
        <div style="font-size:0.82rem;color:var(--text-secondary);">
          Per-sample losses: [${losses.map(v => v.toFixed(4)).join(', ')}]
        </div>
      `;
    }

    document.getElementById('ml-act-fn').addEventListener('change', updateAct);
    document.getElementById('ml-act-z').addEventListener('input', updateAct);
    ['ml-loss-y', 'ml-loss-p', 'ml-loss-type'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateLoss);
      document.getElementById(id).addEventListener('change', updateLoss);
    });
    updateAct();
    updateLoss();
  }

  // =========================================================================
  // LAB 4: Confusion Matrix, Threshold Tuner & ROC Curve
  // =========================================================================
  function renderConfusionRocLab(stage) {
    stage.innerHTML = `
      <div class="ml-lab-card">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.35rem;">Classification Threshold, Confusion Matrix &amp; ROC Explorer</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          Move the classification decision threshold to see the classic Precision–Recall trade-off on 20 realistic model probability predictions.
        </p>

        <div class="ml-lab-grid">
          <div class="ml-lab-controls">
            <div class="form-group">
              <div class="form-label"><span>Decision Threshold (t)</span> <span id="ml-roc-t-val" class="range-val">0.50</span></div>
              <input type="range" id="ml-roc-t" class="range-input" min="0.05" max="0.95" step="0.05" value="0.50">
              <span class="input-hint">Predict Positive when P(y=1) ≥ t</span>
            </div>
            <div id="ml-roc-cm" class="ml-output-box" style="margin-top:0;"></div>
            <div id="ml-roc-metrics" class="ml-output-box" style="margin-top:0;"></div>
          </div>

          <div class="ml-lab-canvas-wrap">
            <svg id="ml-roc-svg" viewBox="0 0 460 300" style="width:100%;height:auto;display:block;max-width:480px;margin:0 auto;"></svg>
          </div>
        </div>
      </div>
    `;

    // 20 realistic samples: [trueLabel, predictedProbability]
    const samples = [
      [1, 0.96], [1, 0.91], [1, 0.86], [1, 0.82], [0, 0.78],
      [1, 0.72], [1, 0.66], [0, 0.61], [1, 0.56], [0, 0.52],
      [1, 0.47], [0, 0.43], [1, 0.38], [0, 0.33], [0, 0.28],
      [0, 0.23], [1, 0.18], [0, 0.14], [0, 0.09], [0, 0.04]
    ];

    function calcAt(t) {
      let tp = 0, fp = 0, fn = 0, tn = 0;
      samples.forEach(([y, p]) => {
        const pred = p >= t ? 1 : 0;
        if (y === 1 && pred === 1) tp++;
        else if (y === 0 && pred === 1) fp++;
        else if (y === 1 && pred === 0) fn++;
        else tn++;
      });
      const acc = (tp + tn) / samples.length;
      const prec = tp + fp ? tp / (tp + fp) : 1;
      const rec = tp + fn ? tp / (tp + fn) : 0;
      const fpr = fp + tn ? fp / (fp + tn) : 0;
      const f1 = prec + rec ? (2 * prec * rec) / (prec + rec) : 0;
      return { tp, fp, fn, tn, acc, prec, rec, fpr, f1 };
    }

    function update() {
      const t = Number(document.getElementById('ml-roc-t').value);
      document.getElementById('ml-roc-t-val').textContent = t.toFixed(2);
      const m = calcAt(t);

      document.getElementById('ml-roc-cm').innerHTML = `
        <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:0.5rem;">Confusion Matrix</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem;text-align:center;font-family:var(--font-mono);font-size:0.85rem;">
          <div style="padding:0.5rem;background:rgba(16,185,129,0.16);border-radius:6px;color:#34d399;"><strong>TP: ${m.tp}</strong></div>
          <div style="padding:0.5rem;background:rgba(244,63,94,0.14);border-radius:6px;color:#fb7185;"><strong>FP: ${m.fp}</strong></div>
          <div style="padding:0.5rem;background:rgba(245,158,11,0.14);border-radius:6px;color:#fbbf24;"><strong>FN: ${m.fn}</strong></div>
          <div style="padding:0.5rem;background:rgba(56,189,248,0.14);border-radius:6px;color:#38bdf8;"><strong>TN: ${m.tn}</strong></div>
        </div>
      `;

      document.getElementById('ml-roc-metrics').innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem;font-size:0.82rem;">
          <div><strong>Accuracy:</strong> ${(m.acc * 100).toFixed(1)}%</div>
          <div><strong>F1-Score:</strong> ${m.f1.toFixed(3)}</div>
          <div><strong>Precision:</strong> ${(m.prec * 100).toFixed(1)}%</div>
          <div><strong>Recall (TPR):</strong> ${(m.rec * 100).toFixed(1)}%</div>
        </div>
      `;

      // Compute full ROC polyline
      const pts = [{ fpr: 0, tpr: 0 }];
      for (let th = 1.0; th >= 0.0; th -= 0.05) {
        const r = calcAt(th);
        pts.push({ fpr: r.fpr, tpr: r.rec });
      }
      pts.push({ fpr: 1, tpr: 1 });
      pts.sort((a, b) => a.fpr - b.fpr || a.tpr - b.tpr);

      const mapX = f => 55 + f * 350;
      const mapY = r => 255 - r * 215;
      const rocD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.fpr).toFixed(1)} ${mapY(p.tpr).toFixed(1)}`).join(' ');

      document.getElementById('ml-roc-svg').innerHTML = `
        <rect x="55" y="40" width="350" height="215" fill="none" stroke="#334155" stroke-width="1"/>
        <line x1="55" y1="255" x2="405" y2="40" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
        <path d="${rocD}" fill="none" stroke="#818cf8" stroke-width="2.8"/>
        <circle cx="${mapX(m.fpr)}" cy="${mapY(m.rec)}" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
        <text x="230" y="284" fill="#94a3b8" font-size="11" text-anchor="middle">False Positive Rate (FPR)</text>
        <text x="20" y="150" fill="#94a3b8" font-size="11" transform="rotate(-90 20 150)" text-anchor="middle">True Positive Rate (Recall)</text>
        <text x="65" y="25" fill="#a5b4fc" font-size="11.5" font-weight="700">ROC Curve (Current Threshold = ${t.toFixed(2)})</text>
      `;
    }

    document.getElementById('ml-roc-t').addEventListener('input', update);
    update();
  }

  // =========================================================================
  // LAB 5: K-Means Clustering Interactive Stepper
  // =========================================================================
  function renderKMeansLab(stage) {
    stage.innerHTML = `
      <div class="ml-lab-card">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.35rem;">K-Means Clustering Interactive Stepper</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          Watch Lloyd's algorithm alternate between <strong>Assigning Points</strong> to the nearest centroid and <strong>Moving Centroids</strong> to the cluster average.
        </p>

        <div class="ml-lab-grid">
          <div class="ml-lab-controls">
            <div class="form-group">
              <div class="form-label"><span>Number of Clusters (K)</span> <span id="ml-km-k-val" class="range-val">3</span></div>
              <input type="range" id="ml-km-k" class="range-input" min="2" max="4" step="1" value="3">
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button id="ml-km-step-btn" class="btn btn-primary btn-sm" style="flex:1;">Next Step</button>
              <button id="ml-km-reset-btn" class="btn btn-secondary btn-sm">Re-Initialize</button>
            </div>
            <div id="ml-km-info" class="ml-output-box" style="margin-top:0;font-size:0.84rem;"></div>
          </div>

          <div class="ml-lab-canvas-wrap">
            <svg id="ml-km-svg" viewBox="0 0 520 300" style="width:100%;height:auto;display:block;"></svg>
          </div>
        </div>
      </div>
    `;

    const rawPoints = [
      [1.2, 1.4], [1.6, 1.9], [2.1, 1.2], [1.4, 2.3], [2.4, 2.0],
      [5.2, 5.5], [5.8, 4.9], [6.1, 5.8], [4.9, 5.1], [5.6, 6.2],
      [7.6, 1.6], [8.2, 2.2], [7.9, 1.1], [8.6, 1.8], [7.3, 2.3],
      [2.2, 5.8], [2.8, 6.3], [1.9, 6.4], [2.6, 5.4]
    ];
    const palette = ['#38bdf8', '#10b981', '#f59e0b', '#f43f5e'];
    let centroids = [];
    let assignments = Array(rawPoints.length).fill(-1);
    let phase = 'assign';
    let iteration = 0;

    function init() {
      const k = Number(document.getElementById('ml-km-k').value);
      document.getElementById('ml-km-k-val').textContent = k;
      const picks = [0, 6, 11, 16];
      centroids = picks.slice(0, k).map(idx => [rawPoints[idx][0] + 0.8, rawPoints[idx][1] - 0.6]);
      assignments = Array(rawPoints.length).fill(-1);
      phase = 'assign';
      iteration = 0;
      draw();
    }

    function step() {
      const k = centroids.length;
      if (phase === 'assign') {
        assignments = rawPoints.map(pt => {
          let best = 0, bestD = Infinity;
          centroids.forEach((c, idx) => {
            const d = Math.pow(pt[0] - c[0], 2) + Math.pow(pt[1] - c[1], 2);
            if (d < bestD) { bestD = d; best = idx; }
          });
          return best;
        });
        phase = 'update';
        iteration++;
      } else {
        for (let cIdx = 0; cIdx < k; cIdx++) {
          const members = rawPoints.filter((_, i) => assignments[i] === cIdx);
          if (members.length) {
            centroids[cIdx] = [
              members.reduce((s, p) => s + p[0], 0) / members.length,
              members.reduce((s, p) => s + p[1], 0) / members.length
            ];
          }
        }
        phase = 'assign';
      }
      draw();
    }

    function draw() {
      const mapX = x => 30 + (x / 10) * 460;
      const mapY = y => 275 - (y / 7.5) * 245;

      let inertia = 0;
      const ptEls = rawPoints.map((pt, idx) => {
        const cls = assignments[idx];
        if (cls >= 0) {
          inertia += Math.pow(pt[0] - centroids[cls][0], 2) + Math.pow(pt[1] - centroids[cls][1], 2);
        }
        const color = cls >= 0 ? palette[cls] : '#94a3b8';
        const line = cls >= 0 ? `<line x1="${mapX(pt[0])}" y1="${mapY(pt[1])}" x2="${mapX(centroids[cls][0])}" y2="${mapY(centroids[cls][1])}" stroke="${color}" stroke-width="1" opacity="0.35"/>` : '';
        return `${line}<circle cx="${mapX(pt[0])}" cy="${mapY(pt[1])}" r="5.5" fill="${color}" stroke="#0f172a" stroke-width="1.5"/>`;
      }).join('');

      const centEls = centroids.map((c, idx) => `
        <polygon points="${mapX(c[0])},${mapY(c[1]) - 9} ${mapX(c[0]) + 8},${mapY(c[1]) + 7} ${mapX(c[0]) - 8},${mapY(c[1]) + 7}" fill="${palette[idx]}" stroke="#ffffff" stroke-width="2"/>
      `).join('');

      document.getElementById('ml-km-svg').innerHTML = `${ptEls}${centEls}`;
      document.getElementById('ml-km-info').innerHTML = `
        <div><strong>Iteration:</strong> ${iteration}</div>
        <div><strong>Next Action:</strong> ${phase === 'assign' ? 'Assign points to nearest centroid' : 'Move centroids to cluster means'}</div>
        <div><strong>Inertia (SSE):</strong> <span style="font-family:var(--font-mono);color:#a5b4fc;">${assignments[0] >= 0 ? inertia.toFixed(2) : '—'}</span></div>
      `;
    }

    document.getElementById('ml-km-k').addEventListener('input', init);
    document.getElementById('ml-km-step-btn').addEventListener('click', step);
    document.getElementById('ml-km-reset-btn').addEventListener('click', init);
    init();
  }

  // =========================================================================
  // LAB 6: Train / Val / Test Split & Data Leakage Simulator
  // =========================================================================
  function renderSplitLeakageLab(stage) {
    stage.innerHTML = `
      <div class="ml-lab-card">
        <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 0.35rem;">Dataset Split Planner &amp; Data Leakage Simulator</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
          Calculate exact Train/Val/Test counts and see numerically why scaling before splitting leaks test-set information into training!
        </p>

        <div class="form-grid-4" style="margin-bottom:1rem;">
          <div class="form-group">
            <label class="form-label">Total Samples (N)</label>
            <input type="number" id="ml-sp-n" class="form-input font-mono" value="10000" min="10">
          </div>
          <div class="form-group">
            <label class="form-label">Train %</label>
            <input type="number" id="ml-sp-tr" class="form-input font-mono" value="70" min="1" max="98">
          </div>
          <div class="form-group">
            <label class="form-label">Validation %</label>
            <input type="number" id="ml-sp-va" class="form-input font-mono" value="15" min="0" max="98">
          </div>
          <div class="form-group">
            <label class="form-label">Test %</label>
            <input type="number" id="ml-sp-te" class="form-input font-mono" value="15" min="1" max="98">
          </div>
        </div>
        <div id="ml-sp-out" class="ml-output-box" style="margin-bottom:1.5rem;"></div>

        <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:0.6rem;">Data Leakage Numerical Demo</h3>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Train Feature Values (comma-separated)</label>
            <input type="text" id="ml-lk-tr" class="form-input font-mono" value="10, 20, 30">
          </div>
          <div class="form-group">
            <label class="form-label">Test Feature Values (contains extreme spike!)</label>
            <input type="text" id="ml-lk-te" class="form-input font-mono" value="15, 500">
          </div>
        </div>
        <div id="ml-lk-out" class="ml-output-box"></div>
      </div>
    `;

    function updateSplit() {
      const n = Number(document.getElementById('ml-sp-n').value);
      const tr = Number(document.getElementById('ml-sp-tr').value);
      const va = Number(document.getElementById('ml-sp-va').value);
      const te = Number(document.getElementById('ml-sp-te').value);
      const out = document.getElementById('ml-sp-out');

      if (Math.abs(tr + va + te - 100) > 0.01) {
        out.innerHTML = `<span style="color:#f43f5e;">Percentages must add up to 100% (currently ${tr + va + te}%).</span>`;
        return;
      }
      const nTr = Math.round((n * tr) / 100);
      const nVa = Math.round((n * va) / 100);
      const nTe = n - nTr - nVa;
      out.innerHTML = `
        <div style="display:flex;gap:1.5rem;flex-wrap:wrap;font-size:0.9rem;">
          <div><strong style="color:#38bdf8;">Train:</strong> ${nTr.toLocaleString()} rows (${tr}%)</div>
          <div><strong style="color:#a5b4fc;">Validation:</strong> ${nVa.toLocaleString()} rows (${va}%)</div>
          <div><strong style="color:#10b981;">Test:</strong> ${nTe.toLocaleString()} rows (${te}%)</div>
        </div>
      `;
    }

    function updateLeak() {
      const tr = document.getElementById('ml-lk-tr').value.split(',').map(s => Number(s.trim()));
      const te = document.getElementById('ml-lk-te').value.split(',').map(s => Number(s.trim()));
      const out = document.getElementById('ml-lk-out');
      if (!tr.length || !te.length || tr.some(Number.isNaN) || te.some(Number.isNaN)) {
        out.innerHTML = '<span style="color:#f43f5e;">Enter valid numeric lists.</span>';
        return;
      }

      const stats = arr => {
        const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
        const std = Math.sqrt(arr.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / arr.length) || 1;
        return { mean, std };
      };

      const clean = stats(tr);
      const leaky = stats([...tr, ...te]);

      const cleanScaled = tr.map(v => ((v - clean.mean) / clean.std).toFixed(2));
      const leakyScaled = tr.map(v => ((v - leaky.mean) / leaky.std).toFixed(2));

      out.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;font-size:0.84rem;">
          <div style="padding:0.75rem;border:1px solid #10b981;border-radius:8px;">
            <div style="color:#34d399;font-weight:700;margin-bottom:0.35rem;">✓ Clean (Fit on Train Only)</div>
            <div>Train Mean = ${clean.mean.toFixed(2)}, Std = ${clean.std.toFixed(2)}</div>
            <div>Scaled Train = [${cleanScaled.join(', ')}]</div>
          </div>
          <div style="padding:0.75rem;border:1px solid #f43f5e;border-radius:8px;">
            <div style="color:#fb7185;font-weight:700;margin-bottom:0.35rem;">✗ Leaky (Fit on Train + Test)</div>
            <div>Leaky Mean = ${leaky.mean.toFixed(2)}, Std = ${leaky.std.toFixed(2)}</div>
            <div>Corrupted Train = [${leakyScaled.join(', ')}]</div>
          </div>
        </div>
      `;
    }

    ['ml-sp-n', 'ml-sp-tr', 'ml-sp-va', 'ml-sp-te'].forEach(id => document.getElementById(id).addEventListener('input', updateSplit));
    ['ml-lk-tr', 'ml-lk-te'].forEach(id => document.getElementById(id).addEventListener('input', updateLeak));
    updateSplit();
    updateLeak();
  }

  return {
    renderLabsPage,
    mountLab
  };
})();
