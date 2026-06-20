import { Question } from '../types';

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getQuestionsByCategory(questions: Question[], categoryId: string): Question[] {
  return questions.filter((q) => q.categoryId === categoryId);
}

export function getQuestionsByDifficulty(questions: Question[], difficulty: Question['difficulty']): Question[] {
  return questions.filter((q) => q.difficulty === difficulty);
}

export function calculateScore(answers: { correct: boolean }[]): { score: number; total: number; percentage: number } {
  const total = answers.length;
  const score = answers.filter((a) => a.correct).length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  return { score, total, percentage };
}

export function getGrade(percentage: number): { grade: string; color: string; message: string } {
  if (percentage >= 90) return { grade: 'A+', color: '#10B981', message: 'Outstanding! You have excellent knowledge!' };
  if (percentage >= 80) return { grade: 'A', color: '#34D399', message: 'Excellent work! Very strong understanding.' };
  if (percentage >= 70) return { grade: 'B', color: '#60A5FA', message: 'Good job! Keep studying to improve.' };
  if (percentage >= 60) return { grade: 'C', color: '#FBBF24', message: 'Fair. Review the rules you missed.' };
  if (percentage >= 50) return { grade: 'D', color: '#F97316', message: 'Needs improvement. Study more carefully.' };
  return { grade: 'F', color: '#EF4444', message: 'Keep studying! Review the rules and try again.' };
}
