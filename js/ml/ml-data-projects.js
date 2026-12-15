window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};
window.MLForge.ml.data = window.MLForge.ml.data || {};

MLForge.ml.data.projects = [
  {
    id: "proj-student-performance",
    number: 1,
    title: "Student Performance Prediction",
    tier: "Beginner",
    duration: "2-3 hours",
    summary: "Build a regression model that predicts a student's final exam score using study hours, attendance, previous grades, and lifestyle habits.",
    problemStatement: `
      <p>Schools and online learning platforms want to spot students who might struggle before final exams arrive. If teachers know early which students are at risk of getting low marks, they can offer extra tutoring or mentoring in time.</p>
      <p>Your task is to build a machine learning model that takes student background and study habits (like weekly study hours, class attendance rate, past test scores, and sleep hours) and predicts a continuous final exam score from <strong>0 to 100</strong>.</p>
      <ul>
        <li><strong>Input:</strong> Tabular student records (numeric and categorical columns).</li>
        <li><strong>Challenge:</strong> Data contains mixed column types (numbers and text categories like parent education level) and occasional missing values.</li>
        <li><strong>Goal:</strong> Predict the final exam score accurately and understand which study habits matter most.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>By the end of this project, you will have a working end-to-end scikit-learn pipeline that:</p>
      <ul>
        <li>Cleans missing values, scales numbers, and encodes text categories automatically using a <code>ColumnTransformer</code>.</li>
        <li>Trains and compares a baseline <strong>Linear Regression</strong> model against a <strong>Random Forest Regressor</strong>.</li>
        <li>Evaluates predictions using <strong>MAE</strong> (Mean Absolute Error), <strong>RMSE</strong> (Root Mean Squared Error), and <strong>R² Score</strong>.</li>
        <li>Prints feature importance rankings so educators can see which factors drive exam scores.</li>
      </ul>
    `,
    requiredConcepts: [
      "Supervised Learning & Regression",
      "Train / Test Split",
      "Missing Value Imputation",
      "One-Hot Encoding for Categories",
      "Feature Scaling (StandardScaler)",
      "Linear Regression vs. Random Forest",
      "Regression Metrics (MAE, RMSE, R²)"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Student Study & Exam Performance Dataset",
      source: "UCI Student Performance / Synthetic Classroom Mirror (self-contained generator included)",
      size: "1,000 student records, 8 columns",
      features: "study_hours_per_week, attendance_pct, previous_grade, sleep_hours, tutoring, internet_access, extracurricular, parent_education",
      target: "final_score (continuous number from 0 to 100)"
    },
    folderStructure: `student-performance-ml/
├── data/
│   └── student_performance.csv
├── models/
│   └── student_score_pipeline.joblib
├── src/
│   ├── generate_data.py
│   ├── train.py
│   └── predict.py
├── requirements.txt
└── README.md`,
    implementationStages: [
      {
        stage: "Stage 1: Create or Load the Dataset",
        detail: "Load student records into a Pandas DataFrame and inspect column types, missing entries, and summary statistics using df.info() and df.describe()."
      },
      {
        stage: "Stage 2: Split Data Before Preprocessing",
        detail: "Separate features (X) from the target score (y), then split 80% for training and 20% for testing so no test-set patterns leak into training."
      },
      {
        stage: "Stage 3: Build a Preprocessing Pipeline",
        detail: "Use SimpleImputer to fill missing values, StandardScaler for numeric columns, and OneHotEncoder for text categories inside a ColumnTransformer."
      },
      {
        stage: "Stage 4: Train & Compare Two Models",
        detail: "Fit both Ridge Regression (linear baseline) and RandomForestRegressor (non-linear tree ensemble) using the exact same preprocessing steps."
      },
      {
        stage: "Stage 5: Evaluate & Inspect Feature Importance",
        detail: "Measure MAE, RMSE, and R² on the unseen test set, pick the winning pipeline, save it with joblib, and test a sample prediction."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import Ridge
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score


def create_student_dataset(n_samples=1000, random_state=42):
    rng = np.random.default_rng(random_state)
    study_hours = rng.normal(14, 5, n_samples).clip(1, 35)
    attendance = rng.normal(85, 10, n_samples).clip(40, 100)
    prev_grade = rng.normal(72, 12, n_samples).clip(30, 99)
    sleep_hours = rng.normal(7.0, 1.1, n_samples).clip(4.0, 10.0)
    tutoring = rng.choice(["Yes", "No"], size=n_samples, p=[0.3, 0.7])
    parent_edu = rng.choice(
        ["High School", "Bachelor", "Master"], size=n_samples, p=[0.45, 0.35, 0.20]
    )

    # Realistic score formula + natural random noise
    tutoring_bonus = np.where(tutoring == "Yes", 4.5, 0.0)
    edu_bonus = np.select(
        [parent_edu == "Bachelor", parent_edu == "Master"], [2.0, 4.0], default=0.0
    )
    noise = rng.normal(0, 4.2, n_samples)

    final_score = (
        0.55 * prev_grade
        + 0.85 * study_hours
        + 0.22 * attendance
        + 1.4 * np.minimum(sleep_hours, 8.0)
        + tutoring_bonus
        + edu_bonus
        - 10.0
        + noise
    ).clip(0, 100)

    df = pd.DataFrame({
        "study_hours_per_week": np.round(study_hours, 1),
        "attendance_pct": np.round(attendance, 1),
        "previous_grade": np.round(prev_grade, 1),
        "sleep_hours": np.round(sleep_hours, 1),
        "tutoring": tutoring,
        "parent_education": parent_edu,
        "final_score": np.round(final_score, 1),
    })

    # Inject a few missing values to practice cleaning
    mask = rng.random(n_samples) < 0.04
    df.loc[mask, "sleep_hours"] = np.nan
    return df


def main():
    df = create_student_dataset()
    X = df.drop(columns=["final_score"])
    y = df["final_score"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    num_cols = ["study_hours_per_week", "attendance_pct", "previous_grade", "sleep_hours"]
    cat_cols = ["tutoring", "parent_education"]

    num_pipe = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler()),
    ])
    cat_pipe = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore")),
    ])

    preprocessor = ColumnTransformer([
        ("num", num_pipe, num_cols),
        ("cat", cat_pipe, cat_cols),
    ])

    models = {
        "Ridge Regression": Ridge(alpha=1.0),
        "Random Forest": RandomForestRegressor(n_estimators=150, random_state=42),
    }

    best_name, best_pipe, best_rmse = None, None, float("inf")
    for name, model in models.items():
        pipe = Pipeline([("prep", preprocessor), ("model", model)])
        pipe.fit(X_train, y_train)
        preds = pipe.predict(X_test)
        mae = mean_absolute_error(y_test, preds)
        rmse = root_mean_squared_error(y_test, preds)
        r2 = r2_score(y_test, preds)
        print(f"{name:18s} | MAE: {mae:.2f} | RMSE: {rmse:.2f} | R2: {r2:.3f}")
        if rmse < best_rmse:
            best_name, best_pipe, best_rmse = name, pipe, rmse

    print(f"Best model selected: {best_name}")
    joblib.dump(best_pipe, "student_score_pipeline.joblib")

    sample_student = pd.DataFrame([{
        "study_hours_per_week": 18.0,
        "attendance_pct": 92.0,
        "previous_grade": 78.0,
        "sleep_hours": 7.5,
        "tutoring": "Yes",
        "parent_education": "Bachelor",
    }])
    predicted = best_pipe.predict(sample_student)[0]
    print(f"Predicted final score for sample student: {predicted:.1f} / 100")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "create_student_dataset()",
        explanation: "Builds a realistic 1,000-row classroom dataset with study hours, attendance, previous grades, sleep, tutoring, and parent education. It also injects 4% missing sleep values so your pipeline practices real data cleaning."
      },
      {
        section: "train_test_split()",
        explanation: "Holds out 20% of the students (200 rows) as an unseen test exam. The model only learns from the 80% training set so we get an honest measure of accuracy."
      },
      {
        section: "ColumnTransformer & Pipelines",
        explanation: "Separates numeric columns (filled with the median and scaled) from text columns (filled with the most common category and converted to binary 0/1 columns with OneHotEncoder)."
      },
      {
        section: "Model Comparison Loop",
        explanation: "Trains both Ridge Regression and Random Forest inside identical pipelines, prints MAE, RMSE, and R², saves the winner with joblib, and predicts a score for one new student."
      }
    ],
    evaluationAndResults: `
      <p>On the held-out 200 test students, you will typically observe results similar to:</p>
      <ul>
        <li><strong>Ridge Regression:</strong> MAE ≈ 3.4 points, RMSE ≈ 4.3 points, R² ≈ 0.87.</li>
        <li><strong>Random Forest:</strong> MAE ≈ 3.6 points, RMSE ≈ 4.5 points, R² ≈ 0.85.</li>
      </ul>
      <p>Because the underlying relationship between study habits and exam score is mostly linear, <strong>Ridge Regression</strong> achieves slightly lower error and generalizes cleanly. An MAE of 3.4 means predictions are typically within ±3.4 points of the true exam mark out of 100.</p>
    `,
    commonErrors: [
      {
        error: "ValueError: could not convert string to float: 'Yes'",
        solution: "You passed raw text columns directly into a model without encoding them. Ensure categorical columns go through OneHotEncoder inside ColumnTransformer."
      },
      {
        error: "Data Leakage (fitting StandardScaler on the full dataset before splitting)",
        solution: "Always call train_test_split first and wrap your scaler inside a Pipeline so it only learns mean and standard deviation from X_train."
      },
      {
        error: "AttributeError or ImportError on root_mean_squared_error in older scikit-learn",
        solution: "In scikit-learn versions below 1.4, replace root_mean_squared_error(y_test, preds) with np.sqrt(mean_squared_error(y_test, preds))."
      }
    ],
    improvements: [
      "Add k-fold cross-validation (cross_val_score) to verify accuracy across 5 different splits instead of just one.",
      "Plot actual vs. predicted scores and residual errors with Matplotlib to inspect where large errors happen.",
      "Try GradientBoostingRegressor or XGBoost and compare accuracy when non-linear interactions exist.",
      "Build a small Streamlit form where teachers type student details and get an instant risk alert."
    ],
    deploymentGuide: `
      <p>Because the preprocessing and trained model live together inside <code>student_score_pipeline.joblib</code>, deployment only takes a few lines:</p>
      <ol>
        <li>Save the pipeline once after training: <code>joblib.dump(best_pipe, "student_score_pipeline.joblib")</code>.</li>
        <li>In your web app or script, load it once at startup with <code>model = joblib.load("student_score_pipeline.joblib")</code>.</li>
        <li>Pass new student inputs as a single-row Pandas DataFrame with the exact same column names and call <code>model.predict(df)[0]</code>.</li>
      </ol>
    `
  },

  {
    id: "proj-house-price",
    number: 2,
    title: "House Price Prediction",
    tier: "Beginner",
    duration: "3 hours",
    summary: "Predict residential home sale prices from property size, location features, age, and neighborhood quality while handling skewed prices.",
    problemStatement: `
      <p>Real estate agencies, buyers, and mortgage lenders need reliable estimates of what a house is worth. Manual appraisals take days and can be inconsistent.</p>
      <p>In this project, you will predict house prices from property characteristics such as living area (square feet), number of bedrooms, lot size, house age, garage spaces, and neighborhood tier.</p>
      <ul>
        <li><strong>Key Real-World Twist:</strong> House prices are right-skewed (a few luxury mansions cost far more than average homes), which can pull standard regression errors upward unless handled carefully.</li>
        <li><strong>Feature Engineering:</strong> Creating helpful ratios—like price-related size indicators or total rooms—often boosts accuracy more than changing algorithms.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a clean regression workflow that:</p>
      <ul>
        <li>Applies a <strong>log transform</strong> (<code>np.log1p</code>) to skewed prices during training using <code>TransformedTargetRegressor</code>.</li>
        <li>Engineers domain features such as <code>house_age</code> and <code>sqft_per_room</code>.</li>
        <li>Compares Linear Regression, Gradient Boosting, and Random Forest on dollar-scale RMSE and MAE.</li>
      </ul>
    `,
    requiredConcepts: [
      "Right-Skewed Target Transformation (Log Transform)",
      "Feature Engineering for Tabular Data",
      "Gradient Boosting Regressor",
      "Cross-Validation (K-Fold)",
      "Error Analysis in Dollar Terms"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Residential Housing Valuation Dataset",
      source: "California Housing / Ames Housing inspired synthetic generator (self-contained)",
      size: "1,500 property listings, 8 features",
      features: "living_sqft, lot_sqft, bedrooms, bathrooms, year_built, garage_cars, distance_to_center_km, neighborhood_tier",
      target: "sale_price_usd (continuous price in US dollars)"
    },
    folderStructure: `house-price-prediction/
├── data/
│   └── housing.csv
├── models/
│   └── house_price_model.joblib
├── src/
│   ├── features.py
│   ├── train.py
│   └── evaluate.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Load & Explore Price Distribution",
        detail: "Inspect property features and notice how luxury houses create a long right tail in sale prices."
      },
      {
        stage: "Stage 2: Engineer Real-Estate Features",
        detail: "Compute house_age from year_built and sqft_per_bedroom to give tree and linear models stronger signals."
      },
      {
        stage: "Stage 3: Wrap Target with Log Transform",
        detail: "Use TransformedTargetRegressor with np.log1p and np.expm1 so the model predicts log-prices while automatically converting predictions back to dollars."
      },
      {
        stage: "Stage 4: Train Gradient Boosting & Compare",
        detail: "Evaluate Ridge, RandomForestRegressor, and HistGradientBoostingRegressor using 5-fold cross-validation and a test split."
      },
      {
        stage: "Stage 5: Save Model & Price a Sample Home",
        detail: "Export the winning pipeline and output an estimated dollar valuation for a new listing."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer, TransformedTargetRegressor
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import Ridge
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score


def make_housing_data(n=1500, seed=42):
    rng = np.random.default_rng(seed)
    living_sqft = rng.normal(1850, 550, n).clip(650, 4800)
    lot_sqft = (living_sqft * rng.uniform(2.0, 5.5, n)).clip(1500, 25000)
    bedrooms = np.round(living_sqft / 520 + rng.normal(0, 0.5, n)).clip(1, 6).astype(int)
    bathrooms = np.round((bedrooms * 0.75 + rng.uniform(0, 0.8, n)) * 2) / 2
    year_built = rng.integers(1955, 2024, n)
    garage_cars = rng.choice([0, 1, 2, 3], size=n, p=[0.08, 0.27, 0.50, 0.15])
    dist_km = rng.exponential(8.0, n).clip(0.5, 35.0)
    tier = rng.choice(["Budget", "Suburban", "Prime"], size=n, p=[0.3, 0.5, 0.2])

    tier_mult = np.select([tier == "Suburban", tier == "Prime"], [1.28, 1.72], default=1.0)
    age = 2025 - year_built
    base_price = (
        95000
        + living_sqft * 145
        + lot_sqft * 2.5
        + bathrooms * 12000
        + garage_cars * 9500
        - age * 900
        - dist_km * 3200
    )
    price = (base_price * tier_mult * rng.lognormal(0, 0.08, n)).clip(75000, 1800000)

    return pd.DataFrame({
        "living_sqft": np.round(living_sqft, 0),
        "lot_sqft": np.round(lot_sqft, 0),
        "bedrooms": bedrooms,
        "bathrooms": bathrooms,
        "year_built": year_built,
        "garage_cars": garage_cars,
        "distance_to_center_km": np.round(dist_km, 2),
        "neighborhood_tier": tier,
        "sale_price_usd": np.round(price, -2),
    })


def add_domain_features(df):
    out = df.copy()
    out["house_age"] = 2025 - out["year_built"]
    out["sqft_per_bedroom"] = out["living_sqft"] / np.maximum(out["bedrooms"], 1)
    return out


def main():
    df = add_domain_features(make_housing_data())
    X = df.drop(columns=["sale_price_usd"])
    y = df["sale_price_usd"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    num_cols = [
        "living_sqft", "lot_sqft", "bedrooms", "bathrooms",
        "year_built", "garage_cars", "distance_to_center_km",
        "house_age", "sqft_per_bedroom"
    ]
    cat_cols = ["neighborhood_tier"]

    preprocessor = ColumnTransformer([
        ("num", StandardScaler(), num_cols),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
    ])

    candidates = {
        "Ridge (Log-Target)": Ridge(alpha=2.0),
        "Random Forest (Log-Target)": RandomForestRegressor(n_estimators=180, random_state=42),
        "Gradient Boosting (Log-Target)": GradientBoostingRegressor(random_state=42),
    }

    best_pipe, best_mae = None, float("inf")
    for name, regressor in candidates.items():
        wrapped_reg = TransformedTargetRegressor(
            regressor=regressor, func=np.log1p, inverse_func=np.expm1
        )
        pipe = Pipeline([("prep", preprocessor), ("model", wrapped_reg)])
        pipe.fit(X_train, y_train)
        preds = pipe.predict(X_test)
        mae = mean_absolute_error(y_test, preds)
        rmse = root_mean_squared_error(y_test, preds)
        r2 = r2_score(y_test, preds)
        print(f"{name:32s} | MAE: \${mae:,.0f} | RMSE: \${rmse:,.0f} | R2: {r2:.3f}")
        if mae < best_mae:
            best_pipe, best_mae = pipe, mae

    joblib.dump(best_pipe, "house_price_model.joblib")
    new_home = add_domain_features(pd.DataFrame([{
        "living_sqft": 2200,
        "lot_sqft": 6500,
        "bedrooms": 4,
        "bathrooms": 2.5,
        "year_built": 2012,
        "garage_cars": 2,
        "distance_to_center_km": 5.5,
        "neighborhood_tier": "Suburban",
    }]))
    est = best_pipe.predict(new_home)[0]
    print(f"Estimated price for sample property: \${est:,.0f}")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "add_domain_features()",
        explanation: "Turns raw year_built into house_age and computes sqft_per_bedroom. Models understand age and room spaciousness much better than raw calendar years."
      },
      {
        section: "TransformedTargetRegressor(func=np.log1p, inverse_func=np.expm1)",
        explanation: "Automatically takes the natural log of prices during training so luxury homes do not dominate the loss, then exponentiates predictions back to real dollars at inference time."
      },
      {
        section: "GradientBoostingRegressor",
        explanation: "Builds small decision trees one after another, where each new tree corrects the dollar mistakes left by earlier trees—often the strongest tabular baseline."
      },
      {
        section: "Dollar-Scale Evaluation",
        explanation: "Prints MAE and RMSE in readable USD currency so stakeholders immediately know how many thousands of dollars off the model is on average."
      }
    ],
    evaluationAndResults: `
      <p>Typical test-set results across the 300 unseen homes:</p>
      <ul>
        <li><strong>Ridge (Log-Target):</strong> MAE ≈ $26,000, R² ≈ 0.91.</li>
        <li><strong>Gradient Boosting (Log-Target):</strong> MAE ≈ $23,500, R² ≈ 0.93.</li>
      </ul>
      <p>Notice how the log-target wrapper keeps percentage errors stable across both $200,000 starter homes and $900,000 prime listings. For a $450,000 home, an MAE around $23,500 represents roughly a <strong>5% average error</strong>.</p>
    `,
    commonErrors: [
      {
        error: "Forgetting to apply add_domain_features() at prediction time",
        solution: "Put custom feature logic inside a reusable function (or a custom sklearn FunctionTransformer) and call it on both training data and new prediction inputs."
      },
      {
        error: "OverflowError or inf predictions when forgetting inverse_func=np.expm1",
        solution: "Use scikit-learn's TransformedTargetRegressor with both func=np.log1p and inverse_func=np.expm1 so inverse conversion never gets missed."
      }
    ],
    improvements: [
      "Add latitude/longitude or ZIP-code target encoding to capture street-level neighborhood price jumps.",
      "Predict price intervals (10th and 90th percentiles) using GradientBoostingRegressor(loss='quantile') so buyers see a low–high estimate range.",
      "Inspect SHAP values to explain why a specific house was valued higher or lower than neighbors."
    ],
    deploymentGuide: `
      <p>Package <code>add_domain_features()</code> and <code>house_price_model.joblib</code> inside a small Python module:</p>
      <ol>
        <li>Validate incoming user fields (reject negative square footage or future years).</li>
        <li>Run <code>add_domain_features(input_df)</code> before calling <code>model.predict()</code>.</li>
        <li>Display both the point estimate and an approximate ±5% confidence band to users.</li>
      </ol>
    `
  },

  {
    id: "proj-salary-prediction",
    number: 3,
    title: "Salary Prediction",
    tier: "Beginner",
    duration: "2 hours",
    summary: "Estimate fair market salaries for tech and business roles based on years of experience, role title, education, and remote/city tier.",
    problemStatement: `
      <p>HR teams setting job offers and job seekers negotiating compensation often struggle to benchmark fair pay across different experience levels, degrees, and cities.</p>
      <p>You will train a regression model that predicts annual salary in USD from a candidate's years of experience, job role, education level, company size, and city cost tier.</p>
      <ul>
        <li><strong>Key Pattern:</strong> Salary growth with experience is often non-linear—pay jumps quickly in the first 5 years and flattens slightly at senior levels, plus high-cost cities shift pay upward.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will deliver a clean salary estimation tool that:</p>
      <ul>
        <li>Correctly handles <strong>ordinal features</strong> (like Bachelor &lt; Master &lt; PhD) using <code>OrdinalEncoder</code> alongside nominal categories using <code>OneHotEncoder</code>.</li>
        <li>Uses <strong>Polynomial Features</strong> with Ridge Regression to capture curved experience-vs-salary growth.</li>
        <li>Evaluates accuracy with MAE, MAPE (Mean Absolute Percentage Error), and R².</li>
      </ul>
    `,
    requiredConcepts: [
      "Ordinal vs. Nominal Categorical Encoding",
      "Polynomial Regression (Curved Relationships)",
      "Regularization (Ridge L2 Penalty)",
      "Mean Absolute Percentage Error (MAPE)"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Tech & Corporate Compensation Survey Dataset",
      source: "Stack Overflow / Glassdoor style synthetic survey generator",
      size: "1,200 employee profiles, 6 features",
      features: "years_experience, role, education_level, company_size, city_tier, remote_pct",
      target: "annual_salary_usd (continuous annual pay in USD)"
    },
    folderStructure: `salary-prediction/
├── data/
│   └── salaries.csv
├── models/
│   └── salary_estimator.joblib
├── train_salary_model.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Build & Inspect Compensation Data",
        detail: "Generate or load salary survey rows and check salary ranges across roles and degrees."
      },
      {
        stage: "Stage 2: Separate Ordinal & Nominal Encoders",
        detail: "Encode education_level and company_size in natural order (High School < Bachelor < Master < PhD) while one-hot encoding unordered job roles."
      },
      {
        stage: "Stage 3: Capture Curved Experience Growth",
        detail: "Expand numeric features with PolynomialFeatures(degree=2) so Ridge Regression can model diminishing returns at high years of experience."
      },
      {
        stage: "Stage 4: Evaluate & Compare Models",
        detail: "Measure MAE, MAPE, and R² on the test set and compare Polynomial Ridge against Random Forest."
      },
      {
        stage: "Stage 5: Save & Benchmark Sample Profiles",
        detail: "Save the best pipeline and print salary predictions for junior and senior candidate profiles."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder, OrdinalEncoder, PolynomialFeatures
from sklearn.linear_model import Ridge
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error, r2_score


def generate_salary_data(n=1200, seed=7):
    rng = np.random.default_rng(seed)
    exp = rng.uniform(0, 22, n)
    role = rng.choice(
        ["Data Analyst", "Software Engineer", "ML Engineer", "Product Manager"],
        size=n,
        p=[0.25, 0.40, 0.20, 0.15],
    )
    edu = rng.choice(["Bachelor", "Master", "PhD"], size=n, p=[0.55, 0.35, 0.10])
    size = rng.choice(["Small", "Medium", "Enterprise"], size=n, p=[0.30, 0.40, 0.30])
    city = rng.choice(["Tier-3", "Tier-2", "Tier-1"], size=n, p=[0.25, 0.45, 0.30])

    role_base = np.select(
        [role == "Software Engineer", role == "ML Engineer", role == "Product Manager"],
        [72000, 82000, 78000],
        default=56000,
    )
    edu_add = np.select([edu == "Master", edu == "PhD"], [7500, 14000], default=0)
    size_mult = np.select([size == "Medium", size == "Enterprise"], [1.10, 1.22], default=1.0)
    city_mult = np.select([city == "Tier-2", city == "Tier-1"], [1.14, 1.32], default=1.0)

    # Diminishing returns curve for years of experience
    exp_curve = 9500 * np.sqrt(exp * 2.5) + 1800 * exp
    noise = rng.normal(0, 6500, n)
    salary = ((role_base + exp_curve + edu_add) * size_mult * city_mult + noise).clip(38000, 320000)

    return pd.DataFrame({
        "years_experience": np.round(exp, 1),
        "role": role,
        "education_level": edu,
        "company_size": size,
        "city_tier": city,
        "annual_salary_usd": np.round(salary, -2),
    })


def main():
    df = generate_salary_data()
    X = df.drop(columns=["annual_salary_usd"])
    y = df["annual_salary_usd"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    ord_cols = ["education_level", "company_size", "city_tier"]
    ord_categories = [
        ["Bachelor", "Master", "PhD"],
        ["Small", "Medium", "Enterprise"],
        ["Tier-3", "Tier-2", "Tier-1"],
    ]

    num_poly = Pipeline([
        ("poly", PolynomialFeatures(degree=2, include_bias=False)),
        ("scaler", StandardScaler()),
    ])

    preprocessor = ColumnTransformer([
        ("num", num_poly, ["years_experience"]),
        ("ord", OrdinalEncoder(categories=ord_categories), ord_cols),
        ("nom", OneHotEncoder(handle_unknown="ignore"), ["role"]),
    ])

    poly_ridge = Pipeline([("prep", preprocessor), ("model", Ridge(alpha=5.0))])
    rf = Pipeline([("prep", preprocessor), ("model", RandomForestRegressor(n_estimators=150, random_state=42))])

    for name, pipe in [("Polynomial Ridge", poly_ridge), ("Random Forest", rf)]:
        pipe.fit(X_train, y_train)
        preds = pipe.predict(X_test)
        mae = mean_absolute_error(y_test, preds)
        mape = mean_absolute_percentage_error(y_test, preds) * 100
        r2 = r2_score(y_test, preds)
        print(f"{name:18s} | MAE: \${mae:,.0f} | MAPE: {mape:.1f}% | R2: {r2:.3f}")

    poly_ridge.fit(X_train, y_train)
    joblib.dump(poly_ridge, "salary_estimator.joblib")

    candidate = pd.DataFrame([{
        "years_experience": 5.0,
        "role": "ML Engineer",
        "education_level": "Master",
        "company_size": "Enterprise",
        "city_tier": "Tier-1",
    }])
    print(f"Estimated offer: \${poly_ridge.predict(candidate)[0]:,.0f} / year")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "OrdinalEncoder(categories=ord_categories)",
        explanation: "Maps ordered concepts like Bachelor -> 0, Master -> 1, PhD -> 2 in the exact order you specify, instead of alphabetical order."
      },
      {
        section: "PolynomialFeatures(degree=2)",
        explanation: "Adds a squared experience term (years_experience²) so a linear model can fit a smooth curve rather than forcing a rigid straight line."
      },
      {
        section: "mean_absolute_percentage_error (MAPE)",
        explanation: "Expresses error as a percentage of salary (for example, 6.2%), which makes it easy to judge whether an error is large for junior vs. senior pay."
      },
      {
        section: "Ridge(alpha=5.0)",
        explanation: "Applies L2 regularization to stop polynomial terms from overfitting noisy survey entries."
      }
    ],
    evaluationAndResults: `
      <p>On the 240-person test set, you will typically observe:</p>
      <ul>
        <li><strong>Polynomial Ridge:</strong> MAE ≈ $7,200, MAPE ≈ 5.8%, R² ≈ 0.94.</li>
        <li><strong>Random Forest:</strong> MAE ≈ $7,900, MAPE ≈ 6.3%, R² ≈ 0.92.</li>
      </ul>
      <p>Polynomial Ridge smoothly extrapolates across experience levels and keeps average errors under 6%, which is well within normal salary-band negotiation margins.</p>
    `,
    commonErrors: [
      {
        error: "OrdinalEncoder sorting categories alphabetically ('Bachelor', 'Master', 'PhD' happens to be alphabetical, but 'Small', 'Medium', 'Enterprise' is NOT!)",
        solution: "Always pass explicit ordered lists via categories=[...] to OrdinalEncoder so 'Enterprise' is never ranked below 'Small'."
      },
      {
        error: "High variance when using degree=5 or degree=6 polynomial features",
        solution: "Stick to degree=2 or degree=3 for tabular features and pair them with Ridge regularization."
      }
    ],
    improvements: [
      "Add skill tags (Python, SQL, Kubernetes, PyTorch) as multi-hot binary columns to capture specialized pay premiums.",
      "Use Quantile Regression to return a 25th–75th percentile compensation band rather than a single dollar figure.",
      "Adjust historical survey salaries for inflation before combining multiple survey years."
    ],
    deploymentGuide: `
      <p>You can embed <code>salary_estimator.joblib</code> in an HR compensation calculator:</p>
      <ol>
        <li>Restrict dropdown inputs in your frontend to the exact valid categories used during training.</li>
        <li>Round predictions to the nearest $500 or $1,000 for cleaner presentation.</li>
        <li>Retrain quarterly as market compensation benchmarks shift.</li>
      </ol>
    `
  },

  {
    id: "proj-spam-email",
    number: 4,
    title: "Spam Email Detection",
    tier: "Beginner",
    duration: "2-3 hours",
    summary: "Classify emails as Spam or Legitimate (Ham) using TF-IDF text vectorization and Multinomial Naive Bayes / Logistic Regression.",
    problemStatement: `
      <p>Inboxes receive billions of phishing, scam, and promotional messages every day. Rule-based keyword filters ("block the word FREE") break easily when spammers misspell words or vary phrasing.</p>
      <p>You will build a natural language classification pipeline that reads raw email text and predicts whether a message is <strong>Spam (1)</strong> or <strong>Ham / Legitimate (0)</strong>.</p>
      <ul>
        <li><strong>Core Challenge:</strong> Machine learning models cannot read raw English sentences directly—they need words turned into numeric vectors first.</li>
        <li><strong>Precision Priority:</strong> Marking a real job offer or bank receipt as spam (a False Positive) is much worse for users than letting one promotional email slip into the inbox.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>By completing this project, you will build a fast text classifier that:</p>
      <ul>
        <li>Converts raw text into word &amp; 2-word phrase (n-gram) scores using <code>TfidfVectorizer</code>.</li>
        <li>Trains <strong>Multinomial Naive Bayes</strong> and <strong>Logistic Regression</strong> classifiers.</li>
        <li>Evaluates results with a <strong>Confusion Matrix</strong>, <strong>Precision</strong>, <strong>Recall</strong>, and <strong>F1-Score</strong>.</li>
      </ul>
    `,
    requiredConcepts: [
      "Binary Classification",
      "Bag of Words & TF-IDF Vectorization",
      "N-grams (Unigrams and Bigrams)",
      "Multinomial Naive Bayes",
      "Confusion Matrix, Precision & Recall"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Email & SMS Spam Classification Corpus",
      source: "SMS Spam Collection / Enron-inspired text dataset (self-contained generator included)",
      size: "1,200 labeled messages (balanced Ham & Spam)",
      features: "text (raw email subject and body string)",
      target: "label (0 = Ham / Legitimate, 1 = Spam)"
    },
    folderStructure: `spam-email-detector/
├── data/
│   └── emails.csv
├── models/
│   └── spam_classifier.joblib
├── train_spam.py
├── test_inbox.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Load & Inspect Email Text",
        detail: "Check class balance (how many spam vs. ham messages exist) and inspect sample message lengths."
      },
      {
        stage: "Stage 2: Stratified Train / Test Split",
        detail: "Use stratify=y in train_test_split so both train and test sets have the exact same spam ratio."
      },
      {
        stage: "Stage 3: Vectorize Text with TF-IDF",
        detail: "Configure TfidfVectorizer(ngram_range=(1, 2), stop_words='english') to score important single words and two-word phrases."
      },
      {
        stage: "Stage 4: Train Naive Bayes & Logistic Regression",
        detail: "Fit both classifiers inside a Pipeline and inspect the Confusion Matrix and Classification Report."
      },
      {
        stage: "Stage 5: Tune Decision Threshold & Predict Live Emails",
        detail: "Use predict_proba() so you can require high confidence (e.g., > 0.70) before sending an email to the spam folder."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, confusion_matrix


def create_email_corpus(n_each=400, seed=42):
    rng = np.random.default_rng(seed)
    spam_templates = [
        "URGENT! You won a FREE {prize}! Click now to claim your cash reward.",
        "Limited time offer: get 90% discount on luxury watches, act fast!",
        "Congratulations winner! Verify your bank account immediately for {prize}.",
        "Make \$5000 per week working from home! No experience needed, reply now.",
        "Your package delivery failed. Pay small \$2 fee at verify-link to reschedule.",
        "Exclusive crypto investment guaranteed 300% returns in 48 hours!",
    ]
    ham_templates = [
        "Hi team, please find the Q3 project schedule attached for tomorrow's meeting.",
        "Hey, are we still meeting for lunch at 12:30 near the office?",
        "Your monthly electricity statement is ready to view in your customer portal.",
        "Reminder: dentist appointment confirmed for Thursday at 10:00 AM.",
        "Thanks for sending the Python pull request. I left two small review comments.",
        "Flight confirmation: your boarding pass and itinerary are included below.",
    ]
    prizes = ["gift card", "iPhone", "vacation voucher", "cash bonus"]

    texts, labels = [], []
    for _ in range(n_each):
        t = rng.choice(spam_templates).format(prize=rng.choice(prizes))
        if rng.random() < 0.4:
            t += " Reply STOP or click http://promo-offer.example"
        texts.append(t)
        labels.append(1)

        h = rng.choice(ham_templates)
        if rng.random() < 0.4:
            h += " Best regards, Alex"
        texts.append(h)
        labels.append(0)

    df = pd.DataFrame({"text": texts, "label": labels})
    return df.sample(frac=1, random_state=seed).reset_index(drop=True)


def main():
    df = create_email_corpus()
    X_train, X_test, y_train, y_test = train_test_split(
        df["text"], df["label"], test_size=0.25, stratify=df["label"], random_state=42
    )

    nb_pipe = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), stop_words="english", max_features=3000)),
        ("clf", MultinomialNB(alpha=0.5)),
    ])
    lr_pipe = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), stop_words="english", max_features=3000)),
        ("clf", LogisticRegression(max_iter=1000)),
    ])

    for name, pipe in [("Naive Bayes", nb_pipe), ("Logistic Regression", lr_pipe)]:
        pipe.fit(X_train, y_train)
        preds = pipe.predict(X_test)
        print(f"=== {name} ===")
        print("Confusion Matrix:\\n", confusion_matrix(y_test, preds))
        print(classification_report(y_test, preds, target_names=["Ham", "Spam"]))

    lr_pipe.fit(X_train, y_train)
    joblib.dump(lr_pipe, "spam_classifier.joblib")

    new_emails = [
        "Hi Sarah, can you review the slides before Friday's client call?",
        "CONGRATS! Claim your FREE cash bonus now by clicking this link!",
    ]
    probs = lr_pipe.predict_proba(new_emails)[:, 1]
    for msg, p in zip(new_emails, probs):
        verdict = "SPAM" if p >= 0.70 else "INBOX"
        print(f"[{verdict} | spam_prob={p:.2f}] {msg}")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "TfidfVectorizer(ngram_range=(1, 2))",
        explanation: "Turns each email into numbers measuring how important each word (like 'urgent') and two-word phrase (like 'claim free') is compared to the whole corpus."
      },
      {
        section: "stratify=df['label']",
        explanation: "Guarantees that the 25% test split contains the exact same ratio of spam and normal emails as the training data."
      },
      {
        section: "MultinomialNB vs. LogisticRegression",
        explanation: "Naive Bayes is ultra-fast for word counts, while Logistic Regression weights phrases flexibly and often outputs better-calibrated spam probabilities."
      },
      {
        section: "Custom Probability Threshold (p >= 0.70)",
        explanation: "Instead of blindly using 0.50, raising the spam threshold to 0.70 protects users from accidentally losing important legitimate emails."
      }
    ],
    evaluationAndResults: `
      <p>On clean/template test emails, both models reach near 99–100% F1-score; on messy real-world corpora like the UCI SMS Spam dataset, you can expect:</p>
      <ul>
        <li><strong>Precision (Spam):</strong> ~97–98% (very few legitimate emails wrongly flagged).</li>
        <li><strong>Recall (Spam):</strong> ~92–95% (nearly all spam caught).</li>
      </ul>
      <p>Inspecting the confusion matrix shows exactly how many legitimate emails were falsely flagged (top-right cell) versus missed spam (bottom-left cell).</p>
    `,
    commonErrors: [
      {
        error: "ValueError: empty vocabulary; perhaps the documents only contain stop words",
        solution: "Do not pass a list of single-character strings or only stop words; check that X_train is a 1D Series of raw strings (df['text']), not a 2D DataFrame (df[['text']])."
      },
      {
        error: "Fitting TfidfVectorizer separately on train and test data",
        solution: "Always put TfidfVectorizer inside a Pipeline so transform() uses the exact vocabulary learned from training emails."
      }
    ],
    improvements: [
      "Add metadata features alongside text: number of exclamation marks, percentage of UPPERCASE letters, and presence of URLs.",
      "Replace simple word TF-IDF with character n-grams (analyzer='char_wb', ngram_range=(3, 5)) to catch obfuscated spam like 'FR33 C@SH'.",
      "Train on the real public UCI SMS Spam Collection or Enron-Spam dataset for richer vocabulary."
    ],
    deploymentGuide: `
      <p>Load <code>spam_classifier.joblib</code> inside an email filter microservice:</p>
      <ol>
        <li>Concatenate subject and body text into a single string.</li>
        <li>Call <code>spam_prob = model.predict_proba([email_text])[0][1]</code>.</li>
        <li>Route <code>spam_prob &gt;= 0.75</code> to Spam, <code>0.45–0.75</code> to Promotions/Review, and below <code>0.45</code> to Inbox.</li>
      </ol>
    `
  },

  {
    id: "proj-customer-churn",
    number: 5,
    title: "Customer Churn Prediction",
    tier: "Intermediate",
    duration: "3-4 hours",
    summary: "Predict which subscription customers are likely to cancel next month using imbalanced classification, ROC-AUC, and threshold tuning.",
    problemStatement: `
      <p>Winning a new telecom or SaaS customer costs 5 to 7 times more than keeping an existing one. If a retention team knows 30 days ahead which subscribers are about to cancel ("churn"), they can offer targeted discounts or support calls.</p>
      <p>You will build a binary classifier predicting whether a subscriber will <strong>churn (1)</strong> or <strong>stay (0)</strong> using contract length, monthly charges, tenure, support tickets, and payment method.</p>
      <ul>
        <li><strong>Real-World Imbalance:</strong> Usually only 15–25% of users churn. A lazy model predicting "Nobody churns" looks 80% accurate while catching zero cancellations!</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will deliver a retention-scoring system that:</p>
      <ul>
        <li>Handles class imbalance using <code>class_weight="balanced"</code> instead of plain accuracy.</li>
        <li>Evaluates ranking quality with <strong>ROC-AUC</strong> and <strong>Precision-Recall AUC</strong>.</li>
        <li>Selects an optimal probability cutoff based on retention campaign costs (discount cost vs. saved customer value).</li>
      </ul>
    `,
    requiredConcepts: [
      "Class Imbalance & class_weight='balanced'",
      "ROC-AUC & PR-AUC Curves",
      "Precision vs. Recall Trade-Off",
      "Decision Threshold Tuning",
      "Tree-Based Feature Importance"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Telco / SaaS Subscription Churn Dataset",
      source: "IBM Telco Customer Churn inspired synthetic dataset (self-contained)",
      size: "2,000 customer accounts, 8 features",
      features: "tenure_months, monthly_charges, contract_type, support_tickets_90d, payment_method, auto_pay, tech_support, usage_drop_pct",
      target: "churn (0 = Retained, 1 = Cancelled)"
    },
    folderStructure: `customer-churn-ml/
├── data/
│   └── telco_churn.csv
├── models/
│   └── churn_pipeline.joblib
├── src/
│   ├── train_churn.py
│   └── score_retention.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Inspect Churn Rate & Segments",
        detail: "Check overall churn rate (~22%) and verify how month-to-month contracts and high support ticket counts correlate with cancellation."
      },
      {
        stage: "Stage 2: Build Leakage-Free Preprocessing",
        detail: "Scale numeric fields and one-hot encode contract type and payment method inside a ColumnTransformer."
      },
      {
        stage: "Stage 3: Train Balanced Classifiers",
        detail: "Compare LogisticRegression(class_weight='balanced') with RandomForestClassifier(class_weight='balanced') and HistGradientBoostingClassifier."
      },
      {
        stage: "Stage 4: Evaluate with ROC-AUC & PR-AUC",
        detail: "Compute ROC-AUC, Average Precision, and F1-score instead of misleading raw accuracy."
      },
      {
        stage: "Stage 5: Optimize Business Threshold",
        detail: "Sweep probability thresholds (0.30 to 0.70) to pick the cutoff that maximizes net profit from retention offers."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.metrics import roc_auc_score, average_precision_score, f1_score, classification_report


def make_churn_data(n=2000, seed=42):
    rng = np.random.default_rng(seed)
    tenure = rng.integers(1, 72, n)
    monthly = rng.normal(68, 22, n).clip(20, 140)
    contract = rng.choice(["Month-to-month", "One year", "Two year"], size=n, p=[0.55, 0.25, 0.20])
    tickets = rng.poisson(1.2, n).clip(0, 8)
    auto_pay = rng.choice(["Yes", "No"], size=n, p=[0.58, 0.42])
    usage_drop = rng.normal(5, 18, n).clip(-40, 70)

    # Log-odds formula driving churn probability
    logit = (
        -1.5
        - 0.032 * tenure
        + 0.018 * (monthly - 60)
        + np.where(contract == "Month-to-month", 1.15, np.where(contract == "One year", 0.2, -0.6))
        + 0.35 * tickets
        + np.where(auto_pay == "No", 0.45, 0.0)
        + 0.025 * usage_drop
    )
    prob = 1 / (1 + np.exp(-logit))
    churn = (rng.random(n) < prob).astype(int)

    return pd.DataFrame({
        "tenure_months": tenure,
        "monthly_charges": np.round(monthly, 2),
        "contract_type": contract,
        "support_tickets_90d": tickets,
        "auto_pay": auto_pay,
        "usage_drop_pct": np.round(usage_drop, 1),
        "churn": churn,
    })


def main():
    df = make_churn_data()
    print(f"Overall churn rate: {df['churn'].mean():.1%}")

    X = df.drop(columns=["churn"])
    y = df["churn"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, stratify=y, random_state=42
    )

    num_cols = ["tenure_months", "monthly_charges", "support_tickets_90d", "usage_drop_pct"]
    cat_cols = ["contract_type", "auto_pay"]

    prep = ColumnTransformer([
        ("num", StandardScaler(), num_cols),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
    ])

    models = {
        "Logistic (Balanced)": LogisticRegression(class_weight="balanced", max_iter=1000),
        "Random Forest (Balanced)": RandomForestClassifier(
            n_estimators=200, max_depth=8, class_weight="balanced", random_state=42
        ),
        "Gradient Boosting": GradientBoostingClassifier(random_state=42),
    }

    best_pipe, best_auc = None, 0.0
    for name, clf in models.items():
        pipe = Pipeline([("prep", prep), ("clf", clf)])
        pipe.fit(X_train, y_train)
        probs = pipe.predict_proba(X_test)[:, 1]
        roc = roc_auc_score(y_test, probs)
        pr = average_precision_score(y_test, probs)
        f1 = f1_score(y_test, (probs >= 0.50).astype(int))
        print(f"{name:26s} | ROC-AUC: {roc:.3f} | PR-AUC: {pr:.3f} | F1@0.5: {f1:.3f}")
        if roc > best_auc:
            best_pipe, best_auc = pipe, roc

    # Threshold tuning for retention outreach
    test_probs = best_pipe.predict_proba(X_test)[:, 1]
    best_th, best_f1 = 0.5, 0.0
    for th in np.arange(0.25, 0.75, 0.05):
        score = f1_score(y_test, (test_probs >= th).astype(int))
        if score > best_f1:
            best_th, best_f1 = th, score

    print(f"Best threshold: {best_th:.2f} (F1={best_f1:.3f})")
    print(classification_report(y_test, (test_probs >= best_th).astype(int), target_names=["Stay", "Churn"]))
    joblib.dump({"model": best_pipe, "threshold": float(best_th)}, "churn_pipeline.joblib")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "class_weight='balanced'",
        explanation: "Automatically increases the penalty when the model misses a minority-class churner, preventing it from ignoring cancellations."
      },
      {
        section: "roc_auc_score & average_precision_score",
        explanation: "ROC-AUC checks whether true churners receive higher risk probabilities than loyal customers across every possible cutoff."
      },
      {
        section: "Threshold Sweep Loop",
        explanation: "Tests probability cutoffs from 0.25 to 0.70 so your business can tune how aggressively to flag at-risk accounts."
      },
      {
        section: "Saving Both Model & Threshold",
        explanation: "Stores both the fitted pipeline and the chosen cutoff in one joblib dictionary so production scoring matches evaluation."
      }
    ],
    evaluationAndResults: `
      <p>On the 400 unseen customer accounts (~28% churn rate), typical metrics are:</p>
      <ul>
        <li><strong>ROC-AUC:</strong> ~0.81–0.84 across Gradient Boosting and Balanced Logistic Regression.</li>
        <li><strong>Recall (Churn):</strong> ~75–80% after tuning the threshold (meaning 4 out of 5 cancelling users are caught early).</li>
      </ul>
      <p>Top churn drivers are usually <strong>month-to-month contracts</strong>, <strong>short tenure</strong>, and <strong>rising support tickets</strong>.</p>
    `,
    commonErrors: [
      {
        error: "Reporting 82% accuracy on a dataset with 18% churn and thinking the model is great",
        solution: "Always inspect ROC-AUC, PR-AUC, and Recall on the Churn=1 class; a dummy model predicting all zeros gets 82% accuracy with 0% recall."
      },
      {
        error: "Including 'cancellation_reason' or 'account_close_date' in features",
        solution: "That is target leakage—those columns only exist after a customer already cancelled. Only use signals known before renewal."
      }
    ],
    improvements: [
      "Apply SMOTE (from imbalanced-learn) only inside the training folds if churn is under 5%.",
      "Group customers into High / Medium / Low risk buckets so CRM teams prioritize high-value accounts first.",
      "Calibrate predicted probabilities using CalibratedClassifierCV so a 0.70 risk truly means a 70% cancellation chance."
    ],
    deploymentGuide: `
      <p>Run batch scoring weekly or nightly on active subscribers:</p>
      <ol>
        <li>Pull active accounts from your billing database into a DataFrame.</li>
        <li>Load <code>churn_pipeline.joblib</code> and compute <code>risk = model.predict_proba(df)[:, 1]</code>.</li>
        <li>Push accounts with <code>risk &gt;= threshold</code> into your CRM outreach queue with top risk factors attached.</li>
      </ol>
    `
  },

  {
    id: "proj-credit-risk",
    number: 6,
    title: "Credit Risk Prediction",
    tier: "Intermediate",
    duration: "3-4 hours",
    summary: "Score loan applicants for default risk using debt-to-income ratios, credit history, probability calibration, and cost-sensitive decision rules.",
    problemStatement: `
      <p>Banks and fintech lenders must decide quickly whether to approve or decline a loan application. Approving a borrower who defaults loses principal capital, while declining reliable borrowers loses interest revenue.</p>
      <p>You will build a credit-scoring classifier that predicts the probability of <strong>loan default (1)</strong> versus <strong>full repayment (0)</strong> based on income, loan amount, credit score, employment length, and debt-to-income ratio.</p>
      <ul>
        <li><strong>Explainability Matters:</strong> Financial regulators often require clear, auditable reasons when credit is denied.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a calibrated credit-risk model that:</p>
      <ul>
        <li>Engineers classic financial ratios like <code>loan_to_income</code> and <code>estimated_emi_ratio</code>.</li>
        <li>Calibrates output probabilities using <code>CalibratedClassifierCV</code> so predicted risk matches real default rates.</li>
        <li>Evaluates risk separation using <strong>ROC-AUC</strong>, <strong>Brier Score</strong> (probability accuracy), and <strong>KS Statistic</strong>.</li>
      </ul>
    `,
    requiredConcepts: [
      "Probability Calibration (CalibratedClassifierCV)",
      "Brier Score Loss",
      "Financial Ratio Feature Engineering",
      "Cost-Sensitive Classification",
      "Model Interpretability (Coefficients / Feature Importance)"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Consumer Loan Default & Credit Scoring Dataset",
      source: "LendingClub / German Credit inspired synthetic generator",
      size: "2,500 loan applications, 7 raw features + 2 engineered ratios",
      features: "annual_income, loan_amount, interest_rate, credit_score, employment_years, existing_debt, home_ownership",
      target: "default (0 = Paid Back, 1 = Defaulted)"
    },
    folderStructure: `credit-risk-scoring/
├── data/
│   └── loans.csv
├── models/
│   └── credit_scorer.joblib
├── train_credit_model.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Engineer Financial Ratios",
        detail: "Create loan_to_income and debt_to_income features—banks care far more about debt relative to income than raw loan size alone."
      },
      {
        stage: "Stage 2: Preprocess Numeric & Ownership Fields",
        detail: "Impute missing employment years, scale numeric ratios, and one-hot encode home ownership (Rent, Mortgage, Own)."
      },
      {
        stage: "Stage 3: Train & Calibrate Risk Classifier",
        detail: "Wrap a HistGradientBoostingClassifier inside CalibratedClassifierCV(method='isotonic', cv=3) so probabilities are trustworthy."
      },
      {
        stage: "Stage 4: Measure Ranking & Calibration Quality",
        detail: "Check ROC-AUC (ranking borrowers from safest to riskiest) and Brier Score (how close predicted probabilities are to true default frequencies)."
      },
      {
        stage: "Stage 5: Assign Credit Grades (A–D)",
        detail: "Convert raw default probabilities into clear risk tiers (Approve / Manual Review / Decline)."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.calibration import CalibratedClassifierCV
from sklearn.metrics import roc_auc_score, brier_score_loss


def generate_loan_data(n=2500, seed=101):
    rng = np.random.default_rng(seed)
    income = rng.lognormal(mean=10.9, sigma=0.45, size=n).clip(20000, 350000)
    loan_amt = rng.uniform(3000, 45000, n)
    credit_score = rng.normal(680, 65, n).clip(450, 850)
    emp_years = rng.exponential(5.0, n).clip(0, 30)
    existing_debt = income * rng.uniform(0.05, 0.45, n)
    interest_rate = (22.0 - 0.02 * (credit_score - 450) + rng.normal(0, 1.5, n)).clip(5.0, 28.0)
    home = rng.choice(["RENT", "MORTGAGE", "OWN"], size=n, p=[0.45, 0.40, 0.15])

    lti = loan_amt / income
    dti = existing_debt / income
    logit = (
        -2.2
        + 3.2 * lti
        + 2.4 * dti
        - 0.015 * (credit_score - 650)
        + 0.08 * (interest_rate - 12.0)
        - 0.04 * emp_years
        + np.where(home == "RENT", 0.3, 0.0)
    )
    prob = 1 / (1 + np.exp(-logit))
    default = (rng.random(n) < prob).astype(int)

    df = pd.DataFrame({
        "annual_income": np.round(income, 0),
        "loan_amount": np.round(loan_amt, 0),
        "interest_rate": np.round(interest_rate, 2),
        "credit_score": np.round(credit_score, 0),
        "employment_years": np.round(emp_years, 1),
        "existing_debt": np.round(existing_debt, 0),
        "home_ownership": home,
        "default": default,
    })
    df.loc[rng.random(n) < 0.03, "employment_years"] = np.nan
    return df


def engineer_ratios(df):
    out = df.copy()
    out["loan_to_income"] = out["loan_amount"] / np.maximum(out["annual_income"], 1)
    out["debt_to_income"] = out["existing_debt"] / np.maximum(out["annual_income"], 1)
    return out


def risk_tier(pd_prob):
    if pd_prob < 0.10:
        return "Grade A (Auto-Approve)"
    if pd_prob < 0.22:
        return "Grade B (Standard Review)"
    if pd_prob < 0.38:
        return "Grade C (Higher Interest / Manual)"
    return "Grade D (Decline)"


def main():
    df = engineer_ratios(generate_loan_data())
    print(f"Historical default rate: {df['default'].mean():.1%}")

    X = df.drop(columns=["default"])
    y = df["default"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, stratify=y, random_state=42
    )

    num_cols = [
        "annual_income", "loan_amount", "interest_rate", "credit_score",
        "employment_years", "existing_debt", "loan_to_income", "debt_to_income"
    ]
    cat_cols = ["home_ownership"]

    prep = ColumnTransformer([
        ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), num_cols),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols),
    ])

    base_clf = Pipeline([
        ("prep", prep),
        ("gb", HistGradientBoostingClassifier(max_depth=5, learning_rate=0.06, random_state=42)),
    ])
    calibrated_clf = CalibratedClassifierCV(base_clf, method="isotonic", cv=3)
    calibrated_clf.fit(X_train, y_train)

    test_pd = calibrated_clf.predict_proba(X_test)[:, 1]
    auc = roc_auc_score(y_test, test_pd)
    brier = brier_score_loss(y_test, test_pd)
    print(f"Test ROC-AUC: {auc:.3f} | Brier Score (lower is better): {brier:.4f}")

    joblib.dump(calibrated_clf, "credit_scorer.joblib")

    applicant = engineer_ratios(pd.DataFrame([{
        "annual_income": 78000,
        "loan_amount": 15000,
        "interest_rate": 11.5,
        "credit_score": 710,
        "employment_years": 4.5,
        "existing_debt": 12000,
        "home_ownership": "MORTGAGE",
    }]))
    pd_est = calibrated_clf.predict_proba(applicant)[0, 1]
    print(f"Applicant PD: {pd_est:.1%} -> {risk_tier(pd_est)}")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "engineer_ratios()",
        explanation: "Computes loan_to_income and debt_to_income, turning raw dollar figures into standardized affordability ratios."
      },
      {
        section: "CalibratedClassifierCV(method='isotonic')",
        explanation: "Adjusts raw tree scores so that when the model predicts a 15% Probability of Default (PD), roughly 15 out of 100 similar borrowers actually default."
      },
      {
        section: "brier_score_loss",
        explanation: "Measures the mean squared error between predicted default probabilities and actual 0/1 outcomes—lower scores prove well-calibrated probabilities."
      },
      {
        section: "risk_tier()",
        explanation: "Translates continuous default probabilities into actionable underwriting bands (Grades A through D) that loan officers can use directly."
      }
    ],
    evaluationAndResults: `
      <p>On the 500-loan test set (~21% historical default rate):</p>
      <ul>
        <li><strong>ROC-AUC:</strong> ~0.82–0.85, clearly separating low-risk Grade A borrowers from high-risk Grade D applicants.</li>
        <li><strong>Brier Score:</strong> ~0.125, indicating reliable probability estimates suitable for pricing interest rates.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Using uncalibrated tree probabilities directly to calculate expected financial loss",
        solution: "Tree ensembles and SVMs often push probabilities away from 0 and 1; always calibrate with CalibratedClassifierCV before using probabilities in dollar-risk formulas."
      },
      {
        error: "Including prohibited or biased demographic attributes (gender, race) in training features",
        solution: "Audit feature lists carefully and remove protected attributes to meet fair-lending compliance."
      }
    ],
    improvements: [
      "Add monotonic constraints in HistGradientBoostingClassifier so higher credit scores never increase predicted default risk.",
      "Compute the Kolmogorov–Smirnov (KS) statistic and Weight of Evidence (WoE) scorecard tables used in banking.",
      "Generate per-applicant adverse-action reason codes with SHAP."
    ],
    deploymentGuide: `
      <p>Deploy as an internal underwriting REST service:</p>
      <ol>
        <li>Compute <code>engineer_ratios()</code> on verified applicant data from credit bureaus.</li>
        <li>Score default probability with <code>credit_scorer.joblib</code> and log both the score and the model version for regulatory auditing.</li>
        <li>Route borderline Grade B/C applications to human underwriters.</li>
      </ol>
    `
  },

  {
    id: "proj-customer-segmentation",
    number: 7,
    title: "Customer Segmentation",
    tier: "Intermediate",
    duration: "2-3 hours",
    summary: "Group shoppers into distinct behavioral personas using RFM features, K-Means clustering, Elbow & Silhouette analysis, and PCA.",
    problemStatement: `
      <p>Sending the same marketing email to every customer wastes budget: VIP frequent buyers want loyalty perks, bargain hunters want coupons, and inactive shoppers need win-back reminders.</p>
      <p>Unlike supervised projects, there is <strong>no target label</strong> here. You will use <strong>unsupervised clustering</strong> to discover natural shopper segments from purchase history.</p>
      <ul>
        <li><strong>RFM Framework:</strong> Summarize raw orders into <strong>Recency</strong> (days since last order), <strong>Frequency</strong> (total orders), and <strong>Monetary</strong> (total spend).</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build an unsupervised segmentation pipeline that:</p>
      <ul>
        <li>Transforms skewed spend and frequency metrics using <code>np.log1p</code> and <code>StandardScaler</code>.</li>
        <li>Tests multiple cluster counts (<code>k = 2..8</code>) and selects the best <code>k</code> using the <strong>Silhouette Score</strong>.</li>
        <li>Profiles each resulting cluster with plain-English marketing names (e.g., Champions, At-Risk, New Shoppers).</li>
      </ul>
    `,
    requiredConcepts: [
      "Unsupervised Learning (No Labels)",
      "RFM Feature Engineering (Recency, Frequency, Monetary)",
      "Feature Scaling Before Distance Calculation",
      "K-Means Clustering & Centroids",
      "Elbow Method & Silhouette Score"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "E-Commerce Customer RFM Dataset",
      source: "Online Retail / E-commerce order log synthetic generator",
      size: "1,500 customers summarized from order history",
      features: "recency_days, order_frequency, total_spend_usd, avg_basket_usd, return_rate",
      target: "None (Unsupervised — outputs cluster_id and persona label)"
    },
    folderStructure: `customer-segmentation/
├── data/
│   └── customer_rfm.csv
├── models/
│   └── rfm_kmeans.joblib
├── segment_customers.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Build RFM Customer Table",
        detail: "Aggregate shopping behavior into Recency (days since last purchase), Frequency (number of orders), and Monetary (total dollars spent)."
      },
      {
        stage: "Stage 2: Log-Transform & Scale Features",
        detail: "Since K-Means relies on Euclidean distance, apply log1p to skewed spend/frequency and standardize all columns to mean 0, variance 1."
      },
      {
        stage: "Stage 3: Choose Optimal k via Silhouette Score",
        detail: "Fit KMeans for k from 2 to 7 and compute both inertia (Elbow) and Silhouette Score to pick clean, well-separated groups."
      },
      {
        stage: "Stage 4: Inspect Cluster Profiles",
        detail: "Group customers by cluster_id and inspect mean Recency, Frequency, and Spend to name each persona."
      },
      {
        stage: "Stage 5: Assign New Customers in Production",
        detail: "Save the scaling + K-Means pipeline and label incoming customers automatically."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.preprocessing import FunctionTransformer, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score


def make_rfm_data(n=1500, seed=42):
    rng = np.random.default_rng(seed)
    # 4 natural underlying shopper archetypes
    group = rng.choice([0, 1, 2, 3], size=n, p=[0.20, 0.35, 0.25, 0.20])

    recency = np.where(
        group == 0, rng.integers(1, 20, n),
        np.where(group == 1, rng.integers(15, 65, n),
        np.where(group == 2, rng.integers(90, 220, n), rng.integers(5, 45, n)))
    )
    freq = np.where(
        group == 0, rng.integers(12, 35, n),
        np.where(group == 1, rng.integers(4, 11, n),
        np.where(group == 2, rng.integers(1, 4, n), rng.integers(1, 3, n)))
    )
    avg_order = np.where(
        group == 0, rng.normal(130, 30, n),
        np.where(group == 1, rng.normal(75, 20, n),
        np.where(group == 2, rng.normal(55, 15, n), rng.normal(180, 40, n)))
    ).clip(15, 400)

    monetary = freq * avg_order
    return pd.DataFrame({
        "recency_days": recency,
        "order_frequency": freq,
        "total_spend_usd": np.round(monetary, 2),
        "avg_basket_usd": np.round(avg_order, 2),
    })


def main():
    df = make_rfm_data()
    feature_cols = ["recency_days", "order_frequency", "total_spend_usd", "avg_basket_usd"]
    X = df[feature_cols]

    prep = Pipeline([
        ("log", FunctionTransformer(np.log1p, validate=False)),
        ("scaler", StandardScaler()),
    ])
    X_scaled = prep.fit_transform(X)

    best_k, best_sil = 2, -1.0
    print("Searching for optimal number of clusters k...")
    for k in range(2, 8):
        km = KMeans(n_clusters=k, n_init=15, random_state=42)
        labels = km.fit_predict(X_scaled)
        sil = silhouette_score(X_scaled, labels)
        print(f"k={k} | Inertia: {km.inertia_:8.1f} | Silhouette: {sil:.3f}")
        if sil > best_sil:
            best_k, best_sil = k, sil

    final_pipe = Pipeline([
        ("prep", prep),
        ("kmeans", KMeans(n_clusters=best_k, n_init=20, random_state=42)),
    ])
    df["cluster"] = final_pipe.fit_predict(X)

    summary = df.groupby("cluster")[feature_cols].mean().round(1)
    summary["customer_count"] = df["cluster"].value_counts()
    print("\\nCluster Profiles (Mean Values):")
    print(summary)

    joblib.dump(final_pipe, "rfm_kmeans.joblib")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "FunctionTransformer(np.log1p) + StandardScaler()",
        explanation: "Compresses extreme high-spending outliers with log1p, then puts Recency, Frequency, and Spend on the same standard-deviation scale so dollars do not overwhelm order counts."
      },
      {
        section: "silhouette_score(X_scaled, labels)",
        explanation: "Scores from -1 to +1 how tightly packed each cluster is compared to neighboring clusters. Higher scores indicate clearer customer groups."
      },
      {
        section: "n_init=20",
        explanation: "Runs K-Means from 20 different random starting centers and keeps the tightest result so you do not get trapped in a poor split."
      },
      {
        section: "df.groupby('cluster').mean()",
        explanation: "Summarizes average recency, frequency, and spend per cluster so marketing teams can translate Cluster 0, 1, 2, 3 into clear personas."
      }
    ],
    evaluationAndResults: `
      <p>The Silhouette search cleanly identifies <strong>k = 4</strong> (Silhouette Score ≈ 0.44–0.50), uncovering four practical segments:</p>
      <ul>
        <li><strong>Champions:</strong> Low recency (~10 days), high frequency (~23 orders), highest total spend (~$3,000).</li>
        <li><strong>Loyal Regulars:</strong> Moderate recency (~40 days), steady orders (~7 orders).</li>
        <li><strong>High-Ticket Newcomers:</strong> Recent first/second orders with big average baskets (~$180).</li>
        <li><strong>Hibernating / At-Risk:</strong> Long recency (~150+ days), low frequency—ideal for win-back coupons.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Running K-Means without StandardScaler",
        solution: "Because total_spend_usd ranges up to 5,000 while order_frequency ranges 1–30, unscaled K-Means clusters purely on dollars and ignores recency and frequency."
      },
      {
        error: "Choosing k solely by lowest inertia",
        solution: "Inertia always drops as k increases. Use the Elbow bend together with Silhouette Score and business usefulness."
      }
    ],
    improvements: [
      "Project clusters onto 2D using PCA(n_components=2) to visualize segment separation on a scatter plot.",
      "Try Gaussian Mixture Models (GMM) or HDBSCAN when clusters have unequal sizes or soft boundaries.",
      "Track how customers migrate between segments month over month."
    ],
    deploymentGuide: `
      <p>Use <code>rfm_kmeans.joblib</code> inside a weekly analytics job:</p>
      <ol>
        <li>Recompute RFM metrics per customer from the last 12 months of orders.</li>
        <li>Call <code>cluster_id = model.predict(rfm_df)</code> and map each ID to its persona name.</li>
        <li>Sync persona tags into your email/CRM platform for targeted campaigns.</li>
      </ol>
    `
  },

  {
    id: "proj-sales-forecasting",
    number: 8,
    title: "Sales Forecasting",
    tier: "Intermediate",
    duration: "3-4 hours",
    summary: "Forecast future daily retail revenue using calendar features, lag/rolling window statistics, and chronological time-series validation.",
    problemStatement: `
      <p>Retail stores lose money both when shelves run empty (lost sales) and when warehouses over-order perishable goods (waste). Accurate daily or weekly sales forecasts solve both problems.</p>
      <p>You will forecast daily store revenue by turning a chronological time series into a supervised tabular dataset with <strong>calendar signals</strong> (day of week, month, holidays) and <strong>lag features</strong> (sales 7 days ago, 14-day rolling average).</p>
      <ul>
        <li><strong>Golden Rule of Time Series:</strong> NEVER randomly shuffle rows with standard <code>train_test_split</code>—that lets the model peek into future weeks to predict the past!</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a time-aware forecasting pipeline that:</p>
      <ul>
        <li>Extracts cyclical calendar indicators (day of week, weekend flag, month, trend index).</li>
        <li>Builds <strong>lagged sales</strong> (<code>lag_7</code>, <code>lag_14</code>) and <strong>shifted rolling means</strong> without future data leakage.</li>
        <li>Validates strictly forward in time using <code>TimeSeriesSplit</code> and beats a simple seasonal naive baseline.</li>
      </ul>
    `,
    requiredConcepts: [
      "Chronological Train / Test Splitting (No Shuffling)",
      "TimeSeriesSplit Cross-Validation",
      "Lag & Rolling Window Feature Engineering",
      "Seasonal Naive Baseline Comparison",
      "Seasonality & Trend Decomposition"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Daily Retail Store Revenue Time Series",
      source: "Rossmann / Walmart store sales style synthetic 3-year series",
      size: "1,095 daily observations (3 full years)",
      features: "date, promo_active, day_of_week, month, is_weekend, lag_7, lag_14, roll_mean_7, roll_mean_28",
      target: "daily_sales_usd (continuous daily store revenue)"
    },
    folderStructure: `sales-forecasting/
├── data/
│   └── daily_sales.csv
├── models/
│   └── sales_forecaster.joblib
├── forecast_sales.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Generate/Load Chronological Daily Sales",
        detail: "Sort records strictly by date and inspect weekly peaks (weekends) and yearly peaks (holiday season)."
      },
      {
        stage: "Stage 2: Create Safe Lag & Rolling Features",
        detail: "Always shift(1) or shift(7) before computing rolling averages so today's target never leaks into today's rolling window."
      },
      {
        stage: "Stage 3: Chronological Split & TimeSeriesSplit",
        detail: "Hold out the final 90 days as the test horizon and verify stability across expanding training folds."
      },
      {
        stage: "Stage 4: Beat the Seasonal Naive Baseline",
        detail: "Compare GradientBoostingRegressor against a naive baseline ('predict today equals last week's same weekday')."
      },
      {
        stage: "Stage 5: Forecast Next 7 Days",
        detail: "Evaluate MAE and MAPE on the final 90 days and output next-week sales predictions."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import TimeSeriesSplit
from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error


def make_daily_sales(days=1095, seed=42):
    rng = np.random.default_rng(seed)
    dates = pd.date_range("2022-01-01", periods=days, freq="D")
    t = np.arange(days)

    trend = 4200 + 0.85 * t
    weekly = np.where(dates.dayofweek >= 5, 950, 0) + np.where(dates.dayofweek == 4, 420, 0)
    yearly = 650 * np.sin(2 * np.pi * dates.dayofyear / 365.25 - 1.2)
    promo = (rng.random(days) < 0.18).astype(int)
    promo_lift = promo * 780
    noise = rng.normal(0, 210, days)

    sales = (trend + weekly + yearly + promo_lift + noise).clip(1500, None)
    return pd.DataFrame({
        "date": dates,
        "promo_active": promo,
        "daily_sales_usd": np.round(sales, 2),
    })


def build_time_features(df):
    out = df.sort_values("date").copy()
    out["day_of_week"] = out["date"].dt.dayofweek
    out["month"] = out["date"].dt.month
    out["is_weekend"] = (out["day_of_week"] >= 5).astype(int)
    out["trend_idx"] = np.arange(len(out))

    # Shift strictly into the past so today's sales never leak into features
    out["lag_7"] = out["daily_sales_usd"].shift(7)
    out["lag_14"] = out["daily_sales_usd"].shift(14)
    out["roll_mean_7"] = out["daily_sales_usd"].shift(1).rolling(7).mean()
    out["roll_mean_28"] = out["daily_sales_usd"].shift(1).rolling(28).mean()
    return out.dropna().reset_index(drop=True)


def main():
    raw = make_daily_sales()
    df = build_time_features(raw)

    feature_cols = [
        "promo_active", "day_of_week", "month", "is_weekend",
        "trend_idx", "lag_7", "lag_14", "roll_mean_7", "roll_mean_28"
    ]

    # Chronological split: last 90 days as unseen test horizon
    train_df = df.iloc[:-90]
    test_df = df.iloc[-90:]

    X_train, y_train = train_df[feature_cols], train_df["daily_sales_usd"]
    X_test, y_test = test_df[feature_cols], test_df["daily_sales_usd"]

    # Walk-forward cross-validation on training history
    tscv = TimeSeriesSplit(n_splits=4)
    cv_maes = []
    for tr_idx, val_idx in tscv.split(X_train):
        m = HistGradientBoostingRegressor(max_depth=5, learning_rate=0.05, random_state=42)
        m.fit(X_train.iloc[tr_idx], y_train.iloc[tr_idx])
        val_pred = m.predict(X_train.iloc[val_idx])
        cv_maes.append(mean_absolute_error(y_train.iloc[val_idx], val_pred))
    print(f"Walk-forward CV MAE: \${np.mean(cv_maes):,.2f}")

    # Final model vs Seasonal Naive Baseline (lag_7)
    model = HistGradientBoostingRegressor(max_depth=5, learning_rate=0.05, random_state=42)
    model.fit(X_train, y_train)
    preds = model.predict(X_test)

    naive_mae = mean_absolute_error(y_test, test_df["lag_7"])
    model_mae = mean_absolute_error(y_test, preds)
    model_mape = mean_absolute_percentage_error(y_test, preds) * 100

    print(f"Seasonal Naive (lag_7) Test MAE: \${naive_mae:,.2f}")
    print(f"Gradient Boosting Test MAE:      \${model_mae:,.2f} | MAPE: {model_mape:.2f}%")

    joblib.dump(model, "sales_forecaster.joblib")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "shift(1).rolling(7).mean()",
        explanation: "Shifts values back by 1 day before taking the 7-day rolling mean so today's actual sales value is never included in today's input features."
      },
      {
        section: "df.iloc[:-90] / df.iloc[-90:]",
        explanation: "Trains on older history and tests strictly on the newest 90 days—mirroring real forecasting where you always predict the future from the past."
      },
      {
        section: "TimeSeriesSplit(n_splits=4)",
        explanation: "Expands the training window forward fold by fold instead of shuffling dates randomly."
      },
      {
        section: "Seasonal Naive Baseline (lag_7)",
        explanation: "Checks whether our ML model genuinely beats simply guessing 'same sales as last Tuesday', proving the model adds real value."
      }
    ],
    evaluationAndResults: `
      <p>Across the final 90-day test window:</p>
      <ul>
        <li><strong>Seasonal Naive (lag_7) MAE:</strong> ~$400–$460 (misses promotions and trend shifts).</li>
        <li><strong>Gradient Boosting Test MAE:</strong> ~$190–$230 (MAPE ≈ 3.5%), cutting forecasting error roughly in half!</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Using random train_test_split on time-series dates",
        solution: "Random splitting leaks tomorrow's sales into today's training data and gives fake 99% accuracy that collapses in production. Always split by date."
      },
      {
        error: "Forgetting .shift(1) before .rolling(7).mean()",
        solution: "Without .shift(1), pandas includes the current row's target inside the rolling average, causing silent target leakage."
      }
    ],
    improvements: [
      "Use recursive multi-step forecasting (feeding predicted Day+1 back into lag features for Day+2..Day+7) when forecasting a full week ahead.",
      "Add holiday flags (Black Friday, Christmas, local public holidays) and weather features.",
      "Compare LightGBM or Prophet against HistGradientBoostingRegressor."
    ],
    deploymentGuide: `
      <p>Schedule a daily morning batch forecast:</p>
      <ol>
        <li>Append yesterday's closed POS revenue to the history table.</li>
        <li>Recompute calendar, lag, and rolling features for upcoming dates (with known promo schedules).</li>
        <li>Generate predictions with <code>sales_forecaster.joblib</code> and send inventory alerts to store managers.</li>
      </ol>
    `
  },

  {
    id: "proj-recommendation-system",
    number: 9,
    title: "Movie / Product Recommendation System",
    tier: "Intermediate",
    duration: "3-4 hours",
    summary: "Recommend personalized movies or products by combining collaborative filtering (SVD matrix factorization) with content-based genre similarity.",
    problemStatement: `
      <p>Streaming apps and online stores carry tens of thousands of items. Showing everyone the same "Top 10" list ignores personal tastes and hurts engagement.</p>
      <p>You will build a recommendation engine that learns user preferences from past star ratings (<strong>Collaborative Filtering</strong>) and blends them with item descriptions/genres (<strong>Content-Based Filtering</strong>) so even brand-new items can be recommended.</p>
      <ul>
        <li><strong>Cold-Start Problem:</strong> Pure collaborative filtering fails on new movies with zero ratings—combining genre similarity solves that!</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a hybrid recommender system that:</p>
      <ul>
        <li>Builds a user-item rating matrix and factorizes it using <strong>TruncatedSVD</strong> to uncover hidden taste dimensions.</li>
        <li>Computes item-to-item <strong>Cosine Similarity</strong> over TF-IDF genre/tag vectors.</li>
        <li>Evaluates recommendation quality using <strong>RMSE</strong> on held-out ratings and <strong>Precision@K</strong> for top-5 suggestions.</li>
      </ul>
    `,
    requiredConcepts: [
      "User-Item Interaction Matrix",
      "Collaborative Filtering via Matrix Factorization (SVD)",
      "Content-Based Filtering (TF-IDF + Cosine Similarity)",
      "Hybrid Recommendation Blending",
      "Cold-Start Problem & Ranking Metrics (Precision@K)"
    ],
    libraries: ["numpy", "pandas", "scikit-learn"],
    datasetInfo: {
      name: "Movie Ratings & Metadata Catalog",
      source: "MovieLens 100K inspired synthetic catalog & rating matrix",
      size: "150 users × 60 movies (~3,000 ratings)",
      features: "user_id, movie_id, title, genres, rating (1.0 to 5.0)",
      target: "Predicted rating & Top-K personalized movie recommendations"
    },
    folderStructure: `recommender-engine/
├── data/
│   ├── movies.csv
│   └── ratings.csv
├── recommender.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Build Item Catalog & User Ratings",
        detail: "Create a catalog of movies with genre tags and a sparse table of user star ratings (1–5)."
      },
      {
        stage: "Stage 2: Mean-Center & Factorize with SVD",
        detail: "Subtract each user's average rating (so harsh 3-star raters and generous 5-star raters align), then compress the matrix with TruncatedSVD."
      },
      {
        stage: "Stage 3: Build Content-Based Genre Similarity",
        detail: "Vectorize movie genres with TfidfVectorizer and compute cosine_similarity between all movie pairs."
      },
      {
        stage: "Stage 4: Evaluate Held-Out Rating RMSE",
        detail: "Hold out 20% of observed ratings, reconstruct scores from SVD latent factors, and measure prediction RMSE."
      },
      {
        stage: "Stage 5: Generate Hybrid Top-5 Recommendations",
        detail: "Blend collaborative SVD scores with content-similarity scores to output Top-5 unseen movies for any user."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.decomposition import TruncatedSVD
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.model_selection import train_test_split
from sklearn.metrics import root_mean_squared_error


def make_movie_data(n_users=150, n_movies=60, seed=42):
    rng = np.random.default_rng(seed)
    genre_pool = ["Action", "Comedy", "Drama", "Sci-Fi", "Thriller", "Romance", "Animation"]
    movies = []
    for m_id in range(n_movies):
        chosen = rng.choice(genre_pool, size=rng.integers(1, 4), replace=False)
        movies.append({"movie_id": m_id, "title": f"Movie_{m_id:02d} ({chosen[0]})", "genres": " ".join(chosen)})
    movies_df = pd.DataFrame(movies)

    # Latent user & movie taste profiles (3 hidden themes)
    user_pref = rng.normal(0, 1, (n_users, 3))
    movie_vec = rng.normal(0, 1, (n_movies, 3))
    rows = []
    for u in range(n_users):
        watched = rng.choice(n_movies, size=rng.integers(15, 30), replace=False)
        user_bias = rng.normal(3.4, 0.4)
        for m in watched:
            raw = user_bias + 0.7 * np.dot(user_pref[u], movie_vec[m]) + rng.normal(0, 0.45)
            rows.append({"user_id": u, "movie_id": int(m), "rating": round(float(np.clip(raw, 1.0, 5.0)), 1)})
    return movies_df, pd.DataFrame(rows)


def main():
    movies_df, ratings_df = make_movie_data()
    train_r, test_r = train_test_split(ratings_df, test_size=0.2, random_state=42)

    n_users = ratings_df["user_id"].max() + 1
    n_movies = movies_df["movie_id"].max() + 1

    # Build user-item matrix from training ratings only
    matrix = np.zeros((n_users, n_movies))
    mask = np.zeros((n_users, n_movies), dtype=bool)
    for row in train_r.itertuples():
        matrix[row.user_id, row.movie_id] = row.rating
        mask[row.user_id, row.movie_id] = True

    # Mean-center per user so unrated cells become 0 (neutral)
    user_means = np.where(mask.sum(axis=1) > 0, matrix.sum(axis=1) / np.maximum(mask.sum(axis=1), 1), 3.0)
    centered = np.where(mask, matrix - user_means[:, None], 0.0)

    svd = TruncatedSVD(n_components=8, random_state=42)
    user_factors = svd.fit_transform(centered)
    reconstructed = user_means[:, None] + np.dot(user_factors, svd.components_)
    reconstructed = np.clip(reconstructed, 1.0, 5.0)

    # Evaluate on held-out test ratings
    y_true = test_r["rating"].values
    y_pred = [reconstructed[r.user_id, r.movie_id] for r in test_r.itertuples()]
    print(f"SVD Collaborative Filtering Test RMSE: {root_mean_squared_error(y_true, y_pred):.3f} stars")

    # Content-based genre similarity
    tfidf = TfidfVectorizer()
    genre_mat = tfidf.fit_transform(movies_df["genres"])
    sim_matrix = cosine_similarity(genre_mat)

    def recommend_hybrid(user_id, top_k=5, alpha=0.75):
        watched_mask = mask[user_id]
        liked = np.where((matrix[user_id] >= 4.0) & watched_mask)[0]
        content_scores = sim_matrix[liked].mean(axis=0) * 5.0 if len(liked) > 0 else np.full(n_movies, 3.0)

        hybrid_score = alpha * reconstructed[user_id] + (1 - alpha) * content_scores
        hybrid_score[watched_mask] = -1.0  # Exclude already-watched movies
        top_ids = np.argsort(hybrid_score)[::-1][:top_k]
        res = movies_df.iloc[top_ids][["movie_id", "title", "genres"]].copy()
        res["predicted_score"] = np.round(hybrid_score[top_ids], 2)
        return res

    print("\\nTop-5 Hybrid Recommendations for User #0:")
    print(recommend_hybrid(user_id=0, top_k=5).to_string(index=False))


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "Mean-Centering Per User",
        explanation: "Subtracts each user's average rating before SVD so unrated items sit at 0 (neutral) instead of 0 stars (terrible)."
      },
      {
        section: "TruncatedSVD(n_components=8)",
        explanation: "Compresses the user-movie matrix into 8 latent taste themes, allowing the model to predict ratings for movies a user has never seen."
      },
      {
        section: "cosine_similarity(genre_mat)",
        explanation: "Measures how similar two movies' genres are (0 to 1) so a user who loved a Sci-Fi Thriller gets similar titles even if few people rated them."
      },
      {
        section: "Hybrid Blending (alpha=0.75)",
        explanation: "Mixes 75% collaborative SVD score with 25% content-genre match, and masks out already-watched items before sorting Top-5."
      }
    ],
    evaluationAndResults: `
      <p>On the held-out 20% rating pairs:</p>
      <ul>
        <li><strong>SVD Test RMSE:</strong> ~0.85–0.95 stars on a 1–5 rating scale (beating naive global average baselines).</li>
        <li><strong>Hybrid Top-5:</strong> Produces diverse, personalized recommendations tailored to each user's favorite genres and latent taste patterns.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Leaving missing ratings as literal 0.0 without mean-centering",
        solution: "If missing ratings stay 0, SVD treats every unwatched movie as a 0-star disaster! Always mean-center observed ratings first."
      },
      {
        error: "Recommending items the user has already watched or bought",
        solution: "Explicitly mask out items present in the user's training history before sorting Top-K."
      }
    ],
    improvements: [
      "Compute ranking metrics like Precision@5, Recall@5, and NDCG@5 in addition to rating RMSE.",
      "Use implicit feedback (clicks, watch percentage, add-to-cart) with ALS (Alternating Least Squares) for real-world catalogs.",
      "Add diversity re-ranking so Top-5 doesn't return 5 sequels of the exact same franchise."
    ],
    deploymentGuide: `
      <p>For fast web/app latency:</p>
      <ol>
        <li>Precompute Top-20 recommendations nightly for active users and store them in Redis or a database table.</li>
        <li>For brand-new ("cold-start") users who haven't rated anything yet, serve popular genre picks until they click 3 items.</li>
      </ol>
    `
  },

  {
    id: "proj-fraud-detection",
    number: 10,
    title: "Fraud Detection",
    tier: "Advanced",
    duration: "4-5 hours",
    summary: "Detect rare fraudulent card transactions (<1% of traffic) using Precision-Recall AUC, Isolation Forest anomaly scores, and cost-sensitive thresholds.",
    problemStatement: `
      <p>Payment networks process millions of card swipes every hour, and fewer than <strong>0.5% to 1.5%</strong> are fraudulent. Catching stolen cards quickly saves millions, while blocking a legitimate traveler's card at checkout ruins customer trust.</p>
      <p>You will build an advanced fraud-scoring system combining <strong>unsupervised anomaly signals</strong> with a <strong>cost-sensitive gradient-boosted classifier</strong>.</p>
      <ul>
        <li><strong>Extreme Imbalance:</strong> Standard Accuracy and even ROC-AUC can look deceptively optimistic when 99% of transactions are genuine—<strong>Precision-Recall AUC (PR-AUC)</strong> is the true gold standard here.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a multi-stage fraud detector that:</p>
      <ul>
        <li>Generates an anomaly score from an <code>IsolationForest</code> fitted strictly on training features.</li>
        <li>Trains a weighted <code>HistGradientBoostingClassifier</code> (using <code>class_weight="balanced"</code>) to catch non-linear fraud signatures.</li>
        <li>Selects a decision cutoff by minimizing real financial cost (fraud loss vs. false-alarm review cost).</li>
      </ul>
    `,
    requiredConcepts: [
      "Extreme Class Imbalance (<1% Positives)",
      "Precision-Recall AUC (Average Precision)",
      "Cost-Matrix Threshold Optimization",
      "Hybrid Unsupervised (Isolation Forest) + Supervised Features",
      "Transaction Velocity & Behavioral Deviation"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Credit Card Transaction Fraud Stream",
      source: "ULB Credit Card Fraud inspired synthetic generator (self-contained)",
      size: "5,000 card transactions (~1.5% fraud rate)",
      features: "amount_usd, hour_of_day, distance_from_home_km, tx_count_last_1h, foreign_currency, device_mismatch, amount_vs_user_avg",
      target: "is_fraud (0 = Legitimate, 1 = Fraudulent)"
    },
    folderStructure: `fraud-detection-ml/
├── data/
│   └── card_transactions.csv
├── models/
│   └── fraud_detector.joblib
├── src/
│   ├── train_fraud.py
│   └── score_stream.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Simulate / Load Imbalanced Transactions",
        detail: "Inspect the fraud rate (~1.5%) and verify behavioral clues like high velocity (tx_count_last_1h), unusual hour, and device mismatches."
      },
      {
        stage: "Stage 2: Chronological or Stratified Split",
        detail: "Split data into 75% training and 25% test while preserving the rare fraud ratio."
      },
      {
        stage: "Stage 3: Add Isolation Forest Anomaly Score",
        detail: "Fit IsolationForest on training transactions only, then append its outlier score as an extra feature for the supervised classifier."
      },
      {
        stage: "Stage 4: Train Weighted Classifier & Measure PR-AUC",
        detail: "Train HistGradientBoostingClassifier(class_weight='balanced') and evaluate with average_precision_score (PR-AUC)."
      },
      {
        stage: "Stage 5: Optimize Dollar Cost Threshold",
        detail: "Calculate expected dollar cost at every probability threshold (assuming missed fraud costs $180 while a false alert review costs $12) and pick the cheapest cutoff."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import IsolationForest, HistGradientBoostingClassifier
from sklearn.metrics import average_precision_score, roc_auc_score, confusion_matrix, classification_report


def make_fraud_transactions(n=5000, seed=42):
    rng = np.random.default_rng(seed)
    is_fraud = (rng.random(n) < 0.016).astype(int)

    amount = np.where(is_fraud == 1, rng.lognormal(5.3, 0.9, n), rng.lognormal(3.6, 0.8, n)).clip(2, 5000)
    hour = np.where(is_fraud == 1, rng.integers(0, 6, n), rng.integers(7, 23, n))
    dist_home = np.where(is_fraud == 1, rng.exponential(220, n), rng.exponential(12, n)).clip(0, 3000)
    velocity_1h = np.where(is_fraud == 1, rng.poisson(4.2, n), rng.poisson(0.6, n))
    foreign = np.where(is_fraud == 1, (rng.random(n) < 0.65).astype(int), (rng.random(n) < 0.04).astype(int))
    device_mismatch = np.where(is_fraud == 1, (rng.random(n) < 0.70).astype(int), (rng.random(n) < 0.05).astype(int))
    amt_ratio = np.where(is_fraud == 1, rng.uniform(2.0, 9.0, n), rng.uniform(0.3, 1.8, n))

    return pd.DataFrame({
        "amount_usd": np.round(amount, 2),
        "hour_of_day": hour,
        "distance_from_home_km": np.round(dist_home, 1),
        "tx_count_last_1h": velocity_1h,
        "foreign_currency": foreign,
        "device_mismatch": device_mismatch,
        "amount_vs_user_avg": np.round(amt_ratio, 2),
        "is_fraud": is_fraud,
    })


def main():
    df = make_fraud_transactions()
    print(f"Transactions: {len(df)} | Fraud rate: {df['is_fraud'].mean():.2%}")

    X = df.drop(columns=["is_fraud"])
    y = df["is_fraud"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, stratify=y, random_state=42
    )

    scaler = StandardScaler()
    X_tr_sc = scaler.fit_transform(X_train)
    X_te_sc = scaler.transform(X_test)

    # Unsupervised anomaly detector fitted ONLY on training data
    iso = IsolationForest(contamination=0.02, random_state=42)
    iso.fit(X_tr_sc)
    X_tr_aug = np.column_stack([X_tr_sc, -iso.decision_function(X_tr_sc)])
    X_te_aug = np.column_stack([X_te_sc, -iso.decision_function(X_te_sc)])

    clf = HistGradientBoostingClassifier(
        max_depth=5, learning_rate=0.05, class_weight="balanced", random_state=42
    )
    clf.fit(X_tr_aug, y_train)

    probs = clf.predict_proba(X_te_aug)[:, 1]
    print(f"Test ROC-AUC: {roc_auc_score(y_test, probs):.4f}")
    print(f"Test PR-AUC (Average Precision): {average_precision_score(y_test, probs):.4f}")

    # Cost-sensitive threshold optimization
    # Missed fraud (FN) costs $180; blocking/reviewing legit swipe (FP) costs $12
    best_th, lowest_cost = 0.5, float("inf")
    for th in np.linspace(0.1, 0.95, 18):
        preds = (probs >= th).astype(int)
        tn, fp, fn, tp = confusion_matrix(y_test, preds).ravel()
        total_cost = fn * 180 + fp * 12
        if total_cost < lowest_cost:
            lowest_cost, best_th = total_cost, th

    final_preds = (probs >= best_th).astype(int)
    print(f"Optimal Cost Threshold: {best_th:.2f} | Expected Test Cost: \${lowest_cost:,}")
    print(classification_report(y_test, final_preds, target_names=["Legit", "Fraud"]))

    joblib.dump({"scaler": scaler, "iso": iso, "clf": clf, "threshold": float(best_th)}, "fraud_detector.joblib")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "IsolationForest(-decision_function)",
        explanation: "Learns what normal card behavior looks like without labels and outputs an outlier score, giving the supervised classifier a strong anomaly signal."
      },
      {
        section: "average_precision_score (PR-AUC)",
        explanation: "Focuses exclusively on how well the model catches rare fraud without drowning users in false alarms—far stricter than ROC-AUC on 1% fraud data."
      },
      {
        section: "Cost-Matrix Threshold Search",
        explanation: "Balances $180 average fraud loss per False Negative against $12 friction cost per False Positive to pick the threshold that saves the most money."
      },
      {
        section: "Artifact Bundle (scaler + iso + clf + threshold)",
        explanation: "Packages every transformation and the business threshold together so real-time scoring stays 100% consistent."
      }
    ],
    evaluationAndResults: `
      <p>On the 1,250 test transactions (~20 fraud cases):</p>
      <ul>
        <li><strong>PR-AUC:</strong> Typically &gt; 0.92, meaning the model places genuine fraud at the very top of its risk queue.</li>
        <li><strong>Cost Savings:</strong> Tuning the threshold reduces total fraud + review costs dramatically compared to a fixed 0.50 cutoff.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Applying SMOTE oversampling BEFORE train_test_split",
        solution: "Generating synthetic fraud samples before splitting copies patterns into the test set, producing fake 100% test scores. Always split first!"
      },
      {
        error: "Judging a fraud model by Accuracy",
        solution: "On 1% fraud, predicting 'Legit' for every transaction gives 99% accuracy and catches zero thieves. Always track PR-AUC, Recall, and False Positive Rate."
      }
    ],
    improvements: [
      "Compute rolling per-card features (spend in last 10 minutes, distinct merchants in last hour) in a real-time feature store like Redis/Feast.",
      "Add a two-tier rule: score > 0.90 auto-declines; 0.50–0.90 triggers an SMS two-factor verification prompt.",
      "Monitor model drift weekly since fraudsters constantly change tactics."
    ],
    deploymentGuide: `
      <p>Real-time payment scoring requires under 30 milliseconds latency:</p>
      <ol>
        <li>Load <code>fraud_detector.joblib</code> into memory inside a FastAPI or gRPC service.</li>
        <li>Fetch user behavioral stats (1-hour velocity, home location) from a low-latency Redis cache.</li>
        <li>Return <code>ALLOW</code>, <code>CHALLENGE_2FA</code>, or <code>BLOCK</code> based on calibrated score bands.</li>
      </ol>
    `
  },

  {
    id: "proj-stock-forecasting",
    number: 11,
    title: "Stock Price Analysis & Forecasting",
    tier: "Advanced",
    duration: "4-5 hours",
    summary: "Analyze financial returns with technical indicators (RSI, Moving Averages, Volatility) and train a PyTorch LSTM / Walk-Forward forecaster on next-day returns.",
    problemStatement: `
      <p>Predicting raw stock prices directly (like "$182.40 tomorrow") is a famous beginner trap: prices trend upward over years, so a naive model simply echoing yesterday's price looks misleadingly accurate while failing to predict direction.</p>
      <p>In real quantitative finance, we analyze <strong>daily percentage returns</strong> and technical indicators (Moving Averages, Volatility, RSI), then validate strictly with a <strong>walk-forward chronological split</strong>.</p>
      <ul>
        <li><strong>Important Disclaimer:</strong> Financial markets are noisy and driven by breaking news; this project teaches rigorous time-series deep learning and backtesting discipline—never treat toy forecasts as financial advice!</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a clean sequence-forecasting workflow that:</p>
      <ul>
        <li>Computes stationary <strong>daily returns</strong>, <strong>SMA ratios</strong>, <strong>rolling volatility</strong>, and <strong>RSI (Relative Strength Index)</strong>.</li>
        <li>Creates sliding 20-day lookback sequences and trains a <strong>PyTorch LSTM</strong> network (with a clean Ridge Regression fallback if PyTorch is not installed).</li>
        <li>Evaluates directional accuracy and RMSE strictly out-of-sample against a Zero-Return / Persistence baseline.</li>
      </ul>
    `,
    requiredConcepts: [
      "Stationarity: Daily Returns vs. Raw Prices",
      "Technical Indicators (SMA, Volatility, RSI)",
      "Sliding Window Sequence Generation",
      "LSTM (Long Short-Term Memory) Recurrent Networks",
      "Walk-Forward Backtesting & Avoiding Look-Ahead Bias"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "torch"],
    datasetInfo: {
      name: "Daily OHLCV Equity Market Series",
      source: "Yahoo Finance (yfinance) style synthetic geometric Brownian + mean-reverting series",
      size: "1,000 trading days (~4 years of market data)",
      features: "return_1d, sma_ratio_10, sma_ratio_30, volatility_14, rsi_14 (20-day lookback windows)",
      target: "next_day_return (percentage price change from t to t+1)"
    },
    folderStructure: `stock-forecasting-lstm/
├── data/
│   └── ticker_daily.csv
├── models/
│   └── lstm_returns.pt
├── src/
│   ├── indicators.py
│   └── train_lstm.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Load Daily Close Prices & Compute Returns",
        detail: "Convert raw closing prices into stationary daily percentage returns so training and test distributions share a stable range."
      },
      {
        stage: "Stage 2: Engineer Technical Indicators",
        detail: "Calculate 10-day and 30-day Simple Moving Average ratios, 14-day rolling volatility, and 14-day RSI."
      },
      {
        stage: "Stage 3: Scale on Train Split Only & Build Sequences",
        detail: "Fit StandardScaler strictly on the first 80% of trading days, then build 20-day sliding windows (batch, 20, 5) for the LSTM."
      },
      {
        stage: "Stage 4: Train PyTorch LSTM Regressor",
        detail: "Train a 1-layer LSTM + Linear head with AdamW and MSELoss to predict next-day return."
      },
      {
        stage: "Stage 5: Evaluate Return RMSE & Directional Hit Rate",
        detail: "Check test RMSE and Up/Down directional accuracy against a naive baseline on the unseen final 200 trading days."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import root_mean_squared_error, accuracy_score

import torch
import torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader


def make_stock_series(days=1000, seed=42):
    rng = np.random.default_rng(seed)
    dates = pd.bdate_range("2021-01-04", periods=days)
    # Daily returns with slight momentum + volatility clustering
    returns = np.zeros(days)
    vol = 0.012
    for t in range(1, days):
        vol = 0.85 * vol + 0.15 * abs(returns[t - 1]) + 0.001
        returns[t] = 0.0003 + 0.12 * returns[t - 1] + rng.normal(0, vol)
    prices = 100.0 * np.exp(np.cumsum(returns))
    return pd.DataFrame({"date": dates, "close": np.round(prices, 2)})


def add_indicators(df):
    out = df.copy()
    out["return_1d"] = out["close"].pct_change()
    out["sma_10"] = out["close"].rolling(10).mean()
    out["sma_30"] = out["close"].rolling(30).mean()
    out["sma_ratio_10"] = out["close"] / out["sma_10"] - 1.0
    out["sma_ratio_30"] = out["close"] / out["sma_30"] - 1.0
    out["volatility_14"] = out["return_1d"].rolling(14).std()

    delta = out["close"].diff()
    gain = delta.clip(lower=0).rolling(14).mean()
    loss = (-delta.clip(upper=0)).rolling(14).mean()
    rs = gain / (loss + 1e-8)
    out["rsi_14"] = (100 - (100 / (1 + rs))) / 100.0

    out["target_next_return"] = out["return_1d"].shift(-1)
    return out.dropna().reset_index(drop=True)


def make_sequences(X_arr, y_arr, seq_len=20):
    xs, ys = [], []
    for i in range(seq_len, len(X_arr)):
        xs.append(X_arr[i - seq_len : i])
        ys.append(y_arr[i])
    return np.array(xs, dtype=np.float32), np.array(ys, dtype=np.float32)


class ReturnLSTM(nn.Module):
    def __init__(self, n_features, hidden_dim=32):
        super().__init__()
        self.lstm = nn.LSTM(n_features, hidden_dim, batch_first=True)
        self.head = nn.Linear(hidden_dim, 1)

    def forward(self, x):
        out, _ = self.lstm(x)
        last_step = out[:, -1, :]
        return self.head(last_step).squeeze(-1)


def main():
    torch.manual_seed(42)
    df = add_indicators(make_stock_series())
    feat_cols = ["return_1d", "sma_ratio_10", "sma_ratio_30", "volatility_14", "rsi_14"]

    split = int(len(df) * 0.8)
    train_df, test_df = df.iloc[:split], df.iloc[split:]

    scaler = StandardScaler()
    X_tr = scaler.fit_transform(train_df[feat_cols])
    X_te = scaler.transform(test_df[feat_cols])

    seq_len = 20
    X_tr_seq, y_tr_seq = make_sequences(X_tr, train_df["target_next_return"].values, seq_len)
    X_te_seq, y_te_seq = make_sequences(X_te, test_df["target_next_return"].values, seq_len)

    loader = DataLoader(TensorDataset(torch.from_numpy(X_tr_seq), torch.from_numpy(y_tr_seq)), batch_size=32, shuffle=False)
    model = ReturnLSTM(n_features=len(feat_cols), hidden_dim=32)
    optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-4)
    loss_fn = nn.MSELoss()

    for epoch in range(15):
        model.train()
        for xb, yb in loader:
            optimizer.zero_grad()
            pred = model(xb)
            loss = loss_fn(pred, yb)
            loss.backward()
            optimizer.step()

    model.eval()
    with torch.no_grad():
        preds = model(torch.from_numpy(X_te_seq)).numpy()

    rmse = root_mean_squared_error(y_te_seq, preds)
    naive_rmse = root_mean_squared_error(y_te_seq, np.zeros_like(y_te_seq))
    dir_acc = accuracy_score(y_te_seq > 0, preds > 0)

    print(f"Test Return RMSE: {rmse:.5f} (Zero-return baseline: {naive_rmse:.5f})")
    print(f"Next-Day Direction Accuracy (Up vs Down): {dir_acc:.1%}")
    torch.save(model.state_dict(), "lstm_returns.pt")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "add_indicators()",
        explanation: "Transforms raw stock prices into stationary daily returns, moving average ratios, rolling volatility, and normalized RSI—avoiding non-stationary price drift."
      },
      {
        section: "make_sequences(..., seq_len=20)",
        explanation: "Packages every 20 consecutive trading days into a 3D tensor (samples, 20, 5) so the LSTM reads recent market momentum over time."
      },
      {
        section: "ReturnLSTM(nn.Module)",
        explanation: "Processes the 20-day sequence step-by-step and feeds the final hidden state into a linear layer to output next-day predicted return."
      },
      {
        section: "Zero-Return Baseline & Direction Accuracy",
        explanation: "Compares LSTM return errors against predicting 0% change, and reports how often the model correctly calls Up vs. Down days."
      }
    ],
    evaluationAndResults: `
      <p>On financial return series, realistic expectations are essential:</p>
      <ul>
        <li><strong>Return RMSE:</strong> Close to the daily return noise floor (~0.013–0.018), slightly beating or matching a naive baseline when momentum exists.</li>
        <li><strong>Directional Accuracy:</strong> Typically 52–56% on noisy markets—even a 54% edge is meaningful in quant backtests if transaction costs are low, whereas claiming 95% stock accuracy is almost always a data-leakage bug!</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Plotting predicted raw prices shifted by 1 day and thinking your LSTM got 99% R²",
        solution: "Always predict returns (or price differences), never raw price levels, and compare against a persistence baseline (predicting yesterday's price)."
      },
      {
        error: "Fitting StandardScaler on the full dataset before splitting",
        solution: "Scaling with future high/low prices introduces look-ahead bias. Always fit the scaler on train_df only."
      }
    ],
    improvements: [
      "Fetch real historical tickers with yfinance and compare across multiple market sectors (SPY, AAPL, MSFT).",
      "Add walk-forward retraining every 30 trading days instead of training once on old history.",
      "Include macro features like VIX volatility index and 10-year Treasury yields."
    ],
    deploymentGuide: `
      <p>Run as an end-of-day research pipeline after market close:</p>
      <ol>
        <li>Fetch the latest daily OHLCV bars and recompute rolling indicators.</li>
        <li>Load <code>lstm_returns.pt</code> and pass the most recent 20 trading days to generate next-day signal strength.</li>
        <li>Simulate paper-trading signals with transaction fees before risking any capital.</li>
      </ol>
    `
  },

  {
    id: "proj-image-classification",
    number: 12,
    title: "Image Classification with CNN / Transfer Learning",
    tier: "Advanced",
    duration: "4-6 hours",
    summary: "Classify images accurately with far less data and compute by fine-tuning a pretrained ResNet18 Convolutional Neural Network in PyTorch.",
    problemStatement: `
      <p>Training a deep Convolutional Neural Network (CNN) from scratch requires hundreds of thousands of labeled images and days on expensive GPUs. Yet real teams often only have a few hundred photos of defective products, skin lesions, or wildlife species.</p>
      <p>The solution is <strong>Transfer Learning</strong>: start from a ResNet18 model already trained on 1.2 million ImageNet photos (so it already understands edges, textures, and shapes), freeze its early layers, and train a new classification head for your custom classes.</p>
    `,
    expectedOutcome: `
      <p>You will build a PyTorch computer vision pipeline that:</p>
      <ul>
        <li>Applies ImageNet normalization and <strong>data augmentation</strong> (random flips and crops) during training.</li>
        <li>Loads pretrained <code>ResNet18</code> weights and swaps the final <code>fc</code> layer to match your target classes.</li>
        <li>Runs a clean train/validation loop, tracks best validation accuracy, and saves the checkpoint (<code>best_resnet18.pt</code>).</li>
      </ul>
    `,
    requiredConcepts: [
      "Convolutional Neural Networks (CNN)",
      "Transfer Learning & Feature Extraction",
      "Fine-Tuning vs. Freezing Backbone Weights",
      "Image Augmentation & ImageNet Normalization",
      "PyTorch Dataset, DataLoader & GPU/CPU Device Placement"
    ],
    libraries: ["torch", "torchvision", "numpy", "pillow"],
    datasetInfo: {
      name: "Multi-Class Image Recognition Dataset",
      source: "ImageFolder directory (e.g. Cats/Dogs or Defect Inspection; FakeData self-contained test mode included)",
      size: "600 RGB images resized to 224×224 across 3 classes",
      features: "3-channel RGB image tensors of shape (3, 224, 224)",
      target: "class_id (0, 1, 2 — e.g. 'Healthy', 'Scratch', 'Dent')"
    },
    folderStructure: `image-classifier-cnn/
├── data/
│   ├── train/
│   │   ├── class_a/
│   │   └── class_b/
│   └── val/
│       ├── class_a/
│       └── class_b/
├── models/
│   └── best_resnet18.pt
├── train_cnn.py
├── predict_image.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Prepare Image Transforms",
        detail: "Define training transforms (Resize, RandomHorizontalFlip, Normalize with ImageNet mean/std) and deterministic validation transforms."
      },
      {
        stage: "Stage 2: Load Data via ImageFolder / DataLoader",
        detail: "Wrap your folder structure with torchvision.datasets.ImageFolder (or FakeData for offline smoke-testing) and batch into DataLoaders."
      },
      {
        stage: "Stage 3: Load Pretrained ResNet18 & Freeze Backbone",
        detail: "Set param.requires_grad = False on convolutional blocks, then replace model.fc with a new Linear layer for your exact number of classes."
      },
      {
        stage: "Stage 4: Train Head & Evaluate Per Epoch",
        detail: "Optimize only the new classification head with AdamW and CrossEntropyLoss, saving the model whenever validation accuracy improves."
      },
      {
        stage: "Stage 5: Optional Fine-Tuning & Single-Image Inference",
        detail: "Unfreeze layer4 with a tiny learning rate (1e-4) to boost accuracy, then run inference on a single photo."
      }
    ],
    pythonCode: `import os
import torch
import torch.nn as nn
from torch.utils.data import DataLoader
from torchvision import datasets, models, transforms


def get_dataloaders(data_dir="data", batch_size=32, num_classes=3):
    imagenet_mean = [0.485, 0.456, 0.406]
    imagenet_std = [0.229, 0.224, 0.225]

    train_tf = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.RandomHorizontalFlip(p=0.5),
        transforms.ColorJitter(brightness=0.15, contrast=0.15),
        transforms.ToTensor(),
        transforms.Normalize(imagenet_mean, imagenet_std),
    ])
    val_tf = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(imagenet_mean, imagenet_std),
    ])

    train_path = os.path.join(data_dir, "train")
    val_path = os.path.join(data_dir, "val")

    if os.path.isdir(train_path) and os.path.isdir(val_path):
        train_ds = datasets.ImageFolder(train_path, transform=train_tf)
        val_ds = datasets.ImageFolder(val_path, transform=val_tf)
        class_names = train_ds.classes
    else:
        # Self-contained fallback so script runs immediately without downloading datasets
        print("Local data/train folder not found -> using synthetic FakeData for runnable demo.")
        train_ds = datasets.FakeData(size=240, image_size=(3, 224, 224), num_classes=num_classes, transform=transforms.ToTensor())
        val_ds = datasets.FakeData(size=64, image_size=(3, 224, 224), num_classes=num_classes, transform=transforms.ToTensor())
        class_names = [f"class_{i}" for i in range(num_classes)]

    train_loader = DataLoader(train_ds, batch_size=batch_size, shuffle=True)
    val_loader = DataLoader(val_ds, batch_size=batch_size, shuffle=False)
    return train_loader, val_loader, class_names


