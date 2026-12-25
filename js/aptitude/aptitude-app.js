/**
 * MLForge Aptitude Application Bootstrapper
 * Builds the collapsible sidebar syllabus accordion, updates completion checkmarks,
 * and registers all Aptitude modules, lessons, formulas, mocks, and aliases into Omnisearch.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.app = (function () {
  function init() {
    initSidebarAccordion();
    initOmnisearch();
    updateSidebarCheckmarks();
  }

  function initSidebarAccordion() {
    const btn = document.getElementById('aptitude-topics-accordion-btn');
    const container = document.getElementById('aptitude-topics-subnav');

    if (btn && container) {
      btn.addEventListener('click', () => {
        btn.classList.toggle('expanded');
        container.classList.toggle('open');
        container.classList.toggle('expanded');
      });
    }

    if (container && MLForge.aptitude.meta) {
      const meta = MLForge.aptitude.meta;
      let html = '';
      meta.MODULES.forEach(m => {
        html += `<div class="sidebar-aptitude-mod-label">M${m.number}: ${m.shortTitle}</div>`;
        meta.getLessonsByModule(m.number).forEach(l => {
          html += `
            <a href="#aptitude/topic/${l.id}" class="sidebar-aptitude-sub-item" data-topic-id="${l.id}" id="apt-subnav-${l.id}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.number}.${l.lessonNumber} ${meta.escapeHtml(l.title)}</span>
              <span class="apt-sub-status" style="font-size:0.66rem;flex-shrink:0;"></span>
            </a>
          `;
        });
      });
      container.innerHTML = html;
    }
  }

  function updateSidebarCheckmarks() {
    if (!MLForge.aptitude.meta || !MLForge.aptitude.storage) return;
    MLForge.aptitude.meta.getAllLessons().forEach(l => {
      const el = document.getElementById(`apt-subnav-${l.id}`);
      if (!el) return;
      const done = MLForge.aptitude.storage.isTopicCompleted(l.id);
      const badge = el.querySelector('.apt-sub-status');
      if (badge) {
        badge.textContent = done ? '✓' : '';
        badge.style.color = '#10b981';
      }
    });
  }

  function initOmnisearch() {
    if (!MLForge.search) return;

    const aptAliases = {
      'apti': ['aptitude', 'quantitative', 'placement', 'reasoning', 'verbal'],
      'quant': ['quantitative aptitude', 'percentage', 'ratio', 'profit loss', 'time work', 'speed distance'],
      'lr': ['logical reasoning', 'syllogism', 'blood relations', 'seating arrangement', 'coding decoding'],
      'di': ['data interpretation', 'bar graph', 'pie chart', 'line graph', 'histogram'],
      'bodmas': ['simplification', 'brackets', 'fractions', 'decimals'],
      'sici': ['simple interest', 'compound interest', 'depreciation'],
      'pnc': ['permutation', 'combination', 'factorial', 'handshakes'],
      'tcs': ['placement', 'infosys', 'wipro', 'accenture', 'cognizant', 'company test'],
      'vedic': ['mental math', 'speed math', 'fast multiplication', 'squares', 'cubes']
    };
    if (MLForge.search.ALIASES) Object.assign(MLForge.search.ALIASES, aptAliases);

    const prevBuild = MLForge.search.buildIndex;
    MLForge.search.buildIndex = function () {
      if (typeof prevBuild === 'function') prevBuild.apply(this, arguments);
      const meta = MLForge.aptitude.meta;

      meta.getAllLessons().forEach(l => {
        this.addItem({
          id: `apt-lesson-${l.id}`,
          title: `Aptitude M${l.moduleNumber}: ${l.title}`,
          desc: `${l.summary} ${(l.subtopics || []).slice(0, 5).join(', ')}`,
          category: 'Aptitude',
          link: `#aptitude/topic/${l.id}`
        });
      });

      ((MLForge.aptitude.data && MLForge.aptitude.data.formulas) || []).forEach(f => {
        this.addItem({
          id: `apt-formula-${f.id}`,
          title: `Formula: ${f.title}`,
          desc: `${f.category} — ${f.tip}`,
          category: 'Aptitude Formulas',
          link: '#aptitude/formulas'
        });
      });

      ((MLForge.aptitude.data && MLForge.aptitude.data.companies) || []).forEach(c => {
        this.addItem({
          id: `apt-comp-${c.id}`,
          title: `Placement Prep: ${c.name} (Illustrative)`,
          desc: c.focusAreas.join(' • '),
          category: 'Placement Prep',
          link: '#aptitude/placement'
        });
      });

      [
        { id: 'apt-hub-dash', title: 'Aptitude Dashboard', desc: 'Complete 7-module Aptitude learning platform', category: 'Aptitude Hub', link: '#aptitude/dashboard' },
        { id: 'apt-hub-road', title: 'Aptitude Roadmap', desc: 'All 82 lessons from beginner to placement level', category: 'Aptitude Hub', link: '#aptitude/roadmap' },
        { id: 'apt-hub-prac', title: 'Aptitude Practice & Quizzes', desc: 'MCQ & Numerical practice with timer and retry wrong', category: 'Aptitude Hub', link: '#aptitude/practice' },
        { id: 'apt-hub-mock', title: 'Aptitude Mock Tests', desc: 'Timed exam simulator with palette and negative marking', category: 'Aptitude Hub', link: '#aptitude/mock-tests' },
        { id: 'apt-hub-form', title: 'Aptitude Formula & Shortcut Reference', desc: '14 categories + fractions, squares, cubes & primes', category: 'Aptitude Hub', link: '#aptitude/formulas' },
        { id: 'apt-hub-drill', title: 'Mental Math Speed Drill', desc: '60-second timed arithmetic speed sprint', category: 'Aptitude Hub', link: '#aptitude/mental-math' },
        { id: 'apt-hub-prog', title: 'My Aptitude Progress & Analytics', desc: 'Strong/weak topics, test history, incorrect queue', category: 'Aptitude Hub', link: '#aptitude/progress' }
      ].forEach(h => this.addItem(h));
    };

    if (typeof MLForge.search.buildIndex === 'function') {
      MLForge.search.buildIndex();
    }
  }

  return { init, updateSidebarCheckmarks };
})();
