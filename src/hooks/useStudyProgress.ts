import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'envstudies_guide_progress_v1';

interface StoredProgress {
  bookmarkedIds: string[];
  masteredIds: string[];
  quizBestScores: Record<string, { score: number; total: number }>;
  darkMode: boolean;
}

const DEFAULT_STATE: StoredProgress = {
  bookmarkedIds: [],
  masteredIds: [],
  quizBestScores: {},
  darkMode: false,
};

function loadInitialProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === 'object'
          ? parsed.quizBestScores
          : {},
      darkMode: Boolean(parsed.darkMode),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [state, setState] = useState<StoredProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.darkMode]);

  const toggleBookmark = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(id);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((item) => item !== id)
          : [...prev.bookmarkedIds, id],
      };
    });
  }, []);

  const toggleMastered = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.masteredIds.includes(id);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((item) => item !== id)
          : [...prev.masteredIds, id],
      };
    });
  }, []);

  const recordQuizScore = useCallback((scopeKey: string, score: number, total: number) => {
    setState((prev) => {
      const existing = prev.quizBestScores[scopeKey];
      const existingRatio = existing && existing.total > 0 ? existing.score / existing.total : -1;
      const newRatio = total > 0 ? score / total : 0;
      if (newRatio >= existingRatio) {
        return {
          ...prev,
          quizBestScores: {
            ...prev.quizBestScores,
            [scopeKey]: { score, total },
          },
        };
      }
      return prev;
    });
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  return {
    bookmarkedIds: state.bookmarkedIds,
    masteredIds: state.masteredIds,
    quizBestScores: state.quizBestScores,
    darkMode: state.darkMode,
    toggleBookmark,
    toggleMastered,
    recordQuizScore,
    toggleDarkMode,
  };
}
