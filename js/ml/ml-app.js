/**
 * MLForge Machine Learning & Deep Learning Application Bootstrapper
 * Populates sidebar syllabus accordion, updates completion checkmarks,
 * and registers all ML/DL lessons, projects, labs, and keyword aliases into Omnisearch.
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};

MLForge.ml.app = (function () {
  function init() {
    initSidebarSyllabus();
    initOmnisearchIntegration();
    updateSidebarCounts();
  }

  function getLessons() {
    return (MLForge.ml.router && MLForge.ml.router.getAllLessons)
      ? MLForge.ml.router.getAllLessons()
      : [];
  }

  function initSidebarSyllabus() {
    const subnavContainer = document.getElementById('ml-topics-subnav');
    const accordionBtn = document.getElementById('ml-topics-accordion-btn');

    if (accordionBtn) {
      accordionBtn.addEventListener('click', () => {
        accordionBtn.classList.toggle('expanded');
        if (subnavContainer) {
          subnavContainer.classList.toggle('expanded');
          subnavContainer.classList.toggle('open');
        }
      });
    }

    if (subnavContainer) {
      const lessons = getLessons();
      subnavContainer.innerHTML = lessons.map(l => {
        const isDone = MLForge.ml.storage ? MLForge.ml.storage.isLessonCompleted(l.id) : false;
        return `
          <a href="#ml/topic/${l.id}" class="sidebar-sub-item sidebar-ml-sub-item" data-lesson-id="${l.id}" id="ml-subnav-${l.id}">
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">M${l.moduleNumber}.${l.lessonNumber} ${l.title}</span>
            <span style="font-size: 0.65rem; color: ${isDone ? '#10b981' : 'var(--text-muted)'}; flex-shrink: 0;">${isDone ? '✓' : (l.readTime || '12m')}</span>
          </a>
        `;
      }).join('');
    }
  }

  function updateSidebarCounts() {
    const lessons = getLessons();
    lessons.forEach(l => {
      const el = document.getElementById(`ml-subnav-${l.id}`);
      if (el && MLForge.ml.storage) {
        const isDone = MLForge.ml.storage.isLessonCompleted(l.id);
        const timeSpan = el.querySelector('span:last-child');
        if (timeSpan) {
          timeSpan.textContent = isDone ? '✓' : (l.readTime || '12m');
          timeSpan.style.color = isDone ? '#10b981' : 'var(--text-muted)';
        }
      }
    });
  }

  function initOmnisearchIntegration() {
    if (!MLForge.search) return;

    const mlAliases = {
      'ml': ['machine learning', 'supervised', 'unsupervised', 'scikit-learn', 'xgboost', 'regression', 'classification'],
      'dl': ['deep learning', 'neural network', 'pytorch', 'tensorflow', 'cnn', 'rnn', 'lstm', 'transformer'],
      'gd': ['gradient descent', 'learning rate', 'optimizer', 'adam', 'backpropagation'],
      'eda': ['exploratory data analysis', 'univariate', 'bivariate', 'correlation', 'seaborn'],
      'svm': ['support vector machine', 'kernel', 'margin', 'hyperplane'],
      'pca': ['principal component analysis', 'dimensionality reduction', 'tsne', 'eigenvalues'],
      'smote': ['imbalanced dataset', 'oversampling', 'class weights'],
      'shap': ['interpretability', 'lime', 'feature importance', 'explainable ai'],
      'mlops': ['deployment', 'mlflow', 'docker', 'fastapi', 'drift', 'joblib', 'pickle'],
      'roc': ['auc', 'confusion matrix', 'precision', 'recall', 'f1 score']
    };

    if (MLForge.search.ALIASES) {
      Object.assign(MLForge.search.ALIASES, mlAliases);
    }

    const originalBuildIndex = MLForge.search.buildIndex;
    MLForge.search.buildIndex = function () {
      if (typeof originalBuildIndex === 'function') {
        originalBuildIndex.apply(this, arguments);
      }

      getLessons().forEach(l => {
        this.addItem({
          id: `ml-lesson-${l.id}`,
          title: `ML M${l.moduleNumber}: ${l.title}`,
          desc: l.summary,
          category: `ML • ${l.level}`,
          link: `#ml/topic/${l.id}`
        });
      });

      if (MLForge.ml.data && MLForge.ml.data.projects) {
        MLForge.ml.data.projects.forEach(p => {
          this.addItem({
            id: `ml-proj-${p.id}`,
            title: `ML Project: ${p.title} (${p.tier})`,
            desc: p.summary,
            category: 'ML Projects',
            link: `#ml/project/${p.id}`
          });
        });
      }

      const hubs = [
        { id: 'ml-hub-dashboard', title: 'Machine Learning Dashboard', desc: 'Complete ML & Deep Learning roadmap from zero to MLOps', category: 'ML Hub', link: '#ml/dashboard' },
        { id: 'ml-hub-roadmap', title: 'ML Zero-to-Advanced Roadmap', desc: '14 structured modules across Beginner, Intermediate, Advanced, and Production', category: 'ML Hub', link: '#ml/roadmap' },
        { id: 'ml-hub-labs', title: 'Interactive ML & Math Labs (6)', desc: 'Gradient Descent, Overfitting, Activations/Loss, ROC, K-Means, Data Leakage', category: 'ML Labs', link: '#ml/labs' },
        { id: 'ml-hub-projects', title: 'Real-World ML Projects (15)', desc: 'Guided Beginner to Capstone ML projects with runnable Python', category: 'ML Projects', link: '#ml/projects' },
        { id: 'ml-hub-quizzes', title: 'ML Quizzes & Coding Exercises', desc: 'Instant-feedback quizzes and hands-on Python ML drills', category: 'ML Practice', link: '#ml/quizzes' },
        { id: 'ml-hub-interview', title: 'ML & DL Interview Preparation', desc: 'Categorized interview Q&As with follow-ups and common traps', category: 'ML Interview', link: '#ml/interview' }
      ];
      hubs.forEach(h => this.addItem(h));
    };

    if (typeof MLForge.search.buildIndex === 'function') {
      MLForge.search.buildIndex();
    }
  }

  return {
    init,
    updateSidebarCounts
  };
})();
