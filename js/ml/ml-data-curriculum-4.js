window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};
window.MLForge.ml.data = window.MLForge.ml.data || {};
MLForge.ml.data.curriculumPart4 = [
  // =========================================================================
  // MODULE 10: MODEL TRAINING & EVALUATION (Lessons 58 - 64)
  // =========================================================================
  {
    id: "ml-eval-train-predict",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 58,
    title: "Training, Baselines & Error Analysis",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Learn the disciplined ML workflow: start with a simple baseline model, train real models with fit and predict, and inspect actual mistakes through error analysis before tuning.",
    checklist: [
      "Build a fast, honest baseline (such as DummyClassifier or DummyRegressor) before trying complex models",
      "Understand what happens inside model.fit() and model.predict() during training and inference",
      "Perform systematic error analysis by slicing the worst mistakes on validation data",
      "Use learning gains over the baseline to decide whether to collect better data, engineer features, or change models"
    ],
    whatIsIt: `
      <p><strong>Training</strong> is the phase where a machine learning algorithm studies example inputs and their known answers so it can adjust its internal numbers (parameters) to make accurate guesses. <strong>Prediction (inference)</strong> is when the trained model takes brand-new inputs it has never seen before and outputs an estimate.</p>
      <p>A <strong>baseline model</strong> is the simplest possible benchmark—like always guessing the average house price or the most common category. <strong>Error analysis</strong> is the detective work of looking at the specific rows where your model was most wrong to discover why it failed.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Before training for a marathon with fancy carbon-plated shoes, you first time yourself jogging around the block in regular sneakers (your <em>baseline</em>). After every practice run, you review which mile slowed you down and why (<em>error analysis</em>) instead of blindly buying new gear.
      </div>
    `,
    whyNeedIt: `
      <p>Many beginners jump straight to complex algorithms like XGBoost or deep neural networks and celebrate when they see "85% accuracy." Without a baseline, that number is meaningless—if 85% of your emails are not spam, a dummy rule that always says "not spam" also gets 85% accuracy while catching zero spam!</p>
      <div class="ml-callout-warning">
        <strong>Never skip the baseline:</strong> A baseline proves your data pipeline works end-to-end, sets a minimum score any real model must beat, and prevents you from wasting hours tuning a model that is barely smarter than random guessing.
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>Split your data first:</strong> Set aside a test set (and a validation set) before touching any model so you can measure honest performance on unseen data.</li>
        <li><strong>Train a Dummy Baseline:</strong> Use Scikit-learn's <code>DummyClassifier</code> or <code>DummyRegressor</code> to record the "zero-effort" score (e.g., predicting the training mean or majority class).</li>
        <li><strong>Train a simple real model:</strong> Fit a fast, interpretable model like <code>LinearRegression</code> or <code>LogisticRegression</code> using <code>model.fit(X_train, y_train)</code>.</li>
        <li><strong>Inspect the worst errors:</strong> Run <code>model.predict(X_val)</code>, calculate each row's residual (error = actual minus predicted), sort from largest error to smallest, and examine the top 10–20 mistakes.</li>
        <li><strong>Fix the root cause:</strong> Group mistakes into buckets (e.g., missing values, outliers, rare categories, or label noise) and iterate on data quality or features before trying heavier models.</li>
      </ol>
    `,
    realWorldExample: `
      <p>Imagine building a delivery-time predictor for a food app. Your <code>DummyRegressor</code> (always guessing the 32-minute average) gets a Mean Absolute Error of <strong>9.5 minutes</strong>. A quick Ridge Regression model drops the error to <strong>6.1 minutes</strong>. When you run error analysis on the 15 worst predictions, you notice 12 of them happened during heavy rainstorms—a feature you had not included yet. Adding a simple <code>is_raining</code> column drops the error to <strong>4.3 minutes</strong>, beating any fancy model trained without weather data.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Tool / Method</th>
              <th>Goal</th>
              <th>What Good Looks Like</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Dummy Baseline</strong></td>
              <td><code>DummyRegressor</code> / <code>DummyClassifier</code></td>
              <td>Verify pipeline &amp; set minimum bar</td>
              <td>Fast (&lt;1 sec), reproducible benchmark score</td>
            </tr>
            <tr>
              <td><strong>2. Simple Model</strong></td>
              <td>Linear / Logistic / Shallow Tree</td>
              <td>Confirm real signal exists in features</td>
              <td>Noticeably beats dummy baseline on validation data</td>
            </tr>
            <tr>
              <td><strong>3. Error Analysis</strong></td>
              <td>Sort largest residuals / inspect misclassified rows</td>
              <td>Find patterns in the biggest mistakes</td>
              <td>Clear list of missing signals, outliers, or bad labels</td>
            </tr>
            <tr>
              <td><strong>4. Targeted Iteration</strong></td>
              <td>Add features, clean labels, or upgrade model</td>
              <td>Fix highest-impact error category first</td>
              <td>Steady, measurable validation improvement</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>During training, a model chooses parameters \\(\\theta\\) to minimize the average error across \\(n\\) training examples, where \\(y_i\\) is the true answer and \\(\\hat{y}_i = f_\\theta(x_i)\\) is the model's prediction:</p>
        \\[ \\theta^* = \\arg\\min_{\\theta} \\frac{1}{n} \\sum_{i=1}^{n} L\\big(y_i,\\, f_\\theta(x_i)\\big) \\]
        <p>For error analysis on regression, we examine the <strong>residual</strong> (individual mistake) for each validation point:</p>
        \\[ r_i = y_i - \\hat{y}_i \\]
        <p>Sorting validation rows by \\(|r_i|\\) from largest to smallest immediately highlights which examples confuse the model most.</p>
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error

# 1. Load data and split into train and validation sets
data = fetch_california_housing(as_frame=True)
X_train, X_val, y_train, y_val = train_test_split(
    data.data, data.target, test_size=0.2, random_state=42
)

# 2. Baseline model: always predicts the training median price
baseline = DummyRegressor(strategy="median")
baseline.fit(X_train, y_train)
base_preds = baseline.predict(X_val)
print(f"Baseline MAE: {mean_absolute_error(y_val, base_preds):.3f}")

# 3. Simple real model: Ridge regression
model = Ridge(alpha=1.0)
model.fit(X_train, y_train)
val_preds = model.predict(X_val)
print(f"Ridge MAE:    {mean_absolute_error(y_val, val_preds):.3f}")

# 4. Error analysis: inspect the 5 worst validation mistakes
analysis = X_val.copy()
analysis["actual"] = y_val
analysis["predicted"] = np.round(val_preds, 3)
analysis["abs_error"] = np.abs(analysis["actual"] - analysis["predicted"])

worst_5 = analysis.sort_values("abs_error", ascending=False).head(5)
print("\\nTop 5 largest errors:")
print(worst_5[["MedInc", "HouseAge", "AveRooms", "actual", "predicted", "abs_error"]])`,
    codeLang: "python",
    codeLineByLine: [
      { code: "X_train, X_val, y_train, y_val = train_test_split(...)", desc: "Splits data into 80% training and 20% unseen validation rows using a fixed seed for repeatability." },
      { code: "baseline = DummyRegressor(strategy=\"median\")", desc: "Creates a zero-intelligence baseline that always guesses the median training house value." },
      { code: "model = Ridge(alpha=1.0); model.fit(X_train, y_train)", desc: "Trains a simple regularized linear model on the training set only." },
      { code: "val_preds = model.predict(X_val)", desc: "Generates predictions on the held-out validation rows to measure honest generalization." },
      { code: "analysis.sort_values(\"abs_error\", ascending=False).head(5)", desc: "Ranks validation rows by error size so you can inspect why the biggest misses occurred." }
    ],
    practicalExample: `
      <p>When you run this script on California Housing (prices in units of $100,000), the Dummy median baseline scores around <strong>0.878 MAE</strong> (~$87,800 average error). Ridge Regression immediately drops that to roughly <strong>0.533 MAE</strong> (~$53,300). Looking at the top 5 errors reveals rows where <code>AveRooms</code> is unrealistically huge (e.g., 50+ rooms, likely hotels or data glitches) or where prices are capped at <code>5.00001</code>—telling you immediately that capping and outlier handling will improve accuracy more than blind hyperparameter tuning.</p>
    `,
    commonMistakes: [
      { mistake: "Evaluating a model on the same training data it learned from.", fix: "Always evaluate on a separate validation or test split so memorized answers do not fool you." },
      { mistake: "Jumping straight to deep learning or massive ensembles without a baseline.", fix: "Always run DummyRegressor/DummyClassifier and a fast linear or tree baseline first." },
      { mistake: "Tweaking hyperparameters blindly when accuracy stalls.", fix: "Read 20 worst validation errors first; missing features or dirty labels are usually the real bottleneck." }
    ],
    whereUsed: [
      "E-commerce price estimation (benchmarking against category median prices)",
      "Spam & abuse detection (ensuring ML beats simple keyword blocklists)",
      "Healthcare triage models (auditing false negatives via clinician error review)",
      "Customer churn prediction (analyzing which customer segments the model misjudges)"
    ],
    interviewQuestions: [
      { q: "Why should you always build a dummy baseline before training a complex model?", a: "A baseline verifies that your data pipeline works, establishes a minimum bar (especially important on imbalanced data where 95% accuracy might be trivial), and tells you how much real value your ML model adds." },
      { q: "How do you conduct error analysis on a classification model?", a: "Collect validation examples where the predicted probability strongly disagreed with the true label, group them by error type or metadata (e.g., region, device, text length), and look for shared patterns such as mislabeled data or missing features." }
    ],
    practiceQuestions: [
      { q: "If a fraud dataset has 99% legitimate transactions and 1% fraud, what accuracy does DummyClassifier(strategy='most_frequent') achieve?", a: "It achieves 99% accuracy while catching 0% of fraud—showing why a baseline prevents misleading accuracy scores." },
      { q: "What is the residual of a data point whose true value is 120 and predicted value is 105?", a: "The residual is 120 - 105 = +15 (and the absolute error is 15)." }
    ],
    miniAssignment: {
      title: "Baseline & Mistake Detective",
      task: "Load Scikit-learn's load_breast_cancer dataset, compare DummyClassifier(strategy='most_frequent') against LogisticRegression(max_iter=5000), and print the exact rows in X_val that LogisticRegression misclassified.",
      hint: "Use val_preds != y_val as a boolean mask on X_val to display only the wrong predictions."
    },
    relatedTopicIds: ["ml-eval-loss-cost", "ml-eval-bias-variance", "ml-eval-reg-metrics", "ml-eval-clf-metrics"]
  },

  {
    id: "ml-eval-loss-cost",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 59,
    title: "Loss & Cost Functions (MSE, MAE, Huber, Log Loss)",
    level: "Intermediate",
    readTime: "12 min",
    summary: "Understand how loss functions score a single mistake, how cost functions average mistakes across a dataset, and how to pick between MSE, MAE, Huber, and Log Loss.",
    checklist: [
      "Tell the difference between a per-sample loss function and a dataset-wide cost function",
      "Choose between MSE, MAE, and Huber loss based on whether outliers are errors or important extremes",
      "Understand why Log Loss (Binary Cross-Entropy) heavily punishes confident wrong predictions",
      "Connect the choice of loss function directly to what the model learns during gradient descent"
    ],
    whatIsIt: `
      <p>A <strong>loss function</strong> is a scorecard that measures how wrong a model's prediction is on a <em>single</em> example. A <strong>cost function</strong> (or objective function) is simply the average of all those individual losses across the entire training batch or dataset.</p>
      <p>During training, optimization algorithms like gradient descent try to shrink this cost as low as possible. Choosing the right loss function tells the model <em>what kind of mistakes matter most</em>.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Think of a driving test. Missing a stop sign by 1 foot is a small penalty, while hitting a curb is a huge penalty. A loss function is the exact point-deduction rulebook the examiner uses to train you to drive safely.
      </div>
    `,
    whyNeedIt: `
      <p>If you use the wrong loss function, your model learns the wrong behavior. For instance, Mean Squared Error (MSE) squares every error—so one corrupted outlier row with a 100x error creates a 10,000x penalty, pulling the entire regression line away from normal data points. Meanwhile, Mean Absolute Error (MAE) ignores outlier scale, and Log Loss turns raw probabilities into sharp confidence calibration.</p>
      <div class="ml-callout-tip">
        <strong>Rule of thumb:</strong> Use <strong>MSE</strong> when big mistakes are unacceptable and data is clean, <strong>MAE</strong> when outliers are noisy glitches, <strong>Huber</strong> for a balanced middle ground, and <strong>Log Loss</strong> for probability classification.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>MSE (Mean Squared Error / L2 Loss):</strong> Squares each error <code>(y - y_hat)^2</code>. Smooth and easy to differentiate, so optimization is fast, but very sensitive to outliers.</li>
        <li><strong>MAE (Mean Absolute Error / L1 Loss):</strong> Takes <code>|y - y_hat|</code>. Treats all errors linearly, making it robust to outliers, though its slope jumps abruptly at zero.</li>
        <li><strong>Huber Loss:</strong> Acts like smooth MSE for small errors (within threshold <code>delta</code>) and switches to linear MAE for large errors—combining outlier safety with smooth gradients.</li>
        <li><strong>Log Loss (Binary Cross-Entropy):</strong> Used for classification probabilities between 0 and 1. If the true label is 1 and you predict 0.99, loss is tiny (~0.01). If you predict 0.01 (confidently wrong), <code>-log(0.01)</code> explodes to 4.6!</li>
      </ul>
    `,
    realWorldExample: `
      <p>Suppose you predict monthly electricity bills. Most homes spend $80–$180, but two industrial warehouses in your dataset accidentally got labeled as residential homes with $4,500 bills. A model trained with <strong>MSE</strong> will skew upward and overcharge predictions for every normal house because squaring a $4,350 error dominates the gradient. Switching to <strong>Huber Loss</strong> (with <code>delta=50</code>) keeps predictions accurate for typical households without letting the two weird rows hijack the model.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Loss Function</th>
              <th>Task</th>
              <th>Outlier Sensitivity</th>
              <th>Key Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>MSE (L2)</strong></td>
              <td>Regression</td>
              <td>High (squares errors)</td>
              <td>Model aims for the conditional <em>mean</em>; smooth gradient everywhere</td>
            </tr>
            <tr>
              <td><strong>MAE (L1)</strong></td>
              <td>Regression</td>
              <td>Low (linear errors)</td>
              <td>Model aims for the conditional <em>median</em>; resists extreme glitches</td>
            </tr>
            <tr>
              <td><strong>Huber Loss</strong></td>
              <td>Regression</td>
              <td>Moderate (capped slope)</td>
              <td>Quadratic near 0 (smooth), linear far from 0 (robust)</td>
            </tr>
            <tr>
              <td><strong>Log Loss (Cross-Entropy)</strong></td>
              <td>Classification</td>
              <td>High for confident misses</td>
              <td>Rewards well-calibrated probabilities; penalizes 99% wrong guesses harshly</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>Given \\(n\\) examples with true target \\(y_i\\) and prediction \\(\\hat{y}_i\\):</p>
        \\[ \\text{MSE} = \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2 \\qquad \\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n}|y_i - \\hat{y}_i| \\]
        <p><strong>Huber Loss</strong> uses a cutoff \\(\\delta\\) (for residual \\(a = y_i - \\hat{y}_i\\)):</p>
        \\[ L_\\delta(a) = \\begin{cases} \\frac{1}{2}a^2 & \\text{if } |a| \\le \\delta \\\\ \\delta\\big(|a| - \\frac{1}{2}\\delta\\big) & \\text{if } |a| > \\delta \\end{cases} \\]
        <p><strong>Binary Log Loss</strong> for true class \\(y_i \\in \\{0, 1\\}\\) and predicted probability \\(p_i \\in (0, 1)\\):</p>
        \\[ \\text{LogLoss} = -\\frac{1}{n}\\sum_{i=1}^{n}\\Big[y_i \\log(p_i) + (1 - y_i)\\log(1 - p_i)\\Big] \\]
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.metrics import mean_squared_error, mean_absolute_error, log_loss

# Compare regression losses with and without an outlier
y_true = np.array([10.0, 12.0, 15.0, 14.0, 100.0])  # 100.0 is an extreme outlier
y_pred = np.array([11.0, 11.5, 14.0, 15.0, 16.0])

def huber_loss(y, y_hat, delta=5.0):
    err = np.abs(y - y_hat)
    quad = np.minimum(err, delta)
    lin = err - quad
    return np.mean(0.5 * quad ** 2 + delta * lin)

print(f"MSE:   {mean_squared_error(y_true, y_pred):.2f}")
print(f"MAE:   {mean_absolute_error(y_true, y_pred):.2f}")
print(f"Huber: {huber_loss(y_true, y_pred, delta=5.0):.2f}")

# Compare Binary Log Loss on confident vs cautious wrong predictions
y_cls = np.array([1, 0, 1])
probs_good = np.array([0.92, 0.08, 0.85])
probs_overconfident_miss = np.array([0.92, 0.08, 0.01])  # 3rd sample is confidently wrong!

print(f"Log Loss (good):  {log_loss(y_cls, probs_good):.4f}")
print(f"Log Loss (miss):  {log_loss(y_cls, probs_overconfident_miss):.4f}")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "y_true = np.array([10.0, 12.0, 15.0, 14.0, 100.0])", desc: "Simulates four normal targets plus one extreme outlier (100.0)." },
      { code: "quad = np.minimum(err, delta); lin = err - quad", desc: "Splits each absolute error into a small quadratic piece (up to delta) and a linear tail beyond delta." },
      { code: "mean_squared_error(y_true, y_pred)", desc: "Squares the 84-unit outlier gap to 7,056, blowing up the average MSE to over 1,400." },
      { code: "log_loss(y_cls, probs_overconfident_miss)", desc: "Shows how predicting 0.01 when the true class is 1 causes Log Loss to spike dramatically." }
    ],
    practicalExample: `
      <p>Running the snippet prints roughly: <strong>MSE: 1411.85</strong>, <strong>MAE: 17.70</strong>, and <strong>Huber: 81.90</strong>. That single outlier inflated MSE nearly 80x more than MAE! Meanwhile, in the classification check, <code>probs_good</code> scores a tiny Log Loss (~<strong>0.11</strong>), while changing just one probability from 0.85 to 0.01 jumps Log Loss to ~<strong>1.59</strong>—proving why Log Loss forces classifiers to avoid overconfident blunders.</p>
    `,
    commonMistakes: [
      { mistake: "Using accuracy as a training loss function.", fix: "Accuracy is a flat step function (zero slope almost everywhere), so gradient descent cannot use it; train with Log Loss instead." },
      { mistake: "Optimizing MSE when your evaluation metric is MAE (or vice versa) on skewed targets.", fix: "Match your training loss to your business goal—for example, use HuberRegressor or L1 loss when predicting skewed incomes." },
      { mistake: "Passing raw model logits or class labels (0/1) directly to log_loss when probabilities are expected.", fix: "Always pass calibrated probabilities from predict_proba()[:, 1] (clipped away from exact 0 or 1)." }
    ],
    whereUsed: [
      "Training Linear, Ridge, and Huber regression models on tabular business data",
      "Calibrating click-through rate (CTR) probabilities in ad systems using Log Loss",
      "Object-detection bounding-box regression (Smooth L1 / Huber loss)",
      "Neural network binary and multi-class classification heads (Cross-Entropy)"
    ],
    interviewQuestions: [
      { q: "What is the difference between a loss function and a cost function?", a: "A loss function measures the error for a single training sample, whereas a cost function aggregates (usually averages) the loss across the whole batch or dataset, sometimes plus a regularization penalty." },
      { q: "Why does MSE push a model toward the mean while MAE pushes toward the median?", a: "The point that minimizes the sum of squared distances to a set of numbers is the arithmetic mean; the point that minimizes the sum of absolute distances is the median." }
    ],
    practiceQuestions: [
      { q: "If a single sample has true value y = 10 and prediction y_hat = 7, what are its squared error and absolute error?", a: "Squared error is (10 - 7)^2 = 9, and absolute error is |10 - 7| = 3." },
      { q: "What happens to Log Loss if a model predicts probability 0.0001 for an event that actually happens (y = 1)?", a: "The loss is -log(0.0001) ≈ 9.21, a massive penalty that teaches the model never to be 99.99% sure unless it is right." }
    ],
    miniAssignment: {
      title: "Outlier Stress Test",
      task: "Train both LinearRegression (MSE) and HuberRegressor on synthetic data y = 3*x + 5 + noise, then add 3 extreme outlier points and compare which line stays closer to the true slope of 3.",
      hint: "Import HuberRegressor from sklearn.linear_model and print model.coef_[0] for both models before and after adding outliers."
    },
    relatedTopicIds: ["ml-eval-train-predict", "ml-eval-reg-metrics", "ml-eval-clf-metrics", "ml-fe-transformation"]
  },

  {
    id: "ml-eval-bias-variance",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 60,
    title: "Overfitting, Underfitting & Bias-Variance Tradeoff",
    level: "Intermediate",
    readTime: "13 min",
    summary: "Diagnose whether your model is too simple (underfitting / high bias) or memorizing noise (overfitting / high variance), and learn exact levers to reach the sweet spot.",
    checklist: [
      "Identify underfitting vs. overfitting by comparing training error against validation error",
      "Explain bias (wrong assumptions/too simple) and variance (oversensitivity to training noise) in plain English",
      "Apply concrete fixes for high bias (richer features, less regularization) vs. high variance (more data, stronger regularization, simpler trees)",
      "Read a validation curve to spot the optimal model complexity"
    ],
    whatIsIt: `
      <p><strong>Underfitting (High Bias)</strong> happens when a model is too rigid or simple to capture the real pattern—like trying to draw a straight line through a U-shaped curve. It scores poorly on <em>both</em> training and validation data.</p>
      <p><strong>Overfitting (High Variance)</strong> happens when a model is so flexible that it memorizes random quirks and noise in the training data—scoring near 100% on training data while failing badly on new validation data.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Imagine studying for a math exam. A student with <em>high bias</em> only memorizes one formula and fails both practice problems and the real exam. A student with <em>high variance</em> memorizes the exact answers to last year's practice sheet word-for-word, acing practice but failing when the real exam changes the numbers.
      </div>
    `,
    whyNeedIt: `
      <p>Every model complexity knob—tree depth, polynomial degree, neural network width, or regularization strength—pushes you along the bias-variance spectrum. Knowing whether your model suffers from high bias or high variance tells you <em>which fix will actually help</em> instead of guessing blindly.</p>
      <div class="ml-callout-tip">
        <strong>Golden Diagnostic Rule:</strong> If <code>train_score</code> is low AND <code>val_score</code> is low → you have <strong>High Bias (Underfitting)</strong>. If <code>train_score</code> is very high AND <code>val_score</code> is much lower → you have <strong>High Variance (Overfitting)</strong>.
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>Measure both scores:</strong> Always print both training score and validation score side by side.</li>
        <li><strong>Check for Underfitting (High Bias):</strong> Both scores are bad. Fix it by increasing model capacity (deeper trees, polynomial features), adding informative features, or reducing regularization penalty.</li>
        <li><strong>Check for Overfitting (High Variance):</strong> Big gap between train and validation scores. Fix it by getting more training data, simplifying the model (limiting <code>max_depth</code>), adding L1/L2 regularization, or removing noisy features.</li>
        <li><strong>Find the sweet spot:</strong> Plot training vs. validation error as complexity grows. Training error keeps dropping, while validation error drops to a U-shaped minimum and then climbs back up—stop right at that minimum!</li>
      </ol>
    `,
    realWorldExample: `
      <p>Suppose you build a Decision Tree to predict loan defaults. With <code>max_depth=1</code> (a single stump), train accuracy is 68% and validation accuracy is 67%—classic <strong>underfitting</strong>. With <code>max_depth=None</code> (unlimited depth), train accuracy hits 100% because every borrower gets their own tiny leaf, yet validation accuracy drops to 71%—classic <strong>overfitting</strong>. Setting <code>max_depth=5</code> balances the tradeoff: train accuracy is 84% and validation accuracy peaks at 82%.</p>
    `,
    diagramId: "bias-variance",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Train Error</th>
              <th>Validation Error</th>
              <th>Diagnosis</th>
              <th>Best Fixes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Model misses basic trends</td>
              <td>High</td>
              <td>High</td>
              <td><strong>Underfitting (High Bias)</strong></td>
              <td>More features, deeper/nonlinear model, lower regularization</td>
            </tr>
            <tr>
              <td>Balanced generalization</td>
              <td>Low</td>
              <td>Low (close to Train)</td>
              <td><strong>Good Fit (Sweet Spot)</strong></td>
              <td>Validate on final test set and monitor in production</td>
            </tr>
            <tr>
              <td>Model memorizes training quirks</td>
              <td>Near Zero</td>
              <td>High (Big Gap)</td>
              <td><strong>Overfitting (High Variance)</strong></td>
              <td>More data, stronger regularization, shallower trees, feature selection</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>For any regression model evaluated with MSE, the expected test error at point \\(x\\) breaks down cleanly into three parts:</p>
        \\[ \\mathbb{E}\\big[(y - \\hat{f}(x))^2\\big] = \\underbrace{\\big(\\text{Bias}[\\hat{f}(x)]\\big)^2}_{\\text{Too simple}} + \\underbrace{\\text{Var}\\big(\\hat{f}(x)\\big)}_{\\text{Too sensitive}} + \\underbrace{\\sigma^2}_{\\text{Irreducible noise}} \\]
        <ul>
          <li><strong>Bias\\(^2\\):</strong> How far off the average prediction is from the true pattern.</li>
          <li><strong>Variance:</strong> How wildly predictions swing if you train on a different random sample of data.</li>
          <li><strong>\\(\\sigma^2\\):</strong> Natural randomness in the real world that no model can ever eliminate.</li>
        </ul>
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

# Generate noisy nonlinear 2D data
X, y = make_moons(n_samples=600, noise=0.28, random_state=42)
X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.3, random_state=42)

# Test tree depths from underfitting (1) to severe overfitting (20)
print(f"{'Depth':>5} | {'Train Acc':>9} | {'Val Acc':>9} | Status")
print("-" * 48)
for depth in [1, 2, 4, 6, 12, 20]:
    clf = DecisionTreeClassifier(max_depth=depth, random_state=42)
    clf.fit(X_train, y_train)
    tr = clf.score(X_train, y_train)
    va = clf.score(X_val, y_val)
    status = "Underfit" if tr < 0.85 else ("Overfit" if (tr - va) > 0.06 else "Sweet Spot")
    print(f"{depth:>5} | {tr:>9.3f} | {va:>9.3f} | {status}")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "X, y = make_moons(n_samples=600, noise=0.28, random_state=42)", desc: "Creates a curved two-class dataset with realistic random noise so memorization can be observed." },
      { code: "for depth in [1, 2, 4, 6, 12, 20]:", desc: "Sweeps Decision Tree complexity from a simple 1-split stump to a deep 20-level tree." },
      { code: "tr = clf.score(X_train, y_train); va = clf.score(X_val, y_val)", desc: "Computes both training and validation accuracy so we can measure the generalization gap." },
      { code: "status = \"Underfit\" if tr < 0.85 else ...", desc: "Flags high bias when train accuracy is weak, and high variance when the train-val gap widens." }
    ],
    practicalExample: `
      <p>In the output table, <code>depth=1</code> gets roughly <strong>0.829 Train / 0.817 Val</strong> (underfitting the curved moons), <code>depth=4</code> or <code>6</code> hits around <strong>0.93–0.95 Train / 0.90+ Val</strong> (the balanced sweet spot), and <code>depth=20</code> climbs to <strong>1.000 Train</strong> while dropping to ~<strong>0.86 Val</strong> because the tree drew tiny boxes around individual noisy dots.</p>
    `,
    commonMistakes: [
      { mistake: "Collecting more data when your model is underfitting (high bias).", fix: "If your model is too simple (like a straight line on curved data), 10x more data will still produce the same bad straight line—add features or model flexibility first." },
      { mistake: "Checking only training accuracy and assuming 99% means the model is ready.", fix: "Always compare training and validation scores side by side to spot hidden overfitting." }
    ],
    whereUsed: [
      "Choosing tree depth and regularization in XGBoost, LightGBM, and Random Forests",
      "Selecting polynomial degree or Ridge/Lasso alpha in tabular regression",
      "Deciding early stopping epochs and dropout rates in deep neural networks",
      "Diagnosing whether a project needs more training samples or better feature engineering"
    ],
    interviewQuestions: [
      { q: "Your model gets 99% training accuracy and 65% validation accuracy. Should you add more features or add regularization?", a: "This is classic overfitting (high variance). Adding more features will likely worsen overfitting; you should add regularization, gather more data, reduce model complexity, or drop noisy features." },
      { q: "What is irreducible error in the bias-variance decomposition?", a: "It is natural noise or unmeasured randomness in the data (such as human typos or unrecorded factors) that no model can ever predict away, setting a theoretical ceiling on accuracy." }
    ],
    practiceQuestions: [
      { q: "If a linear model gets 52% accuracy on train and 51% on validation, is it high bias or high variance?", a: "High bias (underfitting), because it fails to fit even the training data." },
      { q: "How does increasing L2 regularization (alpha in Ridge) affect bias and variance?", a: "It shrinks weights toward zero, which decreases variance (less overfitting) while slightly increasing bias." }
    ],
    miniAssignment: {
      title: "Polynomial Degree Sweep",
      task: "Generate 80 noisy sine-wave points, fit PolynomialFeatures + LinearRegression for degrees 1, 3, and 15, and print the Train MSE and Validation MSE for each.",
      hint: "Use make_pipeline(PolynomialFeatures(deg), LinearRegression()) and compare mean_squared_error on train vs validation."
    },
    relatedTopicIds: ["ml-eval-train-predict", "ml-eval-cross-val", "ml-eval-tuning", "ml-adv-ensembles"]
  },

  {
    id: "ml-eval-cross-val",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 61,
    title: "Cross-Validation (K-Fold, Stratified, TimeSeriesSplit)",
    level: "Intermediate",
    readTime: "12 min",
    summary: "Stop trusting a single lucky train/validation split. Learn how K-Fold, Stratified K-Fold, and TimeSeriesSplit give reliable validation estimates without leaking future data.",
    checklist: [
      "Explain why a single random split can give noisy or misleading accuracy estimates on small/medium datasets",
      "Run standard K-Fold Cross-Validation and report both mean score and standard deviation",
      "Use StratifiedKFold for imbalanced classification and GroupKFold when rows belong to the same user/patient",
      "Use TimeSeriesSplit for time-ordered data so the model never peeks into the future"
    ],
    whatIsIt: `
      <p><strong>Cross-Validation (CV)</strong> is a technique where you split your training data into <code>K</code> equal chunks ("folds") and train your model <code>K</code> times—each time holding out a different chunk for validation and training on the remaining <code>K - 1</code> chunks.</p>
      <p>Averaging the <code>K</code> validation scores gives you a rock-solid estimate of real-world performance, plus a standard deviation showing how stable your model is.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Instead of judging a chef by tasting just one spoonful from the top of the pot (a single split), you stir and taste five spoons from different corners (5-Fold CV) to be sure the whole dish is seasoned evenly.
      </div>
    `,
    whyNeedIt: `
      <p>If you only use one 80/20 split, you might accidentally put easy examples in the validation set (making your model look artificially great) or lose 20% of precious training data when you have only a few thousand rows. Worse yet, if you shuffle time-series or grouped user data with plain K-Fold, your model silently cheats by training on tomorrow to predict yesterday!</p>
      <div class="ml-callout-warning">
        <strong>Never shuffle time or grouped IDs blindly:</strong> Always keep a final untouched <strong>Test Set</strong> outside of Cross-Validation, and use <code>TimeSeriesSplit</code> whenever row order represents time.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>K-Fold CV:</strong> Splits data into <code>K</code> equal folds (commonly <code>K=5</code> or <code>K=10</code>). Great default for independent regression data.</li>
        <li><strong>Stratified K-Fold:</strong> Ensures every fold preserves the exact same class ratio (e.g., 5% fraud, 95% normal) as the whole dataset. Default for classification in Scikit-learn.</li>
        <li><strong>Group K-Fold:</strong> Keeps all rows with the same group ID (like multiple X-rays from the same patient) inside the same fold so the model cannot memorize a patient's background.</li>
        <li><strong>TimeSeriesSplit:</strong> Creates expanding windows where training is always in the past and validation is always in the future (Fold 1: train Jan → val Feb; Fold 2: train Jan–Feb → val Mar).</li>
      </ul>
    `,
    realWorldExample: `
      <p>A hospital builds a model to detect pneumonia from 1,200 chest X-rays taken across 300 patients (4 scans per patient). Using standard K-Fold splits scans of the <em>same patient</em> into both train and validation sets, inflating validation accuracy to 96%. Switching to <code>GroupKFold</code> by <code>patient_id</code> drops accuracy to an honest 83%—revealing the model was memorizing hospital tags on patients' scans rather than lung patterns!</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>CV Strategy</th>
              <th>Best For</th>
              <th>Preserves Class Ratio?</th>
              <th>Respects Time / Groups?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>KFold</strong></td>
              <td>Independent tabular regression</td>
              <td>No</td>
              <td>No (rows assumed independent)</td>
            </tr>
            <tr>
              <td><strong>StratifiedKFold</strong></td>
              <td>Classification (especially imbalanced)</td>
              <td>Yes</td>
              <td>No</td>
            </tr>
            <tr>
              <td><strong>GroupKFold</strong></td>
              <td>Multiple rows per user, patient, or store</td>
              <td>Optional (StratifiedGroupKFold)</td>
              <td>Yes (groups never split across train/val)</td>
            </tr>
            <tr>
              <td><strong>TimeSeriesSplit</strong></td>
              <td>Sales, stock, sensor, or weather forecasting</td>
              <td>No</td>
              <td>Yes (always trains on past, tests on future)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>In \\(K\\)-Fold Cross-Validation, the dataset \\(D\\) is partitioned into \\(K\\) non-overlapping folds \\(D_1, D_2, \\dots, D_K\\). For each fold \\(k\\), model \\(f^{(-k)}\\) is trained on \\(D \\setminus D_k\\) and scored on \\(D_k\\):</p>
        \\[ \\text{CV Score} = \\frac{1}{K}\\sum_{k=1}^{K} \\text{Score}\\big(f^{(-k)},\\, D_k\\big) \\]
        <p>The spread across folds is measured by the standard deviation:</p>
        \\[ \\sigma_{\\text{CV}} = \\sqrt{\\frac{1}{K}\\sum_{k=1}^{K} (s_k - \\bar{s})^2} \\]
        <p>A high \\(\\sigma_{\\text{CV}}\\) warns that your model is sensitive to which subset of rows it trains on.</p>
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import (
    StratifiedKFold, TimeSeriesSplit, cross_val_score
)
from sklearn.linear_model import LogisticRegression

# 1. Stratified K-Fold for classification
X, y = load_iris(return_X_y=True)
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
clf = LogisticRegression(max_iter=1000)

scores = cross_val_score(clf, X, y, cv=skf, scoring="accuracy")
print("Fold accuracies:", np.round(scores, 3))
print(f"Mean CV Accuracy: {scores.mean():.3f} +/- {scores.std():.3f}")

# 2. TimeSeriesSplit demonstration (never leaks future into past)
tscv = TimeSeriesSplit(n_splits=3)
dates = np.arange(1, 13)  # Months 1..12
print("\\nTimeSeriesSplit windows:")
for fold, (train_idx, val_idx) in enumerate(tscv.split(dates), 1):
    print(f"Fold {fold}: Train months {dates[train_idx]} -> Val months {dates[val_idx]}")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)", desc: "Creates 5 balanced folds; shuffling removes any accidental sorting in the raw dataset." },
      { code: "scores = cross_val_score(clf, X, y, cv=skf, scoring=\"accuracy\")", desc: "Trains and evaluates 5 separate models automatically and returns all 5 fold scores." },
      { code: "scores.mean(), scores.std()", desc: "Summarizes average generalization plus fold-to-fold stability." },
      { code: "tscv = TimeSeriesSplit(n_splits=3)", desc: "Builds expanding forward-only windows where validation indices strictly follow training indices." }
    ],
    practicalExample: `
      <p>The Stratified K-Fold run outputs 5 fold accuracies around <strong>0.933–1.000</strong> with a mean near <strong>0.967 ± 0.021</strong>, giving much more confidence than a single split. Meanwhile, <code>TimeSeriesSplit</code> prints expanding windows: Fold 1 trains on months <code>[1 2 3]</code> to predict <code>[4 5 6]</code>, Fold 2 trains on <code>[1..6]</code> to predict <code>[7 8 9]</code>, and Fold 3 trains on <code>[1..9]</code> to predict <code>[10 11 12]</code>—guaranteeing zero future leakage.</p>
    `,
    commonMistakes: [
      { mistake: "Scaling or selecting features on the full dataset before passing it to cross_val_score.", fix: "Wrap preprocessing inside a Scikit-learn Pipeline so scalers fit separately inside every training fold." },
      { mistake: "Using shuffle=True or plain KFold on stock prices, sales logs, or sensor streams.", fix: "Always use TimeSeriesSplit or walk-forward validation for sequential time data." },
      { mistake: "Tuning dozens of models directly against CV and reporting the best CV score as final test performance.", fix: "Keep a locked final test set completely outside CV for your final unbiased check." }
    ],
    whereUsed: [
      "Medical imaging and tabular healthcare studies (GroupKFold by patient ID)",
      "Imbalanced fraud and churn classification (StratifiedKFold)",
      "Retail demand and energy load forecasting (TimeSeriesSplit)",
      "Kaggle competitions and automated hyperparameter search (GridSearchCV / RandomizedSearchCV)"
    ],
    interviewQuestions: [
      { q: "Why is StratifiedKFold preferred over plain KFold for classification?", a: "StratifiedKFold ensures each fold has roughly the same percentage of every class label, preventing a fold from accidentally missing rare minority classes." },
      { q: "What happens if you tune hyperparameters using 5-fold CV and also report that CV score as your final test accuracy?", a: "The reported score is slightly optimistically biased because you selected hyperparameters that happened to look best on those folds. Always verify once on a separate hold-out test set (or use nested CV)." }
    ],
    practiceQuestions: [
      { q: "If you run 10-Fold CV on 1,000 rows, how many rows are used to train each fold's model?", a: "900 rows (90%) are used for training and 100 rows (10%) are held out for validation in each fold." },
      { q: "Which splitter should you pick if your dataset has 50 audio clips recorded from 10 speakers and you want to generalize to new speakers?", a: "GroupKFold (with groups=speaker_id), so no speaker appears in both training and validation in the same fold." }
    ],
    miniAssignment: {
      title: "Compare Splitters on Imbalanced Data",
      task: "Create an imbalanced dataset with make_classification(weights=[0.95, 0.05]) and compare the percentage of positive class labels inside each fold for KFold(n_splits=5) vs StratifiedKFold(n_splits=5).",
      hint: "Loop over splitter.split(X, y) and print y[val_idx].mean() for each fold."
    },
    relatedTopicIds: ["ml-eval-bias-variance", "ml-eval-tuning", "ml-fe-pipelines", "ml-adv-timeseries"]
  },

  {
    id: "ml-eval-tuning",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 62,
    title: "Hyperparameter Tuning: Grid Search & Random Search",
    level: "Intermediate",
    readTime: "12 min",
    summary: "Learn the difference between learned parameters and manual hyperparameters, and use GridSearchCV and RandomizedSearchCV to find high-performing settings efficiently.",
    checklist: [
      "Distinguish model parameters (learned automatically by fit) from hyperparameters (chosen before training)",
      "Use GridSearchCV to test every combination in a small parameter grid",
      "Use RandomizedSearchCV to explore larger continuous search spaces much faster",
      "Understand why Random Search usually beats Grid Search when only a few hyperparameters really matter"
    ],
    whatIsIt: `
      <p><strong>Parameters</strong> are the numbers a model learns automatically from data during <code>fit()</code> (like regression weights or decision tree split thresholds). <strong>Hyperparameters</strong> are the configuration dials <em>you</em> set before training starts—such as tree depth (<code>max_depth</code>), learning rate, or regularization strength (<code>C</code> / <code>alpha</code>).</p>
      <p><strong>Grid Search</strong> tries every single combination in a checklist you define. <strong>Random Search</strong> samples a fixed budget of random combinations from parameter ranges or distributions.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Suppose you are baking cookies and tuning oven temperature and baking time. <em>Grid Search</em> tests every single pair on a neat 5×5 chart (25 batches). <em>Random Search</em> picks 10 random combinations across wider ranges—and if baking time matters way more than temperature, Random Search tests 10 distinct baking times instead of repeating the same 5!
      </div>
    `,
    whyNeedIt: `
      <p>Default hyperparameters in Scikit-learn are good starting points, not magic winners. An untuned model might underfit (too much regularization) or overfit (unlimited tree depth). Structured search with cross-validation finds better settings systematically without leaking your final test set.</p>
      <div class="ml-callout-tip">
        <strong>Practical rule:</strong> Use <code>RandomizedSearchCV</code> first to explore wide ranges cheaply (20–40 trials), then optionally zoom in with a narrow <code>GridSearchCV</code> around the winning region.
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>Define the search space:</strong> Choose 2–4 impactful hyperparameters (e.g., <code>n_estimators</code>, <code>max_depth</code>, <code>min_samples_leaf</code>) and sensible candidate values or distributions.</li>
        <li><strong>Pick a search strategy:</strong> Use <code>GridSearchCV</code> for small discrete grids (under ~30 combinations) or <code>RandomizedSearchCV</code> with <code>n_iter=20..50</code> for larger spaces.</li>
        <li><strong>Score with Cross-Validation:</strong> Every candidate setting is evaluated across <code>K</code> folds on the training set (total fits = candidates × K).</li>
        <li><strong>Refit the winner:</strong> With <code>refit=True</code> (the default), Scikit-learn automatically retrains the winning hyperparameter combo on 100% of the training set, available as <code>search.best_estimator_</code>.</li>
      </ol>
    `,
    realWorldExample: `
      <p>A telecom team tunes a Random Forest churn classifier across 4 hyperparameters with 5 values each. Full Grid Search requires <code>5 × 5 × 5 × 5 = 625</code> combinations × 5 folds = <strong>3,125 model trainings</strong>, taking 2 hours. Instead, <code>RandomizedSearchCV(n_iter=30)</code> runs 150 fits in 6 minutes and reaches an F1 score within 0.002 of the exhaustive grid—because only <code>max_depth</code> and <code>max_features</code> strongly affected churn accuracy.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>How It Searches</th>
              <th>Compute Cost</th>
              <th>Best When</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>GridSearchCV</strong></td>
              <td>Tests every combination in a fixed grid</td>
              <td>Explodes exponentially as dimensions grow</td>
              <td>2–3 discrete hyperparameters, small grid</td>
            </tr>
            <tr>
              <td><strong>RandomizedSearchCV</strong></td>
              <td>Samples <code>n_iter</code> random combinations from distributions</td>
              <td>Fixed budget you control (<code>n_iter × cv</code>)</td>
              <td>4+ hyperparameters or continuous ranges (e.g., <code>C</code>, learning rate)</td>
            </tr>
            <tr>
              <td><strong>Halving / Bayesian (Optuna)</strong></td>
              <td>Drops weak trials early or learns from past trials</td>
              <td>Very efficient for expensive models</td>
              <td>Large datasets, Gradient Boosting, or Neural Nets</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>Suppose \\(m\\) hyperparameters each have \\(v\\) candidate values and you use \\(K\\)-Fold CV. Grid Search evaluates:</p>
        \\[ \\text{Total Fits}_{\\text{grid}} = v^m \\times K \\]
        <p>Notice how quickly \\(v^m\\) explodes (curse of dimensionality). In contrast, Random Search with budget \\(B\\) tests \\(B\\) unique values per hyperparameter simultaneously. If only 1 hyperparameter matters and a top 5% interval exists, the probability that at least one of \\(B\\) random trials lands inside that top 5% zone is:</p>
        \\[ P(\\text{hit top 5\\%}) = 1 - (1 - 0.05)^B \\]
        <p>With just \\(B = 60\\) random trials, \\(1 - 0.95^{60} \\approx 95.4\\%\\) chance of hitting the top 5% region!</p>
      </div>
    `,
    pythonCode: `from scipy.stats import randint
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, GridSearchCV, RandomizedSearchCV
from sklearn.ensemble import RandomForestClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

rf = RandomForestClassifier(random_state=42)

# 1. Small Grid Search (3 x 3 = 9 combos x 5 folds = 45 fits)
param_grid = {
    "n_estimators": [50, 100, 150],
    "max_depth": [3, 6, None]
}
grid = GridSearchCV(rf, param_grid, cv=5, scoring="f1", n_jobs=-1)
grid.fit(X_train, y_train)
print("Grid best params:", grid.best_params_, "| CV F1:", round(grid.best_score_, 4))

# 2. Random Search over broader integer ranges (15 trials x 5 folds = 75 fits)
param_dist = {
    "n_estimators": randint(40, 220),
    "max_depth": [3, 5, 7, 10, None],
    "min_samples_split": randint(2, 12),
    "max_features": ["sqrt", "log2", 0.5]
}
rand = RandomizedSearchCV(
    rf, param_dist, n_iter=15, cv=5, scoring="f1", random_state=42, n_jobs=-1
)
rand.fit(X_train, y_train)
print("Rand best params:", rand.best_params_, "| CV F1:", round(rand.best_score_, 4))
print("Final Test F1 (best model):", round(rand.best_estimator_.score(X_test, y_test), 4))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "param_grid = {\"n_estimators\": [50, 100, 150], \"max_depth\": [3, 6, None]}", desc: "Defines an explicit checklist of 9 hyperparameter combinations for Grid Search." },
      { code: "GridSearchCV(rf, param_grid, cv=5, scoring=\"f1\", n_jobs=-1)", desc: "Evaluates all 9 combos with 5-fold CV in parallel across all CPU cores (n_jobs=-1)." },
      { code: "randint(40, 220)", desc: "Defines a uniform integer distribution so RandomizedSearchCV can sample any tree count from 40 to 219." },
      { code: "rand.best_estimator_", desc: "Returns the winning model already retrained on the entire training split." }
    ],
    practicalExample: `
      <p>Both searches finish in a couple of seconds and report CV F1 scores around <strong>0.96–0.97</strong>. Notice how <code>RandomizedSearchCV</code> explored 4 hyperparameters (including <code>min_samples_split</code> and <code>max_features</code>) in a fixed 15-trial budget without wasting compute on a giant 4D grid, and then we evaluated <code>best_estimator_</code> once on the locked <code>X_test</code>.</p>
    `,
    commonMistakes: [
      { mistake: "Running GridSearchCV on the combined train+test dataset.", fix: "Always run tuning strictly on X_train; keep X_test untouched until the very end." },
      { mistake: "Using linear spacing like [0.001, 0.1, 1.0, 10.0] vs forgetting log-scale sampling for learning rates or C.", fix: "Use logarithmic steps (e.g., 1e-4, 1e-3, 1e-2, 1e-1, 1, 10) or scipy.stats.loguniform for scale parameters." },
      { mistake: "Putting too many values in param_grid and waiting hours for trivial gains.", fix: "Start with RandomizedSearchCV and a small n_iter to find which hyperparameters actually move the needle." }
    ],
    whereUsed: [
      "Tuning tree ensembles (XGBoost, LightGBM, Random Forest) in tabular ML competitions",
      "Selecting regularization strength C and kernel gamma in Support Vector Machines",
      "Tuning preprocessing + model parameters together inside a Scikit-learn Pipeline",
      "Automated AutoML hyperparameter optimization workflows"
    ],
    interviewQuestions: [
      { q: "Why does Random Search often outperform Grid Search for the same compute budget?", a: "Most models are much more sensitive to 1 or 2 hyperparameters than others. Grid Search wastes trials re-testing the same values of the important hyperparameter, whereas Random Search tests a unique value of every hyperparameter on every single trial." },
      { q: "What is the difference between a model parameter and a hyperparameter?", a: "Parameters (like linear weights or tree split values) are learned automatically from training data by fit(). Hyperparameters (like learning rate, max_depth, or k in KNN) are set by the practitioner before training begins." }
    ],
    practiceQuestions: [
      { q: "How many total model fits does GridSearchCV run if you pass 4 values of C, 3 kernels, and cv=5?", a: "4 × 3 × 5 = 60 model fits (plus 1 final refit on the full training set if refit=True)." },
      { q: "In RandomizedSearchCV, which parameter controls the exact number of hyperparameter combinations tested?", a: "n_iter controls how many sampled combinations are evaluated." }
    ],
    miniAssignment: {
      title: "Tune a Support Vector Classifier",
      task: "Build a Pipeline(StandardScaler(), SVC()) and use RandomizedSearchCV (n_iter=15, cv=5) with loguniform(1e-2, 1e2) for svc__C and loguniform(1e-4, 1e0) for svc__gamma on the wine dataset.",
      hint: "Import loguniform from scipy.stats and prefix parameter names with 'svc__' because SVC sits inside a Pipeline."
    },
    relatedTopicIds: ["ml-eval-cross-val", "ml-eval-bias-variance", "ml-fe-pipelines", "ml-adv-ensembles"]
  },

  {
    id: "ml-eval-reg-metrics",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 63,
    title: "Regression Metrics (MAE, MSE, RMSE, R², MAPE)",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Choose the right evaluation metric for continuous predictions—comparing MAE, MSE, RMSE, R-squared, and MAPE with clear rules on units, outliers, and zero values.",
    checklist: [
      "Interpret MAE and RMSE in the exact original units of your target (e.g., dollars or minutes)",
      "Explain why RMSE is always greater than or equal to MAE and when that gap warns of big misses",
      "Understand R² (coefficient of determination) as improvement over a simple mean baseline",
      "Know when MAPE (percentage error) works well and when zero/near-zero targets break it"
    ],
    whatIsIt: `
      <p>When a model predicts a continuous number—like house price, temperature, or daily sales—you cannot use "accuracy" because almost no prediction matches to 10 decimal places. Instead, <strong>regression metrics</strong> summarize how close your predictions are to the real numbers.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Imagine grading weather forecasters. <strong>MAE</strong> tells you "on average, they are off by 2.1°C." <strong>RMSE</strong> punishes rare 10°C blunders extra hard. <strong>R²</strong> asks "how much better are they than someone who just guesses the yearly average temperature every day?"
      </div>
    `,
    whyNeedIt: `
      <p>Each regression metric tells a different story to stakeholders. Business leaders love <strong>MAE</strong> or <strong>MAPE</strong> ("off by $12,000" or "off by 6%") because they are intuitive. Engineers watch <strong>RMSE</strong> to catch rare catastrophic misses. Meanwhile, <strong>R²</strong> tells you whether your model is actually explaining variance or barely beating the mean.</p>
      <div class="ml-callout-warning">
        <strong>Watch out for MAPE with zeros:</strong> Never use MAPE if true targets can be <code>0</code> or tiny decimals (like 0.01 sales), because dividing by zero or near-zero explodes the percentage!
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>MAE (Mean Absolute Error):</strong> Average of <code>|actual - predicted|</code>. Same units as target. Every unit of error counts equally.</li>
        <li><strong>MSE (Mean Squared Error):</strong> Average of squared errors. Units are squared (e.g., dollars²), making it hard for humans to read directly, though great for math optimization.</li>
        <li><strong>RMSE (Root Mean Squared Error):</strong> Square root of MSE, bringing units back to normal (dollars, minutes). Because errors were squared before averaging, large mistakes inflate RMSE more than MAE.</li>
        <li><strong>R² (Coefficient of Determination):</strong> Compares your model's error to a dummy mean baseline. <code>R² = 1.0</code> is perfect, <code>R² = 0.0</code> means no better than always guessing the mean, and <code>R² &lt; 0</code> means worse than guessing the mean!</li>
        <li><strong>MAPE (Mean Absolute Percentage Error):</strong> Average percentage error relative to the true value. Scale-independent, great for comparing across high-volume and low-volume products (as long as targets are strictly positive).</li>
      </ul>
    `,
    realWorldExample: `
      <p>A ride-share company evaluates two ETA models on 1,000 trips. Model A and Model B both have an <strong>MAE of 3.0 minutes</strong>. However, Model A has an <strong>RMSE of 3.4 minutes</strong>, while Model B has an <strong>RMSE of 9.2 minutes</strong>. That huge RMSE gap reveals that Model B occasionally predicts 45 minutes late—ruining airport pickups even though its average error looked identical!</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Units</th>
              <th>Sensitive to Large Errors?</th>
              <th>Best Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>MAE</strong></td>
              <td>Same as target ($)</td>
              <td>No (linear)</td>
              <td>Clear business reporting; noisy outliers present</td>
            </tr>
            <tr>
              <td><strong>MSE</strong></td>
              <td>Squared ($²)</td>
              <td>Yes (quadratic)</td>
              <td>Optimization loss during training</td>
            </tr>
            <tr>
              <td><strong>RMSE</strong></td>
              <td>Same as target ($)</td>
              <td>Yes (penalizes big misses)</td>
              <td>When rare huge errors are much worse than small ones</td>
            </tr>
            <tr>
              <td><strong>R²</strong></td>
              <td>Unitless (-∞ to 1.0)</td>
              <td>Yes</td>
              <td>Comparing how much variance is explained vs mean baseline</td>
            </tr>
            <tr>
              <td><strong>MAPE</strong></td>
              <td>Percentage (%)</td>
              <td>Blows up near y = 0</td>
              <td>Comparing forecast accuracy across items of different scales</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>With \\(n\\) samples, true values \\(y_i\\), predictions \\(\\hat{y}_i\\), and mean target \\(\\bar{y}\\):</p>
        \\[ \\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n}|y_i - \\hat{y}_i| \\qquad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2} \\]
        \\[ R^2 = 1 - \\frac{\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2}{\\sum_{i=1}^{n}(y_i - \\bar{y})^2} \\qquad \\text{MAPE} = \\frac{100\\%}{n}\\sum_{i=1}^{n}\\left|\\frac{y_i - \\hat{y}_i}{y_i}\\right| \\]
        <p>Notice the denominator in \\(R^2\\): it is the total error of a dumb model that predicts \\(\\bar{y}\\) for every row.</p>
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    root_mean_squared_error,
    r2_score,
    mean_absolute_percentage_error
)