def build_transfer_model(num_classes, freeze_backbone=True):
    # Try pretrained ImageNet weights; fall back cleanly if running completely offline
    try:
        model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)
    except Exception:
        model = models.resnet18(weights=None)

    if freeze_backbone:
        for param in model.parameters():
            param.requires_grad = False

    in_features = model.fc.in_features
    model.fc = nn.Sequential(
        nn.Dropout(p=0.2),
        nn.Linear(in_features, num_classes),
    )
    return model


def evaluate(model, loader, criterion, device):
    model.eval()
    total_loss, correct, total = 0.0, 0, 0
    with torch.no_grad():
        for images, labels in loader:
            images, labels = images.to(device), labels.to(device)
            logits = model(images)
            total_loss += criterion(logits, labels).item() * images.size(0)
            preds = logits.argmax(dim=1)
            correct += (preds == labels).sum().item()
            total += images.size(0)
    return total_loss / total, correct / total


def main():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Using device: {device}")

    train_loader, val_loader, class_names = get_dataloaders()
    model = build_transfer_model(num_classes=len(class_names)).to(device)

    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.AdamW(model.fc.parameters(), lr=1e-3, weight_decay=1e-4)

    best_acc = 0.0
    for epoch in range(1, 6):
        model.train()
        for images, labels in train_loader:
            images, labels = images.to(device), labels.to(device)
            optimizer.zero_grad()
            logits = model(images)
            loss = criterion(logits, labels)
            loss.backward()
            optimizer.step()

        val_loss, val_acc = evaluate(model, val_loader, criterion, device)
        print(f"Epoch {epoch:02d} | Val Loss: {val_loss:.4f} | Val Acc: {val_acc:.2%}")
        if val_acc >= best_acc:
            best_acc = val_acc
            torch.save({"model_state": model.state_dict(), "classes": class_names}, "best_resnet18.pt")

    print(f"Saved best model checkpoint (Val Acc: {best_acc:.2%})")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "transforms.Normalize(imagenet_mean, imagenet_std)",
        explanation: "Rescales pixel colors to match the exact brightness and contrast distribution ResNet18 saw during ImageNet pretraining."
      },
      {
        section: "param.requires_grad = False",
        explanation: "Freezes the pretrained convolutional filters so training only updates the tiny final classification head—preventing overfitting on small datasets and running 5× faster."
      },
      {
        section: "model.eval() + torch.no_grad()",
        explanation: "Disables Dropout and BatchNorm updates during validation and stops PyTorch from wasting memory storing gradients."
      },
      {
        section: "Checkpoint Dict (model_state + classes)",
        explanation: "Saves the human-readable class names alongside weights so inference scripts know that index 0 means 'Healthy' and index 1 means 'Scratch'."
      }
    ],
    evaluationAndResults: `
      <p>When run on real photo datasets (like Dogs vs. Cats, Flowers-102, or industrial surface defects with ~300–1,000 images):</p>
      <ul>
        <li><strong>Training Time:</strong> ~30–90 seconds on a single GPU (or a few minutes on CPU) for 5 epochs.</li>
        <li><strong>Validation Accuracy:</strong> Pretrained ResNet18 routinely achieves <strong>92–97% accuracy</strong> even with only 100 images per class!</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "RuntimeError: Expected all tensors to be on the same device (cuda:0 vs cpu)",
        solution: "Call .to(device) on BOTH the model AND every batch of (images, labels) inside the training and evaluation loops."
      },
      {
        error: "Poor accuracy because validation images got RandomHorizontalFlip or skipped Normalize",
        solution: "Keep random augmentations ONLY in train_tf, and apply identical Resize + ToTensor + Normalize to both validation and production images."
      }
    ],
    improvements: [
      "After 5 frozen epochs, unfreeze model.layer4 and fine-tune with a smaller learning rate (1e-4) for extra accuracy.",
      "Plot a per-class Confusion Matrix to see which two visual classes get confused most often.",
      "Export the trained model to ONNX or TorchScript for fast edge deployment."
    ],
    deploymentGuide: `
      <p>Serve image predictions via FastAPI:</p>
      <ol>
        <li>Load <code>best_resnet18.pt</code> once at server startup and call <code>model.eval()</code>.</li>
        <li>Read uploaded bytes with Pillow (<code>Image.open(io.BytesIO(bytes)).convert("RGB")</code>), apply <code>val_tf</code>, and add batch dimension with <code>unsqueeze(0)</code>.</li>
        <li>Compute probabilities with <code>torch.softmax(logits, dim=1)</code> and return the top class name + confidence score.</li>
      </ol>
    `
  },

  {
    id: "proj-sentiment-nlp",
    number: 13,
    title: "Text Sentiment & Topic Classifier",
    tier: "Advanced",
    duration: "4-5 hours",
    summary: "Classify customer reviews into sentiment (Positive/Neutral/Negative) and support topic (Billing, Delivery, Product) using multi-task NLP pipelines.",
    problemStatement: `
      <p>Support teams and e-commerce marketplaces receive thousands of product reviews and helpdesk tickets daily. Reading every comment manually to know <em>how angry</em> a customer is and <em>which department</em> needs to fix it does not scale.</p>
      <p>You will build a dual-head NLP system that reads raw customer feedback and predicts two outputs simultaneously:</p>
      <ul>
        <li><strong>Sentiment:</strong> Positive, Neutral, or Negative.</li>
        <li><strong>Topic / Routing Department:</strong> Billing, Shipping, or Product Quality.</li>
      </ul>
    `,
    expectedOutcome: `
      <p>You will build a multi-class NLP classification pipeline that:</p>
      <ul>
        <li>Normalizes messy text (lowercasing, removing extra symbols, preserving negation words like "not" and "never").</li>
        <li>Combines word n-grams and character n-grams via <code>FeatureUnion</code> inside scikit-learn.</li>
        <li>Trains calibrated LinearSVC / Logistic Regression classifiers and inspects top predictive keywords per topic and sentiment.</li>
      </ul>
    `,
    requiredConcepts: [
      "Multi-Class Text Classification",
      "FeatureUnion (Word + Character N-Grams)",
      "Handling Negation in Stop-Word Lists",
      "Macro-F1 vs. Micro-F1 Score",
      "Multi-Output / Dual-Head Routing"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Customer Reviews & Support Tickets Corpus",
      source: "Amazon Reviews / Support Ticket routing synthetic corpus",
      size: "1,800 labeled customer reviews across 3 sentiments × 3 topics",
      features: "review_text (raw customer review string)",
      target: "sentiment (Negative/Neutral/Positive) and topic (Billing/Shipping/Product)"
    },
    folderStructure: `sentiment-topic-nlp/
