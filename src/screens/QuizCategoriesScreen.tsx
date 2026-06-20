import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { categories } from '../data/categories';
import { questions } from '../data/questions';
import { useProgress } from '../context/ProgressContext';

interface Props {
  onNavigate: (screen: string, params?: any) => void;
}

export default function QuizCategoriesScreen({ onNavigate }: Props) {
  const { progress } = useProgress();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Choose a Quiz</Text>
      </View>
      <Text style={styles.subtitle}>Select a topic to test your knowledge</Text>

      <TouchableOpacity
        style={[styles.card, styles.allCard]}
        onPress={() => onNavigate('Quiz', { categoryId: 'all' })}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.iconWrap, { backgroundColor: '#1E3A5F' }]}>
            <Feather name="layers" size={24} color="#FBBF24" />
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>All Categories</Text>
            <Text style={styles.cardDesc}>Mixed questions from all topics</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{questions.length} Qs</Text>
          </View>
        </View>
      </TouchableOpacity>

      {categories.map((cat) => {
        const catQuestions = questions.filter((q) => q.categoryId === cat.id);
        const catProgress = progress.categoryProgress[cat.id];
        const bestScore = catProgress?.bestScore ?? 0;

        return (
          <TouchableOpacity
            key={cat.id}
            style={styles.card}
            onPress={() => onNavigate('Quiz', { categoryId: cat.id })}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconWrap}>
                <Feather name={cat.icon as any} size={24} color="#60A5FA" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{cat.name}</Text>
                <Text style={styles.cardDesc}>{catQuestions.length} questions</Text>
              </View>
              {bestScore > 0 && (
                <View style={[styles.scoreBadge, { backgroundColor: bestScore >= 70 ? '#064E3B' : '#78350F' }]}>
                  <Text style={[styles.scoreText, { color: bestScore >= 70 ? '#34D399' : '#FBBF24' }]}>
                    Best: {bestScore}%
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 8 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  subtitle: { fontSize: 14, color: '#94A3B8', paddingHorizontal: 20, marginBottom: 20 },
  card: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  allCard: { borderColor: '#FBBF24', borderWidth: 1.5 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  cardDesc: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
  countBadge: { backgroundColor: '#78350F', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  countText: { fontSize: 12, fontWeight: '700', color: '#FBBF24' },
  scoreBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  scoreText: { fontSize: 12, fontWeight: '700' },
});
