import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { UserProgress, QuizResult } from '../types';
import { loadProgress, saveProgress, resetProgress as resetStoredProgress } from '../utils/storage';

interface ProgressContextType {
  progress: UserProgress;
  loading: boolean;
  addQuizResult: (result: QuizResult) => void;
  markRuleStudied: (ruleId: string) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const DEFAULT_PROGRESS: UserProgress = {
  totalQuizzesTaken: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  categoryProgress: {},
  quizHistory: [],
  studiedRules: [],
};

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress().then((p) => {
      setProgress(p);
      setLoading(false);
    });
  }, []);

  const addQuizResult = useCallback((result: QuizResult) => {
    setProgress((prev) => {
      const correct = result.answers.filter((a) => a.correct).length;
      const catPrev = prev.categoryProgress[result.categoryId] || { correct: 0, total: 0, bestScore: 0 };
      const percentage = Math.round((correct / result.total) * 100);

      const updated: UserProgress = {
        ...prev,
        totalQuizzesTaken: prev.totalQuizzesTaken + 1,
        totalCorrect: prev.totalCorrect + correct,
        totalAnswered: prev.totalAnswered + result.total,
        categoryProgress: {
          ...prev.categoryProgress,
          [result.categoryId]: {
            correct: catPrev.correct + correct,
            total: catPrev.total + result.total,
            bestScore: Math.max(catPrev.bestScore, percentage),
          },
        },
        quizHistory: [result, ...prev.quizHistory].slice(0, 50),
      };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const markRuleStudied = useCallback((ruleId: string) => {
    setProgress((prev) => {
      if (prev.studiedRules.includes(ruleId)) return prev;
      const updated = { ...prev, studiedRules: [...prev.studiedRules, ruleId] };
      saveProgress(updated);
      return updated;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    resetStoredProgress();
  }, []);

  return (
    <ProgressContext.Provider value={{ progress, loading, addQuizResult, markRuleStudied, resetProgress: handleResetProgress }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
