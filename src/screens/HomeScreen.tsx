import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useProgress } from '../context/ProgressContext';

interface Props {
  onNavigate: (screen: string, params?: any) => void;
}

export default function HomeScreen({ onNavigate }: Props) {
  const { progress } = useProgress();
  const overallPercentage =
    progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.flag}>🇸🇱</Text>
        <Text style={styles.title}>Sierra Leone</Text>
        <Text style={styles.subtitle}>High Court Rules</Text>
        <Text style={styles.tagline}>Learn & Master Court Procedure</Text>
      </View>

      {progress.totalQuizzesTaken > 0 && (
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Your Progress</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{progress.totalQuizzesTaken}</Text>
              <Text style={styles.statLabel}>Quizzes</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{overallPercentage}%</Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{progress.studiedRules.length}</Text>
              <Text style={styles.statLabel}>Rules Studied</Text>
            </View>
          </View>
        </View>
      )}

      <View style={styles.menuGrid}>
        <TouchableOpacity style={[styles.menuCard, { backgroundColor: '#1E3A5F' }]} onPress={() => onNavigate('Study')}>
          <Feather name="book-open" size={32} color="#60A5FA" />
          <Text style={styles.menuTitle}>Study Rules</Text>
          <Text style={styles.menuDesc}>Browse and learn the High Court Rules by category</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuCard, { backgroundColor: '#1E3A5F' }]} onPress={() => onNavigate('QuizCategories')}>
          <Feather name="help-circle" size={32} color="#34D399" />
          <Text style={styles.menuTitle}>Take a Quiz</Text>
          <Text style={styles.menuDesc}>Test your knowledge with multiple-choice questions</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuCard, { backgroundColor: '#1E3A5F' }]} onPress={() => onNavigate('Progress')}>
          <Feather name="bar-chart-2" size={32} color="#FBBF24" />
          <Text style={styles.menuTitle}>Progress</Text>
          <Text style={styles.menuDesc}>Track your scores and study history</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuCard, { backgroundColor: '#1E3A5F' }]} onPress={() => onNavigate('About')}>
          <Feather name="info" size={32} color="#A78BFA" />
          <Text style={styles.menuTitle}>About</Text>
          <Text style={styles.menuDesc}>Learn about the High Court of Sierra Leone</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingBottom: 40 },
  header: { alignItems: 'center', paddingTop: 60, paddingBottom: 30 },
  flag: { fontSize: 48, marginBottom: 8 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: 1 },
  subtitle: { fontSize: 20, fontWeight: '600', color: '#60A5FA', marginTop: 4 },
  tagline: { fontSize: 14, color: '#94A3B8', marginTop: 8 },
  statsCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  statsTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginBottom: 16, textAlign: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '800', color: '#60A5FA' },
  statLabel: { fontSize: 12, color: '#94A3B8', marginTop: 4 },
  menuGrid: { paddingHorizontal: 20, gap: 16 },
  menuCard: {
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  menuTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', marginTop: 12 },
  menuDesc: { fontSize: 13, color: '#94A3B8', marginTop: 6, lineHeight: 18 },
});
