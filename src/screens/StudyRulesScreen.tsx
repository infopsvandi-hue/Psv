import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { rules } from '../data/rules';
import { categories } from '../data/categories';
import { useProgress } from '../context/ProgressContext';

interface Props {
  categoryId: string;
  onNavigate: (screen: string, params?: any) => void;
}

export default function StudyRulesScreen({ categoryId, onNavigate }: Props) {
  const { progress, markRuleStudied } = useProgress();
  const category = categories.find((c) => c.id === categoryId);
  const categoryRules = rules.filter((r) => r.category.id === categoryId);

  useEffect(() => {
    categoryRules.forEach((r) => markRuleStudied(r.id));
  }, [categoryId]);

  if (!category) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Study')} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.subtitle}>Order {category.order}</Text>
        </View>
      </View>

      {categoryRules.map((rule, index) => (
        <View key={rule.id} style={styles.ruleCard}>
          <View style={styles.ruleHeader}>
            <View style={styles.ruleBadge}>
              <Text style={styles.ruleBadgeText}>Rule {rule.ruleNumber}</Text>
            </View>
            <Text style={styles.ruleTitle}>{rule.title}</Text>
          </View>
          <Text style={styles.ruleContent}>{rule.content}</Text>
          {progress.studiedRules.includes(rule.id) && (
            <View style={styles.studiedBadge}>
              <Feather name="check-circle" size={14} color="#34D399" />
              <Text style={styles.studiedText}>Studied</Text>
            </View>
          )}
        </View>
      ))}

      <TouchableOpacity
        style={styles.quizBtn}
        onPress={() => onNavigate('Quiz', { categoryId })}
      >
        <Feather name="help-circle" size={20} color="#FFFFFF" />
        <Text style={styles.quizBtnText}>Test Your Knowledge</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20 },
  backBtn: { marginRight: 16 },
  headerText: { flex: 1 },
  title: { fontSize: 22, fontWeight: '800', color: '#FFFFFF' },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 2 },
  ruleCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  ruleHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  ruleBadge: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  ruleBadgeText: { fontSize: 12, fontWeight: '700', color: '#60A5FA' },
  ruleTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', flex: 1 },
  ruleContent: { fontSize: 14, color: '#CBD5E1', lineHeight: 22 },
  studiedBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 6 },
  studiedText: { fontSize: 12, color: '#34D399' },
  quizBtn: {
    backgroundColor: '#2563EB',
    marginHorizontal: 20,
    marginTop: 8,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  quizBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
