import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { categories } from '../data/categories';
import { rules } from '../data/rules';
import { useProgress } from '../context/ProgressContext';

interface Props {
  onNavigate: (screen: string, params?: any) => void;
}

export default function StudyCategoriesScreen({ onNavigate }: Props) {
  const { progress } = useProgress();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Study Rules</Text>
      </View>
      <Text style={styles.subtitle}>Select a category to study</Text>

      {categories.map((cat) => {
        const categoryRules = rules.filter((r) => r.category.id === cat.id);
        const studiedCount = categoryRules.filter((r) => progress.studiedRules.includes(r.id)).length;

        return (
          <TouchableOpacity
            key={cat.id}
            style={styles.card}
            onPress={() => onNavigate('StudyRules', { categoryId: cat.id })}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconWrap}>
                <Feather name={cat.icon as any} size={24} color="#60A5FA" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{cat.name}</Text>
                <Text style={styles.cardDesc}>{cat.description}</Text>
              </View>
              <Feather name="chevron-right" size={20} color="#475569" />
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${categoryRules.length > 0 ? (studiedCount / categoryRules.length) * 100 : 0}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {studiedCount}/{categoryRules.length} rules studied
            </Text>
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
  cardDesc: { fontSize: 12, color: '#94A3B8', marginTop: 2, lineHeight: 16 },
  progressBar: {
    height: 4,
    backgroundColor: '#334155',
    borderRadius: 2,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#60A5FA', borderRadius: 2 },
  progressText: { fontSize: 11, color: '#64748B', marginTop: 6 },
});
