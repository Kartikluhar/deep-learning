/**
 * MLForge Artificial Intelligence & Generative AI Bootstrapper
 * Populates sidebar syllabus accordion, updates completion checkmarks,
 * and registers all GenAI modules, lessons, comparisons, projects, and aliases in Omnisearch.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};

MLForge.genai.app = (function () {
  function init() {
    initSidebarAccordion();
    initOmnisearch();
    updateSidebarCounts();
  }

  function getLessons() {
    return (MLForge.genai.router && MLForge.genai.router.getAllLessons)
      ? MLForge.genai.router.getAllLessons()
      : [];
  }

  function initSidebarAccordion() {
    const btn = document.getElementById('genai-topics-accordion-btn');
    const subnav = document.getElementById('genai-topics-subnav');
    if (btn) {
      btn.addEventListener('click', () => {
        btn.classList.toggle('expanded');
        if (subnav) {
          subnav.classList.toggle('expanded');
          subnav.classList.toggle('open');
        }
      });
    }
    if (subnav) {
      const lessons = getLessons();
      subnav.innerHTML = lessons.map(l => {
        const done = MLForge.genai.storage.isLessonCompleted(l.id);
        return `
          <a href="#genai/topic/${l.id}" class="sidebar-sub-item sidebar-genai-sub-item" data-lesson-id="${l.id}" id="genai-subnav-${l.id}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">M${l.moduleNumber}.${l.lessonNumber} ${MLForge.genai.highlight.escapeHtml(l.title)}</span>
            <span style="font-size:0.65rem;color:${done ? '#10b981' : 'var(--text-muted)'};flex-shrink:0;">${done ? '✓' : (l.readTime || '14m')}</span>
          </a>
        `;
      }).join('');
    }
  }

  function updateSidebarCounts() {
    getLessons().forEach(l => {
      const el = document.getElementById(`genai-subnav-${l.id}`);
      if (!el) return;
      const done = MLForge.genai.storage.isLessonCompleted(l.id);
      const span = el.querySelector('span:last-child');
      if (span) {
        span.textContent = done ? '✓' : (l.readTime || '14m');
        span.style.color = done ? '#10b981' : 'var(--text-muted)';
      }
    });
  }

  function initOmnisearch() {
    if (!MLForge.search) return;

    const aliases = {
      'genai': ['generative ai', 'llm', 'rag', 'prompt engineering', 'agents', 'mcp', 'langchain', 'langgraph'],
      'llm': ['large language model', 'gpt', 'gemini', 'claude', 'llama', 'mistral', 'deepseek', 'qwen', 'phi'],
      'rag': ['retrieval augmented generation', 'vector database', 'embeddings', 'chromadb', 'pgvector', 'qdrant', 'reranker'],
      'mcp': ['model context protocol', 'json-rpc', 'fastmcp', 'mcp server', 'mcp client'],
      'lora': ['qlora', 'peft', 'fine-tuning', 'sft', 'trl', 'quantization'],
      'agent': ['ai agent', 'react', 'multi-agent', 'crewai', 'autogen', 'openai agents sdk', 'langgraph'],
      'vllm': ['ollama', 'tgi', 'kv cache', 'continuous batching', 'serving'],
      'owasp': ['prompt injection', 'jailbreaking', 'excessive agency', 'ai security', 'guardrails']
    };

    if (MLForge.search.ALIASES) Object.assign(MLForge.search.ALIASES, aliases);

    const prevBuild = MLForge.search.buildIndex;
    MLForge.search.buildIndex = function () {
      if (typeof prevBuild === 'function') prevBuild.apply(this, arguments);

      (MLForge.genai.data.modules || []).forEach(m => {
        this.addItem({
          id: `genai-mod-${m.moduleNumber}`,
          title: `AI & GenAI M${m.moduleNumber}: ${m.title}`,
          desc: m.summary,
          category: 'AI & GenAI',
          link: `#genai/module/${m.moduleNumber}`
        });
      });

      getLessons().forEach(l => {
        this.addItem({
          id: `genai-lesson-${l.id}`,
          title: `GenAI M${l.moduleNumber}: ${l.title}`,
          desc: l.summary,
          category: `GenAI • ${l.level}`,
          link: `#genai/topic/${l.id}`
        });
      });

      (MLForge.genai.data.comparisons || []).forEach(c => {
        this.addItem({
          id: `genai-cmp-${c.id}`,
          title: `Compare: ${c.title}`,
          desc: c.summary,
          category: 'GenAI Comparisons',
          link: `#genai/comparison/${c.id}`
        });
      });

      (MLForge.genai.data.projects || []).forEach(p => {
        this.addItem({
          id: `genai-proj-${p.id}`,
          title: `GenAI Project: ${p.title} (${p.tier})`,
          desc: p.overview,
          category: 'GenAI Projects',
          link: `#genai/project/${p.id}`
        });
      });

      [
        { id: 'genai-hub', title: 'AI & Generative AI Dashboard', desc: 'Complete 24-module beginner-to-production GenAI roadmap', category: 'AI & GenAI', link: '#genai/dashboard' },
        { id: 'genai-labs', title: 'AI & GenAI Interactive Labs (6)', desc: 'Attention heatmap, sampling, chunking, prompt workbench, cost & RAG wizard', category: 'GenAI Labs', link: '#genai/labs' },
        { id: 'genai-models', title: 'Popular AI & LLM Models Explorer', desc: 'Compare GPT, Gemini, Claude, Llama, Mistral, DeepSeek, Qwen, Phi & more', category: 'AI & GenAI', link: '#genai/models' },
        { id: 'genai-quiz', title: 'AI & GenAI Quizzes & Prompt Exercises', desc: '24 knowledge checks + prompt engineering drills', category: 'AI & GenAI', link: '#genai/quizzes' },
        { id: 'genai-iv', title: 'AI & GenAI Interview Bank', desc: 'Curated interview Q&As across LLMs, RAG, Agents, MCP & Security', category: 'AI & GenAI', link: '#genai/interview' }
      ].forEach(x => this.addItem(x));
    };

    if (typeof MLForge.search.buildIndex === 'function') MLForge.search.buildIndex();
  }

  return { init, updateSidebarCounts };
})();