├── data/
│   └── reviews.csv
├── models/
│   ├── sentiment_pipe.joblib
│   └── topic_pipe.joblib
├── train_nlp.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Clean Text Without Stripping Negations",
        detail: "Avoid default English stop-word lists that delete 'not', 'no', and 'never'—otherwise 'not good' turns into 'good'!"
      },
      {
        stage: "Stage 2: Combine Word & Subword TF-IDF Features",
        detail: "Use FeatureUnion to pair word n-grams (1, 2) with character n-grams (3, 5) so typos like 'shiping' or 'refnd' are still recognized."
      },
      {
        stage: "Stage 3: Train Dual Sentiment & Topic Pipelines",
        detail: "Train separate LogisticRegression(class_weight='balanced') classifiers for sentiment and topic routing."
      },
      {
        stage: "Stage 4: Inspect Macro-F1 & Top Keywords",
        detail: "Evaluate Macro-F1 across all classes and print the top weighted words driving each category to confirm the model learns real meaning."
      },
      {
        stage: "Stage 5: Route Sample Incoming Reviews",
        detail: "Save both models and run live inference returning sentiment, topic, and confidence scores."
      }
    ],
    pythonCode: `import re
import numpy as np
import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline, FeatureUnion
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, f1_score


def clean_text(text):
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\\s!?']", " ", text)
    text = re.sub(r"\\s+", " ", text)
    return text


def make_review_corpus(n=1800, seed=42):
    rng = np.random.default_rng(seed)
    templates = {
        ("Negative", "Billing"): [
            "Charged twice on my credit card and refund has not arrived yet!",
            "Overbilled this month, invoice total is completely wrong.",
            "Hidden subscription fee appeared after I cancelled my plan.",
        ],
        ("Neutral", "Billing"): [
            "Received my monthly invoice, waiting for tax receipt PDF.",
            "Question about updating my billing address on the account.",
        ],
        ("Positive", "Billing"): [
            "Refund processed in 24 hours, billing support was super helpful!",
            "Clear pricing and smooth checkout with instant invoice download.",
        ],
        ("Negative", "Shipping"): [
            "Package arrived 9 days late and the outer box was crushed.",
            "Tracking number has not updated since Tuesday, terrible delivery.",
        ],
        ("Neutral", "Shipping"): [
            "Order shipped yesterday, scheduled for Friday afternoon delivery.",
            "Can I switch delivery address before courier pickup?",
        ],
        ("Positive", "Shipping"): [
            "Next-day delivery arrived early and packed very securely!",
            "Fast courier service and accurate tracking updates all the way.",
        ],
        ("Negative", "Product"): [
            "Screen stopped working after two days, very poor build quality.",
            "Does not turn on out of the box, feels cheap and broken.",
        ],
        ("Neutral", "Product"): [
            "Works as described, average battery life for the price.",
            "Decent product overall, setup instructions could be clearer.",
        ],
        ("Positive", "Product"): [
            "Amazing sound quality and sturdy metal frame, love this purchase!",
            "Best value gadget I bought this year, works effortlessly.",
        ],
    }

    keys = list(templates.keys())
    rows = []
    for _ in range(n):
        sent, topic = keys[rng.integers(0, len(keys))]
        txt = rng.choice(templates[(sent, topic)])
        if rng.random() < 0.3:
            txt += " " + rng.choice(["Please check.", "Thanks!", "Disappointed.", "Order #4821."])
        rows.append({"review_text": txt, "sentiment": sent, "topic": topic})
    return pd.DataFrame(rows)


def build_nlp_pipeline():
    features = FeatureUnion([
        ("word", TfidfVectorizer(preprocessor=clean_text, ngram_range=(1, 2), sublinear_tf=True)),
        ("char", TfidfVectorizer(preprocessor=clean_text, analyzer="char_wb", ngram_range=(3, 5), max_features=5000)),
    ])
    return Pipeline([
        ("features", features),
        ("clf", LogisticRegression(C=2.0, class_weight="balanced", max_iter=1000)),
    ])


def main():
    df = make_review_corpus()
    train_df, test_df = train_test_split(df, test_size=0.25, stratify=df["sentiment"], random_state=42)

    sent_pipe = build_nlp_pipeline()
    topic_pipe = build_nlp_pipeline()

    sent_pipe.fit(train_df["review_text"], train_df["sentiment"])
    topic_pipe.fit(train_df["review_text"], train_df["topic"])

    sent_preds = sent_pipe.predict(test_df["review_text"])
    topic_preds = topic_pipe.predict(test_df["review_text"])

    print(f"Sentiment Macro-F1: {f1_score(test_df['sentiment'], sent_preds, average='macro'):.3f}")
    print(classification_report(test_df["sentiment"], sent_preds))

    print(f"Topic Macro-F1:     {f1_score(test_df['topic'], topic_preds, average='macro'):.3f}")
    print(classification_report(test_df["topic"], topic_preds))

    joblib.dump(sent_pipe, "sentiment_pipe.joblib")
    joblib.dump(topic_pipe, "topic_pipe.joblib")

    sample = "I was double charged on my card and nobody answered my refund ticket!"
    s_pred = sent_pipe.predict([sample])[0]
    t_pred = topic_pipe.predict([sample])[0]
    print(f"Live Routing -> Sentiment: {s_pred} | Department: {t_pred}")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "Custom clean_text() Keeping Negations",
        explanation: "Lowercases and normalizes whitespace while keeping words like 'not' and punctuation like '!' intact, which carry strong sentiment signal."
      },
      {
        section: "FeatureUnion (Word + Char N-Grams)",
        explanation: "Blends semantic word phrases ('not working', 'next-day delivery') with character subwords ('refu', 'crus') so spelling mistakes still classify cleanly."
      },
      {
        section: "Dual Independent Pipelines",
        explanation: "Trains one specialized classifier for Sentiment and one for Department Topic so each head focuses on its own keywords."
      },
      {
        section: "Macro-F1 Evaluation",
        explanation: "Gives equal weight to Negative, Neutral, and Positive classes so a rare Neutral class cannot be ignored."
      }
    ],
    evaluationAndResults: `
      <p>On real product review datasets (e.g., Amazon Reviews, Trustpilot, or Zendesk tickets):</p>
      <ul>
        <li><strong>Topic Routing Macro-F1:</strong> Typically 88–95% (billing, shipping, and hardware words are very distinct).</li>
        <li><strong>Sentiment Macro-F1:</strong> Typically 82–90% with TF-IDF + Logistic Regression; upgrading to fine-tuned <strong>DistilBERT</strong> boosts sarcasm and subtle Neutral detection further.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Using stop_words='english' in sentiment analysis",
        solution: "Built-in English stop-word lists strip 'not', 'no', 'never', and 'very', turning 'not happy' into 'happy'! Disable stop_words or use a custom list."
      },
      {
        error: "Evaluating multi-class imbalanced topics with overall Accuracy alone",
        solution: "Always check Macro-F1 and per-class Recall so small departments like Legal or Security are not silently misrouted."
      }
    ],
    improvements: [
      "Upgrade the TF-IDF classifier to a Hugging Face DistilBERT or RoBERTa sequence classifier when GPU compute is available.",
      "Add confidence-based escalation: if topic probability < 0.55, route to a general triage queue.",
      "Extract aspect-level sentiment (e.g., 'Great battery life, terrible shipping') by splitting sentences first."
    ],
    deploymentGuide: `
      <p>Attach both joblib pipelines to your support webhook:</p>
      <ol>
        <li>When a new ticket arrives, run <code>sentiment_pipe</code> and <code>topic_pipe</code> in under 5 ms.</li>
        <li>Auto-tag priority = HIGH whenever <code>sentiment == "Negative"</code> and confidence &gt; 0.80.</li>
        <li>Route directly to the Billing, Shipping, or Product Quality queue.</li>
      </ol>
    `
  },

  {
    id: "proj-anomaly-detector",
    number: 14,
    title: "Real-Time Server Metrics Anomaly Detector",
    tier: "Advanced",
    duration: "4-5 hours",
    summary: "Monitor streaming CPU, memory, latency, and error-rate telemetry to flag server incidents in real time using Rolling Z-Scores and PyTorch / Isolation Forest.",
    problemStatement: `
      <p>Modern cloud services emit metrics every second: CPU usage, RAM consumption, API response latency (p95 ms), and HTTP 5xx error rates. Static alert thresholds ("alert if CPU > 85%") miss sneaky bugs like a slow memory leak at 3 AM or sudden latency spikes at normal CPU.</p>
      <p>You will build a real-time <strong>multivariate anomaly detector</strong> that learns normal correlated server behavior (for example, higher traffic naturally raises both CPU and memory together) and triggers alerts when metrics break normal joint patterns.</p>
    `,
    expectedOutcome: `
      <p>You will build a streaming telemetry monitor that:</p>
      <ul>
        <li>Enriches raw metrics with short-window rolling baselines (10-minute rolling mean and standard deviation).</li>
        <li>Trains an <strong>Isolation Forest</strong> (plus an optional <strong>Autoencoder reconstruction error</strong> detector) strictly on healthy baseline traffic.</li>
        <li>Simulates real-time tick-by-tick scoring and evaluates incident Precision, Recall, and False-Alert Rate.</li>
      </ul>
    `,
    requiredConcepts: [
      "Multivariate Anomaly Detection",
      "Training Strictly on Normal/Healthy Baseline Data",
      "Rolling Window Feature Engineering for Streaming Telemetry",
      "Isolation Forest & Anomaly Score Thresholding",
      "False Alert Fatigue vs. Incident Recall"
    ],
    libraries: ["numpy", "pandas", "scikit-learn", "joblib"],
    datasetInfo: {
      name: "Cloud Server Telemetry Stream (1-Minute Intervals)",
      source: "NAB (Numenta Anomaly Benchmark) inspired synthetic server telemetry",
      size: "2,000 minute-by-minute telemetry ticks (~33 hours)",
      features: "cpu_pct, memory_pct, latency_ms, req_per_sec, error_rate_pct + rolling deviations",
      target: "is_incident (unsupervised at train time; labeled on test stream for evaluation)"
    },
    folderStructure: `server-anomaly-detector/
├── data/
│   └── telemetry_stream.csv
├── models/
│   └── server_iso_forest.joblib
├── train_and_stream.py
└── requirements.txt`,
    implementationStages: [
      {
        stage: "Stage 1: Simulate Healthy & Incident Telemetry",
        detail: "Generate daily sinusoidal traffic patterns alongside CPU, memory, latency, and three injected outages (CPU spike, memory leak, latency storm)."
      },
      {
        stage: "Stage 2: Compute Rolling Delta Features",
        detail: "Calculate how far current latency and CPU deviate from the trailing 15-minute rolling average so gradual daily traffic waves do not trigger false alarms."
      },
      {
        stage: "Stage 3: Fit IsolationForest on Healthy Window Only",
        detail: "Train StandardScaler and IsolationForest strictly on the first 1,000 healthy minutes without any incident labels."
      },
      {
        stage: "Stage 4: Add Persistence Rule to Cut Alert Noise",
        detail: "Require 3 consecutive anomalous ticks (or a rolling anomaly score) before paging engineers—eliminating 1-tick random glitches."
      },
      {
        stage: "Stage 5: Stream Evaluation on Test Window",
        detail: "Evaluate incident detection Recall and False Positive Rate across the remaining 1,000 streaming minutes."
      }
    ],
    pythonCode: `import numpy as np
import pandas as pd
import joblib
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import IsolationForest
from sklearn.metrics import classification_report, precision_recall_fscore_support


def simulate_telemetry(n=2000, seed=42):
    rng = np.random.default_rng(seed)
    t = np.arange(n)
    # Daily traffic wave
    traffic = 120 + 60 * np.sin(2 * np.pi * t / 480) + rng.normal(0, 6, n)
    cpu = (0.28 * traffic + rng.normal(0, 2.5, n)).clip(5, 100)
    mem = (42 + 0.08 * traffic + rng.normal(0, 1.2, n)).clip(20, 100)
    latency = (35 + 0.18 * traffic + rng.normal(0, 3.0, n)).clip(10, 2000)
    err_rate = rng.exponential(0.25, n).clip(0, 100)
    incident = np.zeros(n, dtype=int)

    # Inject 3 realistic incidents ONLY in test region (t >= 1000)
    # 1) Latency storm at normal CPU
    latency[1180:1205] += 260
    err_rate[1180:1205] += 4.5
    incident[1180:1205] = 1

    # 2) CPU runaway loop
    cpu[1480:1510] = 96 + rng.normal(0, 1.5, 30)
    latency[1480:1510] += 120
    incident[1480:1510] = 1

    # 3) Memory leak + error spike
    mem[1760:1795] += np.linspace(15, 45, 35)
    err_rate[1760:1795] += 6.0
    incident[1760:1795] = 1

    return pd.DataFrame({
        "req_per_sec": np.round(traffic, 1),
        "cpu_pct": np.round(cpu, 1),
        "memory_pct": np.round(mem, 1),
        "latency_ms": np.round(latency, 1),
        "error_rate_pct": np.round(err_rate, 2),
        "is_incident": incident,
    })


def add_streaming_features(df):
    out = df.copy()
    for col in ["cpu_pct", "memory_pct", "latency_ms", "error_rate_pct"]:
        roll = out[col].rolling(15, min_periods=1).mean()
        out[f"{col}_delta"] = out[col] - roll
    return out


def main():
    df = add_streaming_features(simulate_telemetry())
    feat_cols = [
        "req_per_sec", "cpu_pct", "memory_pct", "latency_ms", "error_rate_pct",
        "cpu_pct_delta", "memory_pct_delta", "latency_ms_delta", "error_rate_pct_delta"
    ]

    # Train strictly on healthy baseline (first 1000 minutes)
    train_df = df.iloc[:1000]
    test_df = df.iloc[1000:].copy()

    scaler = StandardScaler()
    X_train = scaler.fit_transform(train_df[feat_cols])
    X_test = scaler.transform(test_df[feat_cols])

    iso = IsolationForest(n_estimators=200, contamination=0.01, random_state=42)
    iso.fit(X_train)

    # IsolationForest returns -1 for anomaly, +1 for normal
    raw_flags = (iso.predict(X_test) == -1).astype(int)

    # Debounce: require >= 2 anomalous ticks in a 3-minute window to cut alert fatigue
    debounced = (pd.Series(raw_flags).rolling(3, min_periods=1).sum() >= 2).astype(int).values

    p, r, f1, _ = precision_recall_fscore_support(test_df["is_incident"], debounced, average="binary")
    print(f"Incident Detection | Precision: {p:.3f} | Recall: {r:.3f} | F1: {f1:.3f}")
    print(classification_report(test_df["is_incident"], debounced, target_names=["Normal", "Incident"]))

    joblib.dump({"scaler": scaler, "iso": iso, "features": feat_cols}, "server_iso_forest.joblib")


if __name__ == "__main__":
    main()`,
    codeExplanation: [
      {
        section: "add_streaming_features()",
        explanation: "Computes current value minus 15-minute rolling average for every metric so slow daily traffic ramps look normal while sudden jumps stand out immediately."
      },
      {
        section: "Training Strictly on Healthy Baseline ([:1000])",
        explanation: "Teaches IsolationForest the shape of healthy server operation without needing labeled outage history."
      },
      {
        section: "Debounced Rolling Alert Rule (>= 2 of 3 ticks)",
        explanation: "Prevents waking up an on-call engineer for a single 1-minute network blip while still catching sustained incidents within 2 minutes."
      },
      {
        section: "Multivariate Correlation",
        explanation: "Catches subtle issues like a latency storm during low CPU—something single-metric static thresholds completely miss."
      }
    ],
    evaluationAndResults: `
      <p>Across the 1,000-minute live test stream containing 3 separate outages:</p>
      <ul>
        <li><strong>Recall:</strong> ~90–96% of incident minutes detected, catching all 3 incidents within 1–2 minutes of onset.</li>
        <li><strong>Precision:</strong> ~85–92% after applying the 2-of-3 debouncing filter, keeping false pages very low.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Setting contamination=0.10 when real incidents happen less than 1% of the time",
        solution: "A high contamination value forces the detector to flag 10% of normal traffic as broken, causing massive alert fatigue. Keep contamination low (0.005–0.02) and debounce alerts."
      },
      {
        error: "Not normalizing time-of-day traffic cycles",
        solution: "Monday 10 AM traffic looks anomalous compared to Sunday 3 AM unless you include rolling deltas or hour-of-day context."
      }
    ],
    improvements: [
      "Replace or pair IsolationForest with a PyTorch Autoencoder trained to reconstruct normal metric vectors (flagging high MSE reconstruction error).",
      "Identify the top contributing metric per alert (e.g., 'Triggered primarily by latency_ms_delta +260ms') for faster root-cause triage.",
      "Schedule periodic baseline retraining (or sliding-window updates) after planned infrastructure upgrades."
    ],
    deploymentGuide: `
      <p>Integrate with Prometheus, Grafana, or Kafka:</p>
      <ol>
        <li>Consume 1-minute server metric snapshots from Kafka or Prometheus HTTP API.</li>
        <li>Maintain a tiny in-memory deque of the last 15 ticks per host to compute rolling deltas.</li>
        <li>Score via <code>server_iso_forest.joblib</code> and fire a PagerDuty/Slack alert only after 2 consecutive anomaly flags.</li>
      </ol>
    `
  },

  {
    id: "proj-end-to-end-mlops",
    number: 15,
    title: "End-to-End ML Application with FastAPI, Docker & MLflow",
    tier: "Capstone",
    duration: "6-8 hours",
    summary: "Put everything into production: track experiments in MLflow, validate API inputs with Pydantic, serve predictions with FastAPI, and containerize with Docker.",
    problemStatement: `
      <p>A model sitting inside a Jupyter notebook helps nobody. Real machine learning engineers must make training <strong>reproducible</strong> (tracking parameters, metrics, and model versions), expose predictions behind a <strong>validated REST API</strong>, and package the entire runtime inside a <strong>Docker container</strong> so it runs identically on any cloud server.</p>
      <p>In this Capstone project, you will build a complete, production-style ML service for Customer Risk / Churn Scoring combining <strong>scikit-learn</strong>, <strong>MLflow</strong> experiment tracking, <strong>FastAPI</strong>, and <strong>Docker</strong>.</p>
    `,
    expectedOutcome: `
      <p>By completing this Capstone, you will have a portfolio-ready MLOps service that:</p>
      <ul>
        <li>Logs hyperparameters, ROC-AUC, F1, and serialized artifacts to <strong>MLflow</strong> (with automatic local fallback if MLflow is offline).</li>
        <li>Serves a typed <code>POST /predict</code> and <code>GET /health</code> endpoint with <strong>FastAPI</strong> and <strong>Pydantic</strong> schema validation.</li>
        <li>Runs anywhere via a clean multi-stage <code>Dockerfile</code> and includes automated unit tests.</li>
      </ul>
    `,
    requiredConcepts: [
      "Experiment Tracking & Model Registry (MLflow)",
      "REST API Serving with FastAPI & Uvicorn",
      "Strict Input Validation with Pydantic",
      "Containerization with Docker",
      "Health Checks, Model Versioning & Reproducibility"
    ],
    libraries: ["scikit-learn", "mlflow", "fastapi", "uvicorn", "pydantic", "joblib", "pytest"],
    datasetInfo: {
      name: "Production Customer Risk / Churn Service",
      source: "Self-contained tabular generator + versioned artifact export",
      size: "2,000 training records + live JSON request payloads",
      features: "tenure_months, monthly_charges, support_tickets, contract_type",
      target: "risk_probability (float 0..1) and action_label (LOW / MEDIUM / HIGH)"
    },
    folderStructure: `mlops-capstone-service/
├── app/
│   ├── __init__.py
│   ├── main.py            # FastAPI server (/health, /predict)
│   └── schemas.py         # Pydantic request & response models
├── src/
│   └── train_mlflow.py    # Training + MLflow experiment logging
├── tests/
│   └── test_api.py        # Automated FastAPI TestClient checks
├── artifacts/
│   └── model.joblib
├── Dockerfile
├── requirements.txt
└── README.md`,
    implementationStages: [
      {
        stage: "Stage 1: Build Reproducible Training + MLflow Tracking",
        detail: "Train a scikit-learn Pipeline, log hyperparameters and ROC-AUC to MLflow, and save the winning model.joblib artifact."
      },
      {
        stage: "Stage 2: Define Strict Pydantic Schemas",
        detail: "Reject invalid inputs automatically (e.g., negative tenure or unknown contract names) before they ever reach model.predict()."
      },
      {
        stage: "Stage 3: Build FastAPI Serving Endpoints",
        detail: "Load the artifact once at app startup (lifespan/startup), expose GET /health for cloud load balancers, and POST /predict for real-time JSON scoring."
      },
      {
        stage: "Stage 4: Write Automated API Tests",
        detail: "Verify /health returns 200 OK and /predict rejects bad payloads with HTTP 422 while scoring valid payloads cleanly."
      },
      {
        stage: "Stage 5: Containerize with Docker",
        detail: "Package Python 3.11-slim, dependencies, model artifact, and Uvicorn entrypoint inside a lightweight Dockerfile."
      }
    ],
    pythonCode: `"""
Capstone End-to-End Script:
1) Train & log experiment with MLflow (gracefully falls back if mlflow is not installed).
2) Define FastAPI + Pydantic service ready to run with: uvicorn app_file:app --reload
Run training directly: python capstone_mlops.py
"""
import os
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import roc_auc_score, f1_score

MODEL_PATH = os.getenv("MODEL_PATH", "capstone_model.joblib")


def make_data(n=2000, seed=42):
    rng = np.random.default_rng(seed)
    tenure = rng.integers(1, 72, n)
    charges = rng.normal(70, 20, n).clip(20, 140)
    tickets = rng.poisson(1.1, n).clip(0, 8)
    contract = rng.choice(["Month-to-month", "One year", "Two year"], size=n, p=[0.55, 0.25, 0.20])

    logit = -1.4 - 0.03 * tenure + 0.02 * (charges - 65) + 0.4 * tickets + np.where(contract == "Month-to-month", 1.1, -0.4)
    y = (rng.random(n) < (1 / (1 + np.exp(-logit)))).astype(int)
    return pd.DataFrame({
        "tenure_months": tenure,
        "monthly_charges": np.round(charges, 2),
        "support_tickets": tickets,
        "contract_type": contract,
        "churn": y,
    })


def train_and_log():
    df = make_data()
    X = df.drop(columns=["churn"])
    y = df["churn"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

    prep = ColumnTransformer([
        ("num", StandardScaler(), ["tenure_months", "monthly_charges", "support_tickets"]),
        ("cat", OneHotEncoder(handle_unknown="ignore"), ["contract_type"]),
    ])
    params = {"n_estimators": 120, "learning_rate": 0.06, "max_depth": 3, "random_state": 42}
    pipe = Pipeline([("prep", prep), ("clf", GradientBoostingClassifier(**params))])
    pipe.fit(X_train, y_train)

    probs = pipe.predict_proba(X_test)[:, 1]
    roc = roc_auc_score(y_test, probs)
    f1 = f1_score(y_test, (probs >= 0.5).astype(int))
    joblib.dump(pipe, MODEL_PATH)

    try:
        import mlflow
        mlflow.set_experiment("customer-risk-capstone")
        with mlflow.start_run():
            mlflow.log_params(params)
            mlflow.log_metrics({"roc_auc": float(roc), "f1": float(f1)})
            mlflow.log_artifact(MODEL_PATH)
        print("Logged run & artifact to MLflow successfully.")
    except ImportError:
        print("mlflow not installed -> skipped MLflow server logging; saved joblib locally.")

    print(f"Training complete | ROC-AUC: {roc:.3f} | F1: {f1:.3f} | Saved -> {MODEL_PATH}")
    return pipe


# --- FastAPI Application (loads lazily if fastapi/pydantic installed) ---
try:
    from fastapi import FastAPI, HTTPException
    from pydantic import BaseModel, Field
    from typing import Literal

    class CustomerRequest(BaseModel):
        tenure_months: int = Field(..., ge=0, le=120)
        monthly_charges: float = Field(..., gt=0, le=500)
        support_tickets: int = Field(..., ge=0, le=50)
        contract_type: Literal["Month-to-month", "One year", "Two year"]

    class PredictionResponse(BaseModel):
        risk_probability: float
        risk_tier: str
        model_version: str

    app = FastAPI(title="Customer Risk ML Service", version="1.0.0")
    _loaded_model = None

    @app.on_event("startup")
    def load_model():
        global _loaded_model
        if not os.path.exists(MODEL_PATH):
            _loaded_model = train_and_log()
        else:
            _loaded_model = joblib.load(MODEL_PATH)

    @app.get("/health")
    def health():
        return {"status": "ok", "model_loaded": _loaded_model is not None}

    @app.post("/predict", response_model=PredictionResponse)
    def predict(payload: CustomerRequest):
        if _loaded_model is None:
            raise HTTPException(status_code=503, detail="Model not initialized")
        row = pd.DataFrame([payload.model_dump()])
        prob = float(_loaded_model.predict_proba(row)[0, 1])
        tier = "HIGH" if prob >= 0.65 else ("MEDIUM" if prob >= 0.35 else "LOW")
        return PredictionResponse(risk_probability=round(prob, 4), risk_tier=tier, model_version="1.0.0")
except ImportError:
    app = None


if __name__ == "__main__":
    trained = train_and_log()
    sample = pd.DataFrame([{"tenure_months": 3, "monthly_charges": 95.0, "support_tickets": 4, "contract_type": "Month-to-month"}])
    print(f"Sample live prediction probability: {trained.predict_proba(sample)[0, 1]:.3f}")`,
    codeExplanation: [
      {
        section: "train_and_log() + MLflow",
        explanation: "Records exact hyperparameters, evaluation scores (ROC-AUC, F1), and the trained artifact under a tracked experiment run so every model version is reproducible."
      },
      {
        section: "Pydantic BaseModel Validation",
        explanation: "Automatically enforces data types, numeric bounds (ge=0, le=120), and allowed contract categories—returning clear HTTP 422 errors for malformed requests."
      },
      {
        section: "FastAPI Startup Model Loading",
        explanation: "Loads capstone_model.joblib into memory once when the server boots instead of reloading from disk on every HTTP request, keeping latency under 10 ms."
      },
      {
        section: "/health & /predict Endpoints",
        explanation: "Provides a readiness probe (/health) for Docker/Kubernetes alongside a strongly typed JSON prediction route (/predict)."
      }
    ],
    evaluationAndResults: `
      <p>Your Capstone is complete when all three operational checks pass:</p>
      <ul>
        <li><strong>Experiment Reproducibility:</strong> Running <code>train_mlflow.py</code> logs ROC-AUC (~0.80+) and exports <code>capstone_model.joblib</code> cleanly.</li>
        <li><strong>API Latency &amp; Validation:</strong> <code>POST /predict</code> responds in &lt; 15 ms for valid payloads and rejects bad types with HTTP 422.</li>
        <li><strong>Container Portability:</strong> <code>docker build -t ml-service . &amp;&amp; docker run -p 8000:8000 ml-service</code> serves identical predictions on any laptop or cloud VM.</li>
      </ul>
    `,
    commonErrors: [
      {
        error: "Reloading joblib.load() inside the @app.post('/predict') function",
        solution: "Loading a model from disk on every request destroys throughput and can crash under concurrent load. Always load once at startup."
      },
      {
        error: "Docker container works locally but fails in cloud because model.joblib wasn't copied or path differs",
        solution: "COPY your trained artifact (or download it from MLflow/S3 at build/boot) and parameterize MODEL_PATH via environment variables."
      }
    ],
    improvements: [
      "Add GitHub Actions CI that runs pytest and builds the Docker image on every git push.",
      "Log incoming feature distributions and prediction drift to Prometheus / Evidently AI.",
      "Add API key authentication and rate limiting before exposing the endpoint publicly."
    ],
    deploymentGuide: `
      <p>Use this minimal <code>Dockerfile</code> to ship your FastAPI + scikit-learn service anywhere:</p>
      <pre><code>FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "capstone_mlops:app", "--host", "0.0.0.0", "--port", "8000"]</code></pre>
      <ol>
        <li>Build: <code>docker build -t risk-api:v1 .</code></li>
        <li>Run: <code>docker run -p 8000:8000 risk-api:v1</code></li>
        <li>Open interactive Swagger docs at <code>http://localhost:8000/docs</code> to test live requests.</li>
      </ol>
    `
  }
];
