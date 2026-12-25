/**
 * MLForge Aptitude LocalStorage Manager
 * Stores completed topics, in-progress topics, quiz attempts, mock test history,
 * per-topic accuracy stats, incorrect question queue, bookmarked lessons/questions/formulas,
 * learning history timeline, and JSON export/import.
 * Syncs bookmarks with global MLForge.storage.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.storage = (function () {
  const KEYS = {
    COMPLETED_TOPICS: 'mlforge_apt_completed_topics',
    IN_PROGRESS_TOPICS: 'mlforge_apt_in_progress',
    TOPIC_STATS: 'mlforge_apt_topic_stats',         // { topicId: { attempts, correct, totalTimeSec } }
    INCORRECT_QS: 'mlforge_apt_incorrect_qs',       // [questionId, ...]
    BOOKMARKED_QS: 'mlforge_apt_bookmarked_qs',     // [questionId, ...]
    BOOKMARKED_FORMULAS: 'mlforge_apt_bkmk_formulas',
    BOOKMARKED_TOPICS: 'mlforge_apt_bkmk_topics',
    QUIZ_HISTORY: 'mlforge_apt_quiz_history',       // [{ id, title, date, score, total, accuracy, timeSec, mode }]
    MOCK_HISTORY: 'mlforge_apt_mock_history',       // [{ id, mockId, title, date, correct, incorrect, unattempted, score, maxScore, accuracy, timeSec, negMark }]
    TIMELINE: 'mlforge_apt_timeline',               // [{ text, type, link, timestamp }]
    LAST_TOPIC: 'mlforge_apt_last_topic',
    DRILL_BEST: 'mlforge_apt_drill_best'
  };

  function isAvailable() {
    try {
      const k = '__mlforge_apt_test__';
      localStorage.setItem(k, k);
      localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  }

  const ok = isAvailable();

  function get(key, fallback) {
    if (!ok) return fallback;
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    if (!ok) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Aptitude storage write error:', key, e);
    }
  }

  function addTimeline(text, type, link) {
    const list = get(KEYS.TIMELINE, []);
    list.unshift({ text, type: type || 'study', link: link || '#aptitude/dashboard', timestamp: Date.now() });
    if (list.length > 40) list.length = 40;
    set(KEYS.TIMELINE, list);
  }

  function toggleInArray(key, id) {
    const list = get(key, []);
    const idx = list.indexOf(id);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(id);
      added = true;
    }
    set(key, list);
    return added;
  }

  function syncGlobalBookmark(id, type, title, link, category, added) {
    if (!window.MLForge || !MLForge.storage) return;
    const gid = `apt-${type}-${id}`;
    const exists = MLForge.storage.isBookmarked(gid, 'aptitude');
    if (added && !exists) {
      MLForge.storage.toggleBookmark({ id: gid, title: `Aptitude: ${title}`, type: 'aptitude', link, category: category || 'Aptitude' });
    } else if (!added && exists) {
      MLForge.storage.removeBookmark(gid, 'aptitude');
    }
    if (MLForge.ui && MLForge.ui.updateBookmarkBadge) MLForge.ui.updateBookmarkBadge();
  }

  return {
    // Topics completed & in progress
    getCompletedTopics: () => get(KEYS.COMPLETED_TOPICS, []),
    isTopicCompleted: (id) => get(KEYS.COMPLETED_TOPICS, []).includes(id),
    toggleTopicCompleted(id, title) {
      const added = toggleInArray(KEYS.COMPLETED_TOPICS, id);
      if (added) {
        const ip = get(KEYS.IN_PROGRESS_TOPICS, []).filter(x => x !== id);
        set(KEYS.IN_PROGRESS_TOPICS, ip);
        addTimeline(`Completed lesson: ${title || id}`, 'complete', `#aptitude/topic/${id}`);
      }
      return added;
    },
    getInProgressTopics: () => get(KEYS.IN_PROGRESS_TOPICS, []),
    markTopicVisited(topic) {
      if (!topic || !topic.id) return;
      set(KEYS.LAST_TOPIC, { id: topic.id, title: topic.title, moduleNumber: topic.moduleNumber });
      if (!this.isTopicCompleted(topic.id)) {
        const ip = get(KEYS.IN_PROGRESS_TOPICS, []);
        if (!ip.includes(topic.id)) {
          ip.push(topic.id);
          set(KEYS.IN_PROGRESS_TOPICS, ip);
        }
      }
    },
    getLastTopic: () => get(KEYS.LAST_TOPIC, null),

    // Question attempt tracking (updates topic accuracy + incorrect queue)
    recordQuestionResult(question, isCorrect, timeSec) {
      if (!question || !question.id) return;
      const stats = get(KEYS.TOPIC_STATS, {});
      const tid = question.topicId || 'general';
      if (!stats[tid]) stats[tid] = { attempts: 0, correct: 0, totalTimeSec: 0, topicName: question.topicName || tid };
      stats[tid].attempts += 1;
      if (isCorrect) stats[tid].correct += 1;
      stats[tid].totalTimeSec += Math.max(0, Number(timeSec) || 0);
      if (question.topicName) stats[tid].topicName = question.topicName;
      set(KEYS.TOPIC_STATS, stats);

      const incorrect = get(KEYS.INCORRECT_QS, []);
      const idx = incorrect.indexOf(question.id);
      if (!isCorrect && idx < 0) {
        incorrect.push(question.id);
        set(KEYS.INCORRECT_QS, incorrect);
      } else if (isCorrect && idx >= 0) {
        incorrect.splice(idx, 1);
        set(KEYS.INCORRECT_QS, incorrect);
      }
    },
    getTopicStats: () => get(KEYS.TOPIC_STATS, {}),
    getIncorrectQuestions: () => get(KEYS.INCORRECT_QS, []),
    clearIncorrectQuestion(qid) {
      set(KEYS.INCORRECT_QS, get(KEYS.INCORRECT_QS, []).filter(id => id !== qid));
    },

    // Bookmarks
    getBookmarkedTopics: () => get(KEYS.BOOKMARKED_TOPICS, []),
    isTopicBookmarked: (id) => get(KEYS.BOOKMARKED_TOPICS, []).includes(id),
    toggleTopicBookmark(id, title) {
      const added = toggleInArray(KEYS.BOOKMARKED_TOPICS, id);
      syncGlobalBookmark(id, 'topic', title || id, `#aptitude/topic/${id}`, 'Aptitude Lesson', added);
      return added;
    },
    getBookmarkedQuestions: () => get(KEYS.BOOKMARKED_QS, []),
    isQuestionBookmarked: (id) => get(KEYS.BOOKMARKED_QS, []).includes(id),
    toggleQuestionBookmark(id, title) {
      const added = toggleInArray(KEYS.BOOKMARKED_QS, id);
      syncGlobalBookmark(id, 'q', title || `Question ${id}`, '#aptitude/progress', 'Aptitude Question', added);
      return added;
    },
    getBookmarkedFormulas: () => get(KEYS.BOOKMARKED_FORMULAS, []),
    isFormulaBookmarked: (id) => get(KEYS.BOOKMARKED_FORMULAS, []).includes(id),
    toggleFormulaBookmark(id, title) {
      const added = toggleInArray(KEYS.BOOKMARKED_FORMULAS, id);
      syncGlobalBookmark(id, 'formula', title || id, '#aptitude/formulas', 'Aptitude Formula', added);
      return added;
    },

    // Quiz & Mock histories
    getQuizHistory: () => get(KEYS.QUIZ_HISTORY, []),
    saveQuizResult(entry) {
      const list = get(KEYS.QUIZ_HISTORY, []);
      const rec = Object.assign({ id: `quiz-${Date.now()}`, date: Date.now() }, entry);
      list.unshift(rec);
      if (list.length > 50) list.length = 50;
      set(KEYS.QUIZ_HISTORY, list);
      addTimeline(`Quiz: ${rec.title} (${rec.accuracy}% accuracy)`, 'quiz', '#aptitude/progress');
    },
    getMockHistory: () => get(KEYS.MOCK_HISTORY, []),
    saveMockResult(entry) {
      const list = get(KEYS.MOCK_HISTORY, []);
      const rec = Object.assign({ id: `mock-${Date.now()}`, date: Date.now() }, entry);
      list.unshift(rec);
      if (list.length > 40) list.length = 40;
      set(KEYS.MOCK_HISTORY, list);
      addTimeline(`Mock Test: ${rec.title} (${rec.score}/${rec.maxScore})`, 'mock', '#aptitude/progress');
    },

    // Mental Math Best Score
    getDrillBest: () => get(KEYS.DRILL_BEST, 0),
    setDrillBest(score) {
      if (score > this.getDrillBest()) {
        set(KEYS.DRILL_BEST, score);
        addTimeline(`New Mental Math best score: ${score}`, 'drill', '#aptitude/mental-math');
      }
    },

    // Strong & Weak Topics
    getStrongAndWeakTopics(minAttempts = 2) {
      const stats = get(KEYS.TOPIC_STATS, {});
      const strong = [];
      const weak = [];
      Object.keys(stats).forEach(tid => {
        const s = stats[tid];
        if (s.attempts >= minAttempts) {
          const acc = Math.round((s.correct / s.attempts) * 100);
          const item = { topicId: tid, topicName: s.topicName || tid, attempts: s.attempts, correct: s.correct, accuracy: acc, avgTimeSec: Math.round(s.totalTimeSec / s.attempts) };
          if (acc >= 75) strong.push(item);
          else if (acc < 60) weak.push(item);
        }
      });
      strong.sort((a, b) => b.accuracy - a.accuracy);
      weak.sort((a, b) => a.accuracy - b.accuracy);
      return { strong, weak };
    },

    getTimeline: () => get(KEYS.TIMELINE, []),

    // Export / Import / Reset
    exportAll() {
      const dump = {};
      Object.keys(KEYS).forEach(k => {
        dump[KEYS[k]] = get(KEYS[k], null);
      });
      return JSON.stringify({ app: 'MLForge-Aptitude', exportedAt: new Date().toISOString(), data: dump }, null, 2);
    },
    importAll(jsonString) {
      const parsed = JSON.parse(jsonString);
      if (!parsed || !parsed.data || typeof parsed.data !== 'object') {
        throw new Error('Invalid Aptitude backup file.');
      }
      const allowed = new Set(Object.values(KEYS));
      Object.keys(parsed.data).forEach(k => {
        if (allowed.has(k) && parsed.data[k] !== null) set(k, parsed.data[k]);
      });
    },
    resetAll() {
      if (!ok) return;
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    }
  };
})();
