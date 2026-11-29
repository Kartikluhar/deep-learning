/**
 * MLForge FastAPI LocalStorage & Learning Progress Manager
 * Tracks completed modules/topics, module checklists, completed exercises,
 * completed projects, bookmarks (synced with global bookmarks), quiz scores,
 * and last visited topic.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};

MLForge.fastapi.storage = (function () {
  const KEYS = {
    COMPLETED_TOPICS: 'mlforge_fastapi_completed_topics',
    CHECKLIST_ITEMS: 'mlforge_fastapi_checklist_items',
    COMPLETED_EXERCISES: 'mlforge_fastapi_completed_exercises',
    COMPLETED_PROJECTS: 'mlforge_fastapi_completed_projects',
    BOOKMARKS: 'mlforge_fastapi_bookmarks',
    QUIZ_SCORES: 'mlforge_fastapi_quiz_scores',
    LAST_TOPIC: 'mlforge_fastapi_last_topic'
  };

  function isAvailable() {
    try {
      const test = '__mlforge_fastapi_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  }

  const storageAvailable = isAvailable();

  function getItem(key, defaultValue = null) {
    if (!storageAvailable) return defaultValue;
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : defaultValue;
    } catch (e) {
      console.warn('FastAPI storage read error:', key, e);
      return defaultValue;
    }
  }

  function setItem(key, value) {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('FastAPI storage write error:', key, e);
    }
  }

  function toggleInList(key, id) {
    const list = getItem(key, []);
    const idx = list.indexOf(id);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      added = false;
    } else {
      list.push(id);
      added = true;
    }
    setItem(key, list);
    return added;
  }

  return {
    // 1. Completed Modules / Topics
    getCompletedTopics() {
      return getItem(KEYS.COMPLETED_TOPICS, []);
    },
    isTopicCompleted(id) {
      return this.getCompletedTopics().includes(id);
    },
    toggleTopicCompleted(id) {
      return toggleInList(KEYS.COMPLETED_TOPICS, id);
    },

    // 2. Module Checklist Sub-items (format: `${moduleId}::${itemIdx}`)
    getChecklistItems() {
      return getItem(KEYS.CHECKLIST_ITEMS, []);
    },
    isChecklistItemDone(moduleId, idx) {
      return this.getChecklistItems().includes(`${moduleId}::${idx}`);
    },
    toggleChecklistItem(moduleId, idx) {
      return toggleInList(KEYS.CHECKLIST_ITEMS, `${moduleId}::${idx}`);
    },
    getModuleChecklistProgress(moduleId, totalItems) {
      if (!totalItems) return { done: 0, total: 0, percent: 0 };
      const all = this.getChecklistItems();
      const prefix = `${moduleId}::`;
      const done = all.filter(item => item.startsWith(prefix)).length;
      const isTopicDone = this.isTopicCompleted(moduleId);
      const effectiveDone = isTopicDone ? totalItems : Math.min(done, totalItems);
      return {
        done: effectiveDone,
        total: totalItems,
        percent: Math.round((effectiveDone / totalItems) * 100)
      };
    },

    // 3. Completed Coding Exercises
    getCompletedExercises() {
      return getItem(KEYS.COMPLETED_EXERCISES, []);
    },
    isExerciseCompleted(id) {
      return this.getCompletedExercises().includes(id);
    },
    toggleExerciseCompleted(id) {
      return toggleInList(KEYS.COMPLETED_EXERCISES, id);
    },

    // 4. Completed Projects
    getCompletedProjects() {
      return getItem(KEYS.COMPLETED_PROJECTS, []);
    },
    isProjectCompleted(id) {
      return this.getCompletedProjects().includes(id);
    },
    toggleProjectCompleted(id) {
      return toggleInList(KEYS.COMPLETED_PROJECTS, id);
    },

    // 5. Bookmarks (also syncs to global MLForge.storage)
    getBookmarks() {
      return getItem(KEYS.BOOKMARKS, []);
    },
    isBookmarked(id) {
      return this.getBookmarks().some(b => b.id === id);
    },
    toggleBookmark(item) {
      const list = this.getBookmarks();
      const idx = list.findIndex(b => b.id === item.id);
      let added = false;
      const link = item.link || `#fastapi/topic/${item.id}`;
      if (idx >= 0) {
        list.splice(idx, 1);
        added = false;
      } else {
        list.push({
          id: item.id,
          title: item.title,
          category: item.category || 'FastAPI',
          link,
          timestamp: Date.now()
        });
        added = true;
      }
      setItem(KEYS.BOOKMARKS, list);

      if (window.MLForge && MLForge.storage) {
        const globalExists = MLForge.storage.isBookmarked(`fastapi-${item.id}`, 'fastapi');
        if (added && !globalExists) {
          MLForge.storage.toggleBookmark({
            id: `fastapi-${item.id}`,
            title: `FastAPI: ${item.title}`,
            type: 'fastapi',
            link,
            category: 'FastAPI'
          });
        } else if (!added && globalExists) {
          MLForge.storage.removeBookmark(`fastapi-${item.id}`, 'fastapi');
        }
        if (MLForge.ui && MLForge.ui.updateBookmarkBadge) {
          MLForge.ui.updateBookmarkBadge();
        }
      }
      return added;
    },

    // 6. Quiz Scores
    getQuizScores() {
      return getItem(KEYS.QUIZ_SCORES, {});
    },
    saveQuizScore(quizId, score, total) {
      const scores = this.getQuizScores();
      scores[quizId] = {
        score,
        total,
        percentage: total > 0 ? Math.round((score / total) * 100) : 0,
        date: new Date().toISOString()
      };
      setItem(KEYS.QUIZ_SCORES, scores);
    },

    // 7. Last Visited Topic
    getLastTopic() {
      return getItem(KEYS.LAST_TOPIC, null);
    },
    setLastTopic(topic) {
      if (!topic || !topic.id) return;
      setItem(KEYS.LAST_TOPIC, {
        id: topic.id,
        title: topic.title,
        phase: topic.phase || 'Beginner',
        moduleNumber: topic.moduleNumber || 1
      });
    },

    // 8. Overall Stats
    getStats(totalModules = 26, totalExercises = 16, totalProjects = 21) {
      const completedTopics = this.getCompletedTopics();
      const completedExercises = this.getCompletedExercises();
      const completedProjects = this.getCompletedProjects();
      const bookmarks = this.getBookmarks();
      const quizScores = this.getQuizScores();

      const progressPercent = totalModules > 0
        ? Math.round((completedTopics.length / totalModules) * 100)
        : 0;

      return {
        completedTopicsCount: completedTopics.length,
        totalModules,
        completedExercisesCount: completedExercises.length,
        totalExercises,
        completedProjectsCount: completedProjects.length,
        totalProjects,
        bookmarksCount: bookmarks.length,
        quizScoresCount: Object.keys(quizScores).length,
        progressPercent,
        lastTopic: this.getLastTopic()
      };
    },

    resetProgress() {
      Object.values(KEYS).forEach(k => {
        if (storageAvailable) localStorage.removeItem(k);
      });
    }
  };
})();
