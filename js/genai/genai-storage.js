/**
 * MLForge AI & Generative AI LocalStorage Persistence Manager
 * Tracks completed lessons, checklists, projects, quizzes, prompt exercises,
 * bookmarks (synced to global MLForge.storage), and last visited lesson.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};

MLForge.genai.storage = (function () {
  const KEYS = {
    COMPLETED_LESSONS: 'mlforge_genai_completed_lessons',
    CHECKLIST_ITEMS: 'mlforge_genai_checklist_items',
    COMPLETED_PROJECTS: 'mlforge_genai_completed_projects',
    COMPLETED_COMPARISONS: 'mlforge_genai_completed_comparisons',
    QUIZ_SCORES: 'mlforge_genai_quiz_scores',
    BOOKMARKS: 'mlforge_genai_bookmarks',
    LAST_LESSON: 'mlforge_genai_last_lesson',
    PROMPT_NOTES: 'mlforge_genai_prompt_notes'
  };

  function isAvailable() {
    try {
      const k = '__mlforge_genai_test__';
      localStorage.setItem(k, k);
      localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  }

  const available = isAvailable();

  function getItem(key, fallback) {
    if (!available) return fallback;
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setItem(key, val) {
    if (!available) return;
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn('GenAI storage error:', key, e);
    }
  }

  function toggleInList(key, id) {
    const list = getItem(key, []);
    const idx = list.indexOf(id);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(id);
      added = true;
    }
    setItem(key, list);
    return added;
  }

  return {
    getCompletedLessons: () => getItem(KEYS.COMPLETED_LESSONS, []),
    isLessonCompleted(id) { return this.getCompletedLessons().includes(id); },
    toggleLessonCompleted: (id) => toggleInList(KEYS.COMPLETED_LESSONS, id),

    getChecklistItems: () => getItem(KEYS.CHECKLIST_ITEMS, []),
    isChecklistItemDone(lessonId, idx) { return this.getChecklistItems().includes(`${lessonId}::${idx}`); },
    toggleChecklistItem: (lessonId, idx) => toggleInList(KEYS.CHECKLIST_ITEMS, `${lessonId}::${idx}`),

    getCompletedProjects: () => getItem(KEYS.COMPLETED_PROJECTS, []),
    isProjectCompleted(id) { return this.getCompletedProjects().includes(id); },
    toggleProjectCompleted: (id) => toggleInList(KEYS.COMPLETED_PROJECTS, id),

    getCompletedComparisons: () => getItem(KEYS.COMPLETED_COMPARISONS, []),
    isComparisonCompleted(id) { return this.getCompletedComparisons().includes(id); },
    toggleComparisonCompleted: (id) => toggleInList(KEYS.COMPLETED_COMPARISONS, id),

    getQuizScores: () => getItem(KEYS.QUIZ_SCORES, {}),
    saveQuizAnswer(quizId, isCorrect) {
      const scores = this.getQuizScores();
      scores[quizId] = { correct: Boolean(isCorrect), timestamp: Date.now() };
      setItem(KEYS.QUIZ_SCORES, scores);
    },

    getPromptNotes: () => getItem(KEYS.PROMPT_NOTES, {}),
    savePromptNote(exerciseId, text) {
      const notes = this.getPromptNotes();
      notes[exerciseId] = text;
      setItem(KEYS.PROMPT_NOTES, notes);
    },

    getBookmarks: () => getItem(KEYS.BOOKMARKS, []),
    isBookmarked(id) { return this.getBookmarks().some(b => b.id === id); },
    toggleBookmark(item) {
      const list = this.getBookmarks();
      const idx = list.findIndex(b => b.id === item.id);
      let added = false;
      const link = item.link || `#genai/topic/${item.id}`;
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push({
          id: item.id,
          title: item.title,
          category: item.category || 'AI & GenAI',
          link,
          timestamp: Date.now()
        });
        added = true;
      }
      setItem(KEYS.BOOKMARKS, list);

      if (window.MLForge && MLForge.storage) {
        const gId = `genai-${item.id}`;
        const exists = MLForge.storage.isBookmarked(gId, 'genai');
        if (added && !exists) {
          MLForge.storage.toggleBookmark({
            id: gId,
            title: `GenAI: ${item.title}`,
            type: 'genai',
            link,
            category: item.category || 'AI & GenAI'
          });
        } else if (!added && exists) {
          MLForge.storage.removeBookmark(gId, 'genai');
        }
        if (MLForge.ui && MLForge.ui.updateBookmarkBadge) {
          MLForge.ui.updateBookmarkBadge();
        }
      }
      return added;
    },

    getLastLesson: () => getItem(KEYS.LAST_LESSON, null),
    setLastLesson(lesson) {
      if (lesson && lesson.id) {
        setItem(KEYS.LAST_LESSON, {
          id: lesson.id,
          title: lesson.title,
          moduleNumber: lesson.moduleNumber,
          level: lesson.level
        });
      }
    },

    resetAllProgress() {
      if (!available) return;
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    }
  };
})();