y_true = np.array([100.0, 200.0, 300.0, 400.0, 500.0])
preds_steady = np.array([110.0, 190.0, 310.0, 390.0, 510.0])       # All errors = 10
preds_spiky  = np.array([100.0, 200.0, 300.0, 400.0, 550.0])       # One error = 50

for name, preds in [("Steady", preds_steady), ("Spiky", preds_spiky)]:
    mae = mean_absolute_error(y_true, preds)
    mse = mean_squared_error(y_true, preds)
    rmse = root_mean_squared_error(y_true, preds)
    r2 = r2_score(y_true, preds)
    mape = mean_absolute_percentage_error(y_true, preds) * 100
    print(f"{name:6s} -> MAE: {mae:5.2f} | MSE: {mse:6.1f} | RMSE: {rmse:5.2f} | R2: {r2:.4f} | MAPE: {mape:.2f}%")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "preds_steady = ...; preds_spiky = ...", desc: "Both arrays have the exact same total absolute error (50 across 5 rows -> MAE = 10.0)." },
      { code: "root_mean_squared_error(y_true, preds)", desc: "Computes RMSE directly in original target units (available in scikit-learn >= 1.4)." },
      { code: "r2_score(y_true, preds)", desc: "Measures what fraction of target variation around the mean your predictions capture." },
      { code: "mean_absolute_percentage_error(y_true, preds) * 100", desc: "Converts Scikit-learn's decimal MAPE (e.g., 0.05) into an easy-to-read percentage (5%)." }
    ],
    practicalExample: `
      <p>Both prediction sets have an identical <strong>MAE of 10.00</strong>. Yet <code>Steady</code> scores <strong>RMSE = 10.00</strong> and <strong>R² = 0.9950</strong>, whereas <code>Spiky</code> (with one 50-unit miss) jumps to <strong>RMSE = 22.36</strong> and drops to <strong>R² = 0.9750</strong>! Meanwhile, <code>Steady</code> has a higher MAPE (4.77% vs 2.00%) because its 10-unit miss on the smallest value (100) was a 10% error.</p>
    `,
    commonMistakes: [
      { mistake: "Assuming R² is always between 0 and 1.", fix: "On validation or test data, a poor model can produce negative R², meaning it performed worse than simply predicting the average." },
      { mistake: "Using MAPE on datasets containing zero sales or negative temperatures.", fix: "Use WAPE (Weighted Absolute Percentage Error: sum(|y - y_hat|) / sum(|y|)) or MAE instead when zeros exist." },
      { mistake: "Comparing MSE or RMSE across two completely different datasets with different scales.", fix: "Use R² or percentage errors when comparing across targets measured in different units." }
    ],
    whereUsed: [
      "Real estate price valuation (MAE in dollars, R² for model fit)",
      "Demand forecasting across multiple SKUs (MAPE / WAPE)",
      "Energy grid load & battery life prediction (RMSE to penalize big spikes)",
      "Salary & credit-limit estimation models"
    ],
    interviewQuestions: [
      { q: "When is RMSE strictly equal to MAE, and when is RMSE much larger than MAE?", a: "RMSE equals MAE only when every single sample has the exact same error magnitude. RMSE becomes much larger than MAE when a few samples have disproportionately large errors." },
      { q: "What does R² = 0 mean, and can R² ever be negative?", a: "R² = 0 means your model's squared error equals that of always predicting the target's mean. Yes, R² can be negative on test data if your model makes worse predictions than just guessing the mean." }
    ],
    practiceQuestions: [
      { q: "If your house price predictions have MSE = 400 (in thousands of dollars squared), what is the RMSE in dollars?", a: "The square root of 400 is 20, so RMSE is $20,000." },
      { q: "Why should you avoid MAPE when predicting daily item sales that are frequently 0?", a: "Because MAPE divides by the true value y_i; dividing by 0 gives infinity (undefined)." }
    ],
    miniAssignment: {
      title: "Metrics Comparison Report",
      task: "Write a small Python function print_reg_report(y_true, y_pred) that prints MAE, RMSE, R², and WAPE = sum(|y_true - y_pred|) / sum(|y_true|), and test it on predictions containing a 0 target.",
      hint: "Notice that WAPE stays well-defined even when individual y_true entries are 0, as long as sum(|y_true|) > 0."
    },
    relatedTopicIds: ["ml-eval-loss-cost", "ml-eval-train-predict", "ml-fe-transformation", "ml-adv-timeseries"]
  },

  {
    id: "ml-eval-clf-metrics",
    moduleNumber: 10,
    moduleTitle: "Model Training & Evaluation",
    lessonNumber: 64,
    title: "Classification Metrics: Confusion Matrix, Precision, Recall, F1 & ROC-AUC",
    level: "Intermediate",
    readTime: "14 min",
    summary: "Go far beyond raw accuracy. Master the confusion matrix, precision vs. recall tradeoffs, F1 score, probability thresholds, and ROC-AUC vs. PR-AUC.",
    checklist: [
      "Read all four cells of a Confusion Matrix (TP, FP, FN, TN) without guessing",
      "Decide whether Precision or Recall matters more for a given business problem",
      "Use F1 Score when you need a single balance between Precision and Recall",
      "Interpret ROC-AUC and understand why Precision-Recall AUC is better on heavily imbalanced data"
    ],
    whatIsIt: `
      <p>Classification models output categories (like Spam vs. Not Spam, or Cancer vs. Healthy). A <strong>Confusion Matrix</strong> is a 2×2 grid counting four outcomes: <strong>True Positives (TP)</strong>, <strong>False Positives (FP)</strong> (false alarms), <strong>False Negatives (FN)</strong> (missed cases), and <strong>True Negatives (TN)</strong>.</p>
      <p>From those four counts come <strong>Precision</strong> (when the model cries wolf, how often is there actually a wolf?), <strong>Recall</strong> (out of all real wolves, how many did we catch?), <strong>F1</strong> (their harmonic blend), and <strong>ROC-AUC</strong> (how well the model ranks positives above negatives across all probability thresholds).</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Imagine a smoke detector. <strong>Recall</strong> asks: "Did it ring during every real fire?" (Missing a fire is a deadly False Negative). <strong>Precision</strong> asks: "When it rings, is there really a fire, or just burnt toast?" (Burnt toast is an annoying False Positive).
      </div>
    `,
    whyNeedIt: `
      <p>In real-world ML, errors rarely cost the same. Missing a fraudulent $5,000 transaction (False Negative) costs way more than sending a text confirmation to a normal shopper (False Positive). Conversely, flagging an innocent person as a spammer or banning a good customer hurts trust. Accuracy hides this difference completely—especially on imbalanced datasets.</p>
      <div class="ml-callout-tip">
        <strong>Threshold Power:</strong> Classifiers actually predict probabilities (0.0 to 1.0). Lowering the decision threshold from <code>0.50</code> to <code>0.25</code> boosts <strong>Recall</strong> (catches more positives) at the cost of lower <strong>Precision</strong> (more false alarms).
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>Precision:</strong> <code>TP / (TP + FP)</code> — Trustworthiness of positive alarms. High precision = very few false alarms.</li>
        <li><strong>Recall (Sensitivity / TPR):</strong> <code>TP / (TP + FN)</code> — Coverage of real positive cases. High recall = very few missed positives.</li>
        <li><strong>F1 Score:</strong> Harmonic mean of Precision and Recall. Unlike a plain average, F1 stays low if <em>either</em> Precision or Recall is terrible.</li>
        <li><strong>ROC-AUC:</strong> Plots True Positive Rate vs. False Positive Rate at every threshold from 0 to 1. Score = <code>0.5</code> means random coin flip; <code>1.0</code> means perfect separation. Literally equals the probability that a random positive example gets a higher score than a random negative example!</li>
      </ul>
    `,
    realWorldExample: `
      <p>A cancer screening AI tests 1,000 patients where 20 actually have cancer. A bad model predicts "Healthy" for everyone: <strong>98% accuracy</strong>, but <strong>0% Recall</strong> (all 20 cancers missed!). A screening model tuned with a lower threshold catches 19 of 20 cancers (<strong>95% Recall</strong>) while flagging 40 healthy patients for a harmless follow-up scan (<strong>Precision = 19 / 59 = 32%</strong>). Doctors gladly accept 32% Precision in initial screening because Recall saves lives.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Formula</th>
              <th>Plain-English Question</th>
              <th>Prioritize When...</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Accuracy</strong></td>
              <td><code>(TP + TN) / Total</code></td>
              <td>Overall, how often was it right?</td>
              <td>Classes are balanced &amp; errors cost the same</td>
            </tr>
            <tr>
              <td><strong>Precision</strong></td>
              <td><code>TP / (TP + FP)</code></td>
              <td>When it predicts YES, is it right?</td>
              <td>False alarms are costly (spam filter, legal flags)</td>
            </tr>
            <tr>
              <td><strong>Recall</strong></td>
              <td><code>TP / (TP + FN)</code></td>
              <td>Of all real YES cases, how many were caught?</td>
              <td>Missing a positive is dangerous (cancer, fraud, defects)</td>
            </tr>
            <tr>
              <td><strong>F1 Score</strong></td>
              <td><code>2·P·R / (P + R)</code></td>
              <td>Are both Precision and Recall solid?</td>
              <td>Imbalanced data needing a single balanced metric</td>
            </tr>
            <tr>
              <td><strong>ROC-AUC</strong></td>
              <td>Area under TPR vs FPR curve</td>
              <td>Does it rank positives above negatives?</td>
              <td>Evaluating probability ranking across all thresholds</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>From the confusion matrix counts (\\(\\text{TP}, \\text{FP}, \\text{FN}, \\text{TN}\\)):</p>
        \\[ \\text{Precision} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}, \\qquad \\text{Recall} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}} \\]
        \\[ F_1 = \\frac{2 \\times \\text{Precision} \\times \\text{Recall}}{\\text{Precision} + \\text{Recall}} \\]
        <p>The ROC curve sweeps threshold \\(\\tau\\) plotting Recall (\\(\\text{TPR} = \\frac{\\text{TP}}{\\text{TP}+\\text{FN}}\\)) against False Positive Rate (\\(\\text{FPR} = \\frac{\\text{FP}}{\\text{FP}+\\text{TN}}\\)).</p>
      </div>
    `,
    pythonCode: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    confusion_matrix, classification_report, roc_auc_score
)

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
pipe.fit(X_train, y_train)

