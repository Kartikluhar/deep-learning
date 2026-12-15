/**
 * MLForge Machine Learning & Deep Learning Inline SVG Diagram Library
 * Crisp, theme-friendly architectural & conceptual diagrams for lessons.
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};

MLForge.ml.diagrams = (function () {
  function wrap(title, svgBody, caption) {
    return `
      <div class="ml-diagram-box">
        <div class="ml-diagram-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#818cf8" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
          <span>${title}</span>
        </div>
        ${svgBody}
        ${caption ? `<p style="font-size: 0.8rem; color: var(--text-muted); margin: 0.65rem 0 0 0;">${caption}</p>` : ''}
      </div>
    `;
  }

  const DIAGRAMS = {
    'ai-ml-dl-ds': () => wrap(
      'How AI, Machine Learning, Deep Learning & Data Science Fit Together',
      `<svg viewBox="0 0 760 250" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;">
        <rect x="20" y="18" width="440" height="214" rx="22" fill="rgba(99,102,241,0.10)" stroke="#6366f1" stroke-width="2"/>
        <text x="40" y="46" fill="#a5b4fc" font-size="14" font-weight="700">Artificial Intelligence (AI) — Smart Computer Behavior</text>
        <rect x="46" y="64" width="388" height="152" rx="18" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
        <text x="66" y="90" fill="#34d399" font-size="13" font-weight="700">Machine Learning (ML) — Learns Patterns from Data</text>
        <rect x="78" y="108" width="324" height="90" rx="14" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="2"/>
        <text x="98" y="136" fill="#c4b5fd" font-size="13" font-weight="700">Deep Learning (DL) — Multi-Layer Neural Nets</text>
        <text x="98" y="160" fill="#94a3b8" font-size="11">Images • Speech • Text • Transformers</text>
        <rect x="490" y="34" width="250" height="182" rx="18" fill="rgba(6,182,212,0.10)" stroke="#06b6d4" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="512" y="64" fill="#22d3ee" font-size="14" font-weight="700">Data Science (DS)</text>
        <text x="512" y="92" fill="#94a3b8" font-size="11.5">• Data Cleaning &amp; SQL</text>
        <text x="512" y="114" fill="#94a3b8" font-size="11.5">• Statistics &amp; A/B Testing</text>
        <text x="512" y="136" fill="#94a3b8" font-size="11.5">• Charts &amp; Business Insights</text>
        <text x="512" y="158" fill="#94a3b8" font-size="11.5">• Uses ML when prediction</text>
        <text x="522" y="175" fill="#94a3b8" font-size="11.5">is needed</text>
      </svg>`,
      'Deep Learning is a specialized subset of Machine Learning, which sits inside AI. Data Science overlaps with ML for predictive analytics.'
    ),

    'ml-paradigm': () => wrap(
      'Traditional Programming vs Machine Learning',
      `<svg viewBox="0 0 760 200" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;">
        <text x="20" y="26" fill="#94a3b8" font-size="12" font-weight="700">TRADITIONAL PROGRAMMING</text>
        <rect x="20" y="38" width="140" height="44" rx="8" fill="#1e293b" stroke="#475569"/>
        <text x="90" y="65" fill="#e2e8f0" font-size="12" text-anchor="middle">Input Data + Rules</text>
        <line x1="160" y1="60" x2="220" y2="60" stroke="#64748b" stroke-width="2"/>
        <rect x="220" y="38" width="150" height="44" rx="8" fill="#1e293b" stroke="#475569"/>
        <text x="295" y="65" fill="#e2e8f0" font-size="12" text-anchor="middle">Computer Program</text>
        <line x1="370" y1="60" x2="430" y2="60" stroke="#64748b" stroke-width="2"/>
        <rect x="430" y="38" width="140" height="44" rx="8" fill="#1e293b" stroke="#38bdf8"/>
        <text x="500" y="65" fill="#38bdf8" font-size="12" font-weight="700" text-anchor="middle">Answers</text>

        <text x="20" y="120" fill="#a5b4fc" font-size="12" font-weight="700">MACHINE LEARNING</text>
        <rect x="20" y="132" width="160" height="48" rx="8" fill="rgba(99,102,241,0.16)" stroke="#6366f1"/>
        <text x="100" y="160" fill="#e2e8f0" font-size="12" text-anchor="middle">Data + Past Answers</text>
        <line x1="180" y1="156" x2="240" y2="156" stroke="#818cf8" stroke-width="2"/>
        <rect x="240" y="132" width="160" height="48" rx="8" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6"/>
        <text x="320" y="160" fill="#e2e8f0" font-size="12" text-anchor="middle">ML Training Engine</text>
        <line x1="400" y1="156" x2="460" y2="156" stroke="#10b981" stroke-width="2"/>
        <rect x="460" y="132" width="190" height="48" rx="8" fill="rgba(16,185,129,0.16)" stroke="#10b981"/>
        <text x="555" y="160" fill="#34d399" font-size="12" font-weight="700" text-anchor="middle">Learned Rules (Model)</text>
      </svg>`,
      'Instead of hand-writing thousands of fragile if/else rules, ML discovers the pattern directly from historical examples.'
    ),

    'ml-lifecycle': () => wrap(
      'End-to-End Machine Learning Lifecycle',
      `<svg viewBox="0 0 780 175" style="width:100%;max-width:780px;height:auto;display:block;margin:0 auto;">
        <defs><marker id="ml-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#818cf8"/></marker></defs>
        <rect x="10" y="34" width="106" height="58" rx="8" fill="rgba(99,102,241,0.14)" stroke="#6366f1"/>
        <text x="63" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">1. Problem</text>
        <text x="63" y="75" fill="#94a3b8" font-size="10" text-anchor="middle">Goal &amp; Metric</text>
        <line x1="116" y1="63" x2="136" y2="63" stroke="#818cf8" stroke-width="2" marker-end="url(#ml-arr)"/>

        <rect x="138" y="34" width="106" height="58" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/>
        <text x="191" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">2. Data + EDA</text>
        <text x="191" y="75" fill="#94a3b8" font-size="10" text-anchor="middle">Collect &amp; Inspect</text>
        <line x1="244" y1="63" x2="264" y2="63" stroke="#818cf8" stroke-width="2" marker-end="url(#ml-arr)"/>

        <rect x="266" y="34" width="106" height="58" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
        <text x="319" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">3. Prep &amp; Split</text>
        <text x="319" y="75" fill="#94a3b8" font-size="10" text-anchor="middle">Clean &amp; Features</text>
        <line x1="372" y1="63" x2="392" y2="63" stroke="#818cf8" stroke-width="2" marker-end="url(#ml-arr)"/>

        <rect x="394" y="34" width="112" height="58" rx="8" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6"/>
        <text x="450" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">4. Train &amp; Tune</text>
        <text x="450" y="75" fill="#94a3b8" font-size="10" text-anchor="middle">Baseline to Best</text>
        <line x1="506" y1="63" x2="526" y2="63" stroke="#818cf8" stroke-width="2" marker-end="url(#ml-arr)"/>

        <rect x="528" y="34" width="108" height="58" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b"/>
        <text x="582" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">5. Evaluate</text>
        <text x="582" y="75" fill="#94a3b8" font-size="10" text-anchor="middle">Test &amp; Error Check</text>
        <line x1="636" y1="63" x2="656" y2="63" stroke="#818cf8" stroke-width="2" marker-end="url(#ml-arr)"/>

        <rect x="658" y="34" width="112" height="58" rx="8" fill="rgba(244,63,94,0.14)" stroke="#f43f5e"/>
        <text x="714" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">6. Deploy/Monitor</text>
        <text x="714" y="75" fill="#94a3b8" font-size="10" text-anchor="middle">API &amp; Drift Loop</text>

        <path d="M 714 92 L 714 134 L 191 134 L 191 96" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ml-arr)"/>
        <text x="450" y="152" fill="#94a3b8" font-size="11" text-anchor="middle">Continuous Feedback Loop: Monitor real-world drift &amp; retrain with fresh data</text>
      </svg>`,
      'Real ML is iterative—evaluating errors or observing drift in production sends you back to improve data and features.'
    ),

    'gradient-descent': () => wrap(
      'How Gradient Descent Walks Downhill to Minimize Loss',
      `<svg viewBox="0 0 700 220" style="width:100%;max-width:700px;height:auto;display:block;margin:0 auto;">
        <line x1="60" y1="185" x2="640" y2="185" stroke="#475569" stroke-width="1.5"/>
        <line x1="80" y1="20" x2="80" y2="195" stroke="#475569" stroke-width="1.5"/>
        <path d="M 110 35 Q 350 265 590 35" fill="none" stroke="#818cf8" stroke-width="3"/>
        <circle cx="155" cy="76" r="8" fill="#f43f5e"/>
        <text x="155" y="60" fill="#fb7185" font-size="11" font-weight="700" text-anchor="middle">Start (High Loss)</text>
        <circle cx="235" cy="126" r="7" fill="#f59e0b"/>
        <circle cx="300" cy="147" r="7" fill="#38bdf8"/>
        <circle cx="350" cy="150" r="9" fill="#10b981"/>
        <text x="350" y="175" fill="#34d399" font-size="11.5" font-weight="700" text-anchor="middle">Minimum Loss (Best Weight)</text>
        <path d="M 164 82 L 226 121" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M 244 130 L 291 144" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="640" y="202" fill="#94a3b8" font-size="11" text-anchor="end">Weight (θ)</text>
        <text x="30" y="32" fill="#94a3b8" font-size="11">Loss</text>
      </svg>`,
      'Each step moves opposite to the slope (gradient): θ_new = θ_old − η × gradient.'
    ),

    'data-leakage': () => wrap(
      'Data Leakage vs Clean Preprocessing Pipeline',
      `<svg viewBox="0 0 760 210" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;">
        <rect x="16" y="16" width="350" height="178" rx="12" fill="rgba(244,63,94,0.08)" stroke="#f43f5e"/>
        <text x="34" y="42" fill="#fb7185" font-size="13" font-weight="700">✗ WRONG: Scale Before Splitting (Leakage)</text>
        <rect x="34" y="60" width="314" height="34" rx="6" fill="#1e293b"/>
        <text x="191" y="81" fill="#e2e8f0" font-size="11.5" text-anchor="middle">1. fit_transform(ALL Data) ← Test stats leak!</text>
        <rect x="34" y="106" width="314" height="34" rx="6" fill="#1e293b"/>
        <text x="191" y="127" fill="#e2e8f0" font-size="11.5" text-anchor="middle">2. Split Train / Test</text>
        <text x="34" y="168" fill="#fda4af" font-size="11">Result: Fake high test accuracy that fails in production.</text>

        <rect x="394" y="16" width="350" height="178" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981"/>
        <text x="412" y="42" fill="#34d399" font-size="13" font-weight="700">✓ RIGHT: Split First, Fit Only on Train</text>
        <rect x="412" y="60" width="314" height="34" rx="6" fill="#1e293b"/>
        <text x="569" y="81" fill="#e2e8f0" font-size="11.5" text-anchor="middle">1. Split Train / Test FIRST</text>
        <rect x="412" y="106" width="314" height="34" rx="6" fill="#1e293b"/>
        <text x="569" y="127" fill="#e2e8f0" font-size="11.5" text-anchor="middle">2. scaler.fit(Train) → transform(Train &amp; Test)</text>
        <text x="412" y="168" fill="#6ee7b7" font-size="11">Result: Honest test evaluation matching real deployment.</text>
      </svg>`,
      'Using Scikit-learn Pipeline guarantees scalers, encoders, and imputers only learn statistics from training folds.'
    ),

    'bias-variance': () => wrap(
      'Underfitting (High Bias) vs Good Fit vs Overfitting (High Variance)',
      `<svg viewBox="0 0 760 190" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;">
        <rect x="15" y="16" width="225" height="160" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b"/>
        <text x="127" y="38" fill="#fbbf24" font-size="12" font-weight="700" text-anchor="middle">Underfitting (Too Simple)</text>
        <line x1="40" y1="130" x2="215" y2="85" stroke="#fbbf24" stroke-width="2.5"/>
        <circle cx="55" cy="145" r="4" fill="#94a3b8"/><circle cx="95" cy="90" r="4" fill="#94a3b8"/><circle cx="145" cy="80" r="4" fill="#94a3b8"/><circle cx="195" cy="130" r="4" fill="#94a3b8"/>
        <text x="127" y="162" fill="#94a3b8" font-size="10.5" text-anchor="middle">High Train Error &amp; High Test Error</text>

        <rect x="267" y="16" width="225" height="160" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981"/>
        <text x="379" y="38" fill="#34d399" font-size="12" font-weight="700" text-anchor="middle">Balanced Good Fit</text>
        <path d="M 290 142 Q 379 48 468 140" fill="none" stroke="#34d399" stroke-width="2.5"/>
        <circle cx="305" cy="132" r="4" fill="#94a3b8"/><circle cx="350" cy="92" r="4" fill="#94a3b8"/><circle cx="405" cy="88" r="4" fill="#94a3b8"/><circle cx="452" cy="130" r="4" fill="#94a3b8"/>
        <text x="379" y="162" fill="#94a3b8" font-size="10.5" text-anchor="middle">Captures True Pattern cleanly</text>

        <rect x="520" y="16" width="225" height="160" rx="10" fill="rgba(244,63,94,0.08)" stroke="#f43f5e"/>
        <text x="632" y="38" fill="#fb7185" font-size="12" font-weight="700" text-anchor="middle">Overfitting (Memorized Noise)</text>
        <path d="M 540 142 L 560 72 L 585 135 L 615 65 L 650 132 L 685 75 L 718 135" fill="none" stroke="#fb7185" stroke-width="2.2"/>
        <circle cx="560" cy="72" r="4" fill="#94a3b8"/><circle cx="585" cy="135" r="4" fill="#94a3b8"/><circle cx="615" cy="65" r="4" fill="#94a3b8"/><circle cx="685" cy="75" r="4" fill="#94a3b8"/>
        <text x="632" y="162" fill="#94a3b8" font-size="10.5" text-anchor="middle">~0 Train Error, Poor Test Error</text>
      </svg>`,
      'Regularization, cross-validation, pruning, and more training data help move from overfitting to a balanced fit.'
    ),

    'bagging-boosting': () => wrap(
      'Ensemble Learning: Bagging (Parallel) vs Boosting (Sequential)',
      `<svg viewBox="0 0 760 200" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;">
        <rect x="16" y="14" width="350" height="172" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981"/>
        <text x="191" y="38" fill="#34d399" font-size="13" font-weight="700" text-anchor="middle">Bagging (e.g. Random Forest)</text>
        <rect x="36" y="56" width="85" height="40" rx="6" fill="#1e293b" stroke="#10b981"/><text x="78" y="80" fill="#e2e8f0" font-size="11" text-anchor="middle">Tree 1</text>
        <rect x="148" y="56" width="85" height="40" rx="6" fill="#1e293b" stroke="#10b981"/><text x="190" y="80" fill="#e2e8f0" font-size="11" text-anchor="middle">Tree 2</text>
        <rect x="260" y="56" width="85" height="40" rx="6" fill="#1e293b" stroke="#10b981"/><text x="302" y="80" fill="#e2e8f0" font-size="11" text-anchor="middle">Tree 3</text>
        <rect x="92" y="122" width="198" height="38" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10b981"/>
        <text x="191" y="145" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Average / Majority Vote</text>

        <rect x="394" y="14" width="350" height="172" rx="10" fill="rgba(99,102,241,0.08)" stroke="#6366f1"/>
        <text x="569" y="38" fill="#a5b4fc" font-size="13" font-weight="700" text-anchor="middle">Boosting (e.g. XGBoost / LightGBM)</text>
        <rect x="412" y="66" width="86" height="46" rx="6" fill="#1e293b" stroke="#6366f1"/><text x="455" y="88" fill="#e2e8f0" font-size="11" text-anchor="middle">Tree 1</text><text x="455" y="103" fill="#94a3b8" font-size="9.5" text-anchor="middle">Errors →</text>
        <rect x="524" y="66" width="86" height="46" rx="6" fill="#1e293b" stroke="#8b5cf6"/><text x="567" y="88" fill="#e2e8f0" font-size="11" text-anchor="middle">Tree 2</text><text x="567" y="103" fill="#94a3b8" font-size="9.5" text-anchor="middle">Fixes T1 →</text>
        <rect x="636" y="66" width="86" height="46" rx="6" fill="#1e293b" stroke="#06b6d4"/><text x="679" y="88" fill="#e2e8f0" font-size="11" text-anchor="middle">Tree 3</text><text x="679" y="103" fill="#94a3b8" font-size="9.5" text-anchor="middle">Fixes T2</text>
        <text x="569" y="148" fill="#94a3b8" font-size="11" text-anchor="middle">Weighted Sum of Sequential Corrections</text>
      </svg>`,
      'Bagging trains independent trees in parallel to cut variance; Boosting trains trees sequentially to fix previous mistakes.'
    ),

    'neural-network': () => wrap(
      'Multi-Layer Neural Network: Forward Pass & Backpropagation',
      `<svg viewBox="0 0 740 215" style="width:100%;max-width:740px;height:auto;display:block;margin:0 auto;">
        <text x="110" y="24" fill="#38bdf8" font-size="11.5" font-weight="700" text-anchor="middle">Input Layer</text>
        <text x="350" y="24" fill="#a5b4fc" font-size="11.5" font-weight="700" text-anchor="middle">Hidden Layer (ReLU)</text>
        <text x="590" y="24" fill="#34d399" font-size="11.5" font-weight="700" text-anchor="middle">Output &amp; Loss</text>

        <line x1="126" y1="68" x2="334" y2="58" stroke="#475569" stroke-width="1.5"/>
        <line x1="126" y1="68" x2="334" y2="108" stroke="#475569" stroke-width="1.5"/>
        <line x1="126" y1="68" x2="334" y2="158" stroke="#475569" stroke-width="1.5"/>
        <line x1="126" y1="148" x2="334" y2="58" stroke="#475569" stroke-width="1.5"/>
        <line x1="126" y1="148" x2="334" y2="108" stroke="#475569" stroke-width="1.5"/>
        <line x1="126" y1="148" x2="334" y2="158" stroke="#475569" stroke-width="1.5"/>

        <line x1="366" y1="58" x2="574" y2="108" stroke="#818cf8" stroke-width="1.8"/>
        <line x1="366" y1="108" x2="574" y2="108" stroke="#818cf8" stroke-width="1.8"/>
        <line x1="366" y1="158" x2="574" y2="108" stroke="#818cf8" stroke-width="1.8"/>

        <circle cx="110" cy="68" r="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><text x="110" y="72" fill="#e2e8f0" font-size="11" text-anchor="middle">x₁</text>
        <circle cx="110" cy="148" r="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><text x="110" y="152" fill="#e2e8f0" font-size="11" text-anchor="middle">x₂</text>

        <circle cx="350" cy="58" r="16" fill="#0f172a" stroke="#8b5cf6" stroke-width="2"/><text x="350" y="62" fill="#e2e8f0" font-size="11" text-anchor="middle">h₁</text>
        <circle cx="350" cy="108" r="16" fill="#0f172a" stroke="#8b5cf6" stroke-width="2"/><text x="350" y="112" fill="#e2e8f0" font-size="11" text-anchor="middle">h₂</text>
        <circle cx="350" cy="158" r="16" fill="#0f172a" stroke="#8b5cf6" stroke-width="2"/><text x="350" y="162" fill="#e2e8f0" font-size="11" text-anchor="middle">h₃</text>

        <circle cx="590" cy="108" r="18" fill="#0f172a" stroke="#10b981" stroke-width="2.5"/><text x="590" y="112" fill="#34d399" font-size="11" font-weight="700" text-anchor="middle">ŷ</text>

        <path d="M 110 192 L 590 192" stroke="#10b981" stroke-width="2"/>
        <text x="350" y="186" fill="#34d399" font-size="10.5" text-anchor="middle">Forward Pass (Predictions) →</text>
        <path d="M 590 208 L 110 208" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="350" y="203" fill="#fb7185" font-size="10.5" text-anchor="middle">← Backpropagation (Chain-Rule Gradients)</text>
      </svg>`,
      'Forward pass turns inputs into predictions; backpropagation sends the error signal backward to adjust every weight.'
    ),

    'cnn-flow': () => wrap(
      'CNN Pipeline: Convolution → ReLU → Pooling → Classifier',
      `<svg viewBox="0 0 760 165" style="width:100%;max-width:760px;height:auto;display:block;margin:0 auto;">
        <rect x="18" y="34" width="110" height="86" rx="8" fill="#1e293b" stroke="#38bdf8"/>
        <text x="73" y="72" fill="#38bdf8" font-size="11.5" font-weight="700" text-anchor="middle">Input Image</text>
        <text x="73" y="90" fill="#94a3b8" font-size="10" text-anchor="middle">H × W × 3</text>
        <text x="148" y="80" fill="#818cf8" font-size="18" text-anchor="middle">→</text>

        <rect x="168" y="34" width="135" height="86" rx="8" fill="rgba(99,102,241,0.14)" stroke="#6366f1"/>
        <text x="235" y="68" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Conv2D + ReLU</text>
        <text x="235" y="86" fill="#94a3b8" font-size="10" text-anchor="middle">Edge / Texture Filters</text>
        <text x="323" y="80" fill="#818cf8" font-size="18" text-anchor="middle">→</text>

        <rect x="342" y="34" width="125" height="86" rx="8" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6"/>
        <text x="404" y="68" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">MaxPool2D</text>
        <text x="404" y="86" fill="#94a3b8" font-size="10" text-anchor="middle">Shrinks H, W by 2×</text>
        <text x="487" y="80" fill="#818cf8" font-size="18" text-anchor="middle">→</text>

        <rect x="506" y="34" width="105" height="86" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b"/>
        <text x="558" y="68" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Flatten / GAP</text>
        <text x="558" y="86" fill="#94a3b8" font-size="10" text-anchor="middle">1D Feature Vector</text>
        <text x="630" y="80" fill="#818cf8" font-size="18" text-anchor="middle">→</text>

        <rect x="648" y="34" width="96" height="86" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
        <text x="696" y="68" fill="#34d399" font-size="11.5" font-weight="700" text-anchor="middle">Linear Head</text>
        <text x="696" y="86" fill="#94a3b8" font-size="10" text-anchor="middle">Class Probs</text>
      </svg>`,
      'Early layers detect simple edges and corners; deeper layers combine them into shapes and objects.'
    ),

    'transformer-attention': () => wrap(
      'Transformer Self-Attention: Query, Key & Value',
      `<svg viewBox="0 0 740 190" style="width:100%;max-width:740px;height:auto;display:block;margin:0 auto;">
        <rect x="20" y="64" width="110" height="58" rx="8" fill="#1e293b" stroke="#38bdf8"/>
        <text x="75" y="90" fill="#38bdf8" font-size="11.5" font-weight="700" text-anchor="middle">Token + Pos</text>
        <text x="75" y="106" fill="#94a3b8" font-size="10" text-anchor="middle">Embeddings</text>

        <line x1="130" y1="80" x2="185" y2="42" stroke="#6366f1" stroke-width="1.5"/>
        <line x1="130" y1="93" x2="185" y2="93" stroke="#8b5cf6" stroke-width="1.5"/>
        <line x1="130" y1="106" x2="185" y2="144" stroke="#10b981" stroke-width="1.5"/>

        <rect x="186" y="22" width="90" height="38" rx="6" fill="rgba(99,102,241,0.16)" stroke="#6366f1"/><text x="231" y="45" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Q (Query)</text>
        <rect x="186" y="74" width="90" height="38" rx="6" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6"/><text x="231" y="97" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">K (Key)</text>
        <rect x="186" y="126" width="90" height="38" rx="6" fill="rgba(16,185,129,0.16)" stroke="#10b981"/><text x="231" y="149" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">V (Value)</text>

        <rect x="330" y="34" width="160" height="68" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b"/>
        <text x="410" y="62" fill="#fbbf24" font-size="11.5" font-weight="700" text-anchor="middle">Softmax(QKᵀ / √d_k)</text>
        <text x="410" y="82" fill="#94a3b8" font-size="10" text-anchor="middle">Attention Weights (Who relates)</text>

        <line x1="276" y1="41" x2="328" y2="58" stroke="#6366f1" stroke-width="1.5"/>
        <line x1="276" y1="93" x2="328" y2="78" stroke="#8b5cf6" stroke-width="1.5"/>
        <line x1="276" y1="145" x2="544" y2="105" stroke="#10b981" stroke-width="1.5"/>
        <line x1="490" y1="68" x2="544" y2="85" stroke="#f59e0b" stroke-width="1.8"/>

        <rect x="546" y="64" width="174" height="58" rx="8" fill="rgba(16,185,129,0.16)" stroke="#10b981"/>
        <text x="633" y="89" fill="#34d399" font-size="11.5" font-weight="700" text-anchor="middle">Context-Aware Output</text>
        <text x="633" y="106" fill="#94a3b8" font-size="10" text-anchor="middle">Weighted Sum of Values</text>
      </svg>`,
      'Each word uses Query to score how much attention to pay to every other word Key, then blends their Value vectors.'
    ),

    'mlops-architecture': () => wrap(
      'Production MLOps Architecture: Train → Track → Package → Serve → Monitor',
      `<svg viewBox="0 0 770 165" style="width:100%;max-width:770px;height:auto;display:block;margin:0 auto;">
        <rect x="14" y="34" width="128" height="66" rx="8" fill="rgba(99,102,241,0.14)" stroke="#6366f1"/>
        <text x="78" y="63" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">Train Pipeline</text>
        <text x="78" y="81" fill="#94a3b8" font-size="10" text-anchor="middle">Sklearn / PyTorch</text>

        <rect x="168" y="34" width="128" height="66" rx="8" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6"/>
        <text x="232" y="63" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">MLflow Registry</text>
        <text x="232" y="81" fill="#94a3b8" font-size="10" text-anchor="middle">Metrics + Artifacts</text>

        <rect x="322" y="34" width="132" height="66" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/>
        <text x="388" y="63" fill="#e2e8f0" font-size="11.5" font-weight="700" text-anchor="middle">FastAPI + Docker</text>
        <text x="388" y="81" fill="#94a3b8" font-size="10" text-anchor="middle">/predict Container</text>

        <rect x="480" y="34" width="126" height="66" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
        <text x="543" y="63" fill="#34d399" font-size="11.5" font-weight="700" text-anchor="middle">Cloud Hosting</text>
        <text x="543" y="81" fill="#94a3b8" font-size="10" text-anchor="middle">AWS / GCP / K8s</text>

        <rect x="632" y="34" width="124" height="66" rx="8" fill="rgba(244,63,94,0.14)" stroke="#f43f5e"/>
        <text x="694" y="63" fill="#fb7185" font-size="11.5" font-weight="700" text-anchor="middle">Drift Monitor</text>
        <text x="694" y="81" fill="#94a3b8" font-size="10" text-anchor="middle">Logs &amp; Retrain</text>

        <line x1="142" y1="67" x2="168" y2="67" stroke="#818cf8" stroke-width="2"/>
        <line x1="296" y1="67" x2="322" y2="67" stroke="#818cf8" stroke-width="2"/>
        <line x1="454" y1="67" x2="480" y2="67" stroke="#818cf8" stroke-width="2"/>
        <line x1="606" y1="67" x2="632" y2="67" stroke="#818cf8" stroke-width="2"/>
        <path d="M 694 100 L 694 136 L 78 136 L 78 100" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="388" y="152" fill="#94a3b8" font-size="10.5" text-anchor="middle">Scheduled / Drift-Triggered Retraining</text>
      </svg>`,
      'Saving the full preprocessing + model pipeline ensures training and serving never diverge.'
    )
  };

  function render(diagramId) {
    if (!diagramId || !DIAGRAMS[diagramId]) return '';
    return DIAGRAMS[diagramId]();
  }

  return { render, has: id => Boolean(DIAGRAMS[id]) };
})();
