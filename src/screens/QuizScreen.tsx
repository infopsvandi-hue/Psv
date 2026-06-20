import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { questions as allQuestions } from '../data/questions';
import { categories } from '../data/categories';
import { useProgress } from '../context/ProgressContext';
import { shuffleArray, calculateScore, getGrade } from '../utils/quiz';
import { QuizResult } from '../types';

interface Props {
  categoryId: string;
  onNavigate: (screen: string, params?: any) => void;
}

export default function QuizScreen({ categoryId, onNavigate }: Props) {
  const { addQuizResult } = useProgress();

  const quizQuestions = useMemo(() => {
    const filtered =
      categoryId === 'all' ? allQuestions : allQuestions.filter((q) => q.categoryId === categoryId);
    return shuffleArray(filtered).slice(0, 10);
  }, [categoryId]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: string; selectedAnswer: number; correct: boolean }[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);

  const category = categories.find((c) => c.id === categoryId);
  const currentQuestion = quizQuestions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;

  const handleAnswer = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
  };

  const handleNext = () => {
    const newAnswers = [
      ...answers,
      {
        questionId: currentQuestion.id,
        selectedAnswer: selectedAnswer!,
        correct: isCorrect,
      },
    ];
    setAnswers(newAnswers);

    if (currentIndex + 1 >= quizQuestions.length) {
      const { score } = calculateScore(newAnswers);
      const result: QuizResult = {
        categoryId,
        score,
        total: quizQuestions.length,
        date: new Date().toISOString(),
        answers: newAnswers,
      };
      addQuizResult(result);
      setQuizComplete(true);
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  if (quizComplete) {
    const { score, total, percentage } = calculateScore(answers);
    const { grade, color, message } = getGrade(percentage);

    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.resultContent}>
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{percentage >= 70 ? '🎉' : percentage >= 50 ? '💪' : '📚'}</Text>
          <Text style={[styles.gradeText, { color }]}>{grade}</Text>
          <Text style={styles.scoreText}>
            {score}/{total} correct
          </Text>
          <Text style={[styles.percentText, { color }]}>{percentage}%</Text>
          <Text style={styles.messageText}>{message}</Text>
        </View>

        <View style={styles.reviewSection}>
          <Text style={styles.reviewTitle}>Review Answers</Text>
          {answers.map((ans, i) => {
            const q = quizQuestions[i];
            return (
              <View key={q.id} style={[styles.reviewCard, { borderLeftColor: ans.correct ? '#34D399' : '#EF4444' }]}>
                <Text style={styles.reviewQ}>
                  {i + 1}. {q.question}
                </Text>
                <Text style={[styles.reviewA, { color: ans.correct ? '#34D399' : '#EF4444' }]}>
                  Your answer: {q.options[ans.selectedAnswer]}
                </Text>
                {!ans.correct && (
                  <Text style={styles.reviewCorrect}>Correct: {q.options[q.correctAnswer]}</Text>
                )}
                <Text style={styles.reviewRef}>{q.ruleReference}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.resultActions}>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => onNavigate('Quiz', { categoryId })}
          >
            <Feather name="refresh-cw" size={18} color="#FFFFFF" />
            <Text style={styles.retryText}>Retake Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.homeBtn} onPress={() => onNavigate('Home')}>
            <Feather name="home" size={18} color="#60A5FA" />
            <Text style={styles.homeText}>Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (!currentQuestion) return null;

  const difficultyColor =
    currentQuestion.difficulty === 'easy' ? '#34D399' : currentQuestion.difficulty === 'medium' ? '#FBBF24' : '#EF4444';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            Alert.alert('Quit Quiz', 'Are you sure you want to quit? Your progress will be lost.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Quit', style: 'destructive', onPress: () => onNavigate('QuizCategories') },
            ]);
          }}
          style={styles.backBtn}
        >
          <Feather name="x" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category?.name ?? 'All Categories'}</Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${((currentIndex + 1) / quizQuestions.length) * 100}%` }]} />
      </View>
      <Text style={styles.progressText}>
        Question {currentIndex + 1} of {quizQuestions.length}
      </Text>

      <View style={styles.questionCard}>
        <View style={[styles.diffBadge, { backgroundColor: difficultyColor + '20' }]}>
          <Text style={[styles.diffText, { color: difficultyColor }]}>{currentQuestion.difficulty.toUpperCase()}</Text>
        </View>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => {
          let optionStyle = styles.option;
          let textColor = '#FFFFFF';

          if (showExplanation) {
            if (index === currentQuestion.correctAnswer) {
              optionStyle = { ...styles.option, ...styles.correctOption };
              textColor = '#34D399';
            } else if (index === selectedAnswer && !isCorrect) {
              optionStyle = { ...styles.option, ...styles.wrongOption };
              textColor = '#EF4444';
            }
          } else if (index === selectedAnswer) {
            optionStyle = { ...styles.option, ...styles.selectedOption };
            textColor = '#60A5FA';
          }

          return (
            <TouchableOpacity
              key={index}
              style={optionStyle}
              onPress={() => handleAnswer(index)}
              disabled={showExplanation}
            >
              <View style={styles.optionLetter}>
                <Text style={[styles.optionLetterText, { color: textColor }]}>
                  {String.fromCharCode(65 + index)}
                </Text>
              </View>
              <Text style={[styles.optionText, { color: textColor }]}>{option}</Text>
              {showExplanation && index === currentQuestion.correctAnswer && (
                <Feather name="check-circle" size={20} color="#34D399" />
              )}
              {showExplanation && index === selectedAnswer && !isCorrect && (
                <Feather name="x-circle" size={20} color="#EF4444" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {showExplanation && (
        <View style={styles.explanationCard}>
          <View style={styles.explanationHeader}>
            <Feather
              name={isCorrect ? 'check-circle' : 'alert-circle'}
              size={20}
              color={isCorrect ? '#34D399' : '#EF4444'}
            />
            <Text style={[styles.explanationTitle, { color: isCorrect ? '#34D399' : '#EF4444' }]}>
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </Text>
          </View>
          <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
          <Text style={styles.ruleRef}>📖 {currentQuestion.ruleReference}</Text>

          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextBtnText}>
              {currentIndex + 1 >= quizQuestions.length ? 'See Results' : 'Next Question'}
            </Text>
            <Feather name="arrow-right" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingBottom: 40 },
  resultContent: { paddingBottom: 40, alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 12 },
  backBtn: { marginRight: 16 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  progressBar: { height: 4, backgroundColor: '#334155', marginHorizontal: 20, borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#2563EB', borderRadius: 2 },
  progressText: { fontSize: 12, color: '#64748B', paddingHorizontal: 20, marginTop: 8, marginBottom: 20 },
  questionCard: { backgroundColor: '#1E293B', marginHorizontal: 20, borderRadius: 16, padding: 24, marginBottom: 20 },
  diffBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 12 },
  diffText: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  questionText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', lineHeight: 26 },
  optionsContainer: { paddingHorizontal: 20, gap: 12 },
  option: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#334155',
  },
  selectedOption: { borderColor: '#2563EB', backgroundColor: '#1E3A5F' },
  correctOption: { borderColor: '#34D399', backgroundColor: '#064E3B' },
  wrongOption: { borderColor: '#EF4444', backgroundColor: '#450A0A' },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionLetterText: { fontSize: 14, fontWeight: '800' },
  optionText: { flex: 1, fontSize: 15, lineHeight: 22 },
  explanationCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  explanationHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  explanationTitle: { fontSize: 18, fontWeight: '800' },
  explanationText: { fontSize: 14, color: '#CBD5E1', lineHeight: 22 },
  ruleRef: { fontSize: 13, color: '#64748B', marginTop: 12 },
  nextBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  nextBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  resultCard: {
    backgroundColor: '#1E293B',
    marginTop: 80,
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    marginHorizontal: 20,
    width: '90%',
    borderWidth: 1,
    borderColor: '#334155',
  },
  resultEmoji: { fontSize: 56, marginBottom: 16 },
  gradeText: { fontSize: 64, fontWeight: '900' },
  scoreText: { fontSize: 18, color: '#94A3B8', marginTop: 8 },
  percentText: { fontSize: 32, fontWeight: '800', marginTop: 4 },
  messageText: { fontSize: 14, color: '#CBD5E1', marginTop: 12, textAlign: 'center', lineHeight: 20 },
  reviewSection: { width: '100%', paddingHorizontal: 20, marginTop: 32 },
  reviewTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF', marginBottom: 16 },
  reviewCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  reviewQ: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', lineHeight: 20 },
  reviewA: { fontSize: 13, marginTop: 8 },
  reviewCorrect: { fontSize: 13, color: '#34D399', marginTop: 4 },
  reviewRef: { fontSize: 11, color: '#64748B', marginTop: 8 },
  resultActions: { flexDirection: 'row', gap: 12, marginTop: 24, paddingHorizontal: 20, width: '100%' },
  retryBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  retryText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  homeBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  homeText: { fontSize: 15, fontWeight: '700', color: '#60A5FA' },
});