# Predict probabilities for class 1 and apply custom threshold
probs = pipe.predict_proba(X_test)[:, 1]
preds_default = (probs >= 0.50).astype(int)
preds_high_recall = (probs >= 0.25).astype(int)

print("Confusion Matrix (threshold=0.50):")
print(confusion_matrix(y_test, preds_default))
print("\\nClassification Report (0.50):")
print(classification_report(y_test, preds_default, digits=3))
print(f"ROC-AUC: {roc_auc_score(y_test, probs):.4f}")
print("Recall at 0.25 threshold:", ( (preds_high_recall == 1) & (y_test == 1) ).sum() / (y_test == 1).sum())`,
    codeLang: "python",
    codeLineByLine: [
      { code: "probs = pipe.predict_proba(X_test)[:, 1]", desc: "Extracts predicted probabilities for the positive class (column 1), needed for ROC-AUC and custom thresholds." },
      { code: "preds_high_recall = (probs >= 0.25).astype(int)", desc: "Lowers the decision threshold from 0.50 to 0.25 so borderline cases are flagged positive." },
      { code: "confusion_matrix(y_test, preds_default)", desc: "Outputs the 2x2 grid [[TN, FP], [FN, TP]] for exact error inspection." },
      { code: "roc_auc_score(y_test, probs)", desc: "Scores probability ranking quality across every possible threshold (must receive probabilities, not hard 0/1 labels!)." }
    ],
    practicalExample: `
      <p>At the default <code>0.50</code> threshold, Logistic Regression scores around <strong>0.97–0.99 F1</strong> and <strong>ROC-AUC ≈ 0.996</strong> with only a couple of errors in the confusion matrix. Lowering the threshold to <code>0.25</code> pushes positive Recall up toward <strong>1.000</strong>—showing in practice how you tune the threshold <em>after</em> training to match business risk without retraining the model.</p>
    `,
    commonMistakes: [
      { mistake: "Passing hard 0/1 predictions from predict() into roc_auc_score() instead of predict_proba().", fix: "Always pass continuous probability scores (predict_proba(X)[:, 1]) to roc_auc_score." },
      { mistake: "Relying on accuracy or ROC-AUC alone on 99.9%-vs-0.1% imbalanced fraud data.", fix: "Inspect Precision, Recall, F1, and PR-AUC (average_precision_score) because ROC-AUC can look deceptively high when True Negatives dominate." }
    ],
    whereUsed: [
      "Medical diagnostics (maximizing Recall while maintaining acceptable Precision)",
      "Email spam and content moderation (high Precision so valid messages aren't blocked)",
      "Credit-card fraud detection (threshold tuning + PR-AUC / F1)",
      "Churn and lead-scoring campaigns (ranking customers by probability via ROC-AUC)"
    ],
    interviewQuestions: [
      { q: "Why does F1 use the harmonic mean instead of the arithmetic average of Precision and Recall?", a: "An arithmetic average would give 0.50 if Precision=1.0 and Recall=0.0 (a useless model). The harmonic mean drops sharply toward the lower of the two values, giving 0.0 unless both Precision and Recall are healthy." },
      { q: "Why can ROC-AUC be overly optimistic on heavily imbalanced datasets?", a: "Because FPR = FP / (FP + TN). When TN is huge (e.g., 99,900 normal transactions), even 1,000 false alarms only raise FPR to 1%, keeping ROC-AUC high while Precision is awful. PR-AUC focuses directly on Precision vs Recall." }
    ],
    practiceQuestions: [
      { q: "A spam detector flagged 100 emails as spam; 80 were truly spam, and 20 real spam emails slipped into the inbox. What are Precision and Recall?", a: "TP = 80, FP = 20, FN = 20. Precision = 80 / (80 + 20) = 80%. Recall = 80 / (80 + 20) = 80%." },
      { q: "If you want fewer False Positives without retraining your classifier, should you raise or lower the probability threshold?", a: "Raise the probability threshold (e.g., from 0.5 to 0.75) so the model only triggers positive when very confident." }
    ],
    miniAssignment: {
      title: "Threshold Tradeoff Explorer",
      task: "Train a LogisticRegression on make_classification(weights=[0.9, 0.1], random_state=42) and print Precision, Recall, and F1 for thresholds 0.2, 0.5, and 0.8.",
      hint: "Use precision_score, recall_score, and f1_score from sklearn.metrics on (probs >= thresh).astype(int)."
    },
    relatedTopicIds: ["ml-eval-train-predict", "ml-eval-loss-cost", "ml-fe-imbalance", "ml-adv-anomaly"]
  },

  // =========================================================================
  // MODULE 11: FEATURE ENGINEERING & SELECTION (Lessons 65 - 69)
  // =========================================================================
  {
    id: "ml-fe-creation",
    moduleNumber: 11,
    moduleTitle: "Feature Engineering & Selection",
    lessonNumber: 65,
    title: "Feature Creation & Domain Interactions",
    level: "Advanced",
    readTime: "12 min",
    summary: "Turn raw columns into predictive signals using ratios, domain knowledge, polynomial interactions, date decompositions, and group aggregations.",
    checklist: [
      "Create meaningful domain ratios (such as price per square foot or debt-to-income) that expose hidden relationships",
      "Generate interaction terms and polynomial features so linear models can learn curves",
      "Extract cyclical time features (hour, day of week, weekend flags) from raw timestamps",
      "Build group-level aggregations (user average spend, store median traffic) safely inside training folds"
    ],
    whatIsIt: `
      <p><strong>Feature creation</strong> is the craft of combining, slicing, or enriching raw columns into new inputs that make patterns obvious to a machine learning algorithm. Instead of forcing a model to rediscover basic math from scratch, you hand it clear signals like <code>price_per_sqft</code>, <code>debt_to_income_ratio</code>, or <code>days_since_last_order</code>.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Raw data is like groceries—flour, eggs, and sugar. Even the best oven (ML algorithm) cannot turn unmixed ingredients into a cake unless a chef (feature engineer) first whisks and combines them into batter!
      </div>
    `,
    whyNeedIt: `
      <p>Applied ML legends often say: <em>"Coming up with features is difficult, time-consuming, and requires expert knowledge—applied machine learning is basically feature engineering."</em> A linear model cannot multiply two columns together on its own, and even decision trees struggle with diagonal ratios like <code>weight / height²</code> (BMI) without creating dozens of staircase splits.</p>
      <div class="ml-callout-tip">
        <strong>Domain Knowledge Beats Brute Force:</strong> Asking "how would a human expert judge this row?" almost always sparks your top-performing features.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>Ratios &amp; Differences:</strong> Divide or subtract related columns—e.g., <code>clicks / impressions</code> (click rate), <code>loan_amount / annual_income</code>, or <code>current_price - original_price</code>.</li>
        <li><strong>Interaction &amp; Polynomial Features:</strong> Multiply pairs of numeric columns (<code>x1 * x2</code>) or square them (<code>x1^2</code>) using Scikit-learn's <code>PolynomialFeatures</code> so linear models capture curves and synergies.</li>
        <li><strong>Date &amp; Time Extraction:</strong> Break timestamps into <code>hour</code>, <code>day_of_week</code>, <code>is_weekend</code>, <code>month</code>, and elapsed durations like <code>account_age_days</code>.</li>
        <li><strong>Group Aggregations:</strong> Compute summary stats per category (e.g., <code>user_avg_order</code>, <code>product_review_count</code>) using <em>only</em> training rows to avoid leakage.</li>
      </ul>
    `,
    realWorldExample: `
      <p>On a credit-card fraud dataset, raw columns give <code>transaction_amount</code> ($420) and <code>cardholder_avg_amount</code> ($45). Neither number alone screams fraud—a $420 flight is normal for a frequent flyer. Creating one ratio feature, <code>amount_vs_user_avg = 420 / 45 = 9.33x</code>, plus <code>hours_since_last_txn</code>, immediately separates suspicious spikes from routine spending and jumps recall by 18%.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Pattern Type</th>
              <th>Raw Columns</th>
              <th>Engineered Feature</th>
              <th>Why It Helps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Domain Ratio</strong></td>
              <td><code>price</code>, <code>sqft</code></td>
              <td><code>price_per_sqft</code></td>
              <td>Normalizes value across small apartments and big houses</td>
            </tr>
            <tr>
              <td><strong>Interaction</strong></td>
              <td><code>ad_budget</code>, <code>holiday_flag</code></td>
              <td><code>ad_budget * holiday_flag</code></td>
              <td>Captures extra lift when ads run during holidays</td>
            </tr>
            <tr>
              <td><strong>Calendar Split</strong></td>
              <td><code>2026-05-16 18:30</code></td>
              <td><code>hour=18, is_weekend=1</code></td>
              <td>Reveals rush-hour and weekend demand cycles</td>
            </tr>
            <tr>
              <td><strong>Frequency / Group Stat</strong></td>
              <td><code>merchant_id</code>, <code>amount</code></td>
              <td><code>merchant_avg_amount</code></td>
              <td>Compares each transaction against its typical group baseline</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>With two raw features \\(x_1\\) and \\(x_2\\), a plain linear model can only compute \\(\\hat{y} = w_0 + w_1 x_1 + w_2 x_2\\). Adding degree-2 polynomial &amp; interaction features expands the input into:</p>
        \\[ \\phi(x_1, x_2) = \\big[1,\\; x_1,\\; x_2,\\; x_1^2,\\; x_1 x_2,\\; x_2^2\\big] \\]
        <p>Now a simple linear regression on \\(\\phi(x)\\) learns curved surfaces and combined effects (\\(x_1 x_2\\)) while remaining fast and convex to optimize.</p>
        <p>For cyclical time like hour \\(h \\in [0, 23]\\), encoding sine and cosine keeps hour 23 next to hour 0:</p>
        \\[ h_{\\sin} = \\sin\\left(\\frac{2\\pi h}{24}\\right), \\qquad h_{\\cos} = \\cos\\left(\\frac{2\\pi h}{24}\\right) \\]
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline

