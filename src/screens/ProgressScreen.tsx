import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useProgress } from '../context/ProgressContext';
import { categories } from '../data/categories';
import { rules } from '../data/rules';

interface Props {
  onNavigate: (screen: string, params?: any) => void;
}

export default function ProgressScreen({ onNavigate }: Props) {
  const { progress, resetProgress } = useProgress();

  const overallPercentage =
    progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;
  const totalRules = rules.length;
  const studiedPercentage = totalRules > 0 ? Math.round((progress.studiedRules.length / totalRules) * 100) : 0;

  const handleReset = () => {
    Alert.alert('Reset Progress', 'This will delete all your quiz history and progress. Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetProgress },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Your Progress</Text>
      </View>

      <View style={styles.overviewCard}>
        <View style={styles.overviewRow}>
          <View style={styles.overviewItem}>
            <Text style={styles.overviewValue}>{progress.totalQuizzesTaken}</Text>
            <Text style={styles.overviewLabel}>Quizzes Taken</Text>
          </View>
          <View style={styles.overviewDivider} />
          <View style={styles.overviewItem}>
            <Text style={[styles.overviewValue, { color: '#34D399' }]}>{overallPercentage}%</Text>
            <Text style={styles.overviewLabel}>Accuracy</Text>
          </View>
          <View style={styles.overviewDivider} />
          <View style={styles.overviewItem}>
            <Text style={styles.overviewValue}>{progress.totalCorrect}</Text>
            <Text style={styles.overviewLabel}>Correct</Text>
          </View>
        </View>
      </View>

      <View style={styles.studyCard}>
        <Text style={styles.sectionTitle}>Study Progress</Text>
        <View style={styles.studyRow}>
          <Text style={styles.studyLabel}>
            {progress.studiedRules.length} of {totalRules} rules studied
          </Text>
          <Text style={styles.studyPercent}>{studiedPercentage}%</Text>
        </View>
        <View style={styles.bigProgressBar}>
          <View style={[styles.bigProgressFill, { width: `${studiedPercentage}%` }]} />
        </View>
      </View>

      <Text style={styles.sectionTitle2}>Category Breakdown</Text>
      {categories.map((cat) => {
        const catProgress = progress.categoryProgress[cat.id];
        const accuracy =
          catProgress && catProgress.total > 0 ? Math.round((catProgress.correct / catProgress.total) * 100) : 0;
        const bestScore = catProgress?.bestScore ?? 0;
        const attempted = catProgress?.total ?? 0;

        return (
          <View key={cat.id} style={styles.catCard}>
            <View style={styles.catHeader}>
              <Feather name={cat.icon as any} size={18} color="#60A5FA" />
              <Text style={styles.catName}>{cat.name}</Text>
            </View>
            {attempted > 0 ? (
              <>
                <View style={styles.catStats}>
                  <Text style={styles.catStat}>Accuracy: {accuracy}%</Text>
                  <Text style={styles.catStat}>Best: {bestScore}%</Text>
                  <Text style={styles.catStat}>Answered: {attempted}</Text>
                </View>
                <View style={styles.catBar}>
                  <View
                    style={[
                      styles.catBarFill,
                      {
                        width: `${accuracy}%`,
                        backgroundColor: accuracy >= 70 ? '#34D399' : accuracy >= 50 ? '#FBBF24' : '#EF4444',
                      },
                    ]}
                  />
                </View>
              </>
            ) : (
              <Text style={styles.notAttempted}>Not attempted yet</Text>
            )}
          </View>
        );
      })}

      {progress.quizHistory.length > 0 && (
        <>
          <Text style={styles.sectionTitle2}>Recent Quizzes</Text>
          {progress.quizHistory.slice(0, 10).map((result, i) => {
            const cat = categories.find((c) => c.id === result.categoryId);
            const pct = Math.round((result.score / result.total) * 100);
            const date = new Date(result.date);
            return (
              <View key={i} style={styles.historyCard}>
                <View style={styles.historyLeft}>
                  <Text style={styles.historyName}>{cat?.name ?? 'All Categories'}</Text>
                  <Text style={styles.historyDate}>
                    {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
                <View style={[styles.historyScore, { backgroundColor: pct >= 70 ? '#064E3B' : '#78350F' }]}>
                  <Text style={[styles.historyScoreText, { color: pct >= 70 ? '#34D399' : '#FBBF24' }]}>
                    {result.score}/{result.total}
                  </Text>
                </View>
              </View>
            );
          })}
        </>
      )}

      {progress.totalQuizzesTaken > 0 && (
        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Feather name="trash-2" size={16} color="#EF4444" />
          <Text style={styles.resetText}>Reset All Progress</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  overviewCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
  },
  overviewRow: { flexDirection: 'row', alignItems: 'center' },
  overviewItem: { flex: 1, alignItems: 'center' },
  overviewDivider: { width: 1, height: 40, backgroundColor: '#334155' },
  overviewValue: { fontSize: 28, fontWeight: '800', color: '#60A5FA' },
  overviewLabel: { fontSize: 12, color: '#94A3B8', marginTop: 4 },
  studyCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginBottom: 12 },
  sectionTitle2: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', paddingHorizontal: 20, marginBottom: 12 },
  studyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  studyLabel: { fontSize: 13, color: '#94A3B8' },
  studyPercent: { fontSize: 14, fontWeight: '700', color: '#60A5FA' },
  bigProgressBar: { height: 8, backgroundColor: '#334155', borderRadius: 4, overflow: 'hidden' },
  bigProgressFill: { height: '100%', backgroundColor: '#2563EB', borderRadius: 4 },
  catCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
  },
  catHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  catName: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  catStats: { flexDirection: 'row', gap: 16, marginTop: 8 },
  catStat: { fontSize: 12, color: '#94A3B8' },
  catBar: { height: 4, backgroundColor: '#334155', borderRadius: 2, marginTop: 8, overflow: 'hidden' },
  catBarFill: { height: '100%', borderRadius: 2 },
  notAttempted: { fontSize: 12, color: '#64748B', marginTop: 6 },
  historyCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyLeft: { flex: 1 },
  historyName: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  historyDate: { fontSize: 11, color: '#64748B', marginTop: 2 },
  historyScore: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  historyScoreText: { fontSize: 14, fontWeight: '800' },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginTop: 24,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  resetText: { fontSize: 14, fontWeight: '600', color: '#EF4444' },
});
