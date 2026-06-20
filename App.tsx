import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import { ProgressProvider } from './src/context/ProgressContext';
import HomeScreen from './src/screens/HomeScreen';
import StudyCategoriesScreen from './src/screens/StudyCategoriesScreen';
import StudyRulesScreen from './src/screens/StudyRulesScreen';
import QuizCategoriesScreen from './src/screens/QuizCategoriesScreen';
import QuizScreen from './src/screens/QuizScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import AboutScreen from './src/screens/AboutScreen';

type Screen =
  | { name: 'Home' }
  | { name: 'Study' }
  | { name: 'StudyRules'; params: { categoryId: string } }
  | { name: 'QuizCategories' }
  | { name: 'Quiz'; params: { categoryId: string } }
  | { name: 'Progress' }
  | { name: 'About' };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'Home' });
  const [quizKey, setQuizKey] = useState(0);

  const navigate = useCallback((name: string, params?: any) => {
    if (name === 'Quiz') {
      setQuizKey((k) => k + 1);
    }
    setScreen({ name, params } as Screen);
  }, []);

  const renderScreen = () => {
    switch (screen.name) {
      case 'Home':
        return <HomeScreen onNavigate={navigate} />;
      case 'Study':
        return <StudyCategoriesScreen onNavigate={navigate} />;
      case 'StudyRules':
        return <StudyRulesScreen categoryId={screen.params.categoryId} onNavigate={navigate} />;
      case 'QuizCategories':
        return <QuizCategoriesScreen onNavigate={navigate} />;
      case 'Quiz':
        return <QuizScreen key={quizKey} categoryId={screen.params.categoryId} onNavigate={navigate} />;
      case 'Progress':
        return <ProgressScreen onNavigate={navigate} />;
      case 'About':
        return <AboutScreen onNavigate={navigate} />;
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <ProgressProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        {renderScreen()}
      </SafeAreaView>
    </ProgressProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
});