# Sample housing mini-dataset
df = pd.DataFrame({
    "sqft": [900, 1400, 2100, 1200, 1800, 2500],
    "bedrooms": [2, 3, 4, 2, 3, 5],
    "listed_at": pd.to_datetime([
        "2026-01-03", "2026-01-05", "2026-01-10",
        "2026-01-12", "2026-01-17", "2026-01-19"
    ]),
    "price_k": [210, 315, 480, 260, 405, 590]
})

# 1. Domain ratios & date features
df["sqft_per_bedroom"] = df["sqft"] / df["bedrooms"]
df["is_weekend"] = (df["listed_at"].dt.dayofweek >= 5).astype(int)

# 2. Polynomial + interaction features inside a clean Pipeline
X = df[["sqft", "bedrooms", "sqft_per_bedroom", "is_weekend"]]
y = df["price_k"]

model = make_pipeline(
    PolynomialFeatures(degree=2, include_bias=False),
    Ridge(alpha=1.0)
)
model.fit(X, y)
print("Engineered features:", list(X.columns))
print("Expanded feature count:", model.named_steps["polynomialfeatures"].n_output_features_)
print("Sample predictions:", np.round(model.predict(X), 1))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "df[\"sqft_per_bedroom\"] = df[\"sqft\"] / df[\"bedrooms\"]", desc: "Creates a domain ratio measuring room spaciousness rather than raw total area alone." },
      { code: "df[\"is_weekend\"] = (df[\"listed_at\"].dt.dayofweek >= 5).astype(int)", desc: "Converts a calendar date into a binary weekend indicator (Saturday=5, Sunday=6)." },
      { code: "PolynomialFeatures(degree=2, include_bias=False)", desc: "Automatically adds squared terms and pairwise products across all numeric inputs." },
      { code: "Ridge(alpha=1.0)", desc: "Applies L2 regularization so adding many polynomial columns does not cause wild overfitting." }
    ],
    practicalExample: `
      <p>Starting from just 4 columns (<code>sqft</code>, <code>bedrooms</code>, <code>sqft_per_bedroom</code>, <code>is_weekend</code>), <code>PolynomialFeatures(degree=2)</code> creates <strong>14 engineered features</strong> (the 4 originals, 4 squares, and 6 pairwise interactions). Pairing it with <code>Ridge(alpha=1.0)</code> tames collinearity and tracks the true prices smoothly.</p>
    `,
    commonMistakes: [
      { mistake: "Dividing two columns without guarding against zero in the denominator.", fix: "Add a tiny constant or clip denominators—e.g., df['a'] / df['b'].clip(lower=1e-6) or np.where(b > 0, a / b, 0)." },
      { mistake: "Computing group means or target encodings on the entire dataset before splitting.", fix: "Always compute group aggregations strictly on X_train (or inside CV folds) and map them onto validation/test." },
      { mistake: "Generating degree-4 polynomials across 50 columns (over 300,000 features!).", fix: "Keep degree=2 on only your top 5–10 numeric features, or use interaction_only=True." }
    ],
    whereUsed: [
      "Credit scoring & fraud detection (spending velocity & ratio-to-average features)",
      "Real estate & retail pricing (per-unit ratios and neighborhood comparisons)",
      "Demand & traffic forecasting (cyclical sin/cos hours, holidays, and lag windows)",
      "Click-through rate prediction (user × ad-category interaction crosses)"
    ],
    interviewQuestions: [
      { q: "Why encode hour-of-day (0–23) using sine and cosine instead of a raw integer?", a: "As an integer, hour 23 and hour 0 look 23 units apart even though midnight is only 1 hour away from 11 PM. Sine and cosine place 23:00 and 00:00 right next to each other on a circle." },
      { q: "Why do linear models benefit more from manual interaction features than Gradient Boosted Trees?", a: "Trees naturally partition space along multiple features step-by-step (though diagonal ratios still help trees), whereas a linear model computes a strict weighted sum and cannot represent x1 * x2 unless you explicitly create it." }
    ],
    practiceQuestions: [
      { q: "If you pass 3 features into PolynomialFeatures(degree=2, include_bias=False), how many output features are produced?", a: "9 features: 3 original terms (x1, x2, x3), 3 squared terms (x1^2, x2^2, x3^2), and 3 interaction products (x1*x2, x1*x3, x2*x3)." },
      { q: "Give an example of a dangerous data leak when creating a group-average feature.", a: "Computing 'average house price per zip code' using y_test rows leaks the test answers directly into the training features." }
    ],
    miniAssignment: {
      title: "Cyclical Time & Ratio Builder",
      task: "Create a small DataFrame with 24 hourly timestamps (0..23) and simulated traffic volume, engineer hour_sin and hour_cos features, and verify that Ridge regression fits the midnight wraparound much better than raw hour.",
      hint: "Use np.sin(2 * np.pi * hour / 24) and np.cos(2 * np.pi * hour / 24)."
    },
    relatedTopicIds: ["ml-fe-transformation", "ml-fe-selection", "ml-fe-pipelines", "ml-adv-timeseries"]
  },

  {
    id: "ml-fe-transformation",
    moduleNumber: 11,
    moduleTitle: "Feature Engineering & Selection",
    lessonNumber: 66,
    title: "Feature Transformation (Log, Box-Cox, Yeo-Johnson)",
    level: "Advanced",
    readTime: "12 min",
    summary: "Tame heavily skewed distributions like income, prices, and web clicks using Log1p, Box-Cox, and Yeo-Johnson power transformations.",
    checklist: [
      "Spot right-skewed numeric features where a long tail hurts linear models and distance metrics",
      "Apply np.log1p(x) safely when features include zero values",
      "Compare Box-Cox (strictly positive numbers) vs. Yeo-Johnson (works with zeros and negative numbers)",
      "Fit Scikit-learn's PowerTransformer inside your pipeline and invert target transforms cleanly"
    ],
    whatIsIt: `
      <p>Many real-world numbers—salaries, house prices, website clicks, insurance claims—are <strong>right-skewed</strong>: most values are small, while a few giants stretch 100x higher. <strong>Feature transformation</strong> reshapes skewed columns so they look closer to a balanced bell curve (normal distribution), helping linear models, neural nets, and clustering algorithms behave smoothly.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Comparing a $30,000 salary, a $90,000 salary, and a $50,000,000 billionaire on a straight ruler squishes everyone else into a single pixel on the left. Taking the <em>logarithm</em> turns multiplying by 10 into equal steps—making everyone visible on the same chart!
      </div>
    `,
    whyNeedIt: `
      <p>Linear regression, Ridge/Lasso, Logistic Regression, KNN, and K-Means assume features have roughly similar spread without wild one-sided tails. If one feature spans 1 to 10,000,000, a few giant outliers pull model weights and distances completely off-balance. Transforming skewed features (and sometimes skewed regression targets!) improves accuracy and stabilizes gradients.</p>
      <div class="ml-callout-warning">
        <strong>Do not use plain <code>np.log(x)</code> if <code>x</code> can be 0 or negative:</strong> <code>log(0)</code> is <code>-inf</code> and crashes training! Use <code>np.log1p(x)</code> (which computes <code>log(1 + x)</code>) for non-negative counts, or <code>Yeo-Johnson</code> when negative values exist.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>Log1p Transform (<code>log(1 + x)</code>):</strong> Compresses huge right tails rapidly. Works on any <code>x >= 0</code>. Easy to reverse on target predictions with <code>np.expm1(y_pred)</code>.</li>
        <li><strong>Box-Cox Transform:</strong> Searches for an optimal power parameter <code>lambda</code> to make data as Gaussian as possible (includes log as <code>lambda = 0</code>). Requires <strong>strictly positive</strong> inputs (<code>x > 0</code>).</li>
        <li><strong>Yeo-Johnson Transform:</strong> An upgraded Box-Cox that handles <strong>zero and negative numbers</strong> seamlessly—making it the safest general default in Scikit-learn's <code>PowerTransformer</code>.</li>
        <li><strong>QuantileTransformer:</strong> Maps values to a uniform or normal distribution based on ranks; super resistant to outliers, though it alters spacing between points.</li>
      </ul>
    `,
    realWorldExample: `
      <p>An e-commerce company predicts customer lifetime spend, where 80% of shoppers spend $20–$150 and 1% spend $12,000+. Training Linear Regression on raw spend yields an R² of 0.34 because errors on the $12,000 buyers dominate. Applying <code>np.log1p(y)</code> on the target and <code>PowerTransformer(method="yeo-johnson")</code> on skewed spend/visit counts boosts R² to <strong>0.69</strong>—and predictions are converted back to dollars with <code>np.expm1(y_pred)</code>.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Transform</th>
              <th>Allowed Inputs</th>
              <th>Learns Parameter from Data?</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Log1p (<code>log(1+x)</code>)</strong></td>
              <td><code>x &gt;= 0</code></td>
              <td>No (fixed formula)</td>
              <td>Prices, counts, revenue; easy to interpret &amp; invert</td>
            </tr>
            <tr>
              <td><strong>Box-Cox</strong></td>
              <td><code>x &gt; 0</code> strictly</td>
              <td>Yes (<code>lambda</code> fit on train)</td>
              <td>Strictly positive physical or financial measurements</td>
            </tr>
            <tr>
              <td><strong>Yeo-Johnson</strong></td>
              <td>Any real number (negative, 0, positive)</td>
              <td>Yes (<code>lambda</code> fit on train)</td>
              <td>Default tabular skewed features (differences, balances)</td>
            </tr>
            <tr>
              <td><strong>QuantileTransformer</strong></td>
              <td>Any real number</td>
              <td>Yes (empirical quantiles)</td>
              <td>Extreme heavy tails / outliers when rank order matters most</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>The <strong>Log1p</strong> transform avoids zero errors via:</p>
        \\[ T_{\\text{log1p}}(x) = \\ln(1 + x), \\qquad \\text{inverse: } x = e^{z} - 1 \\]
        <p><strong>Box-Cox</strong> (for \\(x > 0\\)) automatically tunes \\(\\lambda\\) via maximum likelihood:</p>
        \\[ T_{\\text{BC}}(x; \\lambda) = \\begin{cases} \\frac{x^\\lambda - 1}{\\lambda} & \\text{if } \\lambda \\neq 0 \\\\ \\ln(x) & \\text{if } \\lambda = 0 \\end{cases} \\]
        <p>Notice that \\(\\lambda = 1\\) is linear (no skew fix), \\(\\lambda = 0.5\\) is square-root-like, and \\(\\lambda = 0\\) recovers the natural logarithm. <strong>Yeo-Johnson</strong> extends this piecewise formula smoothly to \\(x \\le 0\\).</p>
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.preprocessing import PowerTransformer, FunctionTransformer
from sklearn.compose import TransformedTargetRegressor
from sklearn.linear_model import Ridge
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(42)
# Right-skewed features (e.g. income & web clicks) and skewed target
X = np.column_stack([
    rng.lognormal(mean=2.0, sigma=1.1, size=300),   # strictly positive skewed
    rng.exponential(scale=5.0, size=300) - 2.0      # includes negatives & zeros!
])
y = np.exp(0.4 * np.log1p(X[:, 0]) + 0.15 * X[:, 1]) + rng.normal(0, 0.5, 300)
y = np.maximum(y, 0.1)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# Compare raw Ridge vs Yeo-Johnson on X + log1p on target y
raw_model = Ridge().fit(X_train, y_train)
print(f"Raw Ridge R2:         {raw_model.score(X_test, y_test):.3f}")

pt = PowerTransformer(method="yeo-johnson")  # handles negatives & zeros safely
X_train_t = pt.fit_transform(X_train)
X_test_t = pt.transform(X_test)

# TransformedTargetRegressor applies log1p to y during fit and expm1 on predict!
smart_model = TransformedTargetRegressor(
    regressor=Ridge(),
    func=np.log1p,
    inverse_func=np.expm1
)
smart_model.fit(X_train_t, y_train)
print(f"Transformed Ridge R2: {smart_model.score(X_test_t, y_test):.3f}")
print("Learned lambdas:", np.round(pt.lambdas_, 3))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "PowerTransformer(method=\"yeo-johnson\")", desc: "Learns optimal skew-fixing lambda values per column—works even on zeros and negatives." },
      { code: "X_train_t = pt.fit_transform(X_train); X_test_t = pt.transform(X_test)", desc: "Fits lambda parameters ONLY on training data to prevent data leakage." },
      { code: "TransformedTargetRegressor(regressor=Ridge(), func=np.log1p, inverse_func=np.expm1)", desc: "Automatically log-transforms y before training and exponentiates predictions back to original scale." },
      { code: "pt.lambdas_", desc: "Inspects the learned power parameter for each column (close to 0 means log-like compression)." }
    ],
    practicalExample: `
      <p>Because feature 0 is heavily log-normal and the target grows exponentially, raw <code>Ridge</code> struggles with a weak R² (often around <strong>0.15–0.45</strong>). After applying <code>Yeo-Johnson</code> to <code>X</code> and <code>log1p/expm1</code> to <code>y</code>, R² jumps sharply (typically above <strong>0.75+</strong>) because the underlying relationship becomes linear in transformed space.</p>
    `,
    commonMistakes: [
      { mistake: "Using Box-Cox on a column that has zeros or negative values.", fix: "Box-Cox raises a ValueError unless every value is > 0; switch to Yeo-Johnson or log1p." },
      { mistake: "Forgetting to invert target log predictions back to real units before evaluating MAE/RMSE.", fix: "Use Scikit-learn's TransformedTargetRegressor so inverse_func=np.expm1 runs automatically on predict()." },
      { mistake: "Assuming tree models (XGBoost, Random Forest) need log transforms on X.", fix: "Decision trees only care about rank order of X, so monotonic transforms of X rarely change tree splits—though log-transforming a skewed target y can still help MSE-based trees!" }
    ],
    whereUsed: [
      "Predicting housing prices, salaries, and insurance claim sizes",
      "Stabilizing skewed user activity counts (clicks, minutes watched) for linear/neural models",
      "Preprocessing numeric columns prior to K-Means clustering or PCA",
      "Making statistical residuals roughly Gaussian for confidence intervals"
    ],
    interviewQuestions: [
      { q: "When should you choose Yeo-Johnson over Box-Cox?", a: "Choose Box-Cox only when every value in the feature is strictly positive (> 0). Choose Yeo-Johnson whenever the feature contains zeros or negative values, or when you want a safe general pipeline default." },
      { q: "Do Decision Trees or Random Forests benefit from log-transforming input features X?", a: "Usually no, because monotonic transforms preserve exact sort order, so threshold splits remain equivalent. However, transforming a heavily skewed target y can still improve regression trees trained with MSE." }
    ],
    practiceQuestions: [
      { q: "If you trained a model on y_log = np.log1p(price) and it predicts y_log = 5.0, how do you recover the predicted price?", a: "Compute np.expm1(5.0) = e^5 - 1 ≈ 147.41." },
      { q: "In Box-Cox, what does lambda = 0 correspond to?", a: "Lambda = 0 corresponds to the natural logarithm transformation ln(x)." }
    ],
    miniAssignment: {
      title: "Skewness Fixer",
      task: "Load California Housing, check the skewness of AveRooms and Population with pandas .skew(), fit PowerTransformer(method='yeo-johnson') on X_train, and verify how close skewness gets to 0 after transformation.",
      hint: "Convert the transformed array back to a DataFrame to call .skew() and compare before vs after."
    },
    relatedTopicIds: ["ml-fe-creation", "ml-eval-reg-metrics", "ml-fe-pipelines", "ml-eval-loss-cost"]
  },

  {
    id: "ml-fe-selection",
    moduleNumber: 11,
    moduleTitle: "Feature Engineering & Selection",
    lessonNumber: 67,
    title: "Feature Selection & Feature Importance (Filter, Wrapper, Embedded, Permutation)",
    level: "Advanced",
    readTime: "13 min",
    summary: "Keep only the signals that matter. Compare Filter, Wrapper (RFE), Embedded (Lasso/Trees), and Permutation Importance—and avoid the classic MDI tree-importance trap.",
    checklist: [
      "Distinguish Filter, Wrapper, Embedded, and Permutation feature selection methods",
      "Use L1 (Lasso) regularization and tree-based importance as fast embedded selectors",
      "Run Permutation Importance on validation data to measure true predictive impact without bias",
      "Understand why default tree impurity importance (MDI) overrates high-cardinality noisy features"
    ],
    whatIsIt: `
      <p><strong>Feature selection</strong> removes redundant, noisy, or useless columns so your model trains faster, overfits less, and is easier to explain. <strong>Feature importance</strong> ranks which inputs contributed most to predictions.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Packing for a hike—<em>Filter</em> drops heavy junk before checking your route; <em>Wrapper</em> tries different backpack combos on practice trails; <em>Embedded</em> automatically leaves behind unused gear while hiking; <em>Permutation</em> asks "if I blindfold one eye (shuffle one column), how badly do I stumble?"
      </div>
    `,
    whyNeedIt: `
      <p>More columns are not always better! Extra useless columns add random noise that tricks models into overfitting, slows training, and increases cloud inference cost. Worse, Scikit-learn's default <code>feature_importances_</code> (Mean Decrease in Impurity) is calculated on <em>training</em> data and unfairly favors continuous or high-cardinality ID columns—even pure random numbers!</p>
      <div class="ml-callout-warning">
        <strong>Beware Default Tree <code>feature_importances_</code>:</strong> Always verify top features using <strong>Permutation Importance</strong> on a held-out validation set.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>Filter Methods:</strong> Fast statistical checks before modeling—drop near-zero variance columns (<code>VarianceThreshold</code>), highly correlated duplicates, or low scores in <code>SelectKBest</code> (F-test / Mutual Information).</li>
        <li><strong>Wrapper Methods:</strong> Wrap around a model and test subsets—e.g., <strong>RFE (Recursive Feature Elimination)</strong> trains a model, drops the weakest feature, and repeats until <code>k</code> remain. Accurate but slower.</li>
        <li><strong>Embedded Methods:</strong> Selection happens naturally inside training—<strong>Lasso (L1)</strong> shrinks useless weights to exact zero, and Decision Trees only split on helpful columns.</li>
        <li><strong>Permutation Importance:</strong> After training, randomly shuffle one column at a time in <code>X_val</code> and measure how much validation score drops. Big drop = truly important feature; zero or negative drop = useless noise!</li>
      </ul>
    `,
    realWorldExample: `
      <p>A marketing team trains a Random Forest on 40 features including <code>customer_zip_code</code> (thousands of unique numbers) and <code>random_row_id</code>. Default <code>feature_importances_</code> ranks <code>customer_zip_code</code> #2 because the tree used it to memorize individual training rows. Running <code>permutation_importance</code> on <code>X_val</code> reveals that shuffling <code>customer_zip_code</code> does not hurt validation F1 at all—exposing it as overfitting noise so the team removes it and simplifies deployment.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Example Tools</th>
              <th>Speed</th>
              <th>Pros &amp; Watch-outs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Filter</strong></td>
              <td><code>VarianceThreshold</code>, <code>SelectKBest</code>, Mutual Info</td>
              <td>Very Fast</td>
              <td>Model-agnostic; ignores feature interactions</td>
            </tr>
            <tr>
              <td><strong>Wrapper</strong></td>
              <td><code>RFE</code>, <code>RFECV</code>, Sequential Selection</td>
              <td>Slow (many fits)</td>
              <td>Captures feature combos; expensive on wide tables</td>
            </tr>
            <tr>
              <td><strong>Embedded</strong></td>
              <td><code>Lasso</code> (L1), <code>SelectFromModel</code></td>
              <td>Fast (single fit)</td>
              <td>Built into training; L1 drops redundant correlated clones</td>
            </tr>
            <tr>
              <td><strong>Permutation</strong></td>
              <td><code>permutation_importance</code> on <code>X_val</code></td>
              <td>Moderate</td>
              <td>Honest validation impact; watch out for split importance across twin correlated features</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Embedded L1 (Lasso)</strong> adds an absolute-weight penalty that forces weak weights to exact zero:</p>
        \\[ \\min_{w} \\; \\frac{1}{n}\\sum_{i=1}^{n}(y_i - x_i^\\top w)^2 + \\alpha \\sum_{j=1}^{p} |w_j| \\]
        <p><strong>Permutation Importance</strong> for feature \\(j\\) measures the validation score drop when column \\(j\\) is randomly shuffled (breaking its link to \\(y\\)):</p>
        \\[ I_j = s_{\\text{clean}} - \\frac{1}{R}\\sum_{r=1}^{R} s_{\\text{shuffled}(j, r)} \\]
        <p>If \\(I_j \\le 0\\), shuffling feature \\(j\\) did not hurt (or slightly helped!) validation performance.</p>
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_selection import SelectFromModel, RFE
from sklearn.linear_model import LogisticRegression
from sklearn.inspection import permutation_importance

data = load_breast_cancer()
X, y = data.data, data.target
names = np.array(data.feature_names)

# Add 1 pure random noise column to test if selection catches it!
rng = np.random.default_rng(42)
X_noisy = np.column_stack([X, rng.normal(size=len(X))])
names = np.append(names, "PURE_NOISE")

X_train, X_val, y_train, y_val = train_test_split(
    X_noisy, y, test_size=0.25, stratify=y, random_state=42
)

rf = RandomForestClassifier(n_estimators=100, random_state=42).fit(X_train, y_train)

# Permutation Importance on held-out validation data
perm = permutation_importance(rf, X_val, y_val, n_repeats=10, random_state=42)
top_idx = perm.importances_mean.argsort()[::-1][:5]
print("Top 5 by Validation Permutation Importance:")
for i in top_idx:
    print(f"  {names[i]:28s}: {perm.importances_mean[i]:.4f}")

noise_idx = np.where(names == "PURE_NOISE")[0][0]
print(f"PURE_NOISE permutation score: {perm.importances_mean[noise_idx]:.4f}")

# Embedded selection via Lasso-style L1 Logistic Regression
l1_sel = SelectFromModel(LogisticRegression(penalty="l1", solver="liblinear", C=0.2, max_iter=2000))
l1_sel.fit(X_train, y_train)
print("Features kept by L1 Logistic:", l1_sel.get_support().sum(), "out of", X_train.shape[1])`,
    codeLang: "python",
    codeLineByLine: [
      { code: "X_noisy = np.column_stack([X, rng.normal(size=len(X))])", desc: "Injects a fake Gaussian noise column so we can verify our selector ignores it." },
      { code: "permutation_importance(rf, X_val, y_val, n_repeats=10, random_state=42)", desc: "Shuffles each column 10 times on validation data to measure honest accuracy drops." },
      { code: "SelectFromModel(LogisticRegression(penalty=\"l1\", solver=\"liblinear\", C=0.2))", desc: "Uses L1 regularization to zero out weak features in one fit." },
      { code: "l1_sel.get_support().sum()", desc: "Counts how many features survived L1 selection." }
    ],
    practicalExample: `
      <p>Running this script ranks true tumor measurements like <code>worst area</code>, <code>worst concave points</code>, and <code>worst perimeter</code> at the top of Validation Permutation Importance, while <code>PURE_NOISE</code> sits near <strong>0.0000</strong> (zero impact on validation accuracy). Meanwhile, L1 Logistic Regression shrinks roughly two-thirds of redundant features to zero, keeping ~8–12 compact predictors.</p>
    `,
    commonMistakes: [
      { mistake: "Running SelectKBest or RFE on the entire dataset before train_test_split.", fix: "Always fit feature selectors strictly on training folds (best done inside a Pipeline) to prevent optimistic leakage." },
      { mistake: "Misinterpreting low permutation importance when two features are 99% correlated duplicates.", fix: "If A and B are identical twins, shuffling A barely hurts because the model still reads B. Remove duplicate correlated columns first or group-permute them." }
    ],
    whereUsed: [
      "Genomics & bioinformatics (picking 20 informative genes out of 20,000)",
      "Credit risk & banking (shrinking models to small, auditable feature sets)",
      "Reducing feature-store latency and memory in real-time APIs",
      "Auditing models to verify random noise or leaky IDs are not driving predictions"
    ],
    interviewQuestions: [
      { q: "Why can Random Forest's built-in feature_importances_ (MDI) be misleading?", a: "Mean Decrease in Impurity is computed on training data and naturally favors continuous variables and high-cardinality categories that give the tree more split points to overfit. Permutation importance on validation data fixes this bias." },
      { q: "What happens in Permutation Importance if two features are exact copies of each other?", a: "Both features may show artificially low importance because shuffling one still leaves the intact duplicate copy available to the model." }
    ],
    practiceQuestions: [
      { q: "Which regularization penalty (L1 or L2) performs embedded feature selection by setting weights to exact zero?", a: "L1 regularization (Lasso)." },
      { q: "If shuffling feature X in validation actually increases validation accuracy slightly, what does that tell you?", a: "The model was likely overfitting to noise in feature X, so dropping X should be tested." }
    ],
    miniAssignment: {
      title: "RFE Feature Shrinker",
      task: "Use RFECV (Recursive Feature Elimination with Cross-Validation) with LogisticRegression(max_iter=2000) inside a StandardScaler pipeline (or scaled X_train) on load_breast_cancer to find the optimal number of features.",
      hint: "Import RFECV from sklearn.feature_selection and inspect selector.n_features_."
    },
    relatedTopicIds: ["ml-fe-creation", "ml-fe-pipelines", "ml-adv-interpretability", "ml-eval-bias-variance"]
  },

  {
    id: "ml-fe-imbalance",
    moduleNumber: 11,
    moduleTitle: "Feature Engineering & Selection",
    lessonNumber: 68,
    title: "Handling Imbalanced Datasets & SMOTE",
    level: "Advanced",
    readTime: "13 min",
    summary: "Stop your classifier from ignoring rare positive cases. Learn class weighting, threshold tuning, random undersampling, and SMOTE—plus the #1 resampling leakage trap.",
    checklist: [
      "Explain why 99% accuracy on a 99:1 imbalanced dataset is usually a failure",
      "Use class_weight='balanced' in Scikit-learn models as your fast, zero-leakage first step",
      "Understand how SMOTE synthesizes realistic minority-class neighbors instead of copying duplicates",
      "Apply resampling strictly inside training folds so synthetic samples never contaminate validation or test sets"
    ],
    whatIsIt: `
      <p>An <strong>imbalanced dataset</strong> occurs when one class is vastly rarer than another—for example, 99.5% normal bank transfers vs. 0.5% fraud. Standard models minimize overall error, so they often learn a lazy shortcut: predict "Normal" almost every time.</p>
      <p><strong>SMOTE (Synthetic Minority Over-sampling Technique)</strong> balances the training data not by cloning exact copies of rare rows, but by drawing lines between neighboring minority points and creating brand-new synthetic points along those lines.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> If a rare bird appears only 10 times in a photo book of 1,000 pigeons, a student barely notices it. You can either tell the student "each rare bird counts 100x on the grade" (<code>class_weight='balanced'</code>) or sketch slightly varied examples between known rare birds (<em>SMOTE</em>) so they learn its shape.
      </div>
    `,
    whyNeedIt: `
      <p>Fraud detection, manufacturing defect inspection, rare disease diagnosis, and ad clicks are almost always imbalanced. If you do not address class imbalance and switch to Recall/F1/PR-AUC metrics, your model will miss nearly every real incident in production.</p>
      <div class="ml-callout-warning">
        <strong>#1 SMOTE Mistake (Data Leakage!):</strong> NEVER run SMOTE before <code>train_test_split</code> or before Cross-Validation! If you synthesize points from the whole dataset first, near-clones of validation rows end up in training, giving fake 99% validation F1 that crashes on real data.
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>First, use the right metric:</strong> Track Precision, Recall, F1, and PR-AUC instead of Accuracy.</li>
        <li><strong>Step 1 — Class Weights (<code>class_weight="balanced"</code>):</strong> Multiplies the training loss of minority mistakes automatically so the model cares equally about both classes without fabricating data.</li>
        <li><strong>Step 2 — Threshold Tuning:</strong> Keep your model's probabilities calibrated and lower the decision cutoff (e.g., 0.50 → 0.20) on validation data to hit your Recall target.</li>
        <li><strong>Step 3 — Resampling (Undersampling or SMOTE):</strong> Only inside <code>X_train</code> (or inside each CV fold using <code>imblearn.pipeline.Pipeline</code>), either drop some majority rows or generate synthetic minority examples via nearest neighbors.</li>
      </ol>
    `,
    realWorldExample: `
      <p>A payment startup trains a Logistic Regression fraud detector on 10,000 transactions with only 150 frauds (1.5%). Default training gets <strong>98.5% accuracy</strong> but catches only <strong>18% of frauds</strong>. Adding <code>class_weight="balanced"</code> jumps fraud Recall to <strong>82%</strong> with zero synthetic data, and tuning the probability threshold using Precision-Recall curves lets the fraud ops team pick the exact cutoff matching their daily review capacity.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Technique</th>
              <th>How It Works</th>
              <th>Pros</th>
              <th>Cons / Watch-out</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong><code>class_weight="balanced"</code></strong></td>
              <td>Increases loss penalty on minority errors</td>
              <td>Fast, clean, zero synthetic noise, built into sklearn</td>
              <td>May shift predicted probabilities upward (recalibrate if needed)</td>
            </tr>
            <tr>
              <td><strong>Threshold Tuning</strong></td>
              <td>Changes cutoff on <code>predict_proba()</code></td>
              <td>Preserves calibrated probabilities; zero retraining</td>
              <td>Tune cutoff on validation set, never test set</td>
            </tr>
            <tr>
              <td><strong>Random Undersampling</strong></td>
              <td>Drops random majority rows from training</td>
              <td>Speeds up training on millions of rows</td>
              <td>Throws away potentially useful majority examples</td>
            </tr>
            <tr>
              <td><strong>SMOTE</strong></td>
              <td>Interpolates new minority points between k-neighbors</td>
              <td>Reduces overfitting vs naive exact duplication</td>
              <td>Must run strictly inside CV training folds; struggles on very high dimensions</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>In Scikit-learn, <code>class_weight="balanced"</code> sets the weight for class \\(c\\) inversely proportional to its frequency:</p>
        \\[ w_c = \\frac{n_{\\text{samples}}}{n_{\\text{classes}} \\times n_c} \\]
        <p>For 990 negatives and 10 positives: \\(w_0 = \\frac{1000}{2 \\times 990} \\approx 0.505\\), while \\(w_1 = \\frac{1000}{2 \\times 10} = 50.0\\)—making every missed minority sample cost ~99× more!</p>
        <p><strong>SMOTE</strong> picks a minority point \\(x_i\\) and one of its \\(k\\) nearest minority neighbors \\(x_{\\text{nn}}\\), then creates a synthetic sample with random \\(\\delta \\in [0, 1]\\):</p>
        \\[ x_{\\text{new}} = x_i + \\delta\\,(x_{\\text{nn}} - x_i) \\]
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, average_precision_score

# Create a 96% vs 4% imbalanced dataset
X, y = make_classification(
    n_samples=2000, n_features=10, weights=[0.96, 0.04],
    flip_y=0.01, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)

# 1. Default model (ignores rare class)
clf_raw = LogisticRegression().fit(X_train_s, y_train)
# 2. Balanced class weights (zero leakage, fast)
clf_bal = LogisticRegression(class_weight="balanced").fit(X_train_s, y_train)

# 3. Simple pure-NumPy SMOTE-style interpolation on TRAINING data ONLY
def simple_smote(X_tr, y_tr, target_ratio=0.5, k=5, seed=42):
    rng = np.random.default_rng(seed)
    X_min = X_tr[y_tr == 1]
    n_needed = int(len(X_tr[y_tr == 0]) * target_ratio) - len(X_min)
    if n_needed <= 0:
        return X_tr, y_tr
    synth = []
    for _ in range(n_needed):
        i = rng.integers(len(X_min))
        dists = np.linalg.norm(X_min - X_min[i], axis=1)
        nn_idx = np.argsort(dists)[1 : k + 1]
        j = rng.choice(nn_idx)
        delta = rng.random()
        synth.append(X_min[i] + delta * (X_min[j] - X_min[i]))
    return np.vstack([X_tr, synth]), np.hstack([y_tr, np.ones(len(synth), dtype=int)])

X_smote, y_smote = simple_smote(X_train_s, y_train, target_ratio=0.5)
clf_smote = LogisticRegression().fit(X_smote, y_smote)

for name, m in [("Raw", clf_raw), ("ClassWeight", clf_bal), ("SMOTE(train)", clf_smote)]:
    probs = m.predict_proba(X_test_s)[:, 1]
    preds = m.predict(X_test_s)
    pr_auc = average_precision_score(y_test, probs)
    print(f"=== {name} (PR-AUC: {pr_auc:.3f}) ===")
    print(classification_report(y_test, preds, digits=3, zero_division=0))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "weights=[0.96, 0.04]", desc: "Generates a realistic imbalanced dataset where only 4% of rows belong to class 1." },
      { code: "LogisticRegression(class_weight=\"balanced\")", desc: "Automatically upweights rare class 1 mistakes during loss minimization without altering data." },
      { code: "simple_smote(X_train_s, y_train, ...)", desc: "Generates synthetic minority points strictly inside the scaled training set (never touching X_test!)." },
      { code: "synth.append(X_min[i] + delta * (X_min[j] - X_min[i]))", desc: "Creates a brand-new point randomly positioned along the line segment between two minority neighbors." },
      { code: "average_precision_score(y_test, probs)", desc: "Computes PR-AUC on untouched real test rows—the gold-standard ranking score for imbalanced data." }
    ],
    practicalExample: `
      <p>On the untouched 500-row test set (only ~20 positives), the <code>Raw</code> classifier often achieves very low Recall (catching under half of positives). Both <code>ClassWeight</code> and <code>SMOTE(train)</code> boost positive Recall significantly (often from ~0.40 up to ~0.75–0.85) at the tradeoff of lower Precision—and in production with <code>imbalanced-learn</code>, you would wrap <code>SMOTE()</code> inside <code>imblearn.pipeline.Pipeline</code> so CV folds stay 100% leak-free.</p>
    `,
    commonMistakes: [
      { mistake: "Applying SMOTE before train_test_split or before cross_val_score.", fix: "Always resample strictly inside training folds (using imblearn.pipeline.Pipeline) and evaluate on original, unsampled validation/test data." },
      { mistake: "Resampling the test set to 50/50 so Precision looks artificially high.", fix: "Your test set MUST reflect real-world class proportions so metrics estimate true production performance." },
      { mistake: "Jumping straight to SMOTE when class_weight='balanced' and threshold tuning already solve the problem.", fix: "Always benchmark class_weight='balanced' first—it is simpler, faster, and often equally accurate." }
    ],
    whereUsed: [
      "Credit-card fraud & anti-money-laundering detection",
      "Manufacturing quality control (1 defective chip per 10,000 good ones)",
      "Medical rare-disease screening & ICU early-warning systems",
      "Cybersecurity intrusion & phishing email alerts"
    ],
    interviewQuestions: [
      { q: "What happens if you apply SMOTE to the whole dataset before running 5-Fold Cross-Validation?", a: "Synthetic points generated near validation samples leak into the training folds. The model recognizes near-identical neighbors across train and validation, producing wildly inflated CV scores that fail in production." },
      { q: "Why prefer class_weight='balanced' or threshold tuning before SMOTE?", a: "Class weighting and threshold tuning add zero artificial data, run much faster, and keep the feature space clean—whereas SMOTE can introduce noisy synthetic points in overlapping or high-dimensional regions." }
    ],
    practiceQuestions: [
      { q: "In a dataset with 900 class-0 samples and 100 class-1 samples, what weights does class_weight='balanced' assign?", a: "w0 = 1000 / (2 * 900) ≈ 0.556, and w1 = 1000 / (2 * 100) = 5.0 (a 9:1 ratio)." },
      { q: "Should you ever run SMOTE on X_test?", a: "Never! X_test must stay untouched to reflect real-world deployment." }
    ],
    miniAssignment: {
      title: "Imbalanced Benchmark",
      task: "Run StratifiedKFold(n_splits=5) on a 95:5 make_classification dataset comparing LogisticRegression() vs LogisticRegression(class_weight='balanced') using scoring='f1' and scoring='average_precision'.",
      hint: "Pass scoring=['f1', 'average_precision'] to sklearn.model_selection.cross_validate."
    },
    relatedTopicIds: ["ml-eval-clf-metrics", "ml-eval-cross-val", "ml-fe-pipelines", "ml-adv-anomaly"]
  },

  {
    id: "ml-fe-pipelines",
    moduleNumber: 11,
    moduleTitle: "Feature Engineering & Selection",
    lessonNumber: 69,
    title: "Scikit-learn Pipelines & ColumnTransformer",
    level: "Advanced",
    readTime: "13 min",
    summary: "Eliminate data leakage forever and package messy numeric + categorical preprocessing with your model into one clean, deployable Pipeline object.",
    checklist: [
      "Explain how fitting scalers or imputers before splitting causes silent data leakage",
      "Combine numeric and categorical preprocessing in parallel using ColumnTransformer",
      "Chain ColumnTransformer and an estimator inside a Scikit-learn Pipeline",
      "Tune preprocessing and model hyperparameters together in GridSearchCV and save the whole pipeline with joblib"
    ],
    whatIsIt: `
      <p>A Scikit-learn <strong>Pipeline</strong> chains multiple data-prep steps (missing-value filling, scaling, encoding) and a final ML model into a single unified object with one <code>.fit()</code> and one <code>.predict()</code>.</p>
      <p>A <strong>ColumnTransformer</strong> acts like a traffic director inside that pipeline—sending numeric columns down a numeric prep branch (impute median + scale) and text/category columns down a categorical branch (impute most frequent + One-Hot Encode) at the exact same time.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Think of an automated car wash. Dirty data enters one end, numeric columns get scrubbed in lane A, category columns get polished in lane B (<code>ColumnTransformer</code>), and the final wax coat (your ML model) goes on at the exit—all controlled by a single "Start" button (<code>Pipeline</code>).
      </div>
    `,
    whyNeedIt: `
      <p>Without Pipelines, two disasters happen constantly in real projects:</p>
      <ol>
        <li><strong>Data Leakage:</strong> Calling <code>scaler.fit_transform(X)</code> before cross-validation lets validation means and variances sneak into training.</li>
        <li><strong>Training-Serving Skew:</strong> In production, someone forgets to apply the exact same imputer or One-Hot categories used during training, causing shape mismatches or silent garbage predictions.</li>
      </ol>
      <div class="ml-callout-tip">
        <strong>One Artifact to Rule Them All:</strong> Saving a fitted <code>Pipeline</code> with <code>joblib.dump(pipe, "model.joblib")</code> saves every learned median, scaler mean, category column, and model weight together!
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>Define column lists:</strong> Separate <code>num_cols</code> and <code>cat_cols</code>.</li>
        <li><strong>Build branch sub-pipelines:</strong>
          <ul>
            <li>Numeric branch: <code>SimpleImputer(strategy="median")</code> → <code>StandardScaler()</code>.</li>
            <li>Categorical branch: <code>SimpleImputer(strategy="most_frequent")</code> → <code>OneHotEncoder(handle_unknown="ignore")</code>.</li>
          </ul>
        </li>
        <li><strong>Combine with ColumnTransformer:</strong> Merge both branches side-by-side into one clean feature matrix.</li>
        <li><strong>Wrap in Pipeline:</strong> Connect <code>("prep", preprocessor)</code> to <code>("model", estimator)</code>. Now <code>cross_val_score</code> and <code>GridSearchCV</code> automatically call <code>fit_transform</code> ONLY on training folds and <code>transform</code> ONLY on validation folds!</li>
      </ol>
    `,
    realWorldExample: `
      <p>A fintech team deploys a loan-approval model trained on mixed data: <code>income</code> (with missing values), <code>age</code>, and <code>employment_type</code> (with unseen categories like "Freelancer" showing up later in production). By putting <code>SimpleImputer</code>, <code>StandardScaler</code>, and <code>OneHotEncoder(handle_unknown="ignore")</code> inside a <code>ColumnTransformer</code> + <code>Pipeline</code>, the FastAPI service simply passes raw DataFrame rows into <code>pipe.predict_proba(new_df)</code>—zero crashes on missing values or brand-new categories!</p>
    `,
    diagramId: "data-leakage",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Role</th>
              <th>Key Parameter to Remember</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong><code>Pipeline</code></strong></td>
              <td>Runs steps sequentially (prep → model)</td>
              <td>Use <code>step__param</code> syntax to tune nested steps in GridSearchCV</td>
            </tr>
            <tr>
              <td><strong><code>ColumnTransformer</code></strong></td>
              <td>Runs different prep pipelines on different column subsets</td>
              <td><code>remainder="drop"</code> (default) or <code>"passthrough"</code> for untouched columns</td>
            </tr>
            <tr>
              <td><strong><code>SimpleImputer</code></strong></td>
              <td>Fills <code>NaN</code> values using training stats</td>
              <td><code>strategy="median"</code> (numeric) or <code>"most_frequent"</code> (categorical)</td>
            </tr>
            <tr>
              <td><strong><code>OneHotEncoder</code></strong></td>
              <td>Turns text categories into binary indicator columns</td>
              <td><code>handle_unknown="ignore"</code> prevents crashes on unseen test categories</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>Inside each Cross-Validation fold \\(k\\) with training indices \\(I_{\\text{tr}}^{(k)}\\) and validation indices \\(I_{\\text{val}}^{(k)}\\), a Pipeline strictly enforces:</p>
        \\[ \\mu^{(k)},\\, \\sigma^{(k)} = \\text{Stats}\\big(X_{\\text{tr}}^{(k)}\\big), \\qquad \\tilde{X}_{\\text{val}}^{(k)} = \\frac{X_{\\text{val}}^{(k)} - \\mu^{(k)}}{\\sigma^{(k)}} \\]
        <p>Because \\(\\mu^{(k)}\\) and \\(\\sigma^{(k)}\\) never observe \\(X_{\\text{val}}^{(k)}\\), zero validation distribution information leaks into the model.</p>
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression

# Messy real-world style DataFrame (missing values + mixed types)
df = pd.DataFrame({
    "income": [45000, 82000, np.nan, 110000, 38000, 95000, 62000, np.nan, 73000, 51000],
    "age":    [25, 41, 33, 52, 22, 46, 35, 29, 44, 31],
    "city":   ["NYC", "LA", "NYC", "Chicago", np.nan, "LA", "Austin", "NYC", "Chicago", "LA"],
    "approved": [0, 1, 0, 1, 0, 1, 1, 0, 1, 0]
})

X = df.drop(columns=["approved"])
y = df["approved"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)

num_cols = ["income", "age"]
cat_cols = ["city"]

num_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

cat_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("ohe", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("num", num_pipe, num_cols),
    ("cat", cat_pipe, cat_cols)
])

