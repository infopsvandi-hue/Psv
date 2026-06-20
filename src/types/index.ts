export interface Rule {
  id: string;
  order: number;
  ruleNumber: number;
  title: string;
  content: string;
  category: Category;
}

export interface Category {
  id: string;
  name: string;
  order: number;
  description: string;
  icon: string;
}

export interface Question {
  id: string;
  categoryId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  ruleReference: string;
}

export interface QuizResult {
  categoryId: string;
  score: number;
  total: number;
  date: string;
  answers: { questionId: string; selectedAnswer: number; correct: boolean }[];
}

export interface UserProgress {
  totalQuizzesTaken: number;
  totalCorrect: number;
  totalAnswered: number;
  categoryProgress: Record<string, { correct: number; total: number; bestScore: number }>;
  quizHistory: QuizResult[];
  studiedRules: string[];
}
