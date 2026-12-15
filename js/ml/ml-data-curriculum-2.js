/**
 * MLForge Machine Learning Curriculum — Part 2
 * Modules 4, 5, and 6 (Lessons 19–37):
 *   Module 4: Python Libraries for ML (Beginner)
 *   Module 5: Data Collection & Understanding (Beginner)
 *   Module 6: Data Preprocessing (Intermediate)
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};
window.MLForge.ml.data = window.MLForge.ml.data || {};

MLForge.ml.data.curriculumPart2 = [
  // =========================================================================
  // MODULE 4: PYTHON LIBRARIES FOR ML (Lessons 19–25)
  // =========================================================================
  {
    id: "ml-lib-numpy",
    moduleNumber: 4,
    lessonNumber: 19,
    title: "NumPy: Fast Arrays, Vectorization & Broadcasting",
    level: "Beginner",
    readTime: "11 min",
    summary: "Learn why NumPy arrays are the backbone of Python machine learning, how vectorization replaces slow loops, and how broadcasting handles mismatched shapes automatically.",
    checklist: [
      "Create 1D, 2D, and 3D NumPy arrays and check .shape and .dtype",
      "Use vectorized math instead of slow Python for-loops",
      "Slice, index, and filter arrays with boolean masks",
      "Apply broadcasting rules to combine arrays of different shapes"
    ],
    whatIsIt: `
      <p><strong>NumPy</strong> (Numerical Python) is the core math library behind almost every Machine Learning tool in Python. Its main building block is the <code>ndarray</code> (N-dimensional array) — a fast, compact grid of numbers where every element has the same data type (such as <code>float64</code> or <code>int32</code>).</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> A standard Python <code>list</code> is like a row of mismatched gift boxes where each box can hold anything (a string, a number, another list) and Python must open each box one by one to check what is inside. A NumPy array is like a factory conveyor belt of identical, tightly packed blocks of numbers — the computer can process thousands of them in a single hardware instruction.
      </div>
      <p><strong>Vectorization</strong> means running math operations on an entire array at once without writing a Python <code>for</code> loop. <strong>Broadcasting</strong> is NumPy's smart rule that lets you add or multiply arrays of different shapes (like adding one number or one row vector to every row of a big table) without copying data in memory.</p>
    `,
    whyNeedIt: `
      <p>Machine Learning models multiply millions of numbers during training. If you wrote matrix math using pure Python lists and <code>for</code> loops, training a simple model could take hours instead of seconds.</p>
      <ul>
        <li><strong>Speed:</strong> NumPy runs compiled C code under the hood, often 20× to 100× faster than Python loops.</li>
        <li><strong>Memory Efficiency:</strong> A NumPy array uses a fraction of the RAM a Python list uses.</li>
        <li><strong>Universal Language:</strong> Pandas, Scikit-learn, SciPy, PyTorch, and TensorFlow all speak NumPy arrays (or nearly identical tensor APIs).</li>
      </ul>
    `,
    howItWorks: `
      <p>When you create an array with <code>np.array(...)</code>, NumPy stores all values side by side in one continuous block of computer memory. Because every item has the exact same type and size, NumPy knows the exact memory address of any cell instantly.</p>
      <h3>Key Concepts</h3>
      <ul>
        <li><strong>Shape &amp; Axes:</strong> A 1D array of 5 numbers has shape <code>(5,)</code>. A 2D table of 3 rows and 4 columns has shape <code>(3, 4)</code> — <code>axis=0</code> goes down rows, <code>axis=1</code> goes across columns.</li>
        <li><strong>Vectorized Operations:</strong> Writing <code>prices * 1.1</code> multiplies every item in C speed.</li>
        <li><strong>Broadcasting Rule:</strong> Starting from the trailing (rightmost) dimensions, two dimensions are compatible if they are equal OR one of them is <code>1</code>. NumPy virtually stretches the size-1 dimension to match.</li>
        <li><strong>Boolean Masking:</strong> Writing <code>arr[arr &gt; 50]</code> filters elements in one clean line.</li>
      </ul>
    `,
    realWorldExample: `
      <p>Imagine an e-commerce site with 100,000 products stored in a matrix of prices and quantities. To apply a 15% discount to every product, compute total inventory value, and flag out-of-stock items, NumPy computes all three in under 2 milliseconds using vectorized array math — fast enough to run live inside an API.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Python List</th>
              <th>NumPy ndarray</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Data Types</strong></td>
              <td>Mixed types allowed in one list</td>
              <td>Single uniform type (e.g. <code>float64</code>)</td>
            </tr>
            <tr>
              <td><strong>Speed on 1M Numbers</strong></td>
              <td>Slow (Python loop overhead per item)</td>
              <td>20×–100× faster (compiled C &amp; SIMD)</td>
            </tr>
            <tr>
              <td><strong>Element-wise Math</strong></td>
              <td>Requires loop or list comprehension</td>
              <td>Direct: <code>a + b</code>, <code>a * 2</code>, <code>np.sqrt(a)</code></td>
            </tr>
            <tr>
              <td><strong>Memory Usage</strong></td>
              <td>High (stores pointer + Python object per item)</td>
              <td>Low (raw contiguous bytes in RAM)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Dot Product (Core of Linear Models &amp; Neural Nets):</strong> Given feature vector \\(\\mathbf{x} = [x_1, x_2, \\dots, x_n]\\) and weights \\(\\mathbf{w} = [w_1, w_2, \\dots, w_n]\\), NumPy computes the weighted sum via <code>np.dot(x, w)</code> or <code>x @ w</code>:</p>
        \\[ \\hat{y} = \\mathbf{x} \\cdot \\mathbf{w} + b = \\sum_{i=1}^{n} x_i w_i + b \\]
        <p><strong>Broadcasting Example (Column Standardization):</strong> For a data matrix \\(X\\) of shape \\((m, n)\\) and column means \\(\\boldsymbol{\\mu}\\) of shape \\((1, n)\\), subtracting \\(X - \\boldsymbol{\\mu}\\) broadcasts \\(\\boldsymbol{\\mu}\\) across all \\(m\\) rows.</p>
      </div>
    `,
    pythonCode: `import numpy as np

# 1. Create a 2D dataset: 3 houses x 2 features (size_sqft, bedrooms)
houses = np.array([
    [1200, 2],
    [1800, 3],
    [2400, 4]
], dtype=float)

print("Shape:", houses.shape)

# 2. Vectorized dot product: predict price = 150*sqft + 20000*beds + 50000
weights = np.array([150.0, 20000.0])
bias = 50000.0
predicted_prices = houses @ weights + bias
print("Predicted prices:", predicted_prices)

# 3. Broadcasting: subtract column mean from every row
col_means = houses.mean(axis=0)        # shape (2,)
centered = houses - col_means          # broadcasts across all 3 rows
print("Column means:", col_means)
print("Centered features:", centered)

# 4. Boolean masking: find houses predicted over $400,000
expensive = predicted_prices[predicted_prices > 400000]
print("Over $400k:", expensive)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "houses = np.array([...], dtype=float)", desc: "Creates a 2D floating-point array with 3 rows (samples) and 2 columns (features)." },
      { code: "houses.shape", desc: "Returns (3, 2), telling you the array has 3 rows and 2 columns." },
      { code: "houses @ weights + bias", desc: "Uses matrix multiplication (@) and scalar broadcasting (+ bias) to score all houses at once." },
      { code: "houses.mean(axis=0)", desc: "Computes the average down the rows (axis=0), giving one mean per column." },
      { code: "houses - col_means", desc: "Automatically broadcasts the 1D mean vector (2,) across all 3 rows of houses (3, 2)." },
      { code: "predicted_prices[predicted_prices > 400000]", desc: "Boolean mask indexing keeps only values where the condition is True." }
    ],
    practicalExample: `
      <p><strong>Computing Euclidean Distance Between Samples:</strong> Algorithms like K-Nearest Neighbors (KNN) measure how close two data points are. With NumPy, you can compute the distance from a new point to 1,000 training points in one line: <code>np.linalg.norm(X_train - x_new, axis=1)</code>. Broadcasting subtracts <code>x_new</code> from every row, and <code>norm</code> computes all distances simultaneously.</p>
    `,
    commonMistakes: [
      {
        mistake: "Using a 1D shape (n,) when a function expects a 2D column vector (n, 1), causing silent broadcasting bugs.",
        fix: "Check shapes with .shape and use arr.reshape(-1, 1) when you need an explicit 2D column."
      },
      {
        mistake: "Confusing axis=0 and axis=1 when computing means or sums.",
        fix: "Remember: axis=0 collapses rows (gives one result per column); axis=1 collapses columns (gives one result per row)."
      },
      {
        mistake: "Assuming slicing creates a copy (modifying a slice mutates the original array!).",
        fix: "Call .copy() explicitly if you plan to modify a sliced subarray without altering the source data."
      }
    ],
    whereUsed: [
      "Representing feature matrices X and target vectors y in ML",
      "Implementing loss functions, gradients, and matrix multiplications",
      "Image preprocessing (images are 3D arrays of height × width × RGB channels)",
      "Fast numerical simulations and Monte Carlo sampling"
    ],
    interviewQuestions: [
      {
        q: "What is broadcasting in NumPy and when does it fail?",
        a: "Broadcasting lets NumPy perform element-wise math on arrays of different shapes by virtually stretching dimensions of size 1. Comparing shapes from right to left, each pair of dimensions must either match or have one equal to 1; otherwise NumPy raises a ValueError."
      },
      {
        q: "What is the difference between a view and a copy in NumPy?",
        a: "A view (created by basic slicing like a[1:3]) shares the exact same memory buffer as the original array, so editing it changes the original. A copy (created by .copy() or fancy/boolean indexing) allocates separate memory."
      }
    ],
    practiceQuestions: [
      {
        q: "If matrix A has shape (4, 3) and vector b has shape (3,), what is the shape of A + b?",
        a: "(4, 3). NumPy aligns trailing dimensions (3 matches 3) and broadcasts b across the 4 rows."
      },
      {
        q: "How do you replace all negative values in a NumPy array x with 0 in one line?",
        a: "Either x[x < 0] = 0 (in-place) or np.maximum(x, 0) (which is also the ReLU activation function!)."
      }
    ],
    miniAssignment: {
      title: "Normalize Sensor Readings",
      task: "Create a 4x3 NumPy array of random numbers using np.random.default_rng(42).integers(10, 100, size=(4, 3)). Subtract each column's mean and divide by each column's standard deviation using broadcasting, then print the new column means and standard deviations.",
      hint: "Use axis=0 for both .mean(axis=0) and .std(axis=0). The resulting column means should be close to 0 and stds close to 1."
    },
    relatedTopicIds: ["ml-lib-pandas", "ml-lib-scipy", "ml-prep-scaling", "ml-data-anatomy"]
  },

  {
    id: "ml-lib-pandas",
    moduleNumber: 4,
    lessonNumber: 20,
    title: "Pandas: DataFrames, Filtering, GroupBy & Merging",
    level: "Beginner",
    readTime: "12 min",
    summary: "Master Pandas DataFrames to load tables, filter rows, summarize groups with GroupBy, and join multiple datasets just like SQL.",
    checklist: [
      "Understand Series (1D labeled column) vs DataFrame (2D labeled table)",
      "Select columns and filter rows cleanly with .loc, .iloc, and boolean conditions",
      "Aggregate data per category using .groupby().agg()",
      "Combine two tables using pd.merge() with inner or left joins"
    ],
    whatIsIt: `
      <p><strong>Pandas</strong> is Python's go-to library for working with tabular data (rows and columns, like spreadsheets or SQL tables). While NumPy works with unlabeled grids of numbers, Pandas adds <strong>column names</strong>, <strong>row indexes</strong>, and support for mixed data types (text, dates, categories, and numbers in the same table).</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> If NumPy is a plain calculator grid, Pandas is Excel on steroids inside Python — you can filter 1 million rows, group sales by region, and join customer tables in two lines of readable code.
      </div>
      <p>Pandas has two core objects: a <strong>Series</strong> (a single labeled column) and a <strong>DataFrame</strong> (a 2D table made of multiple Series sharing a row index).</p>
    `,
    whyNeedIt: `
      <p>Real-world ML datasets almost never start as clean numeric NumPy arrays. They start as messy tables with customer IDs, timestamps, product categories, and missing cells.</p>
      <ul>
        <li><strong>Fast Inspection:</strong> <code>df.head()</code>, <code>df.info()</code>, and <code>df.describe()</code> reveal column types, missing counts, and averages immediately.</li>
        <li><strong>Feature Engineering:</strong> GroupBy lets you create rich features like "average spend per customer" in one line.</li>
        <li><strong>Table Joining:</strong> <code>pd.merge()</code> combines user profiles, order histories, and click logs into one training table.</li>
      </ul>
    `,
    howItWorks: `
      <p>Under the hood, each column of a Pandas DataFrame is backed by a fast NumPy (or PyArrow) array, so column-wide operations are vectorized.</p>
      <h3>Four Essential Pandas Skills</h3>
      <ul>
        <li><strong>Selection (.loc vs .iloc):</strong> <code>df.loc[rows, cols]</code> selects by <em>label/name</em>; <code>df.iloc[rows, cols]</code> selects by <em>integer position</em>.</li>
        <li><strong>Filtering:</strong> Combine conditions with <code>&amp;</code> (AND) and <code>|</code> (OR), wrapping each condition in parentheses: <code>df[(df["age"] &gt; 25) &amp; (df["city"] == "NYC")]</code>.</li>
        <li><strong>GroupBy (Split-Apply-Combine):</strong> Splits rows into groups by a category, applies an aggregation (mean, sum, count), and combines results into a summary table.</li>
        <li><strong>Merging:</strong> <code>pd.merge(left_df, right_df, on="user_id", how="left")</code> matches rows across tables using a shared key column.</li>
      </ul>
    `,
    realWorldExample: `
      <p>A food-delivery startup wants to predict delivery time. Orders are in <code>orders.csv</code> and restaurant ratings are in <code>restaurants.csv</code>. Using Pandas, the data scientist merges both tables on <code>restaurant_id</code>, groups by city to calculate average prep time, filters out canceled orders, and exports a clean feature table for training.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Operation</th>
              <th>SQL Equivalent</th>
              <th>Pandas Syntax</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Filter rows</td>
              <td><code>WHERE age &gt; 30</code></td>
              <td><code>df[df["age"] &gt; 30]</code></td>
            </tr>
            <tr>
              <td>Select columns</td>
              <td><code>SELECT name, salary</code></td>
              <td><code>df[["name", "salary"]]</code></td>
            </tr>
            <tr>
              <td>Group summary</td>
              <td><code>GROUP BY dept</code></td>
              <td><code>df.groupby("dept")["salary"].mean()</code></td>
            </tr>
            <tr>
              <td>Join tables</td>
              <td><code>LEFT JOIN orders ON id</code></td>
              <td><code>pd.merge(users, orders, on="id", how="left")</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import pandas as pd

# 1. Create two sample DataFrames
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104],
    "customer_id": [1, 2, 1, 3],
    "amount": [45.0, 120.0, 30.0, 80.0],
    "category": ["Books", "Tech", "Books", "Tech"]
})

customers = pd.DataFrame({
    "customer_id": [1, 2, 3],
    "city": ["Austin", "Boston", "Austin"]
})

# 2. Merge orders with customer city
merged = pd.merge(orders, customers, on="customer_id", how="left")

# 3. Filter orders over $35
big_orders = merged[merged["amount"] > 35]
print("Big orders count:", len(big_orders))

# 4. GroupBy: total & average spend per city
summary = merged.groupby("city").agg(
    total_spend=("amount", "sum"),
    avg_order=("amount", "mean"),
    order_count=("order_id", "count")
).reset_index()

print(summary)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "orders = pd.DataFrame({...})", desc: "Builds a labeled table from a dictionary where keys become column names." },
      { code: "pd.merge(orders, customers, on='customer_id', how='left')", desc: "Attaches each customer's city to every matching order while keeping all rows from orders." },
      { code: "merged[merged['amount'] > 35]", desc: "Creates a True/False mask and keeps only rows where amount exceeds 35." },
      { code: "merged.groupby('city').agg(...)", desc: "Groups rows by city and computes multiple named summary metrics at once." },
      { code: ".reset_index()", desc: "Turns the grouped 'city' index back into a regular column for easier downstream use." }
    ],
    practicalExample: `
      <p><strong>Detecting Class Imbalance Quickly:</strong> Before training a fraud classifier, run <code>df["is_fraud"].value_counts(normalize=True)</code>. In one second, Pandas shows whether fraud is 50% or 0.2% of your rows — telling you whether you need stratified splitting and precision/recall metrics.</p>
    `,
    commonMistakes: [
      {
        mistake: "Using Python's `and` / `or` keywords instead of `&` / `|` when filtering a DataFrame.",
        fix: "Always use `&` (and), `|` (or), `~` (not) and wrap each condition in parentheses: (df['a'] > 1) & (df['b'] < 5)."
      },
      {
        mistake: "Triggering SettingWithCopyWarning by chaining brackets like df[df['a'] > 0]['b'] = 10.",
        fix: "Use .loc in a single step: df.loc[df['a'] > 0, 'b'] = 10."
      },
      {
        mistake: "Using df.iterrows() to loop over rows one by one on large tables.",
        fix: "Use vectorized column math, np.where(), or .groupby() instead — often 100× faster."
      }
    ],
    whereUsed: [
      "Exploratory Data Analysis (EDA) on CSV, Excel, and SQL datasets",
      "Feature engineering (rolling averages, group statistics, ratios)",
      "Data cleaning, deduplication, and merging multi-table records",
      "Preparing X and y tables before passing them to Scikit-learn"
    ],
    interviewQuestions: [
      {
        q: "What is the difference between .loc and .iloc in Pandas?",
        a: ".loc is label-based (uses column names and index labels, and its slice endpoints are inclusive). .iloc is integer position-based (uses 0-based row/column indices, and its end index is exclusive like standard Python slicing)."
      },
      {
        q: "What is the difference between how='inner' and how='left' in pd.merge()?",
        a: "An inner join keeps only keys present in BOTH DataFrames. A left join keeps every row from the left DataFrame and fills unmatched right-side columns with NaN."
      }
    ],
    practiceQuestions: [
      {
        q: "How do you check how many missing values exist in each column of a DataFrame df?",
        a: "Run df.isna().sum() — it counts True (missing) entries per column."
      },
      {
        q: "Why should you prefer .groupby().transform('mean') over .groupby().mean() when creating a new column?",
        a: ".transform('mean') returns a Series with the exact same length and index as the original DataFrame, so you can assign it directly as a new feature column."
      }
    ],
    miniAssignment: {
      title: "Student Score Summary Table",
      task: "Create a DataFrame with 6 rows containing columns: student, subject ('Math' or 'Science'), and score. Filter scores >= 70, then use groupby('subject') to compute the min, max, and mean score per subject.",
      hint: "Use df.groupby('subject')['score'].agg(['min', 'max', 'mean'])."
    },
    relatedTopicIds: ["ml-lib-numpy", "ml-data-formats", "ml-prep-cleaning", "ml-prep-missing"]
  },

  {
    id: "ml-lib-matplotlib",
    moduleNumber: 4,
    lessonNumber: 21,
    title: "Matplotlib: Charts, Subplots & Saving Figures",
    level: "Beginner",
    readTime: "10 min",
    summary: "Build clear line plots, scatter plots, histograms, and multi-panel subplot grids in Matplotlib, and export crisp high-DPI figures.",
    checklist: [
      "Understand Figure (the whole canvas) vs Axes (an individual chart)",
      "Use plt.subplots() for clean, object-oriented plotting",
      "Choose line, scatter, bar, and histogram plots appropriately",
      "Add titles, axis labels, legends, and save charts with plt.savefig()"
    ],
    whatIsIt: `
      <p><strong>Matplotlib</strong> is Python's foundational plotting library. Almost every static visualization library in Python (including Seaborn and Pandas' built-in <code>.plot()</code>) is built on top of Matplotlib.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Think of a <strong>Figure</strong> (<code>fig</code>) as a blank sheet of poster paper, and each <strong>Axes</strong> (<code>ax</code>) as one framed chart drawn on that poster. A poster can hold one big chart or a 2×2 grid of four subplots.
      </div>
      <p>While beginners often see quick calls like <code>plt.plot()</code>, using the <strong>object-oriented API</strong> (<code>fig, ax = plt.subplots()</code>) gives you full, bug-free control when making multiple charts side by side.</p>
    `,
    whyNeedIt: `
      <p>Numbers alone hide patterns. Two datasets can have the exact same mean and standard deviation while looking completely different on a plot (famous example: Anscombe's Quartet).</p>
      <ul>
        <li><strong>Model Diagnostics:</strong> Plot training vs validation loss curves to spot overfitting immediately.</li>
        <li><strong>Data Understanding:</strong> Histograms reveal skewed features and outliers before modeling.</li>
        <li><strong>Communication:</strong> Stakeholders trust clear, labeled charts far more than raw terminal tables.</li>
      </ul>
    `,
    howItWorks: `
      <p>Every clean Matplotlib workflow follows four steps:</p>
      <ol>
        <li><strong>Create canvas &amp; axes:</strong> <code>fig, ax = plt.subplots(nrows=1, ncols=2, figsize=(10, 4))</code>.</li>
        <li><strong>Draw data onto axes:</strong> <code>ax[0].plot(...)</code>, <code>ax[1].scatter(...)</code>, or <code>ax.hist(...)</code>.</li>
        <li><strong>Label everything:</strong> Call <code>ax.set_title()</code>, <code>ax.set_xlabel()</code>, <code>ax.set_ylabel()</code>, and <code>ax.legend()</code>.</li>
        <li><strong>Layout &amp; Save:</strong> Call <code>plt.tight_layout()</code> so labels do not overlap, then <code>fig.savefig("chart.png", dpi=150, bbox_inches="tight")</code>.</li>
      </ol>
    `,
    realWorldExample: `
      <p>After training a neural network for 20 epochs, an ML engineer plots a two-panel figure: the left subplot shows Training Loss vs Validation Loss over epochs, and the right subplot shows Training Accuracy vs Validation Accuracy. Seeing validation loss start rising at epoch 12 tells them to turn on early stopping at epoch 12.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Chart Type</th>
              <th>Matplotlib Method</th>
              <th>Best Used For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Line Plot</strong></td>
              <td><code>ax.plot(x, y)</code></td>
              <td>Trends over time or training loss across epochs</td>
            </tr>
            <tr>
              <td><strong>Scatter Plot</strong></td>
              <td><code>ax.scatter(x, y)</code></td>
              <td>Relationship between two numeric features &amp; outliers</td>
            </tr>
            <tr>
              <td><strong>Histogram</strong></td>
              <td><code>ax.hist(x, bins=20)</code></td>
              <td>Distribution shape (normal vs skewed) of one variable</td>
            </tr>
            <tr>
              <td><strong>Bar Chart</strong></td>
              <td><code>ax.bar(labels, values)</code></td>
              <td>Comparing counts or scores across categories</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import matplotlib.pyplot as plt
import numpy as np

epochs = np.arange(1, 11)
train_loss = np.array([0.92, 0.71, 0.54, 0.42, 0.34, 0.27, 0.22, 0.18, 0.15, 0.12])
val_loss   = np.array([0.95, 0.74, 0.58, 0.47, 0.41, 0.39, 0.40, 0.43, 0.47, 0.52])

# Create a 1x2 grid of subplots
fig, axes = plt.subplots(1, 2, figsize=(10, 4))

# Left subplot: Learning curve
axes[0].plot(epochs, train_loss, marker="o", label="Train Loss")
axes[0].plot(epochs, val_loss, marker="s", linestyle="--", label="Val Loss")
axes[0].set_title("Model Loss Over Epochs")
axes[0].set_xlabel("Epoch")
axes[0].set_ylabel("Loss")
axes[0].legend()
axes[0].grid(alpha=0.3)

# Right subplot: Histogram of prediction residuals
rng = np.random.default_rng(0)
residuals = rng.normal(loc=0.0, scale=1.5, size=200)
axes[1].hist(residuals, bins=20, color="#6366f1", edgecolor="white")
axes[1].set_title("Prediction Error Distribution")
axes[1].set_xlabel("Residual (y - y_hat)")
axes[1].set_ylabel("Count")

plt.tight_layout()
fig.savefig("training_diagnostics.png", dpi=150, bbox_inches="tight")
print("Saved training_diagnostics.png successfully!")`,
    codeLang: "python",
    codeLineByLine: [
      { code: "fig, axes = plt.subplots(1, 2, figsize=(10, 4))", desc: "Creates one Figure canvas (10×4 inches) containing 2 side-by-side Axes charts." },
      { code: "axes[0].plot(epochs, train_loss, marker='o', label='Train Loss')", desc: "Draws a line chart on the left subplot with circle markers and a legend label." },
      { code: "axes[0].legend()", desc: "Displays the legend box using the label strings passed to .plot()." },
      { code: "axes[1].hist(residuals, bins=20, ...)", desc: "Draws a 20-bin histogram on the right subplot to inspect error symmetry." },
      { code: "plt.tight_layout()", desc: "Automatically adjusts spacing so axis titles and tick labels do not collide." },
      { code: "fig.savefig(..., dpi=150, bbox_inches='tight')", desc: "Saves a crisp 150-DPI image without cropping outer labels." }
    ],
    practicalExample: `
      <p><strong>Spot-Checking Feature Distributions:</strong> When exploring a 6-column tabular dataset, loop over the 6 columns inside a <code>plt.subplots(2, 3, figsize=(12, 7))</code> grid using <code>axes.ravel()</code>. In 6 lines of code, you get a full visual dashboard showing which columns are skewed or have extreme spikes.</p>
    `,
    commonMistakes: [
      {
        mistake: "Calling fig.savefig() AFTER plt.show(), which saves a blank white image in many environments.",
        fix: "Always call fig.savefig(...) BEFORE plt.show() (because plt.show() clears the current figure)."
      },
      {
        mistake: "Forgetting plt.tight_layout(), causing subplot titles and y-axis numbers to overlap.",
        fix: "Add plt.tight_layout() (or pass constrained_layout=True to plt.subplots) before saving or showing."
      }
    ],
    whereUsed: [
      "Plotting training vs validation loss and accuracy curves",
      "Visualizing ROC curves, Precision-Recall curves, and feature importances",
      "Creating multi-panel EDA dashboards for reports and notebooks",
      "Exporting publication-grade figures for papers and slide decks"
    ],
    interviewQuestions: [
      {
        q: "What is the difference between a Figure and an Axes in Matplotlib?",
        a: "A Figure is the overall window or image container, while an Axes is an individual plot area (with x/y axes, ticks, data lines, and title) inside that Figure. One Figure can contain multiple Axes."
      },
      {
        q: "Why do experienced Python developers prefer `fig, ax = plt.subplots()` over `plt.plot()`?",
        a: "The explicit object-oriented interface (`ax.plot()`, `ax.set_title()`) keeps each subplot independent and avoids bugs where `plt.*` accidentally draws onto the wrong active chart."
      }
    ],
    practiceQuestions: [
      {
        q: "Which parameter in savefig() controls image sharpness/resolution, and which prevents labels from getting cut off?",
        a: "dpi controls resolution (e.g., dpi=150 or 300), and bbox_inches='tight' prevents outer axis labels from being clipped."
      },
      {
        q: "If `fig, axes = plt.subplots(2, 2)`, what is the type/shape of `axes` and how do you access the bottom-right plot?",
        a: "`axes` is a 2×2 NumPy array of Axes objects. Access the bottom-right plot with `axes[1, 1]`."
      }
    ],
    miniAssignment: {
      title: "Two-Panel Feature Explorer",
      task: "Generate 100 random x values and y = 2.5 * x + noise. Create a 1x2 figure: plot a scatter plot of x vs y on the left, and a histogram of y on the right. Label both axes, give each subplot a title, and save it as 'feature_explorer.png'.",
      hint: "Use axes[0].scatter(x, y, alpha=0.7) and axes[1].hist(y, bins=15), then call fig.savefig() before plt.show()."
    },
    relatedTopicIds: ["ml-lib-seaborn", "ml-lib-numpy", "ml-prep-duplicates-outliers", "ml-data-anatomy"]
  },

  {
    id: "ml-lib-seaborn",
    moduleNumber: 4,
    lessonNumber: 22,
    title: "Seaborn: Statistical Plots & Heatmaps",
    level: "Beginner",
    readTime: "10 min",
    summary: "Use Seaborn to build rich statistical charts—boxplots, violin plots, pairplots, and correlation heatmaps—directly from Pandas DataFrames in one line.",
    checklist: [
      "Pass Pandas DataFrames directly to Seaborn using x, y, and hue",
      "Spot outliers and group differences with boxplots and violin plots",
      "Visualize feature correlations with sns.heatmap(df.corr(), annot=True)",
      "Explore multi-feature relationships quickly with sns.pairplot()"
    ],
    whatIsIt: `
      <p><strong>Seaborn</strong> is a statistical data visualization library built on top of Matplotlib and tightly integrated with Pandas DataFrames. Where Matplotlib asks you to manually group categories and pick colors, Seaborn lets you pass a DataFrame and say <code>hue="species"</code> or <code>hue="churned"</code> to split and color your chart automatically.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Matplotlib is like cooking from raw ingredients (flour, eggs, butter). Seaborn is a high-end meal kit — you hand it a Pandas DataFrame, and it immediately serves a polished statistical plot with clean color palettes, confidence intervals, and legends.
      </div>
    `,
    whyNeedIt: `
      <p>During Exploratory Data Analysis (EDA), you need to answer statistical questions fast:</p>
      <ul>
        <li><strong>Class Separation:</strong> Do churned customers have noticeably lower tenure than active ones? (<code>boxplot</code> / <code>histplot</code> with <code>hue</code>)</li>
        <li><strong>Multicollinearity Check:</strong> Are two features 98% correlated with each other? (<code>heatmap</code> of correlation matrix)</li>
        <li><strong>Outlier Spotting:</strong> Which features have extreme tail values? (<code>boxplot</code> / <code>violinplot</code>)</li>
      </ul>
    `,
    howItWorks: `
      <p>Seaborn functions accept <code>data=df</code> plus column names as strings for <code>x</code>, <code>y</code>, and <code>hue</code>. Because it returns Matplotlib Axes (or Figure-level grids), you can still customize titles and save images using Matplotlib commands.</p>
      <h3>Must-Know Seaborn Plots for ML</h3>
      <ul>
        <li><code>sns.histplot(data=df, x="age", hue="target", kde=True)</code> — Compares distributions across target classes with a smooth density curve.</li>
        <li><code>sns.boxplot(data=df, x="plan", y="spend")</code> — Shows median, interquartile range (IQR), and outlier dots per category.</li>
        <li><code>sns.heatmap(corr, annot=True, cmap="coolwarm")</code> — Turns a numeric correlation table (or confusion matrix) into a color-coded grid.</li>
        <li><code>sns.pairplot(df, hue="target")</code> — Draws scatter plots for every pair of numeric columns at once.</li>
      </ul>
    `,
    realWorldExample: `
      <p>Before building a house-price predictor, a data scientist computes <code>corr = df.corr(numeric_only=True)</code> and renders <code>sns.heatmap(corr, annot=True, cmap="coolwarm")</code>. Within 5 seconds, they see that <code>sqft_living</code> (+0.70) and <code>grade</code> (+0.67) strongly correlate with price, while <code>sqft_above</code> and <code>sqft_living</code> are 0.88 correlated with each other (a hint to drop redundant features for linear regression).</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Seaborn Function</th>
              <th>What It Shows</th>
              <th>ML Insight You Gain</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>sns.histplot(..., hue=...)</code></td>
              <td>Distribution + optional KDE curve per class</td>
              <td>Whether a feature separates classes cleanly</td>
            </tr>
            <tr>
              <td><code>sns.boxplot()</code></td>
              <td>Median, quartiles, and outlier points</td>
              <td>Skewness and extreme outliers across categories</td>
            </tr>
            <tr>
              <td><code>sns.heatmap(..., annot=True)</code></td>
              <td>Color matrix with numbers inside cells</td>
              <td>Feature correlation &amp; confusion matrices</td>
            </tr>
            <tr>
              <td><code>sns.pairplot(..., hue=...)</code></td>
              <td>Grid of pairwise scatter plots</td>
              <td>Nonlinear patterns &amp; clusters across all features</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Pearson Correlation Shown in <code>sns.heatmap(df.corr())</code>:</strong> Measures linear strength between two features \\(X\\) and \\(Y\\) from \\(-1\\) (perfect opposite) to \\(+1\\) (perfect same direction):</p>
        \\[ r = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\sqrt{\\sum_{i=1}^{n}(y_i - \\bar{y})^2}} \\]
      </div>
    `,
    pythonCode: `import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd
import numpy as np

rng = np.random.default_rng(7)
df = pd.DataFrame({
    "study_hours": np.concatenate([rng.normal(3, 1, 50), rng.normal(7, 1.2, 50)]),
    "sleep_hours": rng.normal(7, 0.9, 100),
    "practice_tests": np.concatenate([rng.integers(1, 4, 50), rng.integers(4, 9, 50)]),
    "passed": ["No"] * 50 + ["Yes"] * 50
})

# 1. Compare study hours by outcome with a boxplot
fig, axes = plt.subplots(1, 2, figsize=(11, 4))
sns.boxplot(data=df, x="passed", y="study_hours", hue="passed", legend=False, ax=axes[0])
axes[0].set_title("Study Hours vs Exam Outcome")

# 2. Plot numeric correlation heatmap
corr = df.corr(numeric_only=True)
sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", vmin=-1, vmax=1, ax=axes[1])
axes[1].set_title("Feature Correlation Heatmap")

plt.tight_layout()
fig.savefig("seaborn_eda.png", dpi=150)
print("Correlation matrix:\\n", corr.round(2))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "sns.boxplot(data=df, x='passed', y='study_hours', ..., ax=axes[0])", desc: "Draws side-by-side boxplots directly on the left Matplotlib subplot." },
      { code: "corr = df.corr(numeric_only=True)", desc: "Computes pairwise Pearson correlations across all numeric columns." },
      { code: "sns.heatmap(corr, annot=True, fmt='.2f', cmap='coolwarm', vmin=-1, vmax=1)", desc: "Draws a red-blue heatmap centered around 0 with 2-decimal annotations." },
      { code: "ax=axes[1]", desc: "Embeds the Seaborn chart cleanly inside a Matplotlib multi-panel layout." },
      { code: "fig.savefig('seaborn_eda.png', dpi=150)", desc: "Saves the combined figure using Matplotlib's export method." }
    ],
    practicalExample: `
      <p><strong>Visualizing a Confusion Matrix:</strong> After evaluating a classifier with Scikit-learn's <code>confusion_matrix(y_test, y_pred)</code>, pass that 2D array into <code>sns.heatmap(cm, annot=True, fmt="d", cmap="Blues")</code>. The <code>fmt="d"</code> formats counts as clean integers instead of scientific notation.</p>
    `,
    commonMistakes: [
      {
        mistake: "Running sns.pairplot(df) on a dataset with 50 columns and 100,000 rows, freezing the notebook.",
        fix: "Select 4–6 key columns and take a sample first: sns.pairplot(df[top_cols].sample(500), hue='target')."
      },
      {
        mistake: "Forgetting vmin=-1, vmax=1 on a correlation heatmap, making weak correlations look artificially extreme.",
        fix: "Set vmin=-1, vmax=1, center=0 so colors always reflect true correlation strength."
      }
    ],
    whereUsed: [
      "Exploratory Data Analysis (EDA) before feature selection",
      "Checking class separation across numeric features",
      "Plotting correlation matrices and model confusion matrices",
      "Inspecting outliers and distribution skew across groups"
    ],
    interviewQuestions: [
      {
        q: "How do Matplotlib and Seaborn relate to each other?",
        a: "Seaborn is built on top of Matplotlib. Seaborn simplifies statistical plots on Pandas DataFrames, while Matplotlib handles the underlying Figure/Axes canvas, fine-grained customization, and file saving."
      },
      {
        q: "When would you choose a violin plot over a boxplot?",
        a: "A boxplot shows summary quartiles and outliers, which can hide bimodal (two-peaked) distributions. A violin plot combines a boxplot with a KDE density curve, revealing the full shape of the distribution."
      }
    ],
    practiceQuestions: [
      {
        q: "In `sns.heatmap(cm, annot=True, fmt='d')`, what does `fmt='d'` do?",
        a: "It formats the numbers printed inside each cell as integers (decimal digits) rather than scientific notation like 1.2e+03."
      },
      {
        q: "What does setting `hue='churn'` do in Seaborn?",
        a: "It splits and colors the plot automatically by the categories in the 'churn' column and generates a matching legend."
      }
    ],
    miniAssignment: {
      title: "Iris/Penguin Style Correlation & Boxplot",
      task: "Build a small Pandas DataFrame with 3 numeric columns and 1 category column ('group' with values 'A' and 'B'). Plot a boxplot comparing one numeric column by group, and a correlation heatmap with annot=True and vmin=-1, vmax=1.",
      hint: "Use df.corr(numeric_only=True) before passing it to sns.heatmap()."
    },
    relatedTopicIds: ["ml-lib-matplotlib", "ml-lib-pandas", "ml-prep-duplicates-outliers", "ml-data-anatomy"]
  },

  {
    id: "ml-lib-sklearn",
    moduleNumber: 4,
    lessonNumber: 23,
    title: "Scikit-learn: Estimators, Fit/Predict & Pipelines",
    level: "Beginner",
    readTime: "12 min",
    summary: "Learn Scikit-learn's famous unified API—fit, transform, predict—and how Pipeline + ColumnTransformer keep preprocessing and models leak-free.",
    checklist: [
      "Understand the Estimator, Transformer, and Predictor interfaces",
      "Know the exact difference between fit(), transform(), and fit_transform()",
      "Chain preprocessing and a model together with Pipeline",
      "Handle mixed numeric and categorical columns using ColumnTransformer"
    ],
    whatIsIt: `
      <p><strong>Scikit-learn</strong> (<code>sklearn</code>) is the standard Python library for classical Machine Learning. Its secret superpower is a <strong>consistent API</strong>: whether you train Linear Regression, a Decision Tree, or a Random Forest, you use the exact same methods: <code>.fit()</code>, <code>.predict()</code>, and <code>.score()</code>.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Scikit-learn is like a universal car dashboard. Whether the engine under the hood is electric, hybrid, or gas, the steering wheel, gas pedal, and brake work the exact same way. You can swap algorithms in one line of code without rewriting your workflow.
      </div>
    `,
    whyNeedIt: `
      <p>In real projects, you rarely run just a model — you first impute missing values, scale numbers, encode text categories, and then train the model. Doing these steps manually on train and test splits causes bugs and <strong>data leakage</strong>.</p>
      <ul>
        <li><strong>Clean Swapping:</strong> Test 5 different models in a loop because every model shares <code>.fit(X, y)</code> and <code>.predict(X)</code>.</li>
        <li><strong>Leak-Free Automation:</strong> A <code>Pipeline</code> packages preprocessing and the model into one single object you can cross-validate, save, and deploy.</li>
      </ul>
    `,
    howItWorks: `
      <p>Every object in Scikit-learn follows one of three roles:</p>
      <ul>
        <li><strong>Estimators:</strong> Any object that learns from data via <code>.fit(X, y)</code> (or <code>.fit(X)</code> for unsupervised tools). Learned parameters always end with a trailing underscore, like <code>model.coef_</code> or <code>scaler.mean_</code>.</li>
        <li><strong>Transformers:</strong> Preprocessing tools (like <code>StandardScaler</code>, <code>SimpleImputer</code>, <code>OneHotEncoder</code>) that implement <code>.fit()</code> and <code>.transform()</code>. Use <code>fit_transform()</code> on training data, and ONLY <code>transform()</code> on validation/test data.</li>
        <li><strong>Predictors:</strong> Models that implement <code>.predict(X)</code> (and often <code>.predict_proba(X)</code> for probabilities).</li>
      </ul>
      <p><strong>ColumnTransformer + Pipeline:</strong> <code>ColumnTransformer</code> applies numeric steps (impute + scale) to number columns and categorical steps (impute + one-hot encode) to text columns, then <code>Pipeline</code> feeds the combined result straight into your model.</p>
    `,
    realWorldExample: `
      <p>A bank builds a loan-approval classifier using age, income (numeric) and employment_type, state (categorical). They wrap a <code>ColumnTransformer</code> and a <code>LogisticRegression</code> inside one <code>Pipeline</code>, train it with <code>pipe.fit(X_train, y_train)</code>, and save that single <code>pipe</code> file with <code>joblib</code>. In production, raw customer JSON rows go straight into <code>pipe.predict_proba(new_row)</code> with zero manual preprocessing code duplicated.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>What It Does</th>
              <th>Which Data Split?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>obj.fit(X, y)</code></td>
              <td>Learns parameters (means, categories, model weights)</td>
              <td><strong>Train only</strong></td>
            </tr>
            <tr>
              <td><code>scaler.transform(X)</code></td>
              <td>Applies already-learned transformation</td>
              <td>Train, Validation, Test, Production</td>
            </tr>
            <tr>
              <td><code>scaler.fit_transform(X)</code></td>
              <td>Shortcut for fit() followed by transform()</td>
              <td><strong>Train only!</strong> Never call on Test</td>
            </tr>
            <tr>
              <td><code>model.predict(X)</code></td>
              <td>Outputs predicted values or class labels</td>
              <td>Validation, Test, Production</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression

df = pd.DataFrame({
    "age": [25, 45, None, 35, 52, 23, 41, 60],
    "income": [40000, 95000, 62000, 58000, 110000, 32000, 82000, 125000],
    "city": ["NYC", "SF", "NYC", "LA", "SF", "LA", "NYC", "SF"],
    "bought": [0, 1, 0, 0, 1, 0, 1, 1]
})

X = df[["age", "income", "city"]]
y = df["bought"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

num_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])
cat_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("ohe", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("num", num_pipe, ["age", "income"]),
    ("cat", cat_pipe, ["city"])
])

full_pipeline = Pipeline([
    ("prep", preprocessor),
    ("clf", LogisticRegression())
])

full_pipeline.fit(X_train, y_train)
print("Test accuracy:", full_pipeline.score(X_test, y_test))
print("Test predictions:", full_pipeline.predict(X_test))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "train_test_split(X, y, test_size=0.25, random_state=42)", desc: "Splits data first before any imputation or scaling happens." },
      { code: "num_pipe = Pipeline([('imputer', ...), ('scaler', ...)])", desc: "Chains median imputation and standard scaling sequentially for numeric features." },
      { code: "OneHotEncoder(handle_unknown='ignore')", desc: "Safely handles unseen categories at test/production time without crashing." },
      { code: "ColumnTransformer([...])", desc: "Routes numeric columns to num_pipe and text columns to cat_pipe in parallel." },
      { code: "full_pipeline.fit(X_train, y_train)", desc: "Fits all preprocessors on X_train, transforms X_train, and trains LogisticRegression." },
      { code: "full_pipeline.predict(X_test)", desc: "Applies the frozen train statistics to X_test and outputs class predictions." }
    ],
    practicalExample: `
      <p><strong>Hyperparameter Tuning Inside a Pipeline:</strong> When using <code>GridSearchCV(full_pipeline, param_grid)</code>, reference steps using double underscores like <code>"clf__C": [0.1, 1.0, 10.0]</code>. Cross-validation automatically refits the scaler and imputer inside every single fold, preventing data leakage.</p>
    `,
    commonMistakes: [
      {
        mistake: "Calling scaler.fit_transform(X_test) instead of scaler.transform(X_test).",
        fix: "Never fit on test data! Use transform() on test data, or better yet, put everything in a Pipeline."
      },
      {
        mistake: "Forgetting handle_unknown='ignore' in OneHotEncoder, causing an error when production data contains a new category.",
        fix: "Always pass handle_unknown='ignore' to OneHotEncoder in production pipelines."
      }
    ],
    whereUsed: [
      "End-to-end tabular ML models (churn, credit scoring, demand forecasting)",
      "Cross-validation and GridSearchCV hyperparameter tuning",
      "Saving reproducible preprocessing + model artifacts for FastAPI deployment",
      "Baseline benchmarking across multiple ML algorithms"
    ],
    interviewQuestions: [
      {
        q: "Why should you use a Scikit-learn Pipeline instead of transforming data manually before cross-validation?",
        a: "If you scale or impute the full dataset before cross-validation, validation folds leak statistics (means, medians) into training folds, inflating CV scores. A Pipeline ensures transformers fit strictly on each training fold."
      },
      {
        q: "What is the convention for learned attributes in Scikit-learn?",
        a: "Attributes learned during .fit() always end with a trailing underscore, such as coef_, intercept_, mean_, and feature_names_in_."
      }
    ],
    practiceQuestions: [
      {
        q: "Which Scikit-learn class lets you apply one pipeline to numeric columns and a different pipeline to categorical columns?",
        a: "ColumnTransformer from sklearn.compose."
      },
      {
        q: "What happens if you pass a 1D array to model.fit(X, y) for X in Scikit-learn?",
        a: "Scikit-learn raises a ValueError because X must always be 2D (samples × features), even for a single feature (use X.reshape(-1, 1) or df[['col']])."
      }
    ],
    miniAssignment: {
      title: "Build Your First Leak-Free Pipeline",
      task: "Using Scikit-learn's Pipeline, chain SimpleImputer(strategy='mean'), StandardScaler(), and RandomForestClassifier(random_state=42) on a small synthetic dataset from make_classification(n_samples=200, random_state=42). Split 80/20 and print the test score.",
      hint: "Import make_classification from sklearn.datasets and RandomForestClassifier from sklearn.ensemble."
    },
    relatedTopicIds: ["ml-lib-pandas", "ml-prep-leakage", "ml-prep-encoding", "ml-prep-scaling"]
  },

  {
    id: "ml-lib-scipy",
    moduleNumber: 4,
    lessonNumber: 24,
    title: "SciPy: Statistical Tests & Optimization",
    level: "Beginner",
    readTime: "10 min",
    summary: "Use SciPy's stats and optimize modules to run hypothesis tests (t-tests, chi-square), check distributions, and minimize custom math functions.",
    checklist: [
      "Run an independent t-test with scipy.stats.ttest_ind() to compare two groups",
      "Test relationships between categorical variables using chi2_contingency()",
      "Interpret p-values clearly to decide if a difference is likely real or random noise",
      "Find the minimum of a custom loss function with scipy.optimize.minimize()"
    ],
    whatIsIt: `
      <p><strong>SciPy</strong> (Scientific Python) builds on NumPy to provide battle-tested scientific algorithms: statistics, probability distributions, optimization, integration, and sparse matrices (used heavily for text TF-IDF features).</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> NumPy gives you fast numbers and arrays; SciPy is the scientific lab toolkit sitting next to it — giving you statistical judges (hypothesis tests) and mathematical mountain-climbers (optimizers) ready to run out of the box.
      </div>
    `,
    whyNeedIt: `
      <p>Machine Learning is not just fitting models — you often need to test whether an experiment worked or check if two groups truly differ:</p>
      <ul>
        <li><strong>A/B Testing:</strong> Did the new recommendation model actually increase user clicks, or was it just luck? (<code>scipy.stats</code>)</li>
        <li><strong>Feature Selection:</strong> Is a categorical feature like <code>browser</code> actually related to <code>conversion</code>? (<code>chi2_contingency</code>)</li>
        <li><strong>Custom Optimization:</strong> Minimizing custom business-loss functions or calibrating model probabilities. (<code>scipy.optimize</code>)</li>
        <li><strong>Memory-Saving Sparse Matrices:</strong> Storing 100,000-column text TF-IDF matrices efficiently with <code>scipy.sparse</code>.</li>
      </ul>
    `,
    howItWorks: `
      <h3>1. Hypothesis Testing with <code>scipy.stats</code></h3>
      <p>A statistical test starts with a <strong>null hypothesis</strong> (e.g., "Group A and Group B have the same average"). SciPy returns a test statistic and a <strong>p-value</strong> — the probability of seeing a difference at least this large if there were truly no difference. When \\(p < 0.05\\), we typically conclude the difference is statistically significant.</p>
      <h3>2. Numerical Optimization with <code>scipy.optimize</code></h3>
      <p>Given any Python function <code>loss_fn(params)</code>, <code>minimize(loss_fn, x0=initial_guess)</code> automatically searches for parameter values that produce the lowest possible output.</p>
    `,
    realWorldExample: `
      <p>An online streaming app tests a new ML song recommender on 5,000 users (Group B) vs the old system on 5,000 users (Group A). Group B averages 42.3 minutes listened vs 40.1 minutes for Group A. Running <code>ttest_ind(group_a, group_b)</code> yields <code>p = 0.002</code>, giving the product team strong evidence to launch the new model.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>SciPy Tool</th>
              <th>Data Types</th>
              <th>What Question It Answers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>stats.ttest_ind(a, b)</code></td>
              <td>2 numeric groups</td>
              <td>Do Group A and Group B have different means?</td>
            </tr>
            <tr>
              <td><code>stats.chi2_contingency(table)</code></td>
              <td>2 categorical variables</td>
              <td>Are two categories independent or related?</td>
            </tr>
            <tr>
              <td><code>stats.pearsonr(x, y)</code></td>
              <td>2 numeric columns</td>
              <td>What is the linear correlation and its p-value?</td>
            </tr>
            <tr>
              <td><code>optimize.minimize(fn, x0)</code></td>
              <td>Continuous function</td>
              <td>Which parameter values minimize this loss function?</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Two-Sample t-Statistic:</strong> Compares the difference in group means relative to the spread and sample sizes:</p>
        \\[ t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}} \\]
        <p>A larger \\(|t|\\) produces a smaller \\(p\\)-value, meaning the difference between groups is unlikely due to random chance alone.</p>
      </div>
    `,
    pythonCode: `import numpy as np
from scipy import stats, optimize

rng = np.random.default_rng(42)

# 1. A/B Test: compare watch minutes between old (A) and new ML model (B)
group_a = rng.normal(loc=40.0, scale=8.0, size=200)
group_b = rng.normal(loc=42.8, scale=8.0, size=200)

t_stat, p_val = stats.ttest_ind(group_a, group_b, equal_var=False)
print(f"t-stat = {t_stat:.3f}, p-value = {p_val:.5f}")
print("Significant at 0.05?", p_val < 0.05)

# 2. Chi-square test: is device type related to purchase?
# Rows: Mobile, Desktop | Cols: No Buy, Buy
contingency = np.array([[120, 30], [80, 70]])
chi2, p_chi, dof, _ = stats.chi2_contingency(contingency)
print(f"Chi2 = {chi2:.2f}, p-value = {p_chi:.5f}")

# 3. Optimize: find x that minimizes f(x) = (x - 3.5)^2 + 2
res = optimize.minimize(lambda x: (x[0] - 3.5) ** 2 + 2, x0=[0.0])
print("Minimum at x =", round(res.x[0], 4), "min value =", round(res.fun, 4))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "stats.ttest_ind(group_a, group_b, equal_var=False)", desc: "Runs Welch's t-test, which safely compares two group means even if their variances differ." },
      { code: "p_val < 0.05", desc: "Checks whether the probability of seeing this gap by chance is below the 5% threshold." },
      { code: "stats.chi2_contingency(contingency)", desc: "Tests whether two categorical variables (e.g., device vs purchase) are statistically linked." },
      { code: "optimize.minimize(lambda x: ..., x0=[0.0])", desc: "Starts at x=0.0 and numerically finds the input x that minimizes the function." }
    ],
    practicalExample: `
      <p><strong>Sparse Matrices in NLP:</strong> When you convert 10,000 customer reviews into word counts using Scikit-learn's <code>TfidfVectorizer</code>, 99% of entries are zeros. Scikit-learn stores that output as a <code>scipy.sparse.csr_matrix</code>, shrinking RAM usage from ~4 GB down to ~15 MB.</p>
    `,
    commonMistakes: [
      {
        mistake: "Thinking p < 0.05 proves a model is hugely better in business terms.",
        fix: "Statistical significance only says the difference is probably not zero — with 1 million rows, a tiny 0.01% lift gives p < 0.001. Always check practical effect size too!"
      },
      {
        mistake: "Passing a scalar instead of a 1D array/list to optimize.minimize(..., x0=0.0).",
        fix: "Write the objective to accept vector x (e.g., x[0]) and pass x0=[0.0]."
      }
    ],
    whereUsed: [
      "Evaluating A/B tests for new ML models in production",
      "Univariate statistical feature selection (chi-square, ANOVA)",
      "Storing high-dimensional text/recommendation data in scipy.sparse matrices",
      "Custom optimization problems and probability calibration"
    ],
    interviewQuestions: [
      {
        q: "What does a p-value actually mean in plain English?",
        a: "Assuming the null hypothesis is true (no real difference exists), the p-value is the probability of observing data at least as extreme as your sample purely by random chance. It is NOT the probability that the null hypothesis is true."
      },
      {
        q: "Why does Welch's t-test (equal_var=False) make a safer default than Student's t-test?",
        a: "Welch's t-test does not assume both groups have equal variance or equal sample sizes, and performs almost identically even when variances are equal."
      }
    ],
    practiceQuestions: [
      {
        q: "Which SciPy test checks whether two categorical variables (like plan_tier and churned) are independent?",
        a: "scipy.stats.chi2_contingency() on a cross-tabulated contingency table."
      },
      {
        q: "Why does Scikit-learn return a scipy.sparse matrix from TfidfVectorizer?",
        a: "Because text vocabularies have thousands of columns where most entries are 0; sparse matrices only store non-zero values, saving massive RAM and compute."
      }
    ],
    miniAssignment: {
      title: "Run an A/B Significance Check",
      task: "Simulate conversion click rates for Control (150 clicks out of 1000) and Treatment (195 clicks out of 1000) as a 2x2 table [[850, 150], [805, 195]]. Run stats.chi2_contingency() and print whether p < 0.05.",
      hint: "Remember the 2x2 table needs both successes and non-successes (1000 - clicks) in each row."
    },
    relatedTopicIds: ["ml-lib-numpy", "ml-lib-statsmodels", "ml-prep-text-dates", "ml-lib-sklearn"]
  },

  {
    id: "ml-lib-statsmodels",
    moduleNumber: 4,
    lessonNumber: 25,
    title: "Statsmodels: Statistical Regression & p-Values",
    level: "Beginner",
    readTime: "10 min",
    summary: "Understand how Statsmodels differs from Scikit-learn by providing full regression summary tables, p-values, confidence intervals, and R-squared diagnostics.",
    checklist: [
      "Understand inference/explanation (Statsmodels) vs prediction (Scikit-learn)",
      "Remember to add an explicit constant/intercept column with sm.add_constant(X)",
      "Read an OLS .summary() table: coef, std err, t, P>|t|, and Adj. R-squared",
      "Use p-values and 95% confidence intervals to judge feature reliability"
    ],
    whatIsIt: `
      <p><strong>Statsmodels</strong> is Python's dedicated library for statistical modeling and econometrics. While Scikit-learn focuses on making accurate predictions on unseen data, Statsmodels focuses on <strong>understanding relationships</strong> — telling you how confident you can be in each feature's effect, its p-value, and its 95% confidence interval.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Scikit-learn is like a weather app that just says "Tomorrow will be 74°F." Statsmodels is a research report that explains "Each extra hour of sunlight raises temperature by +2.1°F (±0.3°F, p &lt; 0.001), while wind speed had no statistically clear effect (p = 0.64)."
      </div>
    `,
    whyNeedIt: `
      <p>In business, healthcare, and finance, people often ask <em>"Why?"</em> rather than just <em>"What is the prediction?"</em></p>
      <ul>
        <li><strong>Feature Significance:</strong> Statsmodels reports a p-value for every single coefficient, helping you tell real drivers apart from noise.</li>
        <li><strong>Confidence Intervals:</strong> Shows the plausible range (e.g., 95% CI) for each feature's impact.</li>
        <li><strong>Time Series &amp; Diagnostics:</strong> Includes OLS, Logit, ARIMA, and residual tests out of the box.</li>
      </ul>
    `,
    howItWorks: `
      <p>Unlike Scikit-learn, Statsmodels' matrix API (<code>sm.OLS(y, X)</code>) does <strong>not</strong> add an intercept (bias) term automatically — you must call <code>X = sm.add_constant(X)</code> first. Then calling <code>model = sm.OLS(y, X).fit()</code> computes exact statistical diagnostics accessible via <code>model.summary()</code>.</p>
      <h3>How to Read the OLS Summary</h3>
      <ul>
        <li><strong>R-squared / Adj. R-squared:</strong> Fraction of target variance explained (Adjusted R² penalizes adding useless features).</li>
        <li><strong>coef:</strong> Estimated change in <code>y</code> for a 1-unit increase in that feature (holding others fixed).</li>
        <li><strong>P&gt;|t|:</strong> The p-value testing if the true coefficient is zero. Values below <code>0.05</code> suggest a statistically meaningful relationship.</li>
        <li><strong>[0.025, 0.975]:</strong> The 95% confidence interval for the coefficient. If this interval crosses 0, the effect is uncertain.</li>
      </ul>
    `,
    realWorldExample: `
      <p>A marketing analyst wants to know whether TV ads, social media ads, or email campaigns actually drive weekly revenue. Fitting <code>sm.OLS(revenue, X_with_const).fit()</code> reveals TV ads add $4.20 per $1 spent (p = 0.001), email adds $2.80 (p = 0.02), and radio adds $0.15 (p = 0.78, CI [-0.9, +1.2]) — giving leadership clear budget guidance.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Scikit-learn</th>
              <th>Statsmodels</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary Goal</strong></td>
              <td>Maximum prediction accuracy on new data</td>
              <td>Statistical inference, p-values &amp; hypothesis testing</td>
            </tr>
            <tr>
              <td><strong>Intercept Handling</strong></td>
              <td>Added automatically (<code>fit_intercept=True</code>)</td>
              <td>Manual via <code>sm.add_constant(X)</code></td>
            </tr>
            <tr>
              <td><strong>Diagnostic Summary</strong></td>
              <td>Minimal (weights + score)</td>
              <td>Rich <code>.summary()</code> with p-values, CIs, AIC, R²</td>
            </tr>
            <tr>
              <td><strong>Pipelines &amp; Scaling</strong></td>
              <td>Built-in <code>Pipeline</code> &amp; <code>GridSearchCV</code></td>
              <td>Formula API (<code>smf.ols("y ~ x1 + x2", df)</code>)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Ordinary Least Squares (OLS) &amp; t-Test per Feature:</strong> OLS estimates weights \\(\\hat{\\beta}\\) to minimize squared residuals. For each feature \\(j\\), Statsmodels tests \\(H_0: \\beta_j = 0\\) using:</p>
        \\[ t_j = \\frac{\\hat{\\beta}_j}{\\text{SE}(\\hat{\\beta}_j)} \\]
        <p>where \\(\\text{SE}(\\hat{\\beta}_j)\\) is the standard error (uncertainty) of that weight.</p>
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
import statsmodels.api as sm

rng = np.random.default_rng(10)
n = 120
df = pd.DataFrame({
    "ad_spend": rng.uniform(10, 100, n),
    "discount_pct": rng.uniform(0, 20, n),
    "random_noise": rng.normal(0, 1, n)
})
# True sales depend on ad_spend and discount_pct, NOT random_noise
df["sales"] = 50 + 3.2 * df["ad_spend"] + 8.5 * df["discount_pct"] + rng.normal(0, 15, n)

X = df[["ad_spend", "discount_pct", "random_noise"]]
X = sm.add_constant(X)  # Important: adds intercept column of 1s
y = df["sales"]

results = sm.OLS(y, X).fit()
print("R-squared:", round(results.rsquared, 3))
print("Coefficients:\\n", results.params.round(3))
print("p-values:\\n", results.pvalues.round(4))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "X = sm.add_constant(X)", desc: "Prepends a column of 1s called 'const' so the regression line can have a non-zero y-intercept." },
      { code: "sm.OLS(y, X).fit()", desc: "Note the argument order: target y comes FIRST, features X come SECOND (opposite of Scikit-learn!)." },
      { code: "results.rsquared", desc: "Returns R², the proportion of sales variation explained by the features." },
      { code: "results.params", desc: "Shows the estimated intercept and slope for each feature." },
      { code: "results.pvalues", desc: "Shows each feature's p-value — ad_spend and discount_pct will be near 0, while random_noise will be > 0.05." }
    ],
    practicalExample: `
      <p><strong>Formula API Convenience:</strong> If you prefer R-style formulas, use <code>import statsmodels.formula.api as smf</code> and write <code>smf.ols("sales ~ ad_spend + C(region)", data=df).fit()</code>. The formula API automatically adds the intercept and one-hot encodes categorical columns wrapped in <code>C(...)</code>.</p>
    `,
    commonMistakes: [
      {
        mistake: "Forgetting sm.add_constant(X), forcing the regression line through the origin (0, 0) and distorting all slopes and R².",
        fix: "Always call X = sm.add_constant(X) when using sm.OLS(y, X) or sm.Logit(y, X)."
      },
      {
        mistake: "Passing (X, y) instead of (y, X) to sm.OLS() because of Scikit-learn habit.",
        fix: "Remember Statsmodels takes target FIRST: sm.OLS(y, X)."
      }
    ],
    whereUsed: [
      "Marketing attribution and pricing elasticity analysis",
      "Healthcare, economics, and policy studies requiring p-values",
      "Checking multicollinearity (VIF) and residual assumptions",
      "Time-series forecasting with SARIMAX / ARIMA"
    ],
    interviewQuestions: [
      {
        q: "When would you choose Statsmodels over Scikit-learn for linear regression?",
        a: "Choose Statsmodels when you need statistical inference — p-values, standard errors, confidence intervals, and diagnostic tests to explain feature effects. Choose Scikit-learn when building predictive pipelines, cross-validation, and regularized models (Ridge/Lasso)."
      },
      {
        q: "What happens if you omit sm.add_constant(X) in Statsmodels OLS?",
        a: "The model fits without an intercept (forced through the origin 0,0), which biases the remaining slopes and breaks standard R-squared interpretation unless you truly know y must be 0 when all X are 0."
      }
    ],
    practiceQuestions: [
      {
        q: "If a feature's 95% confidence interval in Statsmodels is [-0.42, +1.85], what does that suggest?",
        a: "Because the interval contains 0, we cannot rule out that the feature has zero true effect (its p-value will also be > 0.05)."
      },
      {
        q: "What is the difference between R-squared and Adjusted R-squared?",
        a: "Regular R-squared always increases (or stays flat) when you add any new column, even random noise. Adjusted R-squared penalizes unnecessary predictors and only increases if the new feature improves the fit more than expected by chance."
      }
    ],
    miniAssignment: {
      title: "Spot the Noise Feature with OLS",
      task: "Create a DataFrame with 100 rows: x_real = np.arange(100), x_fake = random normal noise, and y = 4 * x_real + 10 + noise. Fit sm.OLS(y, sm.add_constant(X)).fit() and print results.summary(). Verify which feature has p < 0.05.",
      hint: "Pass both ['x_real', 'x_fake'] into X before calling sm.add_constant(X)."
    },
    relatedTopicIds: ["ml-lib-scipy", "ml-lib-sklearn", "ml-lib-pandas", "ml-data-sources"]
  },

  // =========================================================================
  // MODULE 5: DATA COLLECTION & UNDERSTANDING (Lessons 26–29)
  // =========================================================================
  {
    id: "ml-data-sources",
    moduleNumber: 5,
    lessonNumber: 26,
    title: "Data Sources & Problem Framing",
    level: "Beginner",
    readTime: "10 min",
    summary: "Learn how to translate vague business goals into concrete ML tasks, identify reliable data sources, and verify feasibility before writing model code.",
    checklist: [
      "Frame a business goal as classification, regression, clustering, or ranking",
      "Identify internal, public, and third-party data sources",
      "Check prediction timing: what data is actually available AT prediction time?",
      "Define a baseline and a measurable success metric before modeling"
    ],
    whatIsIt: `
      <p><strong>Problem Framing</strong> is the very first step of every ML project: turning a messy human goal ("We want fewer customers to leave") into a crisp mathematical question ("Predict the probability that a user cancels within the next 30 days, using activity from the past 60 days").</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Building an ML model without framing the problem first is like hiring contractors to pour concrete before deciding whether you are building a garage, a swimming pool, or a two-story house.
      </div>
      <p>Equally important is finding trustworthy <strong>Data Sources</strong> — internal databases, application event logs, public open datasets, sensors, or licensed vendor feeds — and verifying that the data exists cleanly <em>before</em> the moment a prediction must be made.</p>
    `,
    whyNeedIt: `
      <p>Most failed ML projects do not fail because of the wrong algorithm — they fail because the team solved the wrong problem or lacked the right data.</p>
      <ul>
        <li><strong>Saves Weeks of Effort:</strong> A 30-minute framing checklist catches impossible targets early.</li>
        <li><strong>Prevents Future-Data Traps:</strong> Ensures you do not accidentally rely on columns recorded <em>after</em> the event you want to predict.</li>
        <li><strong>Aligns Metrics:</strong> Connects model metrics (e.g., Recall or RMSE) directly to business value (e.g., money saved).</li>
      </ul>
    `,
    howItWorks: `
      <h3>The 5-Step Problem Framing Checklist</h3>
      <ol>
        <li><strong>Define the Goal &amp; Action:</strong> What decision will change because of this prediction?</li>
        <li><strong>Pick the ML Task Type:</strong> Yes/No or category (Classification), number (Regression), grouping (Clustering), or ordering (Ranking).</li>
        <li><strong>Define the Unit &amp; Horizon:</strong> One row per user per week? Predicting 7 days ahead or 90 days ahead?</li>
        <li><strong>Audit Data Sources:</strong> Where do inputs live (SQL warehouse, logs, APIs, CSVs)? Do we have enough labeled historical examples?</li>
        <li><strong>Set a Simple Baseline:</strong> What accuracy or error do we get with a simple heuristic (e.g., predicting the average or last week's value)?</li>
      </ol>
    `,
    realWorldExample: `
      <p>A hospital asks an ML team to "predict patient readmission." Without framing, the team might dump billing codes into a classifier — except billing codes are finalized <em>after</em> discharge! By framing properly ("predict 30-day readmission risk at the moment of discharge using vitals, lab tests, and prior visits"), the team builds a valid, deployable clinical alert.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Data Source Type</th>
              <th>Examples</th>
              <th>Common Pros &amp; Cons</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Internal Databases</strong></td>
              <td>PostgreSQL, MySQL, Snowflake, BigQuery</td>
              <td>High business relevance; may have missing fields or schema changes</td>
            </tr>
            <tr>
              <td><strong>Event &amp; Sensor Logs</strong></td>
              <td>App clickstreams, IoT telemetry, server logs</td>
              <td>Huge volume &amp; real-time; noisy, needs heavy aggregation</td>
            </tr>
            <tr>
              <td><strong>Public Open Datasets</strong></td>
              <td>Kaggle, UCI, Hugging Face, Gov portals</td>
              <td>Great for learning &amp; benchmarks; may not match your domain</td>
            </tr>
            <tr>
              <td><strong>APIs &amp; Web Sources</strong></td>
              <td>Weather APIs, financial feeds, REST endpoints</td>
              <td>Enriches internal tables; rate limits &amp; uptime dependencies</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `# Problem Framing Audit Script: validate dataset readiness before modeling
import pandas as pd

orders = pd.DataFrame({
    "user_id": [1, 2, 3, 4, 5, 6],
    "days_since_last_order": [4, 45, 12, 80, 2, 61],
    "support_tickets": [0, 3, 1, 5, 0, 4],
    "churned_next_30d": [0, 1, 0, 1, 0, 1]
})

# 1. Check dataset size & target distribution
print("Rows, Cols:", orders.shape)
print("Target rate:\\n", orders["churned_next_30d"].value_counts(normalize=True))

# 2. Compute a simple rule-based baseline (no ML yet!)
# Heuristic: predict churn if days_since_last_order > 30
baseline_pred = (orders["days_since_last_order"] > 30).astype(int)
baseline_acc = (baseline_pred == orders["churned_next_30d"]).mean()
print("Simple heuristic baseline accuracy:", baseline_acc)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "orders.shape", desc: "Verifies whether you have enough rows and columns to learn patterns reliably." },
      { code: "orders['churned_next_30d'].value_counts(normalize=True)", desc: "Checks class balance — e.g., 50/50 vs 99/1 imbalance." },
      { code: "baseline_pred = (orders['days_since_last_order'] > 30).astype(int)", desc: "Creates a simple human heuristic baseline before training any ML model." },
      { code: "(baseline_pred == orders['churned_next_30d']).mean()", desc: "Measures baseline accuracy; your ML model must meaningfully beat this bar to justify complexity." }
    ],
    practicalExample: `
      <p><strong>When NOT to Use ML:</strong> If a 3-line SQL rule ("flag orders over $5,000 from brand-new unverified accounts") already catches 92% of fraud with almost zero false alarms, ship the rule first! Only add ML when simple rules cannot keep up with complex patterns.</p>
    `,
    commonMistakes: [
      {
        mistake: "Jumping straight to XGBoost or Deep Learning without checking if a simple heuristic or linear baseline already solves the problem.",
        fix: "Always build a dumb/heuristic baseline first so you know how much value ML actually adds."
      },
      {
        mistake: "Including columns that are only recorded after the outcome happens (post-event data).",
        fix: "Draw a vertical timeline at 'prediction time' and reject any feature created to the right of that line."
      }
    ],
    whereUsed: [
      "Kickoff design docs for any new ML or analytics project",
      "Product management and data science scoping meetings",
      "Auditing whether external APIs or historical logs are legally/ethically usable",
      "Defining KPIs and baselines before writing training pipelines"
    ],
    interviewQuestions: [
      {
        q: "How do you frame an open-ended request like 'Help us reduce customer churn using ML'?",
        a: "First clarify the business action (e.g., offering discounts), define the exact prediction unit and time window (predict 30-day churn weekly per active customer), verify what features exist before churn occurs, choose a metric suited to imbalance (PR-AUC / Recall@K), and establish a simple heuristic baseline."
      },
      {
        q: "Why is setting a non-ML baseline important?",
        a: "A simple baseline (majority class, average, or a 1-rule threshold) sets a sanity floor. If a complex model only beats a 2-line rule by 0.2%, the engineering cost of ML may not be worth it."
      }
    ],
    practiceQuestions: [
      {
        q: "Should 'Predict tomorrow's warehouse package volume' be framed as classification or regression?",
        a: "Regression, because package volume is a continuous/numeric quantity."
      },
      {
        q: "Why would using 'cancellation_reason' as an input feature to predict customer churn be invalid?",
        a: "Because 'cancellation_reason' is only filled in AFTER the customer has already canceled — it would never be available at prediction time."
      }
    ],
    miniAssignment: {
      title: "Frame an ML Problem Card",
      task: "Pick a real-world app you use (Spotify, Uber, or Amazon). Write a short Python dictionary defining: goal, ml_task ('classification' or 'regression'), prediction_unit, prediction_horizon, 3 valid pre-prediction features, 1 forbidden post-event feature, and a simple baseline.",
      hint: "Make sure none of your 3 valid features happen after the target event."
    },
    relatedTopicIds: ["ml-data-formats", "ml-data-anatomy", "ml-prep-leakage", "ml-lib-pandas"]
  },

  {
    id: "ml-data-formats",
    moduleNumber: 5,
    lessonNumber: 27,
    title: "Reading CSV, Excel, JSON & SQL Databases",
    level: "Beginner",
    readTime: "11 min",
    summary: "Load data cleanly into Pandas from CSV, Excel spreadsheets, nested JSON files, and SQLite/SQL databases without encoding or memory surprises.",
    checklist: [
      "Read CSV files with parse_dates, usecols, and dtype options",
      "Load specific Excel sheets with pd.read_excel()",
      "Flatten nested JSON records using pd.json_normalize()",
      "Query SQL databases directly into a DataFrame using sqlite3 and pd.read_sql_query()"
    ],
    whatIsIt: `
      <p>Before you can train any model, data has to enter your Python environment. Real datasets arrive in four main formats: <strong>CSV</strong> (plain text comma-separated tables), <strong>Excel</strong> (<code>.xlsx</code> workbooks with multiple tabs), <strong>JSON</strong> (nested key-value objects common in web logs and APIs), and <strong>SQL databases</strong> (relational tables stored on a server or local file like SQLite).</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Think of Pandas as a universal translator. CSV is a plain notepad receipt, Excel is a multi-tab binder, JSON is a nested folder of envelopes, and SQL is a giant filing warehouse — Pandas reads all four into one uniform DataFrame table.
      </div>
    `,
    whyNeedIt: `
      <p>Simply calling <code>pd.read_csv("big.csv")</code> works on toy files, but real files break in predictable ways: corrupted UTF-8 characters, dates loaded as strings, 50-column spreadsheets when you only need 5, or deeply nested JSON dictionaries.</p>
      <ul>
        <li><strong>Memory Control:</strong> Using <code>usecols</code> and <code>chunksize</code> lets you read huge CSVs safely.</li>
        <li><strong>Clean Types:</strong> Parsing dates and IDs on load prevents silent string-vs-number bugs later.</li>
        <li><strong>Direct SQL Queries:</strong> Filtering inside SQL first means you only transfer the rows you actually need.</li>
      </ul>
    `,
    howItWorks: `
      <ul>
        <li><strong>CSV (<code>pd.read_csv</code>):</strong> Pass <code>sep=","</code> (or <code>"\\t"</code> for TSV), <code>parse_dates=["created_at"]</code>, <code>usecols=[...]</code>, and <code>na_values=["?", "N/A"]</code>.</li>
        <li><strong>Excel (<code>pd.read_excel</code>):</strong> Uses <code>openpyxl</code> under the hood; specify <code>sheet_name="Sales_2025"</code> and <code>skiprows=2</code> if there are title banners.</li>
        <li><strong>JSON (<code>pd.read_json</code> / <code>pd.json_normalize</code>):</strong> Flat JSON arrays load directly; nested objects like <code>{"user": {"name": "Ana"}}</code> flatten into <code>user.name</code> via <code>pd.json_normalize(data)</code>.</li>
        <li><strong>SQL (<code>pd.read_sql_query</code>):</strong> Open a database connection (e.g., <code>sqlite3.connect("app.db")</code> or SQLAlchemy engine) and pass a parameterized SQL query to retrieve filtered rows directly as a DataFrame.</li>
      </ul>
    `,
    realWorldExample: `
      <p>A fintech team collects daily transactions in a PostgreSQL database, customer support tickets as nested JSON exports, and partner fee schedules as Excel sheets. Their ingestion script runs a SQL query for the last 90 days of transactions, flattens the ticket JSON with <code>pd.json_normalize()</code>, reads the fee tab from Excel, and merges them into one Parquet/CSV file for training.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Format</th>
              <th>Pandas Reader</th>
              <th>Key Parameters to Remember</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>CSV / TSV</strong></td>
              <td><code>pd.read_csv()</code></td>
              <td><code>usecols</code>, <code>parse_dates</code>, <code>na_values</code>, <code>chunksize</code></td>
            </tr>
            <tr>
              <td><strong>Excel (.xlsx)</strong></td>
              <td><code>pd.read_excel()</code></td>
              <td><code>sheet_name</code>, <code>skiprows</code>, <code>engine="openpyxl"</code></td>
            </tr>
            <tr>
              <td><strong>Nested JSON</strong></td>
              <td><code>pd.json_normalize()</code></td>
              <td><code>sep="_"</code>, <code>record_path</code>, <code>meta</code></td>
            </tr>
            <tr>
              <td><strong>SQL Database</strong></td>
              <td><code>pd.read_sql_query()</code></td>
              <td><code>sql</code> query string, <code>con</code> connection, <code>params</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import io
import sqlite3
import pandas as pd

# 1. Reading CSV from text/file with date parsing & custom missing markers
csv_text = "id,date,amount\\n1,2025-01-10,49.5\\n2,2025-01-11,N/A\\n3,2025-01-12,82.0"
df_csv = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"], na_values=["N/A"])
print("CSV dtypes:\\n", df_csv.dtypes)

# 2. Flattening nested JSON into a clean table
nested_json = [
    {"order_id": 10, "customer": {"name": "Maya", "tier": "Gold"}, "total": 99},
    {"order_id": 11, "customer": {"name": "Liam", "tier": "Free"}, "total": 25}
]
df_json = pd.json_normalize(nested_json, sep="_")
print("\\nFlattened JSON:\\n", df_json)

# 3. Querying an in-memory SQLite database into a DataFrame
conn = sqlite3.connect(":memory:")
df_json.to_sql("orders", conn, index=False, if_exists="replace")
df_sql = pd.read_sql_query("SELECT order_id, customer_tier, total FROM orders WHERE total > 50", conn)
conn.close()
print("\\nSQL Query Result:\\n", df_sql)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "pd.read_csv(..., parse_dates=['date'], na_values=['N/A'])", desc: "Converts the date column into true datetime objects and treats 'N/A' as NaN." },
      { code: "pd.json_normalize(nested_json, sep='_')", desc: "Flattens nested dictionaries like customer.tier into a single column named customer_tier." },
      { code: "sqlite3.connect(':memory:')", desc: "Creates a fast SQLite database connection (use a file path like 'data.db' for real files)." },
      { code: "pd.read_sql_query('SELECT ... WHERE total > 50', conn)", desc: "Executes SQL on the database and loads only matching rows into a Pandas DataFrame." }
    ],
    practicalExample: `
      <p><strong>Saving Clean Tables in Parquet:</strong> Once you read slow CSVs or messy Excel files, save your cleaned DataFrame with <code>df.to_parquet("clean_data.parquet", index=False)</code>. Parquet preserves exact column types (dates stay dates, integers stay integers) and loads 5×–10× faster than CSV.</p>
    `,
    commonMistakes: [
      {
        mistake: "Loading zip codes or user IDs like '00123' with read_csv(), turning them into integer 123 and losing leading zeros.",
        fix: "Pass dtype={'zip_code': str, 'user_id': str} inside pd.read_csv()."
      },
      {
        mistake: "Building SQL queries with Python f-strings using user inputs, risking SQL injection or syntax crashes.",
        fix: "Pass bound parameters using params=(val,) in pd.read_sql_query('SELECT ... WHERE id = ?', conn, params=(user_id,))."
      }
    ],
    whereUsed: [
      "Data ingestion scripts pulling daily exports from company databases",
      "Parsing webhook and event-log JSON dumps into ML tables",
      "Automating reporting pipelines from finance/ops Excel workbooks",
      "Chunked processing of multi-gigabyte CSV logs"
    ],
    interviewQuestions: [
      {
        q: "How do you read a 10 GB CSV file on a laptop with 8 GB of RAM?",
        a: "First filter columns with `usecols` and downcast types with `dtype`. If it is still too large, read it in batches using `chunksize=100_000`, aggregate or filter each chunk, or switch to Parquet/Polars/DuckDB."
      },
      {
        q: "Why does `pd.json_normalize()` help when working with API responses?",
        a: "API responses often contain nested dictionaries and lists. `pd.json_normalize()` automatically flattens nested keys into flat DataFrame columns so you can analyze and model them directly."
      }
    ],
    practiceQuestions: [
      {
        q: "Which argument in `pd.read_csv()` ensures a column of '2026-03-15' strings is parsed as a datetime?",
        a: "parse_dates=['column_name']."
      },
      {
        q: "Why should you write a WHERE filter in your SQL query rather than doing `SELECT *` and filtering later in Pandas?",
        a: "Filtering inside SQL reduces network transfer, memory usage, and load time because the database only sends the rows you actually need."
      }
    ],
    miniAssignment: {
      title: "Multi-Format Ingestion Mini-Lab",
      task: "Write a Python script that takes a list of 3 nested JSON product dictionaries (with nested 'specs': {'weight_kg': ..., 'color': ...}), normalizes them with pd.json_normalize(), writes them to a temporary SQLite table 'products', and queries back only rows where specs_weight_kg < 2.0.",
      hint: "Use sep='_' in pd.json_normalize() so the weight column is named 'specs_weight_kg'."
    },
    relatedTopicIds: ["ml-lib-pandas", "ml-data-apis-web", "ml-data-sources", "ml-prep-cleaning"]
  },

  {
    id: "ml-data-apis-web",
    moduleNumber: 5,
    lessonNumber: 28,
    title: "Fetching Data from APIs & Web Sources",
    level: "Beginner",
    readTime: "10 min",
    summary: "Collect live ML datasets safely from REST APIs using requests, handle pagination and rate limits, and understand responsible web scraping basics.",
    checklist: [
      "Send GET requests with query parameters and timeouts using Python's requests library",
      "Check HTTP status codes (200 OK, 429 Too Many Requests) with response.raise_for_status()",
      "Convert JSON API payloads directly into Pandas DataFrames",
      "Respect robots.txt, API rate limits, and terms of service"
    ],
    whatIsIt: `
      <p>Static files quickly go stale. When your model needs live prices, weather forecasts, stock ticks, or public government records, you pull data over the internet via <strong>REST APIs</strong> (structured machine-friendly endpoints returning JSON) or, when no API exists, via careful <strong>web scraping</strong> (extracting structured fields from HTML pages).</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Web scraping is like reading a restaurant's printed menu poster and copying prices by hand. Using a REST API is like asking the kitchen for their clean digital spreadsheet — faster, cleaner, and officially supported. Always prefer an official API when one exists!
      </div>
    `,
    whyNeedIt: `
      <p>External web and API signals often give models huge predictive lift:</p>
      <ul>
        <li><strong>Enrichment:</strong> Adding local weather forecasts to a food-delivery ETA model.</li>
        <li><strong>NLP Datasets:</strong> Pulling news headlines, reviews, or support tickets from platform APIs.</li>
        <li><strong>Freshness:</strong> Automating nightly data fetches so your model does not drift out of date.</li>
      </ul>
    `,
    howItWorks: `
      <h3>Clean API Fetching Workflow</h3>
      <ol>
        <li><strong>Build the Request:</strong> Pass query parameters cleanly as a Python dict (<code>params={"city": "Austin"}</code>) and ALWAYS include <code>timeout=10</code> so your script cannot hang forever.</li>
        <li><strong>Verify Response:</strong> Call <code>resp.raise_for_status()</code> to catch 404/429/500 errors immediately instead of silently parsing an error page.</li>
        <li><strong>Parse &amp; Normalize:</strong> Call <code>data = resp.json()</code> and turn it into a DataFrame with <code>pd.DataFrame(data)</code> or <code>pd.json_normalize(data)</code>.</li>
        <li><strong>Pagination &amp; Rate Limits:</strong> Loop through <code>page=1, 2, ...</code> with a short <code>time.sleep(0.5)</code> pause so you do not overload the server.</li>
      </ol>
      <p><strong>Web Scraping Note:</strong> When pulling public HTML pages (with <code>BeautifulSoup</code>), always check <code>robots.txt</code>, avoid scraping private/paywalled data, and never hammer a site with rapid concurrent requests.</p>
    `,
    realWorldExample: `
      <p>An energy startup predicts hourly solar power output across 50 towns. Every morning, a Python job queries a public weather API for cloud cover, temperature, and UV index for each town's latitude/longitude, converts the JSON response into a DataFrame, caches it locally, and feeds it into their forecasting pipeline.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>HTTP Status Code</th>
              <th>Meaning</th>
              <th>What Your Script Should Do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>200 OK</code></td>
              <td>Success! Data returned</td>
              <td>Parse <code>resp.json()</code> into a DataFrame</td>
            </tr>
            <tr>
              <td><code>401 / 403</code></td>
              <td>Unauthorized / Forbidden</td>
              <td>Check API key in environment variables (never hardcode!)</td>
            </tr>
            <tr>
              <td><code>429</code></td>
              <td>Rate limit exceeded</td>
              <td>Wait (exponential backoff / <code>Retry-After</code>) and retry</td>
            </tr>
            <tr>
              <td><code>500 / 503</code></td>
              <td>Server error / busy</td>
              <td>Retry a few times with delay, then log and alert</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import time
import requests
import pandas as pd

def fetch_users_from_api(url, max_pages=2):
    all_rows = []
    for page in range(1, max_pages + 1):
        # Always pass params cleanly and set a timeout
        resp = requests.get(
            url,
            params={"_page": page, "_limit": 5},
            timeout=10
        )
        resp.raise_for_status()  # Raises clear error on 4xx/5xx status
        batch = resp.json()
        if not batch:
            break
        all_rows.extend(batch)
        time.sleep(0.2)  # Polite pause between API calls
    return pd.json_normalize(all_rows, sep="_")

# Example usage (requires internet access when run locally):
# df = fetch_users_from_api("https://jsonplaceholder.typicode.com/users")
# print(df[["id", "name", "address_city"]].head())

# Safe offline demo of parsing a mock API JSON payload:
mock_payload = [
    {"id": 1, "name": "Ava", "metrics": {"score": 91}},
    {"id": 2, "name": "Noah", "metrics": {"score": 84}}
]
df_mock = pd.json_normalize(mock_payload, sep="_")
print(df_mock)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "requests.get(url, params={...}, timeout=10)", desc: "Sends a GET request with URL-encoded parameters and a 10-second timeout guard." },
      { code: "resp.raise_for_status()", desc: "Immediately raises an HTTPError if the server returned 404, 429, or 500 instead of 200." },
      { code: "batch = resp.json()", desc: "Decodes the JSON text body into native Python lists/dictionaries." },
      { code: "time.sleep(0.2)", desc: "Adds a polite delay between paginated requests to respect API rate limits." },
      { code: "pd.json_normalize(all_rows, sep='_')", desc: "Flattens nested API objects into a clean Pandas DataFrame." }
    ],
    practicalExample: `
      <p><strong>Protecting API Keys:</strong> Never paste an API token directly inside your Python file or push it to GitHub. Store it in an environment variable and read it via <code>import os; api_key = os.environ["WEATHER_API_KEY"]</code>, passing it in <code>headers={"Authorization": f"Bearer {api_key}"}</code>.</p>
    `,
    commonMistakes: [
      {
        mistake: "Calling requests.get(url) without a timeout, causing production pipelines to freeze indefinitely if a remote server stalls.",
        fix: "Always pass timeout=10 (or a tuple like timeout=(3, 10)) to every requests call."
      },
      {
        mistake: "Re-fetching the exact same 500 API pages every time you tweak your ML model.",
        fix: "Save fetched raw data locally (to JSON or Parquet) first, then iterate on cleaning and modeling offline."
      }
    ],
    whereUsed: [
      "Pulling weather, census, financial, or geospatial enrichment data",
      "Downloading Hugging Face / OpenML / Kaggle datasets via Python clients",
      "Building automated daily data-collection jobs for forecasting models",
      "Collecting labeled text or product catalog metadata from internal microservices"
    ],
    interviewQuestions: [
      {
        q: "Why should you cache or save API responses to disk before training ML models?",
        a: "APIs can have rate limits, costs, network latency, or changing data over time. Saving a raw snapshot makes your experiments fast, offline-reproducible, and avoids wasting API quota."
      },
      {
        q: "What should your script do if an API returns HTTP 429?",
        a: "HTTP 429 means 'Too Many Requests'. Pause and retry using exponential backoff (e.g., wait 1s, 2s, 4s) or obey the server's Retry-After header."
      }
    ],
    practiceQuestions: [
      {
        q: "Why is `params={'city': 'New York'}` safer than manually gluing strings onto a URL?",
        a: "The requests library automatically URL-encodes spaces and special characters (like turning 'New York' into 'New%20York')."
      },
      {
        q: "What is the first thing to check before scraping a public website?",
        a: "Check whether an official API already exists, read the site's Terms of Service and robots.txt, and rate-limit your requests."
      }
    ],
    miniAssignment: {
      title: "API Payload Normalizer",
      task: "Write a function parse_weather_response(payload) that takes a mock JSON dictionary {'city': 'Seattle', 'hourly': [{'hour': 9, 'temp_c': 11}, {'hour': 10, 'temp_c': 13}]} and returns a Pandas DataFrame with columns city, hour, and temp_c.",
      hint: "Use pd.json_normalize(payload, record_path='hourly', meta=['city'])."
    },
    relatedTopicIds: ["ml-data-formats", "ml-data-sources", "ml-lib-pandas", "ml-prep-cleaning"]
  },

  {
    id: "ml-data-anatomy",
    moduleNumber: 5,
    lessonNumber: 29,
    title: "Understanding Datasets: Features, Targets, Structured vs Unstructured",
    level: "Beginner",
    readTime: "10 min",
    summary: "Master core dataset vocabulary: rows vs columns, features (X) vs targets (y), numeric vs categorical variables, and structured vs unstructured data.",
    checklist: [
      "Separate input features (X) from the target label (y)",
      "Distinguish continuous numeric, discrete numeric, nominal categorical, and ordinal categorical columns",
      "Recognize when data is structured (tabular) vs unstructured (text, images, audio)",
      "Inspect dataset shapes, data types, and summary statistics systematically"
    ],
    whatIsIt: `
      <p>Every Machine Learning dataset has a clear anatomy. In tabular data, each <strong>row</strong> is one example (an observation or sample, like one house or one customer), and each <strong>column</strong> is a piece of information about that example.</p>
      <ul>
        <li><strong>Features (\\(X\\)):</strong> The input columns the model is allowed to look at (e.g., square footage, age, city).</li>
        <li><strong>Target / Label (\\(y\\)):</strong> The single answer column we want the model to learn to predict (e.g., house price or churned yes/no). Note: unsupervised tasks like clustering have only \\(X\\) and no \\(y\\).</li>
      </ul>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Think of flashcards for studying. The front of each card (all the clues) is a row of <strong>Features (X)</strong>. The answer written on the back of the card is the <strong>Target (y)</strong>.
      </div>
    `,
    whyNeedIt: `
      <p>Choosing the right preprocessing and algorithm depends completely on what kind of data you have:</p>
      <ul>
        <li><strong>Wrong Data Type = Broken Model:</strong> Treating ZIP code <code>90210</code> as a continuous number tells a model that <code>90210</code> is "twice as big" as <code>45105</code>!</li>
        <li><strong>Structured vs Unstructured Choice:</strong> Tabular data shines with tree ensembles (XGBoost, LightGBM, Random Forest), whereas unstructured data (images, audio, raw paragraphs) usually calls for Deep Learning or embeddings.</li>
      </ul>
    `,
    howItWorks: `
      <h3>1. Feature Types Inside Tabular (Structured) Data</h3>
      <ul>
        <li><strong>Continuous Numeric:</strong> Measurements on a smooth scale (price, height, temperature).</li>
        <li><strong>Discrete Numeric:</strong> Whole counts (number of bedrooms, clicks today).</li>
        <li><strong>Nominal Categorical:</strong> Unordered groups (color: Red/Blue/Green, city: Austin/Paris).</li>
        <li><strong>Ordinal Categorical:</strong> Ordered categories (T-shirt size: S &lt; M &lt; L &lt; XL, rating: Low &lt; Medium &lt; High).</li>
      </ul>
      <h3>2. Structured vs Unstructured vs Semi-Structured</h3>
      <p><strong>Structured</strong> data fits neatly into fixed rows and columns (SQL tables, CSVs). <strong>Unstructured</strong> data has no fixed column grid (JPEG images, WAV audio, free-form emails). <strong>Semi-structured</strong> data sits in between using flexible tags or keys (JSON, XML, HTML).</p>
    `,
    realWorldExample: `
      <p>An online marketplace listing contains all three data types at once: <strong>structured</strong> columns (price = $45, condition = "Used"), <strong>unstructured</strong> product photos and title text ("Vintage blue denim jacket"), and <strong>semi-structured</strong> JSON shipping rules. Modern ML systems extract features from all three before making a price or fraud prediction.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Data Category</th>
              <th>Example</th>
              <th>Typical Encoding / Model</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Continuous Numeric</strong></td>
              <td>Income ($72,450.50), Temp (21.4°C)</td>
              <td>Standardize / Normalize directly</td>
            </tr>
            <tr>
              <td><strong>Ordinal Categorical</strong></td>
              <td>Education (HS &lt; BS &lt; MS &lt; PhD)</td>
              <td>Ordinal integer mapping (0, 1, 2, 3)</td>
            </tr>
            <tr>
              <td><strong>Nominal Categorical</strong></td>
              <td>Country (US, UK, IN), Color</td>
              <td>One-Hot Encoding or Target Encoding</td>
            </tr>
            <tr>
              <td><strong>Unstructured Text / Image</strong></td>
              <td>Product reviews, X-ray PNGs</td>
              <td>TF-IDF, Word/LLM Embeddings, or CNNs</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Standard Dataset Matrix Notation:</strong> A supervised dataset with \\(m\\) samples and \\(n\\) features is written as a matrix \\(X\\) and vector \\(\\mathbf{y}\\):</p>
        \\[ X \\in \\mathbb{R}^{m \\times n}, \\quad \\mathbf{y} \\in \\mathbb{R}^{m} \\]
        <p>Here \\(X_{i, j}\\) means the value of feature \\(j\\) for sample \\(i\\), and \\(y_i\\) is sample \\(i\\)'s true target answer.</p>
      </div>
    `,
    pythonCode: `import pandas as pd

df = pd.DataFrame({
    "customer_id": ["C101", "C102", "C103", "C104"],   # Identifier (drop before modeling!)
    "age": [29, 44, 31, 55],                            # Numeric (continuous/discrete)
    "monthly_spend": [42.5, 118.0, 65.2, 15.0],         # Numeric (continuous)
    "plan_tier": ["Basic", "Pro", "Plus", "Basic"],     # Ordinal categorical
    "country": ["US", "CA", "UK", "US"],                # Nominal categorical
    "churned": [0, 0, 1, 1]                             # Target (y)
})

# Separate Features (X) and Target (y), dropping non-predictive IDs
X = df.drop(columns=["customer_id", "churned"])
y = df["churned"]

numeric_cols = X.select_dtypes(include="number").columns.tolist()
categorical_cols = X.select_dtypes(exclude="number").columns.tolist()

print("X shape:", X.shape, "| y shape:", y.shape)
print("Numeric features:", numeric_cols)
print("Categorical features:", categorical_cols)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "X = df.drop(columns=['customer_id', 'churned'])", desc: "Removes both the target column and raw unique IDs so the model cannot memorize IDs." },
      { code: "y = df['churned']", desc: "Extracts the target vector y that the model will learn to predict." },
      { code: "X.select_dtypes(include='number').columns.tolist()", desc: "Automatically gathers numeric feature names for scaling/imputation." },
      { code: "X.select_dtypes(exclude='number').columns.tolist()", desc: "Automatically gathers text/categorical feature names for encoding." }
    ],
    practicalExample: `
      <p><strong>Spot IDs Masquerading as Numbers:</strong> When <code>df.select_dtypes("number")</code> runs, columns like <code>user_id</code>, <code>zip_code</code>, or <code>area_code</code> will show up as numeric! Always inspect column names manually so you drop IDs and encode postal codes as categories instead of feeding them in as continuous numbers.</p>
    `,
    commonMistakes: [
      {
        mistake: "Leaving customer_id or row_id inside X when training a model.",
        fix: "Drop unique ID columns before training — IDs carry zero generalizable signal on future customers and encourage overfitting."
      },
      {
        mistake: "Treating numeric category codes (like status=1, 2, 3 for Pending/Shipped/Canceled) as continuous math numbers.",
        fix: "Check whether order and equal spacing make sense; if not, treat numeric codes as nominal categories and one-hot encode them."
      }
    ],
    whereUsed: [
      "Initial dataset profiling right after loading a new table",
      "Routing columns properly in Scikit-learn's ColumnTransformer",
      "Deciding between tabular models (LightGBM) vs Deep Learning (CNNs/Transformers)",
      "Preventing ID leakage and nonsensical numeric operations on codes"
    ],
    interviewQuestions: [
      {
        q: "What is the difference between ordinal and nominal categorical features, and why does it matter?",
        a: "Ordinal categories have a meaningful rank order (e.g., Low < Medium < High) and can be mapped to ordered integers. Nominal categories have no natural order (e.g., Red, Blue, Green); giving them integers 0, 1, 2 tricks linear models into thinking Green > Blue > Red."
      },
      {
        q: "Why do tree-based models dominate structured tabular data while neural networks dominate unstructured data?",
        a: "Tabular columns often have irregular thresholds and mixed scales where decision trees excel. Unstructured data (pixels, audio, text) has dense spatial/sequential correlations that convolutional and attention layers learn far better."
      }
    ],
    practiceQuestions: [
      {
        q: "In a table with 1,000 houses and 12 columns (including 1 price column and 1 house_id column), what should the shape of X and y be?",
        a: "X should have shape (1000, 10) after dropping both price and house_id, and y should have shape (1000,)."
      },
      {
        q: "Classify these three columns: 'temperature_c', 'shirt_size' (S/M/L), and 'eye_color'.",
        a: "temperature_c = continuous numeric; shirt_size = ordinal categorical; eye_color = nominal categorical."
      }
    ],
    miniAssignment: {
      title: "Dataset Column Classifier",
      task: "Write a small DataFrame with 5 columns: an ID column, 2 numeric columns, 1 categorical column, and 1 binary target. Separate X and y properly, print X.shape and y.shape, and auto-detect numeric vs categorical feature lists using select_dtypes().",
      hint: "Remember to drop both the ID column and the target column when creating X."
    },
    relatedTopicIds: ["ml-data-sources", "ml-prep-cleaning", "ml-prep-encoding", "ml-lib-pandas"]
  },

  // =========================================================================
  // MODULE 6: DATA PREPROCESSING (Lessons 30–37)
  // =========================================================================
  {
    id: "ml-prep-cleaning",
    moduleNumber: 6,
    lessonNumber: 30,
    title: "Data Cleaning Workflow",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Follow a repeatable, step-by-step data cleaning workflow to fix broken data types, messy strings, impossible values, and inconsistent categories before modeling.",
    checklist: [
      "Inspect schema, nulls, duplicates, and summary stats before editing anything",
      "Standardize messy text casing, extra whitespace, and inconsistent category spellings",
      "Convert string numbers (like '$1,250') and string dates into true numeric/datetime types",
      "Validate domain rules (e.g., age >= 0, end_date >= start_date) and drop useless constant columns"
    ],
    whatIsIt: `
      <p><strong>Data Cleaning</strong> is the disciplined process of turning raw, messy real-world records into reliable, consistent data that algorithms can learn from without crashing or learning nonsense.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Data cleaning is like washing, peeling, and chopping vegetables before cooking. Even a Michelin-star chef (or XGBoost!) cannot make a great dish if half the carrots still have dirt and plastic stickers on them.
      </div>
      <p>Notice the difference between <strong>cleaning</strong> (fixing structural/formatting errors that apply row-by-row, like stripping <code>"$"</code> from <code>"$42.50"</code> or fixing <code>"nyc"</code> vs <code>"New York"</code>) and <strong>statistical fitting</strong> (imputing means or scaling, which must wait until AFTER the train/test split).</p>
    `,
    whyNeedIt: `
      <p>"Garbage in, garbage out." If your column has <code>"NY"</code>, <code>"ny "</code>, and <code>"New York"</code>, an ML model treats them as three unrelated cities. If a price column is stored as text <code>"$19.99"</code>, numeric models refuse to run at all.</p>
      <ul>
        <li><strong>Higher Model Accuracy:</strong> Clean, unified categories give models denser, cleaner signal.</li>
        <li><strong>Fewer Production Crashes:</strong> Explicit type casting and sanity checks catch upstream bugs early.</li>
      </ul>
    `,
    howItWorks: `
      <h3>A Reliable 6-Step Data Cleaning Order</h3>
      <ol>
        <li><strong>Profile First:</strong> Check <code>df.shape</code>, <code>df.dtypes</code>, <code>df.isna().sum()</code>, <code>df.duplicated().sum()</code>, and <code>df.describe(include="all")</code>.</li>
        <li><strong>Standardize Column Names:</strong> Lowercase and replace spaces with underscores (<code>df.columns.str.strip().str.lower().str.replace(" ", "_")</code>).</li>
        <li><strong>Fix Data Types:</strong> Strip currency symbols/commas and use <code>pd.to_numeric(..., errors="coerce")</code> and <code>pd.to_datetime(..., errors="coerce")</code>.</li>
        <li><strong>Normalize Text Categories:</strong> Trim whitespace (<code>.str.strip()</code>), unify case (<code>.str.lower()</code>), and map synonyms (<code>{"nyc": "new york", "ny": "new york"}</code>).</li>
        <li><strong>Enforce Sanity Rules:</strong> Flag or convert impossible values (e.g., negative age <code>-5</code> or age <code>250</code>) to <code>NaN</code> so imputation handles them cleanly later.</li>
        <li><strong>Drop Zero-Signal Columns:</strong> Remove IDs, single-value constant columns, and 99%-empty junk columns.</li>
      </ol>
    `,
    realWorldExample: `
      <p>A healthcare clinic merges survey forms filled out at three offices. One office wrote ages as <code>"34 yrs"</code>, another left blanks as <code>"-"</code>, and gender entries included <code>"F"</code>, <code>"female"</code>, and <code>"Female "</code>. A 20-line Pandas cleaning function strips <code>" yrs"</code>, coerces <code>"-"</code> to <code>NaN</code>, normalizes strings, and turns a broken CSV into a clean modeling table.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Messy Symptom</th>
              <th>Pandas Fix</th>
              <th>Safe Before Split?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>" $1,200.50 "</code> stored as string</td>
              <td><code>.str.replace(r"[$,]", "", regex=True).astype(float)</code></td>
              <td>Yes (row-wise deterministic rule)</td>
            </tr>
            <tr>
              <td><code>"NYC"</code>, <code>"nyc "</code>, <code>"New York"</code></td>
              <td><code>.str.strip().str.lower().replace({"nyc": "new york"})</code></td>
              <td>Yes (fixed domain dictionary)</td>
            </tr>
            <tr>
              <td>Age = <code>-9</code> or <code>999</code></td>
              <td><code>df.loc[~df["age"].between(0, 120), "age"] = np.nan</code></td>
              <td>Yes (fixed domain range)</td>
            </tr>
            <tr>
              <td>Missing values (<code>NaN</code>)</td>
              <td>Fill with median/mode via <code>SimpleImputer</code></td>
              <td><strong>No!</strong> Fit imputer only on Train split</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import numpy as np
import pandas as pd

raw = pd.DataFrame({
    "User Name ": [" Alice ", "Bob", "Charlie", "Bob"],
    "Price": ["$1,200", "$850", "N/A", "$850"],
    "City": ["nyc", "LA ", "New York", "la"],
    "Age": [28, -5, 34, -5],
    "Constant_Col": ["v1", "v1", "v1", "v1"]
})

def clean_table(df):
    df = df.copy()
    # 1. Clean column names
    df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")
    # 2. Remove exact duplicate rows
    df = df.drop_duplicates()
    # 3. Clean currency string -> float (invalid becomes NaN)
    df["price"] = pd.to_numeric(
        df["price"].astype(str).str.replace(r"[$,]", "", regex=True),
        errors="coerce"
    )
    # 4. Normalize city labels
    city_map = {"nyc": "new york", "la": "los angeles"}
    df["city"] = df["city"].str.strip().str.lower().replace(city_map)
    # 5. Replace impossible ages with NaN (to impute AFTER train/test split)
    df.loc[~df["age"].between(0, 120), "age"] = np.nan
    # 6. Drop constant columns with only 1 unique value
    const_cols = [c for c in df.columns if df[c].nunique(dropna=False) <= 1]
    return df.drop(columns=const_cols)

cleaned = clean_table(raw)
print(cleaned)`,
    codeLang: "python",
    codeLineByLine: [
      { code: "df = df.copy()", desc: "Prevents mutating the caller's original DataFrame unintentionally." },
      { code: "df.columns.str.strip().str.lower().str.replace(' ', '_')", desc: "Converts messy column headers like 'User Name ' into clean snake_case 'user_name'." },
      { code: "pd.to_numeric(..., errors='coerce')", desc: "Parses numbers safely and turns unparseable strings like 'N/A' into NaN instead of crashing." },
      { code: "df['city'].str.strip().str.lower().replace(city_map)", desc: "Merges inconsistent spelling variants like 'nyc' and 'New York' into one clean category." },
      { code: "df.loc[~df['age'].between(0, 120), 'age'] = np.nan", desc: "Marks impossible ages as missing rather than silently training on -5." },
      { code: "[c for c in df.columns if df[c].nunique(dropna=False) <= 1]", desc: "Detects zero-variance constant columns that carry no predictive information." }
    ],
    practicalExample: `
      <p><strong>Put Cleaning in a Reusable Function:</strong> Never run cleaning commands ad-hoc in random notebook cells. Wrapping your rules inside a deterministic <code>clean_table(df)</code> function lets you run the exact same logic on new inference batches and write unit tests for edge cases.</p>
    `,
    commonMistakes: [
      {
        mistake: "Replacing missing or invalid numbers with -999 or 0 everywhere without thinking.",
        fix: "Linear models and scalers treat -999 as an extreme real number! Keep missing values as NaN and use proper imputation after splitting."
      },
      {
        mistake: "Modifying raw data files in place so you cannot trace back original values.",
        fix: "Keep raw files read-only and write cleaned outputs to a new folder/file."
      }
    ],
    whereUsed: [
      "First stage of every tabular ML pipeline (Bronze -> Silver data layer)",
      "Standardizing CRM, form-submission, and scraped datasets",
      "Preparing reusable preprocessing functions for batch and API scoring",
      "Automating data quality checks in Airflow / CI pipelines"
    ],
    interviewQuestions: [
      {
        q: "Which data cleaning steps are safe BEFORE train-test split, and which should happen AFTER?",
        a: "Deterministic row-level formatting (stripping '$', lowercasing strings, fixing known typos, enforcing physical bounds like age >= 0) is safe before splitting. Anything computed across rows—like mean/median imputation, scaling, or outlier thresholds—must happen AFTER splitting, fit strictly on the training set."
      },
      {
        q: "What does `errors='coerce'` do in `pd.to_numeric()`?",
        a: "Instead of raising a ValueError when it hits a non-numeric string like 'N/A' or 'unknown', it converts those bad entries to NaN so the rest of the column parses cleanly."
      }
    ],
    practiceQuestions: [
      {
        q: "Why should you drop columns with only 1 unique value across the entire dataset?",
        a: "A constant column has zero variance—it gives a model no information to distinguish one row from another."
      },
      {
        q: "What happens if 'New York' and 'New York ' (with a trailing space) both appear in a column?",
        a: "Pandas and OneHotEncoder treat them as two separate categories until you call .str.strip()."
      }
    ],
    miniAssignment: {
      title: "Build a Clean-Up Function",
      task: "Write a clean_orders(df) function for a DataFrame with columns ' Order ID ', 'Price' (['$10.5', 'free', '$25.0']), and 'Status' (['Paid', 'paid ', 'REFUND']). Normalize column names, parse Price to float (turning 'free' into 0.0 or NaN), and standardize Status to lowercase.",
      hint: "Replace 'free' with '0' before stripping '$' and calling pd.to_numeric()."
    },
    relatedTopicIds: ["ml-prep-missing", "ml-prep-duplicates-outliers", "ml-lib-pandas", "ml-data-formats"]
  },

  {
    id: "ml-prep-missing",
    moduleNumber: 6,
    lessonNumber: 31,
    title: "Handling Missing Values & Imputation",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Understand why missing values occur (MCAR, MAR, MNAR), when to drop vs impute, and how to use SimpleImputer, KNNImputer, and missingness indicator flags.",
    checklist: [
      "Audit missingness percentages per column and per row",
      "Know the 3 missing mechanisms: MCAR, MAR, and MNAR",
      "Choose mean, median, most_frequent, or KNN imputation appropriately",
      "Use add_indicator=True when the fact that data is missing carries predictive signal"
    ],
    whatIsIt: `
      <p>Most Scikit-learn models (like Linear Regression, Logistic Regression, and SVMs) crash with a <code>ValueError</code> if your data contains <code>NaN</code> (Not a Number). <strong>Imputation</strong> means filling in missing values with sensible estimates so your pipeline runs cleanly without throwing away valuable rows.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Imagine grading a 10-question quiz where one student skipped question #7. Throwing away their entire quiz (dropping the row) wastes 9 good answers. Guessing the class median for #7 (imputation)—and noting "student left #7 blank" (a missing indicator)—keeps all 9 valid answers!
      </div>
    `,
    whyNeedIt: `
      <p>Simply calling <code>df.dropna()</code> looks easy, but if 10 columns each have 5% missing values scattered randomly, dropping every incomplete row can wipe out 40%+ of your entire dataset — and bias your model toward only "complete" customers.</p>
      <ul>
        <li><strong>Preserves Training Data:</strong> Keeps useful signals from all non-missing columns in that row.</li>
        <li><strong>Captures Hidden Signal:</strong> Often, <em>missingness itself is informative</em> (e.g., someone who leaves "income" blank on a loan form may behave differently from someone who fills it in).</li>
      </ul>
    `,
    howItWorks: `
      <h3>Three Types of Missingness</h3>
      <ul>
        <li><strong>MCAR (Missing Completely at Random):</strong> A sensor dropped a packet randomly. Safe to impute or drop if tiny.</li>
        <li><strong>MAR (Missing at Random):</strong> Missingness depends on another observed column (e.g., younger users skip a retirement-savings field). Group/KNN imputation works well.</li>
        <li><strong>MNAR (Missing Not at Random):</strong> Missingness depends on the hidden value itself (e.g., very high earners refuse to report income). <strong>Add a binary missingness flag</strong> (<code>add_indicator=True</code>)!</li>
      </ul>
      <h3>Choosing an Imputer</h3>
      <ul>
        <li><strong>Mean:</strong> Good for symmetric numeric data without outliers.</li>
        <li><strong>Median:</strong> Better default for skewed numeric data (income, house price) because outliers do not pull it.</li>
        <li><strong>Most Frequent / Constant ("Missing"):</strong> Standard choice for categorical text columns.</li>
        <li><strong>KNNImputer / IterativeImputer:</strong> Uses other correlated features to predict the missing cell accurately (slower, great for small/medium datasets).</li>
      </ul>
    `,
    realWorldExample: `
      <p>In a hospital ICU mortality model, blood-test features are often missing when a patient looks healthy enough that doctors skipped ordering the lab. Dropping those rows would leave only sick patients! Instead, the team uses median imputation PLUS <code>add_indicator=True</code> in <code>SimpleImputer</code>, allowing the model to learn that "test not ordered" actually predicts lower risk.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Strategy</th>
              <th>Best For</th>
              <th>Watch Out For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Drop Column / Row</strong></td>
              <td>Column &gt;70% empty with no signal, or target <code>y</code> is missing</td>
              <td>Never drop rows blindly at inference time!</td>
            </tr>
            <tr>
              <td><strong>Mean / Median</strong></td>
              <td>Numeric columns (prefer median when skewed)</td>
              <td>Reduces variance; fit ONLY on train set</td>
            </tr>
            <tr>
              <td><strong>Mode / Constant ("Missing")</strong></td>
              <td>Categorical columns</td>
              <td>Using constant <code>"Missing"</code> preserves MNAR signal</td>
            </tr>
            <tr>
              <td><strong>KNNImputer + Indicator</strong></td>
              <td>Correlated numeric features &amp; informative missingness</td>
              <td>Requires scaling numeric features first for KNN</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Binary Missingness Indicator Feature:</strong> For any feature \\(x_j\\) with missing cells, adding an indicator creates a companion column \\(m_j\\):</p>
        \\[ m_{i, j} = \\begin{cases} 1 &amp; \\text{if } x_{i, j} \\text{ is missing} \\\\ 0 &amp; \\text{otherwise} \\end{cases} \\]
        <p>This ensures imputation never erases the fact that a measurement was absent.</p>
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer, KNNImputer
from sklearn.model_selection import train_test_split

df = pd.DataFrame({
    "age": [25, 32, np.nan, 47, 52, np.nan, 39, 28],
    "income": [42000, 58000, 61000, np.nan, 110000, 49000, 76000, 45000],
    "target": [0, 0, 1, 1, 1, 0, 1, 0]
})

X_train, X_test, y_train, y_test = train_test_split(
    df[["age", "income"]], df["target"], test_size=0.25, random_state=42
)

# 1. Median imputation + missingness indicator flags
imp = SimpleImputer(strategy="median", add_indicator=True)
X_train_imp = imp.fit_transform(X_train)
X_test_imp = imp.transform(X_test)  # Uses train medians only!

print("Train imputed shape (2 cols + 2 indicator cols):", X_train_imp.shape)
print("Learned medians:", imp.statistics_)

# 2. Alternative: KNNImputer borrows values from similar rows
knn_imp = KNNImputer(n_neighbors=2)
X_train_knn = knn_imp.fit_transform(X_train)
print("KNN imputed sample:\\n", np.round(X_train_knn[:3], 1))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "train_test_split(...)", desc: "Splits data first so medians are learned strictly from training rows." },
      { code: "SimpleImputer(strategy='median', add_indicator=True)", desc: "Fills NaNs with column medians AND appends 0/1 indicator columns for missingness." },
      { code: "imp.fit_transform(X_train)", desc: "Learns the training medians and fills X_train." },
      { code: "imp.transform(X_test)", desc: "Applies the training medians to X_test without peeking at test statistics." },
      { code: "KNNImputer(n_neighbors=2)", desc: "Estimates each missing value from the 2 nearest complete-enough training rows." }
    ],
    practicalExample: `
      <p><strong>What If the Target <code>y</code> Is Missing?</strong> Never impute missing target labels <code>y</code> for supervised evaluation — if you do not know the true answer, drop rows where <code>y</code> is <code>NaN</code> before splitting.</p>
    `,
    commonMistakes: [
      {
        mistake: "Calling df.fillna(df.median()) on the entire dataset before train_test_split.",
        fix: "Always fit SimpleImputer inside a Pipeline or after train_test_split to prevent data leakage."
      },
      {
        mistake: "Using KNNImputer without scaling features first (a column in $100,000s will dominate distance over age 0–100).",
        fix: "Scale numeric columns before KNNImputer when feature units differ wildly."
      }
    ],
    whereUsed: [
      "Healthcare, survey, and financial datasets with incomplete customer forms",
      "Sensor and IoT time series with dropped readings",
      "Tabular ML pipelines built with Scikit-learn ColumnTransformer",
      "High-stakes credit scoring where leaving fields blank is itself a signal"
    ],
    interviewQuestions: [
      {
        q: "When should you prefer median imputation over mean imputation?",
        a: "Prefer median whenever a numeric feature is skewed or has outliers (like salary or house prices), because extreme outliers pull the mean far away from a typical value while the median stays robust."
      },
      {
        q: "Why does `add_indicator=True` often improve model performance?",
        a: "When data is Missing Not at Random (MNAR), the absence of a value carries predictive meaning. Without an indicator column, imputation hides which values were originally missing."
      }
    ],
    practiceQuestions: [
      {
        q: "Can a standard Scikit-learn DecisionTreeClassifier or XGBoost behave differently with missing values?",
        a: "XGBoost and LightGBM natively learn the optimal split direction for NaNs without imputation, whereas Scikit-learn's LinearRegression, LogisticRegression, and KNN require imputation first."
      },
      {
        q: "If a training DataFrame has 3 columns and 2 of them have missing values during fit, how many columns does `SimpleImputer(add_indicator=True)` output?",
        a: "5 columns (the 3 original imputed columns + 2 binary missingness indicator columns)."
      }
    ],
    miniAssignment: {
      title: "Compare Mean vs Median Imputation",
      task: "Create a 1D list of salaries [45000, 50000, 52000, 48000, 5000000, np.nan]. Use SimpleImputer with strategy='mean' and strategy='median' and print the imputed value for the NaN in each case. Observe how much the $5M outlier distorts the mean!",
      hint: "Reshape the 1D array with .reshape(-1, 1) before passing it to SimpleImputer."
    },
    relatedTopicIds: ["ml-prep-cleaning", "ml-prep-leakage", "ml-lib-sklearn", "ml-prep-duplicates-outliers"]
  },

  {
    id: "ml-prep-duplicates-outliers",
    moduleNumber: 6,
    lessonNumber: 32,
    title: "Duplicate Removal & Outlier Detection",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Find and remove duplicate records safely, and detect extreme outliers using Z-score, IQR, and Isolation Forest—knowing when to cap vs keep them.",
    checklist: [
      "Detect exact and key-based duplicate rows with df.duplicated() and drop_duplicates()",
      "Detect univariate outliers using the IQR (1.5 × IQR) rule and Z-scores",
      "Spot multivariate outliers using Scikit-learn's IsolationForest",
      "Decide whether an outlier is a measurement error (fix/clip) or a real rare event (keep)"
    ],
    whatIsIt: `
      <p><strong>Duplicate rows</strong> happen when logging pipelines retry, tables join imperfectly, or users submit forms twice. <strong>Outliers</strong> are data points that sit unusually far away from the rest of the distribution — like a $999,999 order in a coffee shop dataset.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Duplicates are like accidentally printing the same exam paper twice and counting it twice in the class average. Outliers are like one 7-foot-6 basketball player in a middle-school height survey — either someone made a typo (76 inches typed as 760), or it is a genuine rare giant!
      </div>
    `,
    whyNeedIt: `
      <ul>
        <li><strong>Why Duplicates Hurt:</strong> If the exact same row appears in BOTH your train split and your test split, your model memorizes it and reports fake high accuracy!</li>
        <li><strong>Why Outliers Hurt:</strong> Linear Regression, K-Means, and StandardScaler use means and squared errors, so a single extreme outlier can tilt an entire regression line or squash all normal points together.</li>
      </ul>
    `,
    howItWorks: `
      <h3>1. Removing Duplicates</h3>
      <p>Check <code>df.duplicated().sum()</code> for exact duplicates, and <code>df.duplicated(subset=["user_id", "timestamp"])</code> for business-key duplicates. Remove them BEFORE splitting into train and test!</p>
      <h3>2. Detecting Outliers</h3>
      <ul>
        <li><strong>IQR Method (Best for skewed data):</strong> Compute \\(Q_1\\) (25th percentile), \\(Q_3\\) (75th percentile), and \\(\\text{IQR} = Q_3 - Q_1\\). Points outside \\([Q_1 - 1.5 \\cdot \\text{IQR},\\; Q_3 + 1.5 \\cdot \\text{IQR}]\\) are flagged.</li>
        <li><strong>Z-Score (Best for bell-shaped data):</strong> Points with \\(|z| > 3\\) (more than 3 standard deviations from the mean) are flagged.</li>
        <li><strong>Isolation Forest:</strong> A tree-based model that spots unusual <em>combinations</em> across multiple columns (e.g., age = 19 AND income = $900,000).</li>
      </ul>
      <h3>3. Keep, Cap (Winsorize), or Drop?</h3>
      <p>Never delete outliers blindly! If you are building a fraud detector, outliers <em>are</em> the fraud you want to catch. If an outlier is caused by an extreme valid spike (like one billionaire customer), <strong>clip/winsorize</strong> at the 1st/99th percentile (learned on train!) or apply a <code>log1p</code> transform.</p>
    `,
    realWorldExample: `
      <p>A ride-share pricing dataset contains 50,000 normal trips ($8–$65) and 12 bugged GPS trips showing 9,000 miles for $12. Fitting Linear Regression directly gives huge prediction errors. Using IQR bounds learned from the training fold, the team filters out the impossible GPS glitches while keeping valid airport rides ($95–$140), cutting RMSE by 38%.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>Formula / Logic</th>
              <th>Best Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>IQR Fence</strong></td>
              <td><code>[Q1 - 1.5*IQR, Q3 + 1.5*IQR]</code></td>
              <td>Skewed single columns (prices, durations)</td>
            </tr>
            <tr>
              <td><strong>Z-Score</strong></td>
              <td><code>|x - mean| / std &gt; 3</code></td>
              <td>Roughly normal (bell-curve) features</td>
            </tr>
            <tr>
              <td><strong>Winsorization (Clipping)</strong></td>
              <td><code>np.clip(x, p01, p99)</code></td>
              <td>Taming extremes without deleting rows</td>
            </tr>
            <tr>
              <td><strong>IsolationForest</strong></td>
              <td>Random trees isolate rare combos fast</td>
              <td>Multivariate anomaly detection</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Interquartile Range (IQR) Outlier Fences:</strong></p>
        \\[ \\text{IQR} = Q_3 - Q_1, \\quad \\text{Lower} = Q_1 - 1.5 \\cdot \\text{IQR}, \\quad \\text{Upper} = Q_3 + 1.5 \\cdot \\text{IQR} \\]
        <p><strong>Z-Score:</strong></p>
        \\[ z_i = \\frac{x_i - \\mu}{\\sigma} \\]
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest

df = pd.DataFrame({
    "order_id": [1, 2, 3, 3, 4, 5, 6, 7],
    "amount": [22.0, 25.0, 29.0, 29.0, 31.0, 27.0, 24.0, 950.0],
    "items":  [1,    2,    2,    2,    3,    2,    1,    2]
})

# 1. Drop duplicate rows BEFORE splitting
df = df.drop_duplicates(subset=["order_id"]).reset_index(drop=True)
print("Rows after dedup:", len(df))

# 2. IQR outlier check (in real projects, compute bounds on X_train only!)
q1 = df["amount"].quantile(0.25)
q3 = df["amount"].quantile(0.75)
iqr = q3 - q1
upper_fence = q3 + 1.5 * iqr
print("Upper IQR fence:", upper_fence)
print("IQR outliers:\\n", df[df["amount"] > upper_fence])

# 3. Capping (Winsorizing) outliers instead of deleting rows
df["amount_capped"] = df["amount"].clip(upper=upper_fence)

# 4. Multivariate outlier detection with IsolationForest (-1 = anomaly, 1 = normal)
iso = IsolationForest(contamination=0.15, random_state=42)
df["iso_flag"] = iso.fit_predict(df[["amount", "items"]])
print(df[["order_id", "amount", "amount_capped", "iso_flag"]])`,
    codeLang: "python",
    codeLineByLine: [
      { code: "df.drop_duplicates(subset=['order_id'])", desc: "Removes duplicate order records before train/test splitting so identical rows do not leak across splits." },
      { code: "q1, q3 = df['amount'].quantile(0.25), df['amount'].quantile(0.75)", desc: "Finds the 25th and 75th percentiles, which are unaffected by the $950 outlier." },
      { code: "upper_fence = q3 + 1.5 * iqr", desc: "Computes Tukey's standard upper boundary for flagging extreme high values." },
      { code: "df['amount'].clip(upper=upper_fence)", desc: "Caps extreme values at the upper fence so linear models are not skewed while keeping the row." },
      { code: "IsolationForest(contamination=0.15).fit_predict(...)", desc: "Labels anomalous rows as -1 and normal rows as 1 using multivariate feature combinations." }
    ],
    practicalExample: `
      <p><strong>Use RobustScaler When Outliers Are Real:</strong> If your dataset legitimately contains extreme values you want to keep (e.g., whale spenders in gaming), swap <code>StandardScaler</code> for <code>RobustScaler</code>, which scales using median and IQR instead of mean and standard deviation.</p>
    `,
    commonMistakes: [
      {
        mistake: "Using Z-score (> 3) on heavily skewed data—the outlier itself inflates the mean and std, masking the outlier!",
        fix: "Use the IQR rule or median/MAD (Median Absolute Deviation) for skewed distributions."
      },
      {
        mistake: "Dropping rows with outliers from the TEST set so your test metrics look prettier.",
        fix: "Never cherry-pick or drop hard test examples! You can clip inputs using train-learned bounds, but the test set must reflect messy real-world inputs."
      }
    ],
    whereUsed: [
      "Preventing train/test duplicate leakage in web-scraped and log datasets",
      "Stabilizing Linear Regression, Ridge, K-Means, and Neural Networks",
      "Fraud, credit-card, and server intrusion anomaly detection",
      "Cleaning sensor spikes in IoT and manufacturing pipelines"
    ],
    interviewQuestions: [
      {
        q: "Why must duplicate removal happen BEFORE train_test_split?",
        a: "If duplicate rows remain in the dataset before splitting, one copy can land in train and its exact twin in test—causing silent data leakage and overly optimistic test scores."
      },
      {
        q: "Why is the IQR rule preferred over Z-score for detecting outliers in skewed data like income?",
        a: "Mean and standard deviation are both sensitive to extreme values, so a few massive values distort Z-scores. Quartiles (Q1, median, Q3) and IQR are rank-based and remain stable even with extreme outliers."
      }
    ],
    practiceQuestions: [
      {
        q: "Which Pandas method keeps the most recent record when two rows share the same 'user_id'?",
        a: "Sort by timestamp ascending first, then call df.drop_duplicates(subset=['user_id'], keep='last')."
      },
      {
        q: "What output label does Scikit-learn's IsolationForest assign to an outlier vs an inlier?",
        a: "-1 for an outlier (anomaly), and +1 for a normal inlier."
      }
    ],
    miniAssignment: {
      title: "IQR Winsorizer",
      task: "Write a function cap_outliers_iqr(series) that computes Q1, Q3, and IQR, calculates lower and upper 1.5*IQR bounds, and returns the series clipped to those bounds. Test it on [10, 12, 11, 13, 12, 14, 1000].",
      hint: "Use series.quantile(0.25), series.quantile(0.75), and series.clip(lower=low, upper=high)."
    },
    relatedTopicIds: ["ml-prep-cleaning", "ml-prep-scaling", "ml-prep-leakage", "ml-lib-seaborn"]
  },

  {
    id: "ml-prep-encoding",
    moduleNumber: 6,
    lessonNumber: 33,
    title: "Encoding Categorical Data (Label, Ordinal, One-Hot, Target)",
    level: "Intermediate",
    readTime: "12 min",
    summary: "Convert text categories into numbers properly using OrdinalEncoder, OneHotEncoder, LabelEncoder, and TargetEncoder without creating fake order or leakage.",
    checklist: [
      "Use LabelEncoder ONLY for the target y (never for input features X)",
      "Use OrdinalEncoder with an explicit category order for ranked categories",
      "Use OneHotEncoder for unordered (nominal) categories with few unique values",
      "Use TargetEncoder (inside CV/Pipeline) for high-cardinality categories like city or ZIP"
    ],
    whatIsIt: `
      <p>Machine Learning equations multiply numbers, not words like <code>"Paris"</code> or <code>"Gold"</code>. <strong>Categorical Encoding</strong> converts text or discrete category columns into numeric representations while preserving the true meaning of those categories.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Imagine translating colors (Red, Blue, Green) for a computer. If you label them 1, 2, 3, the computer thinks "Red + Blue = Green" (1 + 2 = 3)! With <strong>One-Hot Encoding</strong>, each color gets its own light switch (<code>is_Red</code>, <code>is_Blue</code>, <code>is_Green</code>) so no fake math order exists.
      </div>
    `,
    whyNeedIt: `
      <p>Picking the wrong encoder silently damages accuracy or balloons memory:</p>
      <ul>
        <li><strong>Fake Order Bug:</strong> Ordinal-encoding unordered cities (0, 1, 2) misleads Linear Regression and Neural Nets.</li>
        <li><strong>Explosion Bug:</strong> One-hot encoding a 10,000-city column adds 10,000 sparse columns, slowing trees down and overfitting.</li>
        <li><strong>Leakage Bug:</strong> Target encoding without cross-fitting leaks target answers straight into training rows.</li>
      </ul>
    `,
    howItWorks: `
      <h3>The 4 Encoders &amp; When to Use Each</h3>
      <ul>
        <li><strong>LabelEncoder (Target <code>y</code> only):</strong> Converts target classes <code>["cat", "dog", "bird"]</code> into <code>0, 1, 2</code>.</li>
        <li><strong>OrdinalEncoder (Ordered Features):</strong> Pass explicit rank order <code>categories=[["Low", "Med", "High"]]</code> so Low=0, Med=1, High=2.</li>
        <li><strong>OneHotEncoder (Nominal, Low Cardinality &le; ~15–20):</strong> Creates one 0/1 binary column per category. For linear/logistic models without regularization, you can pass <code>drop="first"</code> to avoid perfect multicollinearity (the dummy variable trap); always set <code>handle_unknown="ignore"</code> when keeping all columns in production.</li>
        <li><strong>TargetEncoder (High Cardinality, e.g., 500 ZIP codes):</strong> Replaces each category with a smoothed average of the target <code>y</code> for that category. Scikit-learn's <code>TargetEncoder</code> uses internal cross-fitting automatically to prevent leakage!</li>
      </ul>
    `,
    realWorldExample: `
      <p>An ad-click model has <code>device_type</code> (3 values: Mobile, Desktop, Tablet), <code>membership</code> (Free &lt; Plus &lt; Pro), and <code>merchant_id</code> (4,000 merchants). The team applies <code>OneHotEncoder</code> to <code>device_type</code>, <code>OrdinalEncoder</code> with explicit order to <code>membership</code>, and <code>TargetEncoder</code> to <code>merchant_id</code> inside one <code>ColumnTransformer</code>.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Encoder</th>
              <th>Best For</th>
              <th>Key Rule / Pitfall</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>LabelEncoder</code></td>
              <td>Target label <code>y</code> only</td>
              <td>Never use on <code>X</code> features (1D only, random alphabetical order)</td>
            </tr>
            <tr>
              <td><code>OrdinalEncoder</code></td>
              <td>Ordered features (S &lt; M &lt; L)</td>
              <td>Specify <code>categories=[...]</code> explicitly, don't rely on A–Z</td>
            </tr>
            <tr>
              <td><code>OneHotEncoder</code></td>
              <td>Unordered, low cardinality (&lt;20)</td>
              <td>Set <code>handle_unknown="ignore"</code> for unseen test categories</td>
            </tr>
            <tr>
              <td><code>TargetEncoder</code></td>
              <td>High cardinality (ZIPs, IDs)</td>
              <td>Must fit with cross-fitting &amp; smoothing to prevent overfitting</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Smoothed Target Encoding:</strong> To stop rare categories (e.g., a city seen only once) from memorizing \\(y\\), Target Encoding blends the category mean \\(\\bar{y}_c\\) with the global training mean \\(\\bar{y}\\):</p>
        \\[ \\text{enc}(c) = \\frac{n_c \\cdot \\bar{y}_c + m \\cdot \\bar{y}}{n_c + m} \\]
        <p>When category count \\(n_c\\) is tiny, \\(\\text{enc}(c)\\) shrinks safely toward the overall average \\(\\bar{y}\\); when \\(n_c\\) is large, it trusts \\(\\bar{y}_c\\).</p>
      </div>
    `,
    pythonCode: `import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder, TargetEncoder

X_train = pd.DataFrame({
    "color": ["Red", "Blue", "Green", "Red", "Blue", "Green"],
    "tier": ["Basic", "Pro", "Plus", "Basic", "Plus", "Pro"],
    "zip_code": ["10001", "94107", "10001", "60601", "94107", "78701"]
})
y_train = [0, 1, 1, 0, 1, 0]

X_test = pd.DataFrame({
    "color": ["Yellow", "Blue"],  # 'Yellow' is unseen during training!
    "tier": ["Pro", "Basic"],
    "zip_code": ["10001", "99999"]
})

prep = ColumnTransformer([
    ("ohe", OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["color"]),
    ("ord", OrdinalEncoder(categories=[["Basic", "Plus", "Pro"]]), ["tier"]),
    ("tgt", TargetEncoder(cv=2, smooth="auto", random_state=42), ["zip_code"])
])

X_train_enc = prep.fit_transform(X_train, y_train)
X_test_enc = prep.transform(X_test)

print("Encoded feature names:", prep.get_feature_names_out())
print("Test encoded rows:\\n", X_test_enc.round(3))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "OneHotEncoder(handle_unknown='ignore', sparse_output=False)", desc: "Outputs binary columns and maps unseen 'Yellow' to all-zeros instead of crashing." },
      { code: "OrdinalEncoder(categories=[['Basic', 'Plus', 'Pro']])", desc: "Maps Basic=0, Plus=1, Pro=2 in true rank order instead of alphabetical order." },
      { code: "TargetEncoder(cv=2, smooth='auto', random_state=42)", desc: "Encodes high-cardinality zip_code using cross-fitted smoothed target averages." },
      { code: "prep.fit_transform(X_train, y_train)", desc: "Passes y_train as well because TargetEncoder needs target values during training." },
      { code: "prep.transform(X_test)", desc: "Transforms X_test without y_test—unseen '99999' receives the global target mean." }
    ],
    practicalExample: `
      <p><strong>Grouping Rare Categories First:</strong> If a column like <code>browser</code> has 5 major browsers and 200 tiny bots appearing 1–2 times each, use <code>OneHotEncoder(min_frequency=10, handle_unknown="ignore")</code> (or <code>max_categories=10</code>). Scikit-learn automatically lumps all rare values into one clean <code>infrequent_sklearn</code> column!</p>
    `,
    commonMistakes: [
      {
        mistake: "Using LabelEncoder on input features X, or using pd.get_dummies() separately on train and test.",
        fix: "Use OneHotEncoder inside a Pipeline instead of pd.get_dummies(), because get_dummies produces mismatched columns if test lacks a category!"
      },
      {
        mistake: "Forgetting to specify explicit categories order in OrdinalEncoder (alphabetical order puts 'High' < 'Low' < 'Medium'!).",
        fix: "Always pass categories=[['Low', 'Medium', 'High']]."
      }
    ],
    whereUsed: [
      "Preparing mixed tabular datasets for Scikit-learn, XGBoost, and Neural Nets",
      "Handling high-cardinality IDs like merchant, city, or product category",
      "Building resilient production pipelines that survive unseen categories",
      "Preventing dummy-variable multicollinearity in linear and logistic regression"
    ],
    interviewQuestions: [
      {
        q: "Why is Scikit-learn's OneHotEncoder better than `pd.get_dummies()` in an ML pipeline?",
        a: "`pd.get_dummies()` only knows about categories present in the DataFrame passed to it. If X_test is missing a category or has a brand-new category, `get_dummies` produces different columns, breaking the model. `OneHotEncoder` remembers exact training columns and handles unknowns cleanly."
      },
      {
        q: "What is the dummy variable trap and when do you drop one one-hot column?",
        a: "If a category has 3 values and you create 3 binary columns, any column is 1 minus the sum of the other two (perfect multicollinearity). Unregularized linear regression can become unstable, so `drop='first'` removes one redundant column. Regularized models and trees do not require dropping."
      }
    ],
    practiceQuestions: [
      {
        q: "If 'Education' has values ['High School', 'Bachelor', 'Master', 'PhD'], which encoder is most appropriate?",
        a: "OrdinalEncoder with explicit rank order categories=[['High School', 'Bachelor', 'Master', 'PhD']]."
      },
      {
        q: "How does `OneHotEncoder(handle_unknown='ignore')` encode a brand-new category seen in X_test?",
        a: "It assigns 0 to every one-hot column for that feature instead of raising an error."
      }
    ],
    miniAssignment: {
      title: "Fix Alphabetical Ordinal Bug",
      task: "Create a DataFrame with column 'priority' = ['Low', 'High', 'Medium', 'Low'] and 'dept' = ['HR', 'Eng', 'Sales', 'Eng']. Use ColumnTransformer with OrdinalEncoder (explicit order Low < Medium < High) and OneHotEncoder(handle_unknown='ignore') on dept, then inspect get_feature_names_out().",
      hint: "Notice without explicit categories=['Low', 'Medium', 'High'], High would get 0 and Medium would get 2!"
    },
    relatedTopicIds: ["ml-data-anatomy", "ml-lib-sklearn", "ml-prep-leakage", "ml-prep-scaling"]
  },

  {
    id: "ml-prep-scaling",
    moduleNumber: 6,
    lessonNumber: 34,
    title: "Feature Scaling: Normalization & Standardization",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Learn why distance- and gradient-based models need scaled features, how StandardScaler, MinMaxScaler, and RobustScaler differ, and which models do not need scaling.",
    checklist: [
      "Understand Standardization (Z-score, StandardScaler) vs Normalization (0–1, MinMaxScaler)",
      "Use RobustScaler when numeric features contain heavy outliers",
      "Know which algorithms require scaling (KNN, SVM, Logistic/Linear + Ridge/Lasso, Neural Nets, K-Means, PCA)",
      "Know which algorithms are scale-invariant (Decision Trees, Random Forest, XGBoost)"
    ],
    whatIsIt: `
      <p><strong>Feature Scaling</strong> brings numeric columns that live on wildly different ranges (e.g., <code>age</code> from 18 to 80 vs <code>income</code> from 20,000 to 250,000) onto a comparable scale.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Suppose you compare two job candidates on "years of experience (1–10)" and "lines of code written (1,000–100,000)." Without scaling, a distance algorithm thinks 100 extra lines of code matters 10× more than 10 extra years of experience, simply because the raw number is bigger!
      </div>
    `,
    whyNeedIt: `
      <ul>
        <li><strong>Distance Models (KNN, SVM, K-Means):</strong> Euclidean distance is completely dominated by whichever column has the largest raw numbers.</li>
        <li><strong>Gradient Descent &amp; Neural Nets:</strong> Unscaled features create elongated, narrow loss valleys that make gradient descent zigzag slowly or fail to converge.</li>
        <li><strong>Regularized Linear Models (Ridge, Lasso):</strong> Regularization penalizes large weights equally — if one feature is in millimeters and another in kilometers, the penalty treats them unfairly unless scaled.</li>
      </ul>
    `,
    howItWorks: `
      <h3>The Three Most Common Scalers</h3>
      <ul>
        <li><strong>StandardScaler (Standardization):</strong> Centers each feature to mean 0 and standard deviation 1. Does NOT bound values strictly to [0, 1]. Great default for Linear/Logistic Regression, SVM, PCA, and Neural Networks.</li>
        <li><strong>MinMaxScaler (Normalization):</strong> Squashes values strictly into <code>[0, 1]</code> (or <code>[-1, 1]</code>). Popular for image pixels (0–255 &rarr; 0–1) and bounded inputs, but sensitive to outliers.</li>
        <li><strong>RobustScaler:</strong> Subtracts the median and divides by the IQR (Q3 &minus; Q1). Almost immune to extreme outliers!</li>
      </ul>
      <p><strong>Crucial Rule:</strong> Fit scalers strictly on <code>X_train</code> and only call <code>.transform()</code> on validation/test. And remember: <strong>Decision Trees, Random Forests, XGBoost, and LightGBM do NOT need feature scaling</strong> because single-feature threshold splits (<code>income &gt; 65000</code>) behave identically at any scale.</p>
    `,
    realWorldExample: `
      <p>Training a K-Nearest Neighbors house-price estimator using raw <code>bedrooms</code> (1–5) and <code>sqft</code> (600–5,000) gives poor predictions because KNN ignores bedrooms completely. Adding <code>StandardScaler()</code> inside a <code>Pipeline</code> puts both features in standard-deviation units, instantly improving validation R² from 0.61 to 0.79.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Scaler</th>
              <th>Output Range / Center</th>
              <th>Outlier Sensitivity</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>StandardScaler</code></td>
              <td>Mean = 0, Std = 1 (unbounded)</td>
              <td>Moderate</td>
              <td>Linear/Logistic, SVM, Neural Nets, PCA</td>
            </tr>
            <tr>
              <td><code>MinMaxScaler</code></td>
              <td>Bounded <code>[0, 1]</code></td>
              <td>High (1 outlier squashes all data)</td>
              <td>Image pixels, bounded features, KNN</td>
            </tr>
            <tr>
              <td><code>RobustScaler</code></td>
              <td>Median = 0, IQR = 1</td>
              <td>Low (robust!)</td>
              <td>Financial/skewed features with spikes</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>Standardization (Z-Score):</strong></p>
        \\[ x_{\\text{std}} = \\frac{x - \\mu}{\\sigma} \\]
        <p><strong>Min-Max Normalization:</strong></p>
        \\[ x_{\\text{norm}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}} \\]
        <p><strong>Robust Scaling:</strong></p>
        \\[ x_{\\text{robust}} = \\frac{x - \\text{median}(x)}{Q_3 - Q_1} \\]
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler

X = pd.DataFrame({
    "age":    [22, 25, 31, 35, 42, 48, 55, 60],
    "salary": [32000, 41000, 55000, 62000, 78000, 95000, 115000, 900000]  # 900k outlier!
})
y = [0, 0, 0, 1, 1, 1, 1, 1]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

for name, scaler in [
    ("StandardScaler", StandardScaler()),
    ("MinMaxScaler",   MinMaxScaler()),
    ("RobustScaler",   RobustScaler())
]:
    X_tr_scaled = scaler.fit_transform(X_train)
    X_te_scaled = scaler.transform(X_test)
    print(f"=== {name} (first 3 train rows) ===")
    print(np.round(X_tr_scaled[:3], 2))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "train_test_split(X, y, test_size=0.25, random_state=42)", desc: "Splits data before computing any means, mins, maxes, or IQRs." },
      { code: "scaler.fit_transform(X_train)", desc: "Learns scaling parameters from X_train only and transforms X_train." },
      { code: "scaler.transform(X_test)", desc: "Applies X_train's frozen mean/std (or min/max) to X_test without peeking at X_test." },
      { code: "RobustScaler()", desc: "Uses median and IQR so the $900,000 outlier does not crush normal salaries together." }
    ],
    practicalExample: `
      <p><strong>Never Scale One-Hot Columns Unnecessarily, Never Scale Target <code>y</code> Unless Needed:</strong> Usually you only scale numeric input features inside <code>ColumnTransformer</code>. Keep binary 0/1 flags as 0/1, and for classification never scale <code>y</code>!</p>
    `,
    commonMistakes: [
      {
        mistake: "Calling scaler.fit_transform(X) before train_test_split.",
        fix: "Always fit on X_train only (or put the scaler inside a Scikit-learn Pipeline)."
      },
      {
        mistake: "Calling scaler.fit_transform(X_test) on test data, shifting test to a completely different coordinate system than training!",
        fix: "ALWAYS call scaler.transform(X_test) — using the training mean and std."
      }
    ],
    whereUsed: [
      "K-Nearest Neighbors, SVMs, K-Means Clustering, and PCA",
      "Linear/Logistic Regression with L1 (Lasso) or L2 (Ridge) penalties",
      "Deep Learning / Neural Networks (batch normalization & input normalization)",
      "Comparing feature weights fairly in linear models"
    ],
    interviewQuestions: [
      {
        q: "Which ML algorithms do NOT require feature scaling, and why?",
        a: "Tree-based algorithms (Decision Trees, Random Forest, XGBoost, LightGBM, CatBoost) do not need scaling because they split data using monotonic single-feature thresholds (e.g., x > 50). Scaling multiplies/shifts all numbers identically without changing their rank order."
      },
      {
        q: "When should you choose MinMaxScaler vs StandardScaler vs RobustScaler?",
        a: "Use StandardScaler as the general default (especially for linear models, PCA, SVM). Use MinMaxScaler when you strictly need bounded [0, 1] values (like pixel intensities) and have no wild outliers. Use RobustScaler when strong outliers would distort mean/std or min/max."
      }
    ],
    practiceQuestions: [
      {
        q: "If X_train has min=10 and max=50, what does MinMaxScaler().transform([[70]]) output?",
        a: "(70 - 10) / (50 - 10) = 60 / 40 = 1.5! Test values outside the training range can exceed [0, 1]."
      },
      {
        q: "Why does Ridge regression require feature scaling before training?",
        a: "Ridge penalizes the sum of squared coefficients. Without scaling, a feature measured in small units (e.g., dollars vs millions of dollars) needs a larger coefficient and gets unfairly over-penalized."
      }
    ],
    miniAssignment: {
      title: "Prove KNN Needs Scaling",
      task: "Load sklearn.datasets.load_wine(). Train KNeighborsClassifier() directly on raw X_train/X_test, then train a Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier())]). Print both test accuracies and compare!",
      hint: "Use train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)."
    },
    relatedTopicIds: ["ml-lib-sklearn", "ml-prep-duplicates-outliers", "ml-prep-leakage", "ml-lib-numpy"]
  },

  {
    id: "ml-prep-splitting",
    moduleNumber: 6,
    lessonNumber: 35,
    title: "Train, Validation & Test Splitting (Random, Stratified, Time-based)",
    level: "Intermediate",
    readTime: "11 min",
    summary: "Split datasets properly into train, validation, and test sets using random, stratified, group-aware, and time-based strategies.",
    checklist: [
      "Understand the distinct roles of Train, Validation (or CV), and untouched Test sets",
      "Use stratify=y for imbalanced classification tasks",
      "Never shuffle time-series data—use chronological (time-based) splits instead",
      "Use GroupKFold / GroupShuffleSplit when multiple rows belong to the same user or patient"
    ],
    whatIsIt: `
      <p>To know whether a model actually learned general patterns instead of memorizing answers, we hold back unseen data during training. Typically we divide data into three roles:</p>
      <ul>
        <li><strong>Training Set (~60–80%):</strong> The examples the model learns patterns and weights from.</li>
        <li><strong>Validation Set / Cross-Validation (~10–20%):</strong> Used repeatedly to compare models and tune hyperparameters (like tree depth or learning rate).</li>
        <li><strong>Test Set (~10–20%):</strong> Locked in a vault and touched <strong>only once</strong> at the very end to report honest real-world performance.</li>
      </ul>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Train = homework problems you study from; Validation = practice mock exams you use to adjust your study strategy; Test = the final exam you see only once on graduation day. If you peek at the final exam while studying, your grade means nothing!
      </div>
    `,
    whyNeedIt: `
      <p>A careless random split can still ruin a project:</p>
      <ul>
        <li><strong>Imbalanced Classes:</strong> In a 1% fraud dataset, a plain random split might accidentally put zero fraud cases in the validation fold.</li>
        <li><strong>Time Travel:</strong> Randomly shuffling stock prices or customer orders lets your model train on December to "predict" October!</li>
        <li><strong>Grouped Rows:</strong> If one patient has 10 MRI scans and 7 land in train + 3 in test, the model recognizes the patient's skull rather than the disease.</li>
      </ul>
    `,
    howItWorks: `
      <h3>Choosing the Right Split Strategy</h3>
      <ul>
        <li><strong>Random Split:</strong> Good when rows are independent and classes are balanced (<code>train_test_split(X, y, test_size=0.2, random_state=42)</code>).</li>
        <li><strong>Stratified Split:</strong> Pass <code>stratify=y</code> so train and test preserve the exact same class percentages (e.g., 5% fraud in both).</li>
        <li><strong>Time-Based Split:</strong> Sort by timestamp and slice chronologically (e.g., Jan–Sep = Train, Oct = Val, Nov–Dec = Test), or use <code>TimeSeriesSplit</code>.</li>
        <li><strong>Group Split:</strong> Use <code>GroupShuffleSplit</code> or <code>GroupKFold</code> with <code>groups=patient_id</code> so all rows for a given user/patient stay together in either train OR test, never both.</li>
      </ul>
    `,
    realWorldExample: `
      <p>A retail chain forecasts weekly store demand across 2023–2025. Using random splitting gave 96% R² because the model peeked at neighboring weeks from the future. Switching to a chronological split (2023–2024 train, H1 2025 val, H2 2025 test) revealed true forecasting error and guided proper lag features.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Dataset Situation</th>
              <th>Best Split Strategy</th>
              <th>Scikit-learn Tool</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Independent tabular rows, balanced target</td>
              <td>Random Split + K-Fold CV</td>
              <td><code>train_test_split</code>, <code>KFold</code></td>
            </tr>
            <tr>
              <td>Imbalanced classification (e.g., 2% churn)</td>
              <td>Stratified Split</td>
              <td><code>train_test_split(..., stratify=y)</code>, <code>StratifiedKFold</code></td>
            </tr>
            <tr>
              <td>Forecasting / time-ordered events</td>
              <td>Chronological (No shuffling!)</td>
              <td>Date cutoff slice or <code>TimeSeriesSplit</code></td>
            </tr>
            <tr>
              <td>Multiple rows per user / patient / session</td>
              <td>Group-aware Split</td>
              <td><code>GroupShuffleSplit</code>, <code>GroupKFold</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, StratifiedKFold, GroupShuffleSplit

# 1. Stratified 3-way split (70% train / 15% val / 15% test) on imbalanced data
rng = np.random.default_rng(42)
X = pd.DataFrame({"feat": rng.normal(size=100), "user_id": np.repeat(np.arange(25), 4)})
y = np.array([0] * 90 + [1] * 10)  # 10% positive class

X_temp, X_test, y_temp, y_test = train_test_split(
    X, y, test_size=0.15, stratify=y, random_state=42
)
X_train, X_val, y_train, y_val = train_test_split(
    X_temp, y_temp, test_size=0.1765, stratify=y_temp, random_state=42  # 0.1765 * 0.85 ≈ 0.15
)
print(f"Rates -> Train: {y_train.mean():.2f}, Val: {y_val.mean():.2f}, Test: {y_test.mean():.2f}")

# 2. Group-aware split: keep all 4 rows of each user_id together
gss = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(gss.split(X, y, groups=X["user_id"]))
overlap = set(X.iloc[train_idx]["user_id"]) & set(X.iloc[test_idx]["user_id"])
print("User ID overlap between train and test:", overlap)

# 3. Time-based split (chronological)
dates = pd.date_range("2025-01-01", periods=10, freq="D")
ts_df = pd.DataFrame({"date": dates, "sales": np.arange(10) * 5})
train_ts = ts_df[ts_df["date"] < "2025-01-08"]
test_ts  = ts_df[ts_df["date"] >= "2025-01-08"]
print("Time split sizes:", len(train_ts), len(test_ts))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "train_test_split(X, y, test_size=0.15, stratify=y, random_state=42)", desc: "Holds out 15% test data while preserving the exact 10% positive class ratio." },
      { code: "test_size=0.1765", desc: "Takes 17.65% of the remaining 85%, which equals 15% of the full dataset for validation." },
      { code: "GroupShuffleSplit(...).split(X, y, groups=X['user_id'])", desc: "Ensures all records belonging to a user stay exclusively in train or exclusively in test." },
      { code: "ts_df[ts_df['date'] < '2025-01-08']", desc: "Splits time-series data strictly by calendar cutoff without shuffling." }
    ],
    practicalExample: `
      <p><strong>Small Datasets? Use Cross-Validation + Test Set:</strong> When you only have 500 rows, carving out a separate validation set shrinks training too much. Hold out a 20% final test set, and run 5-fold <code>StratifiedKFold</code> cross-validation on the 80% training portion for tuning.</p>
    `,
    commonMistakes: [
      {
        mistake: "Tuning hyperparameters repeatedly on the Test set until test accuracy looks great.",
        fix: "That turns your test set into a validation set and overestimates real accuracy. Tune ONLY on validation/CV, and evaluate test once."
      },
      {
        mistake: "Using random train_test_split on stock prices, energy demand, or customer churn cohorts with timestamps.",
        fix: "Always split chronologically on time-dependent data."
      }
    ],
    whereUsed: [
      "Every supervised ML training workflow to measure generalization",
      "Fraud and medical diagnosis (stratified + group splitting)",
      "Sales, traffic, and demand forecasting (time-based splitting)",
      "Hyperparameter tuning via Validation or K-Fold Cross-Validation"
    ],
    interviewQuestions: [
      {
        q: "What is the difference between a Validation set and a Test set?",
        a: "The Validation set is used during development to compare models and tune hyperparameters—meaning design choices indirectly adapt to it. The Test set stays untouched until all modeling decisions are final, providing an unbiased estimate of production accuracy."
      },
      {
        q: "When would you use GroupKFold instead of StratifiedKFold?",
        a: "Whenever samples are not independent—for example, multiple photos of the same person, multiple visits by the same patient, or multiple orders from the same customer—so one entity never appears in both training and validation folds."
      }
    ],
    practiceQuestions: [
      {
        q: "If you pass `shuffle=True` (the default) to `train_test_split` on a daily sales forecasting dataset, what problem occurs?",
        a: "Look-ahead leakage: future days appear in the training set while earlier days appear in the test set, making forecasts look artificially easy."
      },
      {
        q: "Why should you set `random_state=42` (or any fixed integer) when splitting?",
        a: "For reproducibility—every time you rerun your notebook or compare two models, they are evaluated on the exact same train and test rows."
      }
    ],
    miniAssignment: {
      title: "Verify Zero Group Leakage",
      task: "Create a DataFrame of 30 rows representing 10 patients (3 visits each, patient_id 0..9) and a binary outcome. Use GroupShuffleSplit(test_size=0.3, random_state=7) to split into train and test, and assert that the intersection of train patient_ids and test patient_ids is empty.",
      hint: "Use assert len(set(df.iloc[train_idx]['patient_id']) & set(df.iloc[test_idx]['patient_id'])) == 0."
    },
    relatedTopicIds: ["ml-prep-leakage", "ml-lib-sklearn", "ml-prep-scaling", "ml-data-sources"]
  },

  {
    id: "ml-prep-leakage",
    moduleNumber: 6,
    lessonNumber: 36,
    title: "Data Leakage Prevention",
    level: "Intermediate",
    readTime: "12 min",
    summary: "Identify and eliminate the #1 silent killer of ML models: data leakage—both preprocessing leakage and target/future-feature leakage.",
    checklist: [
      "Distinguish preprocessing leakage from target (future-feature) leakage",
      "Always split Train/Test BEFORE fitting imputers, scalers, encoders, or feature selectors",
      "Audit every column against prediction time to spot proxy/post-event targets",
      "Use Scikit-learn Pipeline so cross-validation folds never leak information"
    ],
    whatIsIt: `
      <p><strong>Data Leakage</strong> happens when information from outside the training data—especially from the test set or from the future—sneaks into the model during training. The result looks like magic in your notebook (99% accuracy!) and fails miserably in production.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong> Data leakage is like studying for a medical exam with the answer key accidentally printed in the margin of the study guide. You score 100% on practice tests, then freeze up completely in the real hospital where no answer key exists.
      </div>
    `,
    whyNeedIt: `
      <p>Data leakage is subtle: Python does not throw an error or warning when it happens! A leaky pipeline wastes months of engineering time, tricks stakeholders into deploying a broken model, and loses trust (and money) the moment real users interact with it.</p>
    `,
    howItWorks: `
      <h3>The Two Main Kinds of Data Leakage</h3>
      <ol>
        <li><strong>Preprocessing (Train-Test Contamination) Leakage:</strong> Computing statistics across the <em>entire</em> dataset before splitting. Examples: scaling before <code>train_test_split</code>, imputing missing medians before splitting, running SMOTE oversampling before splitting, or selecting top-K features using <code>y</code> on all rows before cross-validation.</li>
        <li><strong>Target / Future Leakage:</strong> Including an input column that is caused by the outcome or only exists <em>after</em> the prediction moment. Examples: using <code>loan_late_fee_paid</code> to predict <code>loan_default</code>, or using <code>hospital_discharge_notes</code> to predict risk at admission time.</li>
      </ol>
      <h3>How to Prevent Both</h3>
      <ul>
        <li><strong>Rule 1:</strong> Split first (and deduplicate first!).</li>
        <li><strong>Rule 2:</strong> Wrap every stateful step (imputation, scaling, encoding, PCA, SMOTE, feature selection) inside a Scikit-learn (or imbalanced-learn) <code>Pipeline</code>.</li>
        <li><strong>Rule 3:</strong> If a single feature gives 0.99 AUC by itself, stop and investigate—it is almost always target leakage!</li>
      </ul>
    `,
    realWorldExample: `
      <p>A hospital team builds a model to predict whether a patient needs surgery. Their model hits 98.5% accuracy—until they inspect feature importance and discover the top feature is <code>surgery_prep_antibiotic_given</code>! Nurses only give that antibiotic <em>after</em> a doctor already decided on surgery. Removing that leaky column dropped accuracy to a realistic 81%, saving the hospital from deploying a useless alert.</p>
    `,
    diagramId: "data-leakage",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Leakage Type</th>
              <th>Common Example</th>
              <th>Exact Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Scaling / Imputing Before Split</strong></td>
              <td><code>StandardScaler().fit_transform(X)</code> then split</td>
              <td>Split first, then put scaler/imputer in <code>Pipeline</code></td>
            </tr>
            <tr>
              <td><strong>SMOTE Before Cross-Validation</strong></td>
              <td>Oversampling full dataset before CV folds</td>
              <td>Use <code>imblearn.pipeline.Pipeline</code> inside CV</td>
            </tr>
            <tr>
              <td><strong>Post-Event Feature</strong></td>
              <td><code>refund_amount</code> used to predict <code>order_returned</code></td>
              <td>Audit feature timestamps; keep only pre-event columns</td>
            </tr>
            <tr>
              <td><strong>Duplicate / Group Overlap</strong></td>
              <td>Same user/row appears in train and test</td>
              <td>Deduplicate first; use <code>GroupKFold</code> / <code>GroupShuffleSplit</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: "",
    pythonCode: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import cross_val_score
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

# Pure random noise dataset (true accuracy should be ~50%)
rng = np.random.default_rng(0)
X = rng.normal(size=(200, 5000))
y = rng.integers(0, 2, size=200)

# WRONG: Feature selection on ALL data before CV -> fake ~90% accuracy!
X_leaky = SelectKBest(f_classif, k=20).fit_transform(X, y)
leaky_scores = cross_val_score(LogisticRegression(), X_leaky, y, cv=5)
print("LEAKY CV Accuracy on pure noise:", round(leaky_scores.mean(), 3))

# RIGHT: Feature selection INSIDE Pipeline -> honest ~50% accuracy!
clean_pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("select", SelectKBest(f_classif, k=20)),
    ("clf", LogisticRegression())
])
honest_scores = cross_val_score(clean_pipe, X, y, cv=5)
print("HONEST CV Accuracy on pure noise:", round(honest_scores.mean(), 3))`,
    codeLang: "python",
    codeLineByLine: [
      { code: "X = rng.normal(size=(200, 5000)); y = rng.integers(0, 2, size=200)", desc: "Creates pure random noise with zero real relationship—no model should beat ~50%!" },
      { code: "SelectKBest(..., k=20).fit_transform(X, y)", desc: "WRONG: Peeks at ALL y labels (including future validation folds) to pick the 20 luckiest noise columns." },
      { code: "leaky_scores.mean()", desc: "Reports ~85–95% accuracy on pure noise—a shocking demonstration of leakage!" },
      { code: "Pipeline([('scaler', ...), ('select', ...), ('clf', ...)])", desc: "RIGHT: Forces SelectKBest to fit strictly inside each training fold only." },
      { code: "honest_scores.mean()", desc: "Reports ~0.50, accurately revealing that noise has zero predictive signal." }
    ],
    practicalExample: `
      <p><strong>Run the "Too Good to Be True" Check:</strong> Whenever your validation score jumps suspiciously high (like 0.99 AUC on a hard human problem), plot permutation feature importance. If one weird ID, timestamp, or status column explains 95% of predictions, you just caught target leakage!</p>
    `,
    commonMistakes: [
      {
        mistake: "Thinking data leakage only happens when you pass X_test to model.fit().",
        fix: "Even fitting a scaler, imputer, PCA, or feature selector on X before splitting leaks test distribution info."
      },
      {
        mistake: "Leaving 'updated_at' or 'account_status' columns in a churn dataset without checking when those fields get updated.",
        fix: "Use point-in-time snapshots (features as they looked BEFORE the churn event)."
      }
    ],
    whereUsed: [
      "Auditing high-performing models before production deployment",
      "Structuring cross-validation pipelines in Kaggle and enterprise ML",
      "Time-series feature engineering (ensuring lag/rolling windows look backward only)",
      "Medical, finance, and fraud datasets where post-event flags are common"
    ],
    interviewQuestions: [
      {
        q: "Walk through a concrete example of data leakage and how you caught or prevented it.",
        a: "Example: running SMOTE or SelectKBest on the full dataset before 5-fold cross-validation lets validation-fold information guide training, inflating CV scores even on random noise. Wrapping all steps inside a Scikit-learn Pipeline fixes it cleanly."
      },
      {
        q: "How can a feature cause target leakage even if the test set was completely untouched during preprocessing?",
        a: "Through future/post-event leakage: if a training and test column like `amount_refunded` or `discharge_diagnosis` is only created after the target event occurs, it won't exist at real-world prediction time even though it exists in historical tables."
      }
    ],
    practiceQuestions: [
      {
        q: "If your model scores 99.8% accuracy on validation during development and 52% in production, what is the #1 suspect?",
        a: "Data leakage (either future target leakage in historical features or preprocessing/duplicate contamination across splits)."
      },
      {
        q: "Is `df['price_usd'] = df['price_cents'] / 100` before `train_test_split` considered data leakage?",
        a: "No—row-wise deterministic unit conversions depend only on that single row, not on other rows or targets."
      }
    ],
    miniAssignment: {
      title: "Leakage Detective Experiment",
      task: "Run the pure-noise experiment above locally (or with 100 rows and 2000 features) and print both the leaky accuracy and the Pipeline-protected accuracy. Observe how dangerous pre-CV feature selection is!",
      hint: "Make sure SelectKBest(f_classif, k=15) is inside Pipeline when testing the honest path."
    },
    relatedTopicIds: ["ml-prep-splitting", "ml-lib-sklearn", "ml-prep-scaling", "ml-prep-missing"]
  },

  {
    id: "ml-prep-text-dates",
    moduleNumber: 6,
    lessonNumber: 37,
    title: "Basic Text (TF-IDF) & Date Feature Preprocessing",
    level: "Intermediate",
    readTime: "12 min",
    summary: "Turn raw text into weighted word features with TF-IDF and extract cyclical and calendar signals from timestamps for tabular ML models.",
    checklist: [
      "Understand Bag-of-Words vs TF-IDF (Term Frequency – Inverse Document Frequency)",
      "Configure TfidfVectorizer with ngram_range, max_features, and stop_words",
      "Extract useful calendar features (month, dayofweek, is_weekend, hour) from datetime columns",
      "Encode cyclical time (hour 23 vs hour 0) smoothly with sin/cos transformations"
    ],
    whatIsIt: `
      <p>Tabular datasets frequently hide rich clues inside two special column types: <strong>raw text</strong> (like product titles, support tickets, or reviews) and <strong>timestamps</strong> (like <code>2026-03-14 23:45:00</code>). Standard numeric scalers and one-hot encoders cannot use them directly — we need lightweight, high-impact preprocessing.</p>
      <div class="ml-callout-analogy">
        <strong>Simple Analogy:</strong>
        <ul>
          <li><strong>TF-IDF for Text:</strong> Words like "the" and "is" appear in every email so they tell us nothing; words like "refund" or "broken" appear rarely across all emails but often in complaints — TF-IDF automatically turns up the volume on rare, informative words!</li>
          <li><strong>Cyclical Dates:</strong> On a clock, 11 PM (23) and 1 AM (1) are only 2 hours apart, even though 23 &minus; 1 = 22. Mapping hours onto a circle with sine and cosine keeps midnight neighbors close together.</li>
        </ul>
      </div>
    `,
    whyNeedIt: `
      <ul>
        <li><strong>Massive Signal in Text:</strong> Even a simple <code>TfidfVectorizer + LogisticRegression</code> baseline solves spam filtering, ticket routing, and sentiment classification in seconds.</li>
        <li><strong>Time Patterns Drive Behavior:</strong> Traffic, shopping, and energy usage spike on weekends, evenings, or holidays — raw ISO date strings hide all of that unless unpacked.</li>
      </ul>
    `,
    howItWorks: `
      <h3>1. Text Preprocessing with TF-IDF</h3>
      <p><code>TfidfVectorizer</code> lowercases text, splits into tokens (or word pairs via <code>ngram_range=(1, 2)</code>), removes common filler words if desired (<code>stop_words="english"</code>), and scores each word higher when it appears often in <em>this</em> document (TF) and rarely across <em>all</em> documents (IDF). Fit it ONLY on <code>X_train</code>!</p>
      <h3>2. Date &amp; Time Feature Extraction</h3>
      <p>Convert strings with <code>pd.to_datetime(df["timestamp"])</code>, then extract <code>.dt.year</code>, <code>.dt.month</code>, <code>.dt.dayofweek</code> (0=Mon..6=Sun), <code>.dt.hour</code>, and <code>is_weekend</code>. Also compute <strong>time differences</strong> (e.g., <code>account_age_days = (event_date - signup_date).dt.days</code>) which are often your strongest features.</p>
      <p>For linear models or neural networks, convert periodic fields like <code>hour</code> (period 24) using <code>sin(2*pi*hour/24)</code> and <code>cos(2*pi*hour/24)</code> so hour 23 sits right next to hour 0.</p>
    `,
    realWorldExample: `
      <p>A customer-support team wants to route incoming tickets automatically to Billing, Tech, or Shipping. Each ticket has a subject line + <code>created_at</code> timestamp. Combining <code>TfidfVectorizer(ngram_range=(1, 2), max_features=5000)</code> on the subject text with <code>hour</code> and <code>is_weekend</code> inside a <code>ColumnTransformer</code> reaches 91% routing accuracy in under 2 seconds of training time.</p>
    `,
    diagramId: "",
    visualHtml: `
      <div class="ml-table-wrap">
        <table class="ml-table">
          <thead>
            <tr>
              <th>Raw Column</th>
              <th>Extracted Features</th>
              <th>Tool / Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Review / Ticket Text</td>
              <td>TF-IDF sparse word &amp; bigram matrix</td>
              <td><code>TfidfVectorizer(ngram_range=(1, 2))</code></td>
            </tr>
            <tr>
              <td>Timestamp</td>
              <td><code>month</code>, <code>dayofweek</code>, <code>is_weekend</code></td>
              <td><code>pd.to_datetime(col).dt.*</code></td>
            </tr>
            <tr>
              <td>Two Dates (Signup &amp; Order)</td>
              <td><code>days_since_signup</code></td>
              <td><code>(order_dt - signup_dt).dt.days</code></td>
            </tr>
            <tr>
              <td>Cyclical Hour (0–23)</td>
              <td><code>hour_sin</code>, <code>hour_cos</code></td>
              <td><code>np.sin(2*np.pi*h/24)</code>, <code>np.cos(...)</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    mathExplanation: `
      <div class="ml-math-box">
        <p><strong>TF-IDF Weight Formula:</strong> For term \\(t\\) in document \\(d\\) out of \\(N\\) total training documents, where \\(\\text{df}(t)\\) is how many documents contain \\(t\\):</p>
        \\[ \\text{TF-IDF}(t, d) = \\text{tf}(t, d) \\times \\left(\\log\\frac{1 + N}{1 + \\text{df}(t)} + 1\\right) \\]
        <p><strong>Cyclical Time Encoding (Period \\(P\\), e.g., \\(P = 24\\) hours):</strong></p>
        \\[ x_{\\sin} = \\sin\\left(\\frac{2\\pi \\cdot h}{P}\\right), \\quad x_{\\cos} = \\cos\\left(\\frac{2\\pi \\cdot h}{P}\\right) \\]
      </div>
    `,
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

df = pd.DataFrame({
    "ticket_text": [
        "App crashes on login screen",
        "Double charged on my credit card",
        "Cannot reset password error 500",
        "Need invoice copy for billing",
        "Mobile screen freezes after update",
        "Refund not received on card"
    ],
    "created_at": [
        "2026-01-10 23:15:00", "2026-01-11 09:30:00", "2026-01-12 01:10:00",
        "2026-01-13 14:20:00", "2026-01-14 22:45:00", "2026-01-15 11:05:00"
    ],
    "dept": ["Tech", "Billing", "Tech", "Billing", "Tech", "Billing"]
})

# 1. Extract date & cyclical hour features
dt = pd.to_datetime(df["created_at"])
df["is_weekend"] = (dt.dt.dayofweek >= 5).astype(int)
df["hour_sin"] = np.sin(2 * np.pi * dt.dt.hour / 24.0)
df["hour_cos"] = np.cos(2 * np.pi * dt.dt.hour / 24.0)

# 2. Combine TF-IDF text features + numeric date features in one Pipeline
prep = ColumnTransformer([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2), stop_words="english"), "ticket_text"),
    ("time", "passthrough", ["is_weekend", "hour_sin", "hour_cos"])
])

clf = Pipeline([("prep", prep), ("model", LogisticRegression())])
clf.fit(df[["ticket_text", "is_weekend", "hour_sin", "hour_cos"]], df["dept"])

new_ticket = pd.DataFrame({
    "ticket_text": ["Credit card charged twice on invoice"],
    "is_weekend": [0],
    "hour_sin": [np.sin(2 * np.pi * 10 / 24.0)],
    "hour_cos": [np.cos(2 * np.pi * 10 / 24.0)]
})
print("Predicted department:", clf.predict(new_ticket)[0])`,
    codeLang: "python",
    codeLineByLine: [
      { code: "dt = pd.to_datetime(df['created_at'])", desc: "Parses ISO timestamp strings into Pandas datetime objects so .dt accessors work." },
      { code: "(dt.dt.dayofweek >= 5).astype(int)", desc: "Creates a binary weekend flag (Saturday=5, Sunday=6)." },
      { code: "np.sin(2 * np.pi * dt.dt.hour / 24.0)", desc: "Maps hour onto a smooth 24-hour circle alongside cosine so 23:00 and 00:00 stay adjacent." },
      { code: "TfidfVectorizer(ngram_range=(1, 2), stop_words='english')", desc: "Extracts weighted single words and 2-word phrases (like 'credit card'). Note: pass column name as string (not list) to ColumnTransformer." },
      { code: "Pipeline([('prep', prep), ('model', LogisticRegression())])", desc: "Learns IDF weights strictly on training rows and blends text + time features seamlessly." }
    ],
    practicalExample: `
      <p><strong>Remember ColumnTransformer's Rule for Text!</strong> For <code>TfidfVectorizer</code>, pass the column name as a single string <code>"ticket_text"</code> (1D Series), NOT as a list <code>["ticket_text"]</code>—otherwise Scikit-learn treats the column header string itself as the text!</p>
    `,
    commonMistakes: [
      {
        mistake: "Fitting TfidfVectorizer on all text before train_test_split.",
        fix: "Put TfidfVectorizer inside a Pipeline so vocabulary and IDF weights are learned strictly from training documents."
      },
      {
        mistake: "Passing ['ticket_text'] (a list) instead of 'ticket_text' (a string) to ColumnTransformer for TfidfVectorizer.",
        fix: "TfidfVectorizer expects a 1D iterable of strings, so pass 'ticket_text' without square brackets."
      },
      {
        mistake: "Feeding raw timestamp integers (Unix epoch seconds) straight into a tree or linear model without unpacking calendar features.",
        fix: "Raw timestamps grow forever and do not generalize to future years! Extract day-of-week, hour, month, and elapsed durations instead."
      }
    ],
    whereUsed: [
      "Spam detection, sentiment analysis, and support ticket auto-routing",
      "Search relevance and document similarity baselines",
      "E-commerce demand, ride-sharing, and energy forecasting (calendar + cyclical features)",
      "Fraud detection (unusual midnight hours, days since account creation)"
    ],
    interviewQuestions: [
      {
        q: "How does TF-IDF improve over simple Bag-of-Words (CountVectorizer)?",
        a: "CountVectorizer gives high scores to frequent filler words (even across all documents) and favors longer texts. TF-IDF downweights words that appear everywhere across the corpus and scales word importance by rarity, highlighting domain-specific keywords."
      },
      {
        q: "Why do we encode hour or month with BOTH sine and cosine instead of just sine?",
        a: "Sine alone maps two different hours to the same number (for example, sin(6am) and sin(6pm) can overlap in symmetry, e.g., 6 and 12/18 pairs). Including both sin and cos gives every point on the 24-hour circle a unique (x, y) coordinate."
      }
    ],
    practiceQuestions: [
      {
        q: "In `TfidfVectorizer(ngram_range=(1, 2))`, what tokens are generated from `'not good'`?",
        a: "Unigrams 'not', 'good' AND the bigram 'not good'—which helps models distinguish 'not good' from 'good'!"
      },
      {
        q: "Why should you avoid feeding `year` (e.g., 2024, 2025) as a raw feature into a Random Forest when predicting 2027 sales?",
        a: "Decision trees cannot extrapolate beyond the highest value seen in training; all 2027 rows will fall into the 2025 leaf bucket."
      }
    ],
    miniAssignment: {
      title: "Text + Date Ticket Classifier",
      task: "Build a 6-row DataFrame with 'subject', 'timestamp', and 'is_urgent' (0/1). Extract dayofweek and cyclical hour (sin + cos), vectorize 'subject' with TfidfVectorizer(ngram_range=(1, 2)), combine them in ColumnTransformer, and test predictions on a new urgent-sounding subject.",
      hint: "Pass 'subject' as a plain string inside ColumnTransformer([('tfidf', TfidfVectorizer(...), 'subject'), ...])."
    },
    relatedTopicIds: ["ml-lib-sklearn", "ml-lib-scipy", "ml-prep-encoding", "ml-prep-leakage"]
  }
];