full_pipe = Pipeline([
    ("prep", preprocessor),
    ("clf", LogisticRegression())
])

# Leak-free CV and prediction on raw unseen rows (even unseen city 'Seattle'!)
cv_scores = cross_val_score(full_pipe, X_train, y_train, cv=3, scoring="accuracy")
full_pipe.fit(X_train, y_train)
new_applicant = pd.DataFrame({"income": [np.nan], "age": [39], "city": ["Seattle"]})
print("CV accuracies:", np.round(cv_scores, 3))
print("Test accuracy:", round(full_pipe.score(X_test, y_test), 3))
print("New applicant approval prob:", round(full_pipe.predict_proba(new_applicant)[0, 1], 3))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "num_pipe = Pipeline([(\"imputer\", SimpleImputer(...)), (\"scaler\", StandardScaler())])", desc: "Chains missing-value median filling and standardization for numeric columns." },
      { code: "OneHotEncoder(handle_unknown=\"ignore\")", desc: "Encodes categories cleanly and outputs all-zeros if an unseen city like 'Seattle' arrives later." },
      { code: "ColumnTransformer([(\"num\", num_pipe, num_cols), (\"cat\", cat_pipe, cat_cols)])", desc: "Applies each preprocessing branch to its matching columns in parallel and merges the result." },
      { code: "cross_val_score(full_pipe, X_train, y_train, ...)", desc: "Automatically re-fits imputers, scalers, and encoders separately inside each CV fold—zero leakage!" }
    ],
    practicalExample: `
      <p>Notice the final line: we pass a brand-new row with a missing <code>income</code> (<code>NaN</code>) AND a never-before-seen city (<code>"Seattle"</code>) directly into <code>full_pipe.predict_proba(new_applicant)</code>. Because all imputation, scaling, and unknown-category handling live inside the Pipeline, it returns a smooth probability without a single error or manual data-prep script.</p>
    `,
    commonMistakes: [
      { mistake: "Forgetting handle_unknown='ignore' in OneHotEncoder.", fix: "Always set handle_unknown='ignore' so a rare category appearing in test or production does not crash predict()." },
      { mistake: "Using ColumnTransformer without specifying all columns and accidentally dropping useful features.", fix: "Verify transformed columns or explicitly set remainder='passthrough' if you have pre-cleaned binary flags." },
      { mistake: "Trying to pass 'C' instead of 'clf__C' to GridSearchCV when using a Pipeline.", fix: "Use double underscores matching your step names: stepname__parameter (e.g., prep__num__imputer__strategy or clf__C)." }
    ],
    whereUsed: [
      "Every production tabular ML service (FastAPI, Batch Spark, Cloud Run)",
      "Leak-free hyperparameter tuning in GridSearchCV / RandomizedSearchCV",
      "Mixed-type datasets combining numbers, dates, categories, and TF-IDF text",
      "Reproducible model packaging via joblib.dump / MLflow"
    ],
    interviewQuestions: [
      { q: "How does a Scikit-learn Pipeline prevent data leakage during cross-validation?", a: "During each fold, cross_val_score calls fit_transform() on the Pipeline's transformers using ONLY that fold's training indices, and then calls transform() only on the held-out validation indices." },
      { q: "How do you tune a hyperparameter inside a nested Pipeline step using GridSearchCV?", a: "Use double underscores to address each level, such as 'prep__num__imputer__strategy': ['mean', 'median'] or 'clf__C': [0.1, 1.0, 10.0]." }
    ],
    practiceQuestions: [
      { q: "What happens during predict() if a test row has a category never seen in training when OneHotEncoder(handle_unknown='ignore') is set?", a: "It encodes that column as all zeros instead of throwing a ValueError." },
      { q: "By default, what does ColumnTransformer do with columns not listed in its transformers list?", a: "It drops them (remainder='drop'). Set remainder='passthrough' to keep them unchanged." }
    ],
    miniAssignment: {
      title: "Production-Ready Titanic Pipeline",
      task: "Build a ColumnTransformer + Pipeline using SimpleImputer, StandardScaler, OneHotEncoder(handle_unknown='ignore'), and RandomForestClassifier, then tune clf__max_depth and prep__num__imputer__strategy using GridSearchCV.",
      hint: "Remember to join step names with double underscores: 'prep__num__imputer__strategy' and 'clf__max_depth'."
    },
    relatedTopicIds: ["ml-eval-cross-val", "ml-eval-tuning", "ml-fe-selection", "ml-fe-imbalance"]
  },

  // =========================================================================
  // MODULE 12: ADVANCED MACHINE LEARNING (Lessons 70 - 75)
  // =========================================================================
  {
    id: "ml-adv-ensembles",
    moduleNumber: 12,
    moduleTitle: "Advanced Machine Learning",
    lessonNumber: 70,
    title: "Ensemble Learning: Bagging, Boosting & Stacking",
    level: "Advanced",
    readTime: "14 min",
    summary: "Combine multiple models into a stronger team: cut variance with Bagging (Random Forest), cut bias with Boosting (Gradient Boosting), and blend diverse model families with Stacking.",
    checklist: [
      "Explain why combining diverse models beats almost any single model on tabular data",
      "Contrast Bagging (parallel, independent trees cutting variance) vs. Boosting (sequential error-fixing trees cutting bias)",
      "Use Scikit-learn's HistGradientBoostingClassifier and StackingClassifier cleanly",
      "Know when to tune learning_rate, n_estimators, and max_depth to stop Boosting from overfitting"
    ],
    whatIsIt: `
      <p><strong>Ensemble learning</strong> combines predictions from multiple models ("weak or base learners") to produce one stronger, more reliable prediction. Instead of betting everything on one tree or one linear line, you ask a committee.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong>
        <ul>
          <li><strong>Bagging (Random Forest):</strong> Asking 100 independent doctors to examine slightly different patient charts in parallel and taking the majority vote.</li>
          <li><strong>Boosting (XGBoost / Gradient Boosting):</strong> A relay team of tutors—Tutor 1 takes a practice test, Tutor 2 studies <em>only the mistakes</em> Tutor 1 made, Tutor 3 fixes Tutor 2's mistakes, and so on!</li>
          <li><strong>Stacking:</strong> Asking an economist, a doctor, and an engineer for their estimates, then training a manager ("meta-model") to weigh whose advice to trust most.</li>
        </ul>
      </div>
    `,
    whyNeedIt: `
      <p>On structured tabular data (spreadsheets, databases, finance, healthcare), gradient-boosted ensembles and stacked ensembles consistently dominate single Decision Trees, SVMs, and even deep neural networks—because combining diverse learners smooths out individual blind spots.</p>
      <div class="ml-callout-tip">
        <strong>Bias vs Variance Shortcut:</strong> <strong>Bagging</strong> mainly reduces <em>variance</em> (tames overfitting deep trees). <strong>Boosting</strong> mainly reduces <em>bias</em> (turns shallow weak trees into high-accuracy predictors).
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>Bagging (Bootstrap Aggregating):</strong> Draws random samples with replacement from training data, trains deep trees independently in parallel (plus random feature subsets in Random Forest), and averages their probabilities or regression outputs.</li>
        <li><strong>Boosting (Gradient Boosting / HistGradientBoosting / XGBoost / LightGBM):</strong> Starts with a simple baseline prediction, computes the remaining errors (residuals/gradients), fits a shallow tree to predict those errors, adds a fraction (<code>learning_rate</code>) of that tree to the ensemble, and repeats sequentially.</li>
        <li><strong>Stacking:</strong> Trains diverse base models (e.g., Logistic Regression + Random Forest + Gradient Boosting) using out-of-fold CV predictions so the final meta-learner never cheats on training rows, then combines their predictions into a final answer.</li>
      </ul>
    `,
    realWorldExample: `
      <p>In a telecom churn competition, a single Decision Tree scores <strong>0.76 ROC-AUC</strong>. Switching to a <code>RandomForestClassifier</code> (Bagging) lifts it to <strong>0.84</strong> by smoothing noisy splits. Switching to <code>HistGradientBoostingClassifier</code> (Boosting) lifts it to <strong>0.88</strong> by steadily correcting hard borderline customers. Finally, <code>StackingClassifier</code> combining Logistic Regression, Random Forest, and HistGradientBoosting reaches <strong>0.892</strong> because linear and tree boundaries complement each other.</p>
    `,
    diagramId: "bagging-boosting",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Strategy</th>
              <th>Training Order</th>
              <th>Typical Base Learner</th>
              <th>Primary Benefit</th>
              <th>Main Risk</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bagging (Random Forest)</strong></td>
              <td>Parallel (independent)</td>
              <td>Deep unpruned trees</td>
              <td>Lowers variance; very hard to overfit badly</td>
              <td>Can still underfit subtle sequential patterns</td>
            </tr>
            <tr>
              <td><strong>Boosting (GBM / XGBoost / HistGBM)</strong></td>
              <td>Sequential (fixes prior errors)</td>
              <td>Shallow trees (<code>max_depth=3..6</code>)</td>
              <td>Top accuracy on tabular data; lowers bias</td>
              <td>Can overfit noisy labels if too many trees or high LR</td>
            </tr>
            <tr>
              <td><strong>Stacking</strong></td>
              <td>Two stages (CV out-of-fold + meta-model)</td>
              <td>Diverse families (Linear + RF + GBM)</td>
              <td>Blends strengths of completely different models</td>
              <td>Slower training &amp; higher serving complexity</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Bagging</strong> averages \\(M\\) independent models \\(f_m(x)\\) trained on bootstrap samples:</p>
        \\[ \\hat{f}_{\\text{bag}}(x) = \\frac{1}{M}\\sum_{m=1}^{M} f_m(x) \\]
        <p><strong>Gradient Boosting</strong> builds the prediction additively over \\(M\\) steps with shrinkage (learning rate \\(\\eta \\in (0, 1]\\)):</p>
        \\[ F_m(x) = F_{m-1}(x) + \\eta \\cdot h_m(x) \\]
        <p>where each shallow tree \\(h_m(x)\\) is trained to fit the negative gradient (pseudo-residuals) of the loss from step \\(m - 1\\). Smaller \\(\\eta\\) requires more trees \\(M\\) but almost always generalizes better.</p>
      </div>
    `,
    pythonCode: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import (
    RandomForestClassifier,
    HistGradientBoostingClassifier,
    StackingClassifier
)
from sklearn.metrics import roc_auc_score

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

single_tree = DecisionTreeClassifier(max_depth=4, random_state=42)
bagging_rf = RandomForestClassifier(n_estimators=150, random_state=42)
boosting = HistGradientBoostingClassifier(max_iter=150, learning_rate=0.05, random_state=42)

# Stacking blends diverse model families safely via internal 5-fold CV
stacker = StackingClassifier(
    estimators=[
        ("lr", make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))),
        ("rf", RandomForestClassifier(n_estimators=100, random_state=42)),
        ("hgb", HistGradientBoostingClassifier(max_iter=100, learning_rate=0.05, random_state=42)),
    ],
    final_estimator=LogisticRegression(),
    cv=5
)

for name, model in [
    ("Single Tree", single_tree),
    ("Bagging (RF)", bagging_rf),
    ("Boosting (HistGBM)", boosting),
    ("Stacking Ensemble", stacker),
]:
    model.fit(X_train, y_train)
    auc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
    print(f"{name:20s} -> Test ROC-AUC: {auc:.4f}")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "RandomForestClassifier(n_estimators=150, random_state=42)", desc: "Bagging ensemble of 150 trees trained in parallel on bootstrap samples + random feature splits." },
      { code: "HistGradientBoostingClassifier(max_iter=150, learning_rate=0.05)", desc: "Fast LightGBM-inspired boosting in Scikit-learn that builds sequential error-correcting trees." },
      { code: "StackingClassifier(estimators=[...], final_estimator=LogisticRegression(), cv=5)", desc: "Uses 5-fold out-of-fold predictions from LR, RF, and HistGBM to train a meta-classifier without leakage." },
      { code: "roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])", desc: "Evaluates ranking quality across all four approaches on the untouched test split." }
    ],
    practicalExample: `
      <p>On the Breast Cancer test split, a <code>Single Tree</code> scores around <strong>0.94–0.96 ROC-AUC</strong>, while <code>Bagging (RF)</code>, <code>Boosting (HistGBM)</code>, and <code>Stacking Ensemble</code> all push upward to roughly <strong>0.994–0.997 ROC-AUC</strong>. Even better, notice how <code>StackingClassifier</code> needed zero manual out-of-fold bookkeeping—it handled CV internally!</p>
    `,
    commonMistakes: [
      { mistake: "Training a Stacking meta-model on in-sample training predictions instead of out-of-fold CV predictions.", fix: "If base trees get 100% on training rows, the meta-model relies blindly on them and fails on test data; always use StackingClassifier (which does out-of-fold CV automatically)." },
      { mistake: "Setting learning_rate too high (e.g. 0.5) with hundreds of boosting trees.", fix: "Lower learning_rate (0.03–0.1) and enable early_stopping=True so boosting stops when validation loss flattens." }
    ],
    whereUsed: [
      "Tabular Kaggle & industry prediction systems (fraud, churn, credit underwriting)",
      "Click-through rate & conversion forecasting (LightGBM / XGBoost)",
      "Insurance pricing & actuarial risk modeling",
      "Combining tabular, linear, and tree signals in production ranking pipelines"
    ],
    interviewQuestions: [
      { q: "What is the key difference between Bagging and Boosting?", a: "Bagging trains strong, deep models independently in parallel on bootstrap samples to reduce variance. Boosting trains shallow weak models sequentially—each trying to fix the residual errors of the previous models—primarily reducing bias." },
      { q: "Why does Random Forest pick a random subset of features at each split instead of just bootstrapping rows?", a: "If one super-strong feature exists, every bootstrapped tree would split on it at the root and look nearly identical. Random feature subsets decorrelate the trees so averaging them cuts variance far more effectively." }
    ],
    practiceQuestions: [
      { q: "In Gradient Boosting, if you cut learning_rate from 0.1 to 0.02, what usually happens to the optimal number of trees (n_estimators)?", a: "You need more trees (roughly 3x–5x more) to reach the minimum error, often with slightly better generalization." },
      { q: "Why should base models inside a StackingClassifier come from different algorithm families?", a: "Combining diverse error patterns (e.g., linear boundaries + axis-aligned trees) gives the meta-learner genuinely complementary signals rather than near-identical predictions." }
    ],
    miniAssignment: {
      title: "Early-Stopping Boosting Check",
      task: "Train HistGradientBoostingClassifier(max_iter=500, learning_rate=0.05, early_stopping=True, validation_fraction=0.15, random_state=42) on California Housing (HistGradientBoostingRegressor) and inspect model.n_iter_ to see where early stopping halted.",
      hint: "Import HistGradientBoostingRegressor from sklearn.ensemble and print reg.n_iter_ after fit()."
    },
    relatedTopicIds: ["ml-eval-bias-variance", "ml-eval-tuning", "ml-adv-interpretability", "ml-fe-selection"]
  },

  {
    id: "ml-adv-interpretability",
    moduleNumber: 12,
    moduleTitle: "Advanced Machine Learning",
    lessonNumber: 71,
    title: "Model Interpretability: SHAP & LIME",
    level: "Advanced",
    readTime: "13 min",
    summary: "Open the black box of complex ensembles and neural models. Learn how SHAP (game-theory fair credit) and LIME (local linear surrogates) explain individual predictions.",
    checklist: [
      "Tell the difference between global interpretability (overall feature impact) and local interpretability (why THIS row got this prediction)",
      "Explain SHAP values using the fair-payout Shapley game-theory intuition",
      "Explain LIME as fitting a simple local linear model around one specific prediction",
      "Use Partial Dependence / ICE intuition and SHAP-style additive contributions to audit fairness and catch bugs"
    ],
    whatIsIt: `
      <p>Complex models like Random Forests, XGBoost, and Neural Networks are often called "black boxes" because they combine hundreds of rules—you cannot read a single equation to see why John's loan was denied.</p>
      <p><strong>Model Interpretability</strong> tools explain predictions in human terms. <strong>Global interpretability</strong> asks "which features matter most overall?" <strong>Local interpretability</strong> (like <strong>SHAP</strong> and <strong>LIME</strong>) asks "why did the model predict 0.87 fraud risk for <em>this specific transaction</em>?"</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Imagine four teammates win a $100 trivia prize. <strong>SHAP</strong> calculates each player's fair share of the $100 by checking how much the team score improves whenever that player joins any subgroup of teammates. <strong>LIME</strong> zooms in with a magnifying glass right around one customer and draws a simple flat arrow showing which tweaks would flip their decision.
      </div>
    `,
    whyNeedIt: `
      <p>In banking, healthcare, hiring, and insurance, laws and ethics require <strong>explainable decisions</strong> ("Your loan was denied mainly because utilization was 92% and credit history was 1 year"). Beyond compliance, interpretability catches dangerous silent bugs—like a model secretly relying on a leaking hospital ID or biased zip code.</p>
      <div class="ml-callout-warning">
        <strong>Correlation Is Not Causation:</strong> SHAP and LIME explain what <em>your model learned from data</em>, not necessarily real-world cause and effect! Always examine correlated features carefully before giving real-world advice.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>LIME (Local Interpretable Model-agnostic Explanations):</strong>
          <ol>
            <li>Pick one instance <code>x</code> you want to explain.</li>
            <li>Create hundreds of slightly perturbed neighbors around <code>x</code> and ask your black-box model for their predictions.</li>
            <li>Weight neighbors closer to <code>x</code> higher, and fit a tiny, sparse Ridge/Linear model on those neighbors. Its weights become the local explanation!</li>
          </ol>
        </li>
        <li><strong>SHAP (SHapley Additive exPlanations):</strong>
          <ol>
            <li>Start from the <strong>base value</strong> (the average model prediction across background data).</li>
            <li>For every feature, average its marginal contribution across all possible feature coalitions (using fast <code>TreeExplainer</code> for trees).</li>
            <li>Every prediction equals: <code>base_value + sum(all SHAP values)</code>—making explanations exact and additive!</li>
          </ol>
        </li>
      </ul>
    `,
    realWorldExample: `
      <p>A hospital deploys a Gradient Boosted model predicting patient readmission risk. Overall accuracy looks great, so the team runs a global SHAP summary and inspects local explanations. They discover that patients flagged as "low risk" had a huge negative SHAP contribution from <code>billing_code = ER_DISCHARGE</code>—not because they were healthy, but because billing codes were entered <em>after</em> discharge outcomes! Interpretability caught a severe target leak before patients were harmed.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Tool</th>
              <th>Scope</th>
              <th>How It Works</th>
              <th>Strengths &amp; Limits</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Linear Coefficients / Single Tree</strong></td>
              <td>Global &amp; Local</td>
              <td>Intrinsically transparent weights or rules</td>
              <td>Exact &amp; instant, but lower accuracy on complex nonlinear patterns</td>
            </tr>
            <tr>
              <td><strong>SHAP</strong></td>
              <td>Local + Global (by aggregating local values)</td>
              <td>Game-theoretic Shapley contributions summing to prediction</td>
              <td>Mathematically consistent; fast <code>TreeExplainer</code> for XGBoost/RF; slow exact mode for arbitrary black boxes</td>
            </tr>
            <tr>
              <td><strong>LIME</strong></td>
              <td>Local</td>
              <td>Fits simple weighted linear surrogate near one point</td>
              <td>Fast &amp; model-agnostic (tables, text, images); slightly unstable if perturbation seed changes</td>
            </tr>
            <tr>
              <td><strong>Permutation Importance / PDP</strong></td>
              <td>Global</td>
              <td>Shuffles features or averages marginal effect curves</td>
              <td>Great for overall validation checks; does not explain one individual row</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>SHAP</strong> guarantees <em>local accuracy</em> (additivity): for any instance \\(x\\) with \\(M\\) features, the model output \\(f(x)\\) splits cleanly into the baseline average \\(\\phi_0\\) plus each feature's SHAP attribution \\(\\phi_j\\):</p>
        \\[ f(x) = \\phi_0 + \\sum_{j=1}^{M} \\phi_j \\]
        <p>Each Shapley value \\(\\phi_j\\) averages feature \\(j\\)'s marginal effect over all subsets \\(S\\) not containing \\(j\\):</p>
        \\[ \\phi_j = \\sum_{S \\subseteq F \\setminus \\{j\\}} \\frac{|S|!\\,(M - |S| - 1)!}{M!} \\Big[f_{S \\cup \\{j\\}}(x) - f_S(x)\\Big] \\]
        <p><strong>LIME</strong> instead solves a weighted local linear regression around instance \\(x\\) using proximity kernel \\(\\pi_x(z)\\):</p>
        \\[ \\xi(x) = \\arg\\min_{g \\in G} \\; \\mathcal{L}\\big(f, g, \\pi_x\\big) + \\Omega(g) \\]
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import Ridge

# Load tabular medical dataset and train a Random Forest black-box model
data = load_diabetes()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.2, random_state=42
)
rf = RandomForestRegressor(n_estimators=100, random_state=42).fit(X_train, y_train)

