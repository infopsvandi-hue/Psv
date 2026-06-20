import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress } from '../types';

const PROGRESS_KEY = '@sl_court_quiz_progress';

const DEFAULT_PROGRESS: UserProgress = {
  totalQuizzesTaken: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  categoryProgress: {},
  quizHistory: [],
  studiedRules: [],
};

export async function loadProgress(): Promise<UserProgress> {
  const data = await AsyncStorage.getItem(PROGRESS_KEY);
  if (!data) return DEFAULT_PROGRESS;
  return JSON.parse(data);
}

export async function saveProgress(progress: UserProgress): Promise<void> {
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export async function resetProgress(): Promise<void> {
  await AsyncStorage.removeItem(PROGRESS_KEY);
}
