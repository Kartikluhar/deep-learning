/**
 * MLForge Machine Learning & Deep Learning LocalStorage Manager
 * Persists completed lessons, checklists, practice exercises, projects,
 * quiz scores, bookmarks (synced with global MLForge.storage), and last visited lesson.
 */

window.MLForge = window.MLForge || {};
window.MLForge.ml = window.MLForge.ml || {};

MLForge.ml.storage = (function () {
  const KEYS = {
    COMPLETED_LESSONS: 'mlforge_ml_completed_lessons',
    CHECKLIST_ITEMS: 'mlforge_ml_checklist_items',
    COMPLETED_EXERCISES: 'mlforge_ml_completed_exercises',
    COMPLETED_PROJECTS: 'mlforge_ml_completed_projects',
    QUIZ_SCORES: 'mlforge_ml_quiz_scores',
    BOOKMARKS: 'mlforge_ml_bookmarks',
    LAST_LESSON: 'mlforge_ml_last_lesson'
  };

  function isAvailable() {
    try {
      const test = '__mlforge_ml_test__';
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
      console.warn('ML storage read error:', key, e);
      return defaultValue;
    }
  }

  function setItem(key, value) {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('ML storage write error:', key, e);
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
    // 1. Completed Lessons
    getCompletedLessons() {
      return getItem(KEYS.COMPLETED_LESSONS, []);
    },
    isLessonCompleted(id) {
      return this.getCompletedLessons().includes(id);
    },
    toggleLessonCompleted(id) {
      return toggleInList(KEYS.COMPLETED_LESSONS, id);
    },

    // 2. Lesson Mastery Checklists (format: `${lessonId}::${idx}`)
    getChecklistItems() {
      return getItem(KEYS.CHECKLIST_ITEMS, []);
    },
    isChecklistItemDone(lessonId, idx) {
      return this.getChecklistItems().includes(`${lessonId}::${idx}`);
    },
    toggleChecklistItem(lessonId, idx) {
      return toggleInList(KEYS.CHECKLIST_ITEMS, `${lessonId}::${idx}`);
    },

    // 3. Completed Practice Exercises / Mini Assignments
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

    // 5. Bookmarks (synced with global MLForge.storage)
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
      const link = item.link || `#ml/topic/${item.id}`;
      if (idx >= 0) {
        list.splice(idx, 1);
        added = false;
      } else {
        list.push({
          id: item.id,
          title: item.title,
          category: item.category || 'Machine Learning',
          link,
          timestamp: Date.now()
        });
        added = true;
      }
      setItem(KEYS.BOOKMARKS, list);

      if (window.MLForge && MLForge.storage) {
        const globalExists = MLForge.storage.isBookmarked(`ml-${item.id}`, 'ml');
        if (added && !globalExists) {
          MLForge.storage.toggleBookmark({
            id: `ml-${item.id}`,
            title: `ML: ${item.title}`,
            type: 'ml',
            link,
            category: item.category || 'Machine Learning'
          });
        } else if (!added && globalExists) {
          MLForge.storage.removeBookmark(`ml-${item.id}`, 'ml');
        }
        if (MLForge.ui && MLForge.ui.updateBookmarkBadge) {
          MLForge.ui.updateBookmarkBadge();
        }
      }
      return added;
    },

    // 6. Quiz Scores (keyed by quizId or tier)
    getQuizScores() {
      return getItem(KEYS.QUIZ_SCORES, {});
    },
    saveQuizAnswer(quizId, isCorrect) {
      const scores = this.getQuizScores();
      scores[quizId] = {
        correct: Boolean(isCorrect),
        timestamp: Date.now()
      };
      setItem(KEYS.QUIZ_SCORES, scores);
    },

    // 7. Last Visited Lesson
    getLastLesson() {
      return getItem(KEYS.LAST_LESSON, null);
    },
    setLastLesson(lessonObj) {
      if (lessonObj && lessonObj.id) {
        setItem(KEYS.LAST_LESSON, {
          id: lessonObj.id,
          title: lessonObj.title,
          moduleNumber: lessonObj.moduleNumber,
          level: lessonObj.level
        });
      }
    },

    // 8. Reset All ML Progress
    resetAllProgress() {
      if (!storageAvailable) return;
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    }
  };
})();