# Local LIME-style explanation for ONE test patient (patient_idx = 0)
def explain_lime_style(model, x_row, X_bg, feature_names, n_perturb=400):
    rng = np.random.default_rng(42)
    stds = X_bg.std(axis=0)
    # 1. Sample random perturbations around x_row
    noise = rng.normal(0, 0.35 * stds, size=(n_perturb, len(x_row)))
    neighbors = x_row + noise
    preds = model.predict(neighbors)
    # 2. Weight closer neighbors higher (Gaussian kernel)
    dists = np.linalg.norm((neighbors - x_row) / (stds + 1e-8), axis=1)
    weights = np.exp(-(dists ** 2) / 1.5)
    # 3. Fit simple local linear surrogate around x_row
    surrogate = Ridge(alpha=1.0).fit(neighbors - x_row, preds, sample_weight=weights)
    contributions = surrogate.coef_ * stds  # standardized local effect
    top = np.argsort(np.abs(contributions))[::-1][:4]
    print(f"Predicted value: {model.predict([x_row])[0]:.1f} (avg train: {y_train.mean():.1f})")
    print("Top local drivers (LIME surrogate):")
    for idx in top:
        print(f"  {feature_names[idx]:>6s}: local slope = {contributions[idx]:+7.2f}")

explain_lime_style(rf, X_test[0], X_train, data.feature_names)
# Note: With the 'shap' package installed, use:
# explainer = shap.TreeExplainer(rf); shap_values = explainer(X_test)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "noise = rng.normal(0, 0.35 * stds, size=(n_perturb, len(x_row)))", desc: "Generates 400 slightly tweaked synthetic patients around the target patient." },
      { code: "preds = model.predict(neighbors)", desc: "Queries the black-box Random Forest on all perturbed neighbors." },
      { code: "weights = np.exp(-(dists ** 2) / 1.5)", desc: "Gives higher weight to neighbors very close to the patient being explained." },
      { code: "surrogate = Ridge(alpha=1.0).fit(neighbors - x_row, preds, sample_weight=weights)", desc: "Fits a transparent local linear model to read off which features push this prediction up or down." }
    ],
    practicalExample: `
      <p>For test patient 0 (Random Forest predicts around <strong>144</strong> vs. training average ~<strong>153</strong>), the local surrogate immediately pinpoints top drivers like <code>s5</code>, <code>bmi</code>, and <code>bp</code> along with their positive or negative slopes—showing in pure Scikit-learn exact mechanics of how LIME explains any black-box estimator! In production with tree ensembles, installing <code>shap</code> lets you call <code>shap.TreeExplainer(rf)(X_test)</code> to get exact additive Shapley values in milliseconds.</p>
    `,
    commonMistakes: [
      { mistake: "Treating a high SHAP value on feature X as proof that changing X in real life causes Y.", fix: "SHAP explains the model's correlation structure, not causal reality; e.g., ice-cream sales don't cause sunburns." },
      { mistake: "Explaining models with LIME using unrealistic perturbations that create impossible combinations (like age=5, income=$500k).", fix: "Use realistic background distributions and prefer TreeSHAP for tree-based tabular models whenever possible." }
    ],
    whereUsed: [
      "Regulated consumer lending (generating adverse-action reason codes)",
      "Clinical decision support (showing doctors which lab vitals triggered an alert)",
      "Debugging data leakage and dataset bias before launch",
      "Customer churn retention dashboards (telling reps why an account is at risk)"
    ],
    interviewQuestions: [
      { q: "What is the main advantage of SHAP over LIME?", a: "SHAP values have strong theoretical guarantees—specifically additivity (base_value + sum(SHAP) = exact prediction) and consistency—and TreeSHAP computes exact values deterministically, whereas LIME relies on random perturbations that can vary slightly between runs." },
      { q: "What is the difference between global and local interpretability?", a: "Global interpretability summarizes how the model behaves across the entire dataset (like Permutation Importance or global mean |SHAP|), whereas local interpretability explains why the model produced a specific prediction for a single individual row." }
    ],
    practiceQuestions: [
      { q: "If a SHAP baseline average is 0.20 (20% default risk) and a borrower has SHAP values +0.35 (utilization), -0.05 (income), and +0.10 (missed payment), what is the predicted risk?", a: "0.20 + 0.35 - 0.05 + 0.10 = 0.60 (60% predicted risk)." },
      { q: "Why does LIME weight perturbed neighbors by distance to the target point?", a: "A curved black-box boundary cannot be approximated globally by a single flat line, but zooming in close to one point makes a local linear line accurate." }
    ],
    miniAssignment: {
      title: "Global vs Local Comparison",
      task: "Train a GradientBoostingRegressor on fetch_california_housing (first 2,000 rows), compute global permutation_importance on validation data, and run explain_lime_style on both the highest-priced and lowest-priced test houses.",
      hint: "Use np.argmax(y_test) and np.argmin(y_test) to pick the two extreme houses and compare their top local drivers."
    },
    relatedTopicIds: ["ml-fe-selection", "ml-adv-ensembles", "ml-eval-train-predict", "ml-fe-pipelines"]
  },

  {
    id: "ml-adv-anomaly",
    moduleNumber: 12,
    moduleTitle: "Advanced Machine Learning",
    lessonNumber: 72,
    title: "Anomaly Detection (Isolation Forest & LOF)",
    level: "Advanced",
    readTime: "12 min",
    summary: "Find rare fraud, sensor failures, and weird outliers even when you have zero fraud labels. Master Isolation Forest and Local Outlier Factor (LOF).",
    checklist: [
      "Understand when to use unsupervised anomaly detection instead of supervised classification",
      "Explain why Isolation Forest isolates outliers in far fewer random tree splits than normal points",
      "Explain how Local Outlier Factor (LOF) catches anomalies hiding near dense clusters using local density",
      "Use decision_function scores and contamination wisely—especially with novelty=True for new test points"
    ],
    whatIsIt: `
      <p><strong>Anomaly detection</strong> (outlier detection) finds rare, unusual data points that look dramatically different from normal behavior—often <em>without needing labeled examples of every possible failure</em>.</p>
      <p><strong>Isolation Forest</strong> builds random trees and asks "how quickly can I trap this point alone in a box?" Weird outliers stand far away and get isolated in just 2–3 cuts, while normal points buried in a crowd take 12+ cuts. <strong>Local Outlier Factor (LOF)</strong> compares a point's neighborhood density against its neighbors' densities.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Spot a stranger in a schoolyard. <em>Isolation Forest</em> drops random fences across the yard—a kid standing alone in the far corner gets fenced off in 1–2 cuts! <em>LOF</em> checks how crowded it is around you compared to your neighbors: standing 10 meters from a tight huddle looks suspicious, even if another group elsewhere is spread wide.
      </div>
    `,
    whyNeedIt: `
      <p>In cybersecurity, industrial machinery, and brand-new fraud schemes, you often do not have labels for tomorrow's attack—you only know what "normal" looks like! Supervised classifiers only catch fraud styles they have seen before, whereas anomaly detectors flag anything strange so engineers can investigate novel threats.</p>
      <div class="ml-callout-tip">
        <strong>Scale matters for LOF, not for Isolation Forest:</strong> Because <code>LocalOutlierFactor</code> measures Euclidean distances between neighbors, always <code>StandardScaler</code> your features first. <code>IsolationForest</code> uses axis splits, so scaling is optional.
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>Isolation Forest:</strong>
          <ol>
            <li>Randomly pick a feature and a random split value between its min and max.</li>
            <li>Repeat recursively until every point is isolated in its own leaf.</li>
            <li>Average the path length across 100+ random trees: <strong>short path = anomaly</strong>; long path = normal.</li>
          </ol>
        </li>
        <li><strong>Local Outlier Factor (LOF):</strong>
          <ol>
            <li>Find the <code>k</code> nearest neighbors of point <code>p</code> and compute local density around <code>p</code>.</li>
            <li>Compare <code>p</code>'s density to the average density of those <code>k</code> neighbors.</li>
            <li>If <code>p</code> is in a sparse spot next to a very dense cluster, LOF score &gt;&gt; 1 (anomaly!).</li>
            <li>To predict on <em>new unseen test data</em> in Scikit-learn, set <code>novelty=True</code> when creating <code>LocalOutlierFactor</code>.</li>
          </ol>
        </li>
      </ul>
    `,
    realWorldExample: `
      <p>A cloud server monitors CPU temperature and network packets per second every minute. Normal servers cluster around two modes (idle night vs. busy daytime). When a cryptomining worm infects one machine, its traffic sits in a sparse gap between normal clusters. <code>IsolationForest</code> flags it within 3 minutes via short tree path lengths, and <code>LocalOutlierFactor(novelty=True)</code> catches subtler drift on a single quiet database node without ever needing labeled malware samples.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>Core Idea</th>
              <th>Needs Feature Scaling?</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Isolation Forest</strong></td>
              <td>Shorter random tree path = easier to isolate = outlier</td>
              <td>No (tree splits)</td>
              <td>Large high-dimensional tabular data; fast training &amp; inference</td>
            </tr>
            <tr>
              <td><strong>Local Outlier Factor (LOF)</strong></td>
              <td>Compares local density vs neighbor densities</td>
              <td><strong>Yes</strong> (distance-based)</td>
              <td>Clusters of varying densities; catching local outliers near dense groups</td>
            </tr>
            <tr>
              <td><strong>One-Class SVM</strong></td>
              <td>Wraps a tight boundary around normal training points</td>
              <td><strong>Yes</strong></td>
              <td>Small/medium clean normal datasets (slow on 100k+ rows)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Isolation Forest</strong> converts the average tree path length \\(E(h(x))\\) into an anomaly score between 0 and 1 using the average path length \\(c(n)\\) of an unsuccessful search in a binary tree of \\(n\\) samples:</p>
        \\[ s(x, n) = 2^{-\\frac{E(h(x))}{c(n)}} \\]
        <ul>
          <li>When \\(E(h(x)) \\to 0\\) (isolated immediately), \\(s \\to 1\\) (strong anomaly!).</li>
          <li>When \\(E(h(x)) \\approx c(n)\\), \\(s \\approx 0.5\\) (normal point).</li>
        </ul>
        <p><strong>LOF</strong> takes the ratio of neighbors' local reachability density (\\(\\text{lrd}\\)) to point \\(x\\)'s own density:</p>
        \\[ \\text{LOF}_k(x) = \\frac{1}{|N_k(x)|} \\sum_{o \\in N_k(x)} \\frac{\\text{lrd}_k(o)}{\\text{lrd}_k(x)} \\]
        <p>A value \\(\\text{LOF} \\approx 1\\) means normal density; \\(\\text{LOF} \\gg 1\\) means \\(x\\) is much sparser than its neighbors.</p>
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(42)
# Train ONLY on normal data (two healthy operating clusters)
X_normal_1 = rng.normal(loc=[0, 0], scale=0.6, size=(150, 2))
X_normal_2 = rng.normal(loc=[6, 6], scale=1.2, size=(150, 2))
X_train = np.vstack([X_normal_1, X_normal_2])

# New test batch: 3 normal points + 2 anomalies (far outlier + sparse local gap)
X_test = np.array([
    [0.1, -0.2],   # normal (cluster 1)
    [5.8,  6.2],   # normal (cluster 2)
    [2.5,  2.5],   # anomaly (sits in empty gap)
    [15.0, -5.0],  # anomaly (extreme outlier)
])

iso = IsolationForest(contamination=0.02, random_state=42).fit(X_train)
lof = make_pipeline(
    StandardScaler(),
    LocalOutlierFactor(n_neighbors=20, novelty=True, contamination=0.02)
).fit(X_train)

# Scikit-learn returns +1 for normal (inlier) and -1 for anomaly (outlier)
print("IsolationForest preds (+1 normal, -1 anomaly):", iso.predict(X_test))
print("IsolationForest scores (lower = more weird): ", np.round(iso.decision_function(X_test), 3))
print("LOF novelty preds     (+1 normal, -1 anomaly):", lof.predict(X_test))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "IsolationForest(contamination=0.02, random_state=42)", desc: "Sets expected anomaly fraction (~2%) used to threshold +1 (normal) vs -1 (anomaly)." },
      { code: "LocalOutlierFactor(n_neighbors=20, novelty=True, contamination=0.02)", desc: "Enables novelty=True so LOF can score brand-new unseen test rows after fitting on normal data." },
      { code: "make_pipeline(StandardScaler(), ...)", desc: "Scales features before LOF computes neighbor distances so big-scale columns don't dominate." },
      { code: "iso.decision_function(X_test)", desc: "Returns continuous normality scores (negative = anomaly), letting you rank the weirdest alerts first." }
    ],
    practicalExample: `
      <p>Both <code>IsolationForest</code> and <code>LOF</code> output <code>[ 1, 1, -1, -1]</code>—correctly passing the two normal cluster points and flagging both the mid-gap point <code>[2.5, 2.5]</code> and the extreme outlier <code>[15.0, -5.0]</code>! By sorting rows by <code>decision_function(X_test)</code> from lowest to highest, an operations team can inspect the top 10 weirdest alerts each morning instead of drowning in thresholds.</p>
    `,
    commonMistakes: [
      { mistake: "Forgetting novelty=True in LocalOutlierFactor and trying to call lof.predict(X_test).", fix: "LOF raises an AttributeError on predict() unless novelty=True is set (and fit() is run only on clean/normal training data)." },
      { mistake: "Leaving contamination='auto' or guessing 0.10 blindly when anomalies are actually 0.1%.", fix: "Ignore hard -1/+1 cutoffs if alerts overwhelm humans; rank rows by decision_function() or score_samples() to match team review capacity." },
      { mistake: "Running LOF without scaling features of vastly different ranges (e.g., age 20–60 vs income $20k–$200k).", fix: "Always place StandardScaler or RobustScaler before LOF." }
    ],
    whereUsed: [
      "Credit-card fraud & account-takeover anomaly alerts",
      "Predictive maintenance on factory turbines, IoT sensors, and server racks",
      "Data-cleaning pipelines (automatically quarantining corrupted sensor rows)",
      "Network intrusion & unusual API traffic spikes"
    ],
    interviewQuestions: [
      { q: "Why does Isolation Forest isolate anomalies faster than normal points?", a: "Anomalies are both rare and located far from dense clusters, so random axis-aligned cuts quickly separate an anomaly into its own leaf in very few splits, whereas dense normal points require many splits to separate." },
      { q: "When would LOF beat Isolation Forest?", a: "When a dataset has clusters of very different densities—for example, a tight cluster next to a loose cluster—because LOF compares a point's density relative to its local neighbors, whereas Isolation Forest uses global splits." }
    ],
    practiceQuestions: [
      { q: "In Scikit-learn's IsolationForest.predict(), what do the integers +1 and -1 represent?", a: "+1 means normal (inlier), and -1 means anomaly (outlier)." },
      { q: "Why must you set novelty=True in LocalOutlierFactor if you plan to call predict() on new test data?", a: "Without novelty=True, Scikit-learn configures LOF strictly for static fit_predict() outlier discovery on the training matrix itself." }
    ],
    miniAssignment: {
      title: "Fraud Ranker with Isolation Forest",
      task: "Generate a 98:2 imbalanced dataset with make_classification, train IsolationForest ONLY on X_train[y_train == 0] (normal rows), and compute ROC-AUC on X_test using -iso.decision_function(X_test) as the anomaly score.",
      hint: "Negate decision_function because higher anomaly scores should match class 1 (fraud) when computing roc_auc_score."
    },
    relatedTopicIds: ["ml-fe-imbalance", "ml-eval-clf-metrics", "ml-fe-pipelines", "ml-adv-timeseries"]
  },

  {
    id: "ml-adv-timeseries",
    moduleNumber: 12,
    moduleTitle: "Advanced Machine Learning",
    lessonNumber: 73,
    title: "Time Series Forecasting (Trends, Lags, Walk-Forward Validation)",
    level: "Advanced",
    readTime: "14 min",
    summary: "Forecast future sales, energy, and demand using tabular ML: decompose trends & seasonality, engineer leak-free lag and rolling features, and validate with walk-forward splits.",
    checklist: [
      "Identify the four time-series components: trend, seasonality, cycles, and random noise",
      "Convert a time sequence into a supervised tabular dataset using lag and shifted rolling features",
      "Prevent future data leakage by always calling .shift(1) before rolling averages",
      "Evaluate forecasts honestly using Walk-Forward (Expanding Window) Validation instead of random splits"
    ],
    whatIsIt: `
      <p><strong>Time series forecasting</strong> predicts future values based on timestamped history—like tomorrow's store sales, next hour's electricity demand, or next week's website traffic.</p>
      <p>Unlike standard tabular rows, time-series rows are <strong>ordered and dependent on the past</strong>. You can turn any time series into a supervised ML problem for Ridge or Gradient Boosting by creating <strong>lag features</strong> (yesterday's value, last week's value) and <strong>rolling features</strong> (7-day moving average).</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Predicting tomorrow's weather without looking at yesterday's temperature is guessing blind. A <em>lag</em> hands your model yesterday's thermometer reading; a <em>rolling average</em> tells it whether this whole week has been a heatwave; <em>walk-forward validation</em> tests your forecaster one week at a time without letting it peek at next week's newspaper!
      </div>
    `,
    whyNeedIt: `
      <p>Two classic traps ruin beginner forecasting projects: (1) shuffling data with <code>train_test_split</code> (training on Friday to predict Wednesday!), and (2) computing rolling averages that accidentally include today's target value when predicting today. Learning proper lag shifting and walk-forward evaluation makes your forecasts trustworthy in production.</p>
      <div class="ml-callout-warning">
        <strong>Always <code>.shift(1)</code> Before <code>.rolling()</code>!</strong> Computing <code>df["y"].rolling(7).mean()</code> includes today's <code>y</code>! You MUST write <code>df["y"].shift(1).rolling(7).mean()</code> so only past days are used to predict today.
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>Sort strictly by timestamp:</strong> Never shuffle rows.</li>
        <li><strong>Decompose patterns:</strong> Spot long-term <em>trend</em> (growing/shrinking over years) and repeating <em>seasonality</em> (weekly spikes, holiday surges).</li>
        <li><strong>Engineer lag &amp; calendar features:</strong>
          <ul>
            <li><code>lag_1</code> = value 1 step ago, <code>lag_7</code> = value 1 week ago (same weekday!).</li>
            <li><code>roll_mean_7</code> = <code>y.shift(1).rolling(7).mean()</code>.</li>
            <li>Calendar signals: <code>day_of_week</code>, <code>month</code>, <code>is_weekend</code>.</li>
          </ul>
        </li>
        <li><strong>Walk-Forward Validation:</strong> Train on days <code>1..T</code>, predict <code>T+1..T+h</code>; slide forward, retrain on <code>1..T+h</code>, predict <code>T+h+1..T+2h</code>, and average errors across all forward test windows.</li>
      </ol>
    `,
    realWorldExample: `
      <p>A grocery chain forecasts daily milk cartons sold across 50 stores. A plain regression on <code>month</code> and <code>day_of_week</code> gets <strong>18% MAPE</strong> because it misses recent local demand surges. Adding <code>lag_1</code> (yesterday), <code>lag_7</code> (last Tuesday), and <code>roll_mean_7</code> (shifted 7-day average) inside a <code>HistGradientBoostingRegressor</code> drops walk-forward MAPE to <strong>7.4%</strong>—cutting both spoiled inventory and empty shelves.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Feature / Concept</th>
              <th>Example Formula</th>
              <th>What Signal It Captures</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lag Feature</strong></td>
              <td><code>y.shift(1)</code>, <code>y.shift(7)</code></td>
              <td>Short-term momentum &amp; same-day-last-week pattern</td>
            </tr>
            <tr>
              <td><strong>Shifted Rolling Mean</strong></td>
              <td><code>y.shift(1).rolling(7).mean()</code></td>
              <td>Smoothed recent baseline without daily noise</td>
            </tr>
            <tr>
              <td><strong>Shifted Rolling Std</strong></td>
              <td><code>y.shift(1).rolling(7).std()</code></td>
              <td>Recent volatility or erratic spikes</td>
            </tr>
            <tr>
              <td><strong>Walk-Forward CV</strong></td>
              <td><code>TimeSeriesSplit(n_splits=5)</code></td>
              <td>Realistic accuracy across multiple future time windows</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>A classic additive time series decomposes observation \\(y_t\\) at time \\(t\\) into Trend \\(T_t\\), Seasonality \\(S_t\\), and Residual noise \\(\\epsilon_t\\):</p>
        \\[ y_t = T_t + S_t + \\epsilon_t \\]
        <p>When framed as an autoregressive lag model with \\(p\\) past lags and calendar vector \\(c_t\\), an ML regressor learns:</p>
        \\[ \\hat{y}_t = f\\big(y_{t-1},\\; y_{t-2},\\; \\dots,\\; y_{t-p},\\; \\bar{y}_{t-1}^{(7)},\\; c_t\\big) \\]
        <p>Crucially, every input on the right has time index \\(\\le t - 1\\) (or known future calendar \\(c_t\\)), guaranteeing zero look-ahead leakage.</p>
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import TimeSeriesSplit
from sklearn.metrics import mean_absolute_error

# 1. Simulate 180 days of daily sales (upward trend + weekly cycle + noise)
rng = np.random.default_rng(42)
days = np.arange(180)
sales = 100 + 0.35 * days + 18 * np.sin(2 * np.pi * days / 7) + rng.normal(0, 4, 180)

df = pd.DataFrame({"day": days, "sales": sales})
df["dow"] = df["day"] % 7

# 2. Lag & SHIFTED rolling features (strictly past values only!)
df["lag_1"] = df["sales"].shift(1)
df["lag_7"] = df["sales"].shift(7)
df["roll_mean_7"] = df["sales"].shift(1).rolling(7).mean()
df = df.dropna().reset_index(drop=True)

X = df[["day", "dow", "lag_1", "lag_7", "roll_mean_7"]]
y = df["sales"]

# 3. Walk-Forward Validation using TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=4)
maes = []
for fold, (tr_idx, val_idx) in enumerate(tscv.split(X), 1):
    model = HistGradientBoostingRegressor(max_depth=4, random_state=42)
    model.fit(X.iloc[tr_idx], y.iloc[tr_idx])
    preds = model.predict(X.iloc[val_idx])
    mae = mean_absolute_error(y.iloc[val_idx], preds)
    maes.append(mae)
    print(f"Walk-Forward Fold {fold}: Val days {val_idx[0]}..{val_idx[-1]} -> MAE = {mae:.2f}")

print(f"Average Walk-Forward MAE: {np.mean(maes):.2f}")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "df[\"lag_1\"] = df[\"sales\"].shift(1); df[\"lag_7\"] = df[\"sales\"].shift(7)", desc: "Adds yesterday's sales and sales from 7 days ago (same weekday)." },
      { code: "df[\"roll_mean_7\"] = df[\"sales\"].shift(1).rolling(7).mean()", desc: "Shifts by 1 day FIRST before taking the 7-day average so today's target never leaks." },
      { code: "df = df.dropna().reset_index(drop=True)", desc: "Drops the first 7 warm-up rows where lag_7 and rolling mean are NaN." },
      { code: "tscv = TimeSeriesSplit(n_splits=4)", desc: "Runs 4 expanding-window walk-forward folds—always training on earlier days and testing on future days." }
    ],
    practicalExample: `
      <p>Notice that the synthetic noise has standard deviation <strong>4.0</strong> (an irreducible lower bound of ~3.2 MAE). Across the 4 walk-forward folds, the lag-powered model tracks both the rising trend and 7-day cycle, achieving roughly <strong>4.0–5.5 MAE</strong>—and if you predict multi-step horizons (e.g., 7 days ahead), remember to either train direct horizon targets (<code>y.shift(-7)</code>) or feed predictions recursively step-by-step.</p>
    `,
    commonMistakes: [
      { mistake: "Using train_test_split(..., shuffle=True) or KFold(shuffle=True) on time series.", fix: "Shuffling leaks future trends and adjacent days into training; always split chronologically or use TimeSeriesSplit." },
      { mistake: "Computing rolling means or scaling with StandardScaler on the whole series before splitting.", fix: "Always shift(1) before rolling windows, and fit scalers strictly on training windows." },
      { mistake: "Forgetting that tree models (Random Forest / XGBoost) cannot extrapolate linear trends upward forever!", fix: "If your time series has a strong upward trend, detrend first, predict differences (y_t - y_{t-1}), or include linear/Ridge models." }
    ],
    whereUsed: [
      "Retail & supply-chain inventory demand forecasting",
      "Cloud server traffic & electricity grid load planning",
      "Financial cash-flow & subscription revenue forecasting",
      "Sensor anomaly & predictive maintenance time windows"
    ],
    interviewQuestions: [
      { q: "Why can Random Forests or XGBoost fail badly when forecasting a time series with a strong upward trend?", a: "Tree models predict weighted averages of training leaf values, so they can never output a value higher than the maximum target seen in training. On a growing series, you should predict changes/differences, detrend first, or blend with a linear model." },
      { q: "If you want to forecast 7 days ahead in production, why can't you use lag_1 (yesterday) directly for day t+7?", a: "At forecast time t, you do not know day t+6 yet! For a 7-day horizon you either use lags >= 7 (known today), or recursively feed your predicted day t+1 as lag_1 for day t+2." }
    ],
    practiceQuestions: [
      { q: "What bug occurs if you write df['sales'].rolling(7).mean() without .shift(1)?", a: "Today's true sales value is included inside the 7-day average feature, causing severe data leakage." },
      { q: "In TimeSeriesSplit, does the training set stay the same size or grow across folds?", a: "By default in Scikit-learn, TimeSeriesSplit uses an expanding window where the training set grows larger on each subsequent fold (unless max_train_size is set)." }
    ],
    miniAssignment: {
      title: "Naive Persistence Baseline Check",
      task: "In the code above, compute the MAE of a naive persistence forecast (always predicting y_hat_t = lag_1, i.e. tomorrow = today) on the same walk-forward folds and verify that your ML model beats it.",
      hint: "Compute mean_absolute_error(y.iloc[val_idx], X.iloc[val_idx]['lag_1']) inside the walk-forward loop."
    },
    relatedTopicIds: ["ml-eval-cross-val", "ml-fe-creation", "ml-eval-reg-metrics", "ml-adv-ensembles"]
  },

  {
    id: "ml-adv-recsys",
    moduleNumber: 12,
    moduleTitle: "Advanced Machine Learning",
    lessonNumber: 74,
    title: "Recommendation Systems (Content-Based, Collaborative Filtering, SVD)",
    level: "Advanced",
    readTime: "13 min",
    summary: "Power personalized 'Recommended for You' feeds using Content-Based similarity, User/Item Collaborative Filtering, and Matrix Factorization (SVD).",
    checklist: [
      "Contrast Content-Based Filtering (item descriptions) vs. Collaborative Filtering (user behavior patterns)",
      "Compute item-to-item similarity using Cosine Similarity on user ratings or item features",
      "Understand how Matrix Factorization (TruncatedSVD) discovers hidden taste factors to fill missing ratings",
      "Solve the Cold-Start Problem for brand-new users and brand-new items using hybrid approaches"
    ],
    whatIsIt: `
      <p>A <strong>Recommendation System</strong> predicts which items (movies, songs, products, articles) a user will enjoy next. There are three classic engines:</p>
      <ul>
        <li><strong>Content-Based Filtering:</strong> Recommends items similar to what <em>you</em> liked before based on item attributes (genre, director, keywords).</li>
        <li><strong>Collaborative Filtering:</strong> Recommends items liked by <em>people with similar taste</em> ("Users who bought X also bought Y")—even without knowing anything about the item's content!</li>
        <li><strong>Matrix Factorization (SVD):</strong> Compresses the giant sparse user×item rating table into a few hidden "taste dimensions" (like sci-fi love vs. romance love) to predict missing ratings.</li>
      </ul>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> Picking a movie tonight—<em>Content-Based</em> looks at your shelf of action movies and picks another action movie. <em>Collaborative Filtering</em> asks your friend whose taste matches yours 90% what movie they loved last weekend. <em>SVD</em> discovers you secretly love "mind-bending 90s sci-fi" even if no tag on the box uses those exact words!
      </div>
    `,
    whyNeedIt: `
      <p>Users rarely search through 100,000 products or 50,000 songs manually. Good recommendations drive huge engagement for Netflix, Spotify, YouTube, and Amazon—and understanding both content similarity and collaborative matrix factorization lets you handle both active power users and brand-new arrivals.</p>
      <div class="ml-callout-warning">
        <strong>Beware the Cold-Start Problem:</strong> Pure Collaborative Filtering and SVD fail completely for a brand-new user with zero clicks or a brand-new item with zero ratings—that is why real systems blend Content-Based + popularity fallbacks!
      </div>
    `,
    howItWorks: `
      <ol>
        <li><strong>Build the User-Item Matrix \\(R\\):</strong> Rows = users, columns = items, values = ratings (1–5) or implicit clicks/watches. Most cells are empty (sparse!).</li>
        <li><strong>Content-Based / Item-Item Cosine Similarity:</strong> Represent each item as a vector (tags/TF-IDF or user rating column) and score similarity via the angle between vectors (Cosine Similarity from 0 to 1).</li>
        <li><strong>Matrix Factorization (SVD):</strong> Factorize the matrix into a compact <strong>User-Taste matrix</strong> (users × <code>k</code> latent factors) and an <strong>Item-Profile matrix</strong> (<code>k</code> latent factors × items). Multiplying a user's vector by an item's vector predicts their rating!</li>
        <li><strong>Evaluate properly:</strong> Measure ranking metrics like <strong>Precision@K</strong>, <strong>Recall@K</strong>, or <strong>NDCG@K</strong> on held-out future user interactions—not just RMSE!</li>
      </ol>
    `,
    realWorldExample: `
      <p>An online bookstore has 50,000 users and 20,000 books, where the average user has rated only 8 books (99.96% empty cells!). Computing <code>TruncatedSVD(n_components=20)</code> on the centered user-book matrix compresses taste into 20 hidden genres/styles. When Alice rates three hard-sci-fi classics 5 stars, multiplying her 20-number taste vector against all 20,000 book vectors immediately surfaces hidden-gem sci-fi novels she has never heard of—and for brand-new books with 0 ratings, book-blurb TF-IDF cosine similarity bridges the cold start.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Approach</th>
              <th>Input Data Used</th>
              <th>Handles New Item (Cold Start)?</th>
              <th>Discovers Cross-Genre Surprises?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Content-Based</strong></td>
              <td>Item tags, descriptions, genres + user's history</td>
              <td>Yes! (uses item metadata immediately)</td>
              <td>Low (tends to trap user in same genre bubble)</td>
            </tr>
            <tr>
              <td><strong>Item/User Collaborative Filtering</strong></td>
              <td>User–Item ratings/clicks matrix</td>
              <td>No (needs past interactions)</td>
              <td>High (leverages crowd wisdom)</td>
            </tr>
            <tr>
              <td><strong>Matrix Factorization (SVD)</strong></td>
              <td>User–Item matrix decomposed into latent factors</td>
              <td>No (needs hybrid fallback)</td>
              <td>Very High (captures subtle hidden taste dimensions)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Cosine Similarity</strong> measures the angle between two item or user vectors \\(a\\) and \\(b\\) (ignoring vector length):</p>
        \\[ \\text{sim}(a, b) = \\frac{a \\cdot b}{\\|a\\|\\, \\|b\\|} \\]
        <p><strong>Matrix Factorization / SVD</strong> approximates the \\(m \\times n\\) user-item matrix \\(R\\) using \\(k \\ll \\min(m, n)\\) latent factors:</p>
        \\[ R \\approx U_k \\Sigma_k V_k^\\top \\]
        <p>Each user \\(u\\) gets a \\(k\\)-dimensional taste vector \\(p_u\\), each item \\(i\\) gets a \\(k\\)-dimensional trait vector \\(q_i\\), and predicted preference is simply their dot product: \\(\\hat{r}_{ui} = p_u^\\top q_i\\).</p>
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.decomposition import TruncatedSVD
from sklearn.metrics.pairwise import cosine_similarity

# Toy User x Movie ratings matrix (0 = unrated)
ratings = pd.DataFrame(
    [
        [5, 5, 1, 0, 0],  # User 0: loves Sci-Fi
        [5, 4, 0, 1, 1],  # User 1: loves Sci-Fi
        [1, 0, 5, 5, 4],  # User 2: loves Romance
        [0, 1, 4, 5, 5],  # User 3: loves Romance
        [4, 0, 1, 0, 1],  # User 4: likes Sci-Fi, hasn't seen Movie 1 yet!
    ],
    columns=["StarWars", "Interstellar", "Notebook", "Titanic", "LaLaLand"],
    index=[f"User_{i}" for i in range(5)]
)

# 1. Item-Item Collaborative Similarity (transpose so rows = movies)
item_sim = pd.DataFrame(
    cosine_similarity(ratings.T),
    index=ratings.columns,
    columns=ratings.columns
)
print("Movies most similar to StarWars:")
print(item_sim["StarWars"].sort_values(ascending=False).round(3))

# 2. Latent-factor Matrix Factorization with TruncatedSVD (k = 2 taste factors)
svd = TruncatedSVD(n_components=2, random_state=42)
user_factors = svd.fit_transform(ratings)       # (5 users x 2 factors)
approx_ratings = np.dot(user_factors, svd.components_)
pred_df = pd.DataFrame(np.round(approx_ratings, 2), index=ratings.index, columns=ratings.columns)

print("\\nPredicted ratings for User_4 (unseen movies):")
unseen = ratings.loc["User_4"] == 0
print(pred_df.loc["User_4", unseen].sort_values(ascending=False))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "cosine_similarity(ratings.T)", desc: "Transposes ratings so each movie is a vector of user ratings, then computes pairwise movie similarity." },
      { code: "svd = TruncatedSVD(n_components=2, random_state=42)", desc: "Compresses 5 movies down into 2 latent taste factors (here: Sci-Fi taste vs Romance taste)." },
      { code: "user_factors = svd.fit_transform(ratings)", desc: "Projects every user into the 2D hidden taste space." },
      { code: "approx_ratings = np.dot(user_factors, svd.components_)", desc: "Reconstructs the full ratings table, smoothly filling in predictions for unrated cells." }
    ],
    practicalExample: `
      <p>Cosine similarity immediately links <code>StarWars</code> strongly with <code>Interstellar</code> (~0.83) and weakly with <code>Notebook</code> (~0.19). Meanwhile, <code>User_4</code> already rated <code>StarWars=4</code> and <code>Notebook=1</code> but never saw <code>Interstellar</code> or <code>Titanic</code>; SVD reconstructs <code>User_4</code>'s unrated movies and ranks <strong>Interstellar</strong> sharply at the top (~<strong>3.8</strong>) while keeping <strong>Titanic</strong> low (~<strong>0.5</strong>).</p>
    `,
    commonMistakes: [
      { mistake: "Treating missing ratings (0) as literally 'hated it with a 0/5 rating' without centering.", fix: "Center each user's known ratings by subtracting their mean rating (or use implicit confidence weights for clicks) so unrated items don't pull predictions toward zero." },
      { mistake: "Evaluating a recommender solely on RMSE instead of Top-K ranking quality.", fix: "Users only click the top 5–10 suggestions, so always measure Precision@K, Recall@K, or NDCG@K." },
      { mistake: "Deploying pure Collaborative Filtering with no fallback for new users or new items.", fix: "Always pair CF/SVD with a Content-Based + trending-popular hybrid fallback." }
    ],
    whereUsed: [
      "Streaming video & music personalization (Netflix, YouTube, Spotify)",
      "E-commerce 'Customers who bought this also bought' carousels",
      "News, social media, and job-board ranking feeds",
      "Online learning course & next-lesson recommendations"
    ],
    interviewQuestions: [
      { q: "What is the Cold-Start Problem in recommendation systems, and how do you solve it?", a: "Collaborative filtering cannot recommend for a brand-new user with no history or a brand-new item with no ratings. You solve it with a hybrid system: use item metadata/embeddings (Content-Based) for new items and onboarding preferences or popular trending items for new users." },
      { q: "Why is Item-Item Collaborative Filtering often preferred over User-User Filtering at large scale?", a: "Items change taste much more slowly than users (two classic movies stay similar for years), and websites usually have far fewer items than millions of users—so precomputing item similarities is faster and more stable." }
    ],
    practiceQuestions: [
      { q: "If two movies have identical rating directions (e.g., [5, 1, 0] and [10, 2, 0]), what is their Cosine Similarity?", a: "1.0, because Cosine Similarity measures the angle between vectors, not their magnitude." },
      { q: "In Matrix Factorization with k=20 latent factors for 10,000 users and 5,000 items, what are the shapes of the user factor matrix and item factor matrix?", a: "User matrix is (10,000 x 20) and item matrix is (20 x 5,000) (or 5,000 x 20 before transpose)." }
    ],
    miniAssignment: {
      title: "Hybrid Tag + Rating Recommender",
      task: "Build a Content-Based recommender for 6 movies using TfidfVectorizer on short genre/plot strings and cosine_similarity, returning the top 2 similar movies for any input title.",
      hint: "Use TfidfVectorizer().fit_transform(descriptions) followed by cosine_similarity(tfidf_matrix)."
    },
    relatedTopicIds: ["ml-adv-text-embeddings", "ml-fe-creation", "ml-eval-reg-metrics", "ml-adv-ensembles"]
  },

  {
    id: "ml-adv-text-embeddings",
    moduleNumber: 12,
    moduleTitle: "Advanced Machine Learning",
    lessonNumber: 75,
    title: "Practical NLP: TF-IDF & Pretrained Embeddings",
    level: "Advanced",
    readTime: "13 min",
    summary: "Turn raw text into features ML models understand. Compare fast keyword-weighted TF-IDF pipelines against semantic Pretrained Embeddings that know 'car' and 'automobile' mean the same thing.",
    checklist: [
      "Explain why computers need numeric vectors to classify or search text",
      "Understand TF-IDF as rewarding words frequent in one document but rare across the whole corpus",
      "Build a leak-free TfidfVectorizer + LogisticRegression text classifier inside a Scikit-learn Pipeline",
      "Contrast keyword-matching TF-IDF with meaning-aware Pretrained Embeddings (Word2Vec / Sentence Transformers)"
    ],
    whatIsIt: `
      <p>Machine learning models only understand numbers, not raw English sentences. <strong>TF-IDF (Term Frequency–Inverse Document Frequency)</strong> turns a text document into a sparse vector of weighted word counts—boosting distinctive keywords (like <code>"refund"</code> or <code>"malware"</code>) while downweighting boring filler words (like <code>"the"</code> or <code>"is"</code>).</p>
      <p><strong>Pretrained Embeddings</strong> (like Word2Vec, GloVe, or modern Sentence Transformers) go a step further: trained on billions of sentences, they turn words or whole sentences into compact dense vectors (e.g., 384 numbers) where <strong>similar meanings sit close together</strong>.</p>
      <div class="ml-callout-analogy">
        <strong>Analogy:</strong> <em>TF-IDF</em> is a super-fast index at the back of a textbook—if you search "refund", it finds pages containing the exact word "refund", though it misses a page that only says "money back". <em>Pretrained Embeddings</em> understand the <em>meaning</em>, placing "refund", "money back", and "reimbursement" right next to each other on the map!
      </div>
    `,
    whyNeedIt: `
      <p>Text shows up everywhere in applied ML: support tickets, product reviews, resumes, legal contracts, and medical notes. Starting with a <strong>TF-IDF + Linear/Logistic baseline</strong> takes 10 lines of code and runs in milliseconds—often hitting 90%+ accuracy on topic routing and spam! Upgrading to <strong>Pretrained Embeddings</strong> unlocks semantic search, synonym understanding, and cross-lingual matching without training a massive model from scratch.</p>
      <div class="ml-callout-tip">
        <strong>Pro Workflow:</strong> Always benchmark <code>TfidfVectorizer(ngram_range=(1, 2)) + LogisticRegression</code> first. Only pay the GPU/API cost of deep transformer embeddings if your TF-IDF baseline misses semantic synonyms!
      </div>
    `,
    howItWorks: `
      <ul>
        <li><strong>TF-IDF Steps:</strong>
          <ol>
            <li><strong>Tokenize &amp; N-grams:</strong> Lowercase text and split into words (<code>unigrams</code>) and pairs like <code>"not good"</code> (<code>bigrams</code> via <code>ngram_range=(1, 2)</code>).</li>
            <li><strong>TF (Term Frequency):</strong> Count how often a term appears in this specific document.</li>
            <li><strong>IDF (Inverse Document Frequency):</strong> Downweight words appearing in almost every document (learned ONLY on <code>X_train</code> inside a Pipeline!).</li>
          </ol>
        </li>
        <li><strong>Pretrained Embeddings Steps:</strong>
          <ol>
            <li>Pass raw text through a pretrained encoder (such as <code>all-MiniLM-L6-v2</code> in <code>sentence-transformers</code> or OpenAI/HuggingFace embeddings).</li>
            <li>Receive a fixed-size dense vector (e.g., 384 floats) per sentence.</li>
            <li>Use <code>cosine_similarity</code> for semantic search, or feed the embedding vectors directly into <code>LogisticRegression</code> or <code>Ridge</code>!</li>
          </ol>
        </li>
      </ul>
    `,
    realWorldExample: `
      <p>A SaaS company routes 20,000 weekly customer support emails into Billing, Bug Report, or Account Access. A <code>Pipeline([("tfidf", TfidfVectorizer(ngram_range=(1, 2), min_df=2)), ("clf", LogisticRegression())])</code> trains in <strong>0.8 seconds</strong> and hits <strong>92.4% accuracy</strong>. Later, for their FAQ semantic search bar (where users type "forgot my login code" instead of "password reset"), they add pretrained sentence embeddings—immediately matching synonyms and cutting ticket volume by 24%.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>TF-IDF (Sparse Bag-of-Words)</th>
              <th>Pretrained Sentence Embeddings (Dense)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Vector Shape</strong></td>
              <td>High-dimensional sparse (10,000–50,000 cols, mostly 0)</td>
              <td>Compact dense (e.g., 384 or 768 floats)</td>
            </tr>
            <tr>
              <td><strong>Understands Synonyms?</strong></td>
              <td>No ("car" &amp; "automobile" are unrelated dimensions)</td>
              <td><strong>Yes</strong> (similar meanings map to nearby vectors)</td>
            </tr>
            <tr>
              <td><strong>Understands Word Order?</strong></td>
              <td>Only locally via bigrams/trigrams</td>
              <td><strong>Yes</strong> ("dog bites man" vs "man bites dog")</td>
            </tr>
            <tr>
              <td><strong>Speed &amp; Simplicity</strong></td>
              <td>Blazing fast on CPU; tiny memory footprint</td>
              <td>Needs pretrained neural model (CPU/GPU)</td>
            </tr>
            <tr>
              <td><strong>Best Use Cases</strong></td>
              <td>Fast text classification baselines, exact-keyword matching</td>
              <td>Semantic search, RAG retrieval, clustering, short-text meaning</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p>For term \\(t\\) in document \\(d\\) out of \\(N\\) training documents, where \\(\\text{df}(t)\\) is how many documents contain \\(t\\):</p>
        \\[ \\text{TF-IDF}(t, d) = \\text{tf}(t, d) \\times \\log\\left(\\frac{1 + N}{1 + \\text{df}(t)} + 1\\right) \\]
        <p>Common words in every document have \\(\\text{df}(t) \\approx N\\), giving tiny IDF weight; rare distinctive words get high weight. Both TF-IDF and dense embeddings \\(e(d) \\in \\mathbb{R}^{384}\\) are typically L2-normalized so Cosine Similarity becomes a fast dot product:</p>
        \\[ \\text{sim}(q, d) = \\hat{e}(q) \\cdot \\hat{e}(d) \\]
      </div>
    `,
    pythonCode: `import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics.pairwise import cosine_similarity

# 1. Practical TF-IDF + LogisticRegression Pipeline (0 = Billing, 1 = Tech Support)
texts = [
    "invoice double charged on my credit card",
    "please refund duplicate payment on bill",
    "cancel subscription and update billing receipt",
    "app crashes with 500 error after login",
    "screen freezes when uploading pdf file",
    "cannot reset password link keeps timing out"
]
labels = [0, 0, 0, 1, 1, 1]

nlp_pipe = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2), stop_words="english")),
    ("clf", LogisticRegression(C=2.0))
])
nlp_pipe.fit(texts, labels)

