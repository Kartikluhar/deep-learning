/**
 * MLForge FastAPI Application Bootstrapper & Omnisearch Integrator
 * Populates sidebar syllabus accordion, registers global search aliases & index items,
 * and updates live completion indicators.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};

MLForge.fastapi.app = (function () {
  function init() {
    initSidebarSyllabus();
    initOmnisearchIntegration();
    updateSidebarCounts();
  }

  function getModules() {
    return (MLForge.fastapi.router && MLForge.fastapi.router.getAllModules)
      ? MLForge.fastapi.router.getAllModules()
      : [];
  }

  function initSidebarSyllabus() {
    const subnavContainer = document.getElementById('fastapi-topics-subnav');
    const accordionBtn = document.getElementById('fastapi-topics-accordion-btn');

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
      const modules = getModules();
      subnavContainer.innerHTML = modules.map(m => {
        const isDone = MLForge.fastapi.storage ? MLForge.fastapi.storage.isTopicCompleted(m.id) : false;
        return `
          <a href="#fastapi/topic/${m.id}" class="sidebar-sub-item sidebar-fastapi-sub-item" data-topic-id="${m.id}" id="fastapi-subnav-${m.id}">
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">M${m.moduleNumber}: ${m.title}</span>
            <span style="font-size: 0.65rem; color: ${isDone ? '#10b981' : 'var(--text-muted)'};">${isDone ? '✓' : m.readTime}</span>
          </a>
        `;
      }).join('');
    }
  }

  function updateSidebarCounts() {
    const modules = getModules();
    modules.forEach(m => {
      const el = document.getElementById(`fastapi-subnav-${m.id}`);
      if (el && MLForge.fastapi.storage) {
        const isDone = MLForge.fastapi.storage.isTopicCompleted(m.id);
        const timeSpan = el.querySelector('span:last-child');
        if (timeSpan) {
          timeSpan.textContent = isDone ? '✓' : m.readTime;
          timeSpan.style.color = isDone ? '#10b981' : 'var(--text-muted)';
        }
      }
    });
  }

  function initOmnisearchIntegration() {
    if (!MLForge.search) return;

    const fastapiAliases = {
      'fastapi': ['fastapi', 'asgi', 'starlette', 'uvicorn', 'pydantic', 'apirouter', 'depends'],
      'pydantic': ['basemodel', 'field_validator', 'model_validator', 'configdict', 'validation', '422'],
      'sqlalchemy': ['orm', 'alembic', 'postgresql', 'neon', 'asyncsession', 'declarativebase', 'selectinload'],
      'jwt': ['oauth2', 'authentication', 'authorization', 'rbac', 'argon2', 'pwdlib', 'bearer'],
      'websocket': ['websockets', 'sse', 'server sent events', 'redis pubsub', 'realtime', 'chat'],
      'celery': ['backgroundtasks', 'task queue', 'redis', 'apscheduler', 'workers'],
      'pytest': ['testclient', 'asyncclient', 'dependency_overrides', 'testing']
    };

    if (MLForge.search.ALIASES) {
      Object.assign(MLForge.search.ALIASES, fastapiAliases);
    }

    const originalBuildIndex = MLForge.search.buildIndex;
    MLForge.search.buildIndex = function () {
      if (typeof originalBuildIndex === 'function') {
        originalBuildIndex.apply(this, arguments);
      }

      getModules().forEach(m => {
        this.addItem({
          id: `fastapi-mod-${m.id}`,
          title: `FastAPI M${m.moduleNumber}: ${m.title}`,
          desc: m.summary,
          category: 'FastAPI Curriculum',
          link: `#fastapi/topic/${m.id}`
        });
      });

      if (MLForge.fastapi.data && MLForge.fastapi.data.projects) {
        MLForge.fastapi.data.projects.forEach(p => {
          this.addItem({
            id: `fastapi-proj-${p.id}`,
            title: `FastAPI Project: ${p.title} (${p.tier})`,
            desc: p.overview,
            category: 'FastAPI Projects',
            link: `#fastapi/projects`
          });
        });
      }

      const hubs = [
        { id: 'fastapi-hub-dashboard', title: 'FastAPI Overview & Hub', desc: 'Complete FastAPI engineering curriculum from beginner to production', category: 'FastAPI Tools', link: '#fastapi/dashboard' },
        { id: 'fastapi-hub-roadmap', title: 'FastAPI 26-Module Roadmap', desc: 'Structured 4-phase learning path with progress checklists', category: 'FastAPI Tools', link: '#fastapi/roadmap' },
        { id: 'fastapi-hub-playground', title: 'FastAPI Interactive Playground (10 Tools)', desc: 'Status codes, Pydantic 422 playground, JWT decoder, endpoint builder, pagination', category: 'FastAPI Tools', link: '#fastapi/playground' },
        { id: 'fastapi-hub-diagrams', title: 'FastAPI Architecture Diagrams (7)', desc: 'Request lifecycle, DI graph, JWT flow, DB pool, Middleware onion, Celery, Microservices', category: 'FastAPI Tools', link: '#fastapi/diagrams' },
        { id: 'fastapi-hub-interview', title: 'FastAPI Interview Preparation', desc: 'Beginner to Production Q&As, scenarios, and interactive MCQs', category: 'FastAPI Tools', link: '#fastapi/interview' },
        { id: 'fastapi-hub-practice', title: 'FastAPI Coding Practice Lab', desc: 'Easy, Medium, and Hard coding drills across 14 backend areas', category: 'FastAPI Tools', link: '#fastapi/practice' }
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
