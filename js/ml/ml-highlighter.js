/**
 * MLForge Machine Learning Lightweight Syntax Highlighter & Copy Helper
 * Supports Python (NumPy, Pandas, Scikit-learn, PyTorch, TF, XGBoost, SHAP, MLflow),
 * Bash, JSON, YAML, SQL, and Dockerfile with safe ID-mapped copy buttons.
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};

MLForge.ml.highlight = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightPython(code) {
    const tokens = [];
    const save = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000MLTOK${idx}\u0000`;
    };

    let out = escapeHtml(code);

    // 1. Triple-quoted & single/double strings
    out = out.replace(/("""[\s\S]*?"""|'''[\s\S]*?'''|[rfbRFB]?"(?:\\.|[^"\n])*"|[rfbRFB]?'(?:\\.|[^'\n])*')/g, m => save('tok-str', m));

    // 2. Comments
    out = out.replace(/(#[^\n]*)/g, m => save('tok-cmt', m));

    // 3. Decorators
    out = out.replace(/^([ \t]*)(@[A-Za-z_][A-Za-z0-9_.]*)/gm, (_, sp, dec) => `${sp}${save('tok-dec', dec)}`);

    // 4. Python Keywords
    out = out.replace(/\b(async|await|def|class|return|import|from|as|if|elif|else|for|while|in|is|not|and|or|try|except|finally|raise|with|yield|pass|break|continue|lambda|True|False|None|nonlocal|global|assert|del)\b/g, m => save('tok-kw', m));

    // 5. Common ML/DL Classes & Libraries
    out = out.replace(/\b(np|pd|plt|sns|tf|torch|nn|optim|F|xgb|lgb|CatBoostClassifier|CatBoostRegressor|LinearRegression|Ridge|Lasso|ElasticNet|LogisticRegression|DecisionTreeClassifier|DecisionTreeRegressor|RandomForestClassifier|RandomForestRegressor|GradientBoostingClassifier|GradientBoostingRegressor|KNeighborsClassifier|SVC|SVR|GaussianNB|MultinomialNB|KMeans|DBSCAN|AgglomerativeClustering|PCA|TSNE|IsolationForest|StandardScaler|MinMaxScaler|RobustScaler|OneHotEncoder|OrdinalEncoder|SimpleImputer|ColumnTransformer|Pipeline|GridSearchCV|RandomizedSearchCV|StratifiedKFold|KFold|TimeSeriesSplit|train_test_split|cross_val_score|SMOTE|FastAPI|BaseModel|Field|joblib|pickle|mlflow|shap|DataFrame|Series|Module|Dataset|DataLoader|Sequential|Dense|Conv2D|MaxPooling2D|Linear|ReLU|Sigmoid|CrossEntropyLoss|MSELoss|Adam|AdamW|SGD)\b/g, m => save('tok-cls', m));

    // 6. Numbers
    out = out.replace(/\b(\d+(?:\.\d+)?(?:e[+-]?\d+)?)\b/gi, m => save('tok-num', m));

    // 7. Restore tokens
    out = out.replace(/\u0000MLTOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function highlightJson(code) {
    let out = escapeHtml(code);
    out = out.replace(/("(?:\\.|[^"])*")(\s*:)/g, '<span class="tok-key">$1</span>$2');
    out = out.replace(/(:\s*)("(?:\\.|[^"])*")/g, '$1<span class="tok-str">$2</span>');
    out = out.replace(/\b(true|false|null)\b/g, '<span class="tok-kw">$1</span>');
    out = out.replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    return out;
  }

  function highlightBash(code) {
    const tokens = [];
    const save = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000MLTOK${idx}\u0000`;
    };
    let out = escapeHtml(code);
    out = out.replace(/(#[^\n]*)/g, m => save('tok-cmt', m));
    out = out.replace(/("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g, m => save('tok-str', m));
    out = out.replace(/\b(pip|uv|python|python3|jupyter|docker|uvicorn|mlflow|curl|mkdir|cd|export|git|pytest|FROM|WORKDIR|COPY|RUN|EXPOSE|CMD|ENV)\b/g, m => save('tok-kw', m));
    out = out.replace(/\u0000MLTOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function highlightCode(code, lang = 'python') {
    const l = (lang || 'python').toLowerCase();
    if (l === 'python' || l === 'py') return highlightPython(code);
    if (l === 'json') return highlightJson(code);
    if (l === 'bash' || l === 'sh' || l === 'shell' || l === 'dockerfile' || l === 'yaml') return highlightBash(code);
    return escapeHtml(code);
  }

  const codeStore = new Map();
  let codeCounter = 0;

  function renderBlock(code, lang = 'python', label = '') {
    const cleanCode = (code || '').trim();
    const id = `ml-code-${++codeCounter}`;
    codeStore.set(id, cleanCode);
    const displayLabel = label || lang.toUpperCase();

    return `
      <div class="ml-code-block no-math">
        <div class="ml-code-header">
          <span class="ml-code-lang">${escapeHtml(displayLabel)}</span>
          <button type="button" class="ml-copy-btn" onclick="MLForge.ml.highlight.copyById('${id}', this)">Copy Code</button>
        </div>
        <pre class="ml-code-pre no-math"><code>${highlightCode(cleanCode, lang)}</code></pre>
      </div>
    `;
  }

  function copyById(id, btn) {
    const text = codeStore.get(id) || '';
    if (window.MLForge && MLForge.ui && MLForge.ui.copyToClipboard) {
      MLForge.ui.copyToClipboard(text, 'Code copied to clipboard!');
    }
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = orig; }, 1500);
    }
  }

  return {
    escapeHtml,
    highlightCode,
    renderBlock,
    copyById
  };
})();