new_tickets = ["my card was billed twice", "website throws server crash on sign in"]
print("TF-IDF predicted classes (0=Billing, 1=Tech):", nlp_pipe.predict(new_tickets))

# 2. Mini Pretrained-style Dense Word Embeddings demo (why embeddings beat keywords!)
# In real projects, load vectors via sentence_transformers.SentenceTransformer('all-MiniLM-L6-v2')
word_vecs = {
    "refund":  np.array([0.92, 0.10, 0.05]),
    "rebate":  np.array([0.89, 0.14, 0.04]),  # synonym of refund!
    "crash":   np.array([0.05, 0.95, 0.10]),
    "outage":  np.array([0.08, 0.91, 0.15]),  # synonym of crash!
}
sim_synonym = cosine_similarity([word_vecs["refund"]], [word_vecs["rebate"]])[0, 0]
sim_unrelated = cosine_similarity([word_vecs["refund"]], [word_vecs["crash"]])[0, 0]
print(f"Embedding similarity (refund vs rebate): {sim_synonym:.3f}")
print(f"Embedding similarity (refund vs crash):  {sim_unrelated:.3f}")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "TfidfVectorizer(ngram_range=(1, 2), stop_words=\"english\")", desc: "Builds single-word and two-word phrase features while ignoring filler words like 'the'." },
      { code: "Pipeline([(\"tfidf\", ...), (\"clf\", LogisticRegression(C=2.0))])", desc: "Fits the vocabulary and IDF weights strictly inside the training pipeline to avoid leakage." },
      { code: "nlp_pipe.predict(new_tickets)", desc: "Classifies unseen support tickets directly from raw text strings." },
      { code: "cosine_similarity([word_vecs[\"refund\"]], [word_vecs[\"rebate\"]])", desc: "Demonstrates how dense embeddings score synonyms near 1.0 even with zero shared letters!" }
    ],
    practicalExample: `
      <p>The TF-IDF pipeline immediately routes <code>"my card was billed twice"</code> to <strong>0 (Billing)</strong> and <code>"website throws server crash on sign in"</code> to <strong>1 (Tech Support)</strong>. Meanwhile, notice the limitation TF-IDF cannot solve alone: <code>"refund"</code> and <code>"rebate"</code> share zero letters, yet in dense embedding space their cosine similarity is <strong>0.998</strong> vs. <strong>0.175</strong> against <code>"crash"</code>—explaining why modern RAG and semantic search pair pretrained embeddings with cosine similarity!</p>
    `,
    commonMistakes: [
      { mistake: "Calling TfidfVectorizer().fit_transform(all_texts) before train_test_split.", fix: "That leaks test vocabulary and IDF weights into training! Always put TfidfVectorizer inside a Pipeline and fit only on X_train." },
      { mistake: "Using only unigrams (ngram_range=(1, 1)) for sentiment analysis.", fix: "'not good' gets split into 'not' and 'good' and looks positive! Set ngram_range=(1, 2) so negations stay together." },
      { mistake: "Combining numeric columns and TF-IDF text poorly by calling .toarray() on 100,000 text features.", fix: "Use ColumnTransformer, which handles sparse TF-IDF matrices cleanly alongside scaled numeric columns without blowing up RAM." }
    ],
    whereUsed: [
      "Customer support ticket auto-routing & spam filtering (TF-IDF + Linear models)",
      "Semantic document search & Retrieval-Augmented Generation / RAG (Pretrained Embeddings)",
      "Review sentiment & brand monitoring (bigrams + Logistic Regression / Transformers)",
      "Resume-to-job matching & duplicate question detection"
    ],
    interviewQuestions: [
      { q: "Why use ngram_range=(1, 2) in TF-IDF instead of just single words?", a: "Single words lose negation and multi-word phrases—'not happy' or 'credit card' carry completely different meaning as two-word bigrams than as separate unigrams." },
      { q: "When would you choose TF-IDF over pretrained sentence embeddings, and vice versa?", a: "Choose TF-IDF when you need a blazing-fast CPU baseline, exact product-code/keyword matching, or simple explainable word weights. Choose pretrained embeddings when synonym understanding, semantic search, or short paraphrases matter." }
    ],
    practiceQuestions: [
      { q: "If the word 'the' appears in 100% of your training documents, what happens to its IDF weight?", a: "Its IDF weight drops close to 0 (or 1 in smoothed sklearn TF-IDF), downweighting it so distinctive keywords stand out." },
      { q: "How do you combine a numeric column like 'text_length' with a TfidfVectorizer inside Scikit-learn without data leakage?", a: "Put TfidfVectorizer inside a ColumnTransformer alongside a StandardScaler branch for numeric columns, wrapped in a Pipeline." }
    ],
    miniAssignment: {
      title: "20 Newsgroups Fast Classifier",
      task: "Load 2 categories ('sci.space', 'rec.sport.baseball') from sklearn.datasets.fetch_20newsgroups, build a Pipeline with TfidfVectorizer(ngram_range=(1, 2)) and LogisticRegression, and inspect the top 10 highest-weighted words for each class.",
      hint: "Access vectorizer.get_feature_names_out() and clf.coef_[0] from pipeline.named_steps after fitting."
    },
    relatedTopicIds: ["ml-fe-pipelines", "ml-adv-recsys", "ml-eval-clf-metrics", "ml-fe-creation"]
  }
];
