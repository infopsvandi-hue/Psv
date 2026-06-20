import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

interface Props {
  onNavigate: (screen: string, params?: any) => void;
}

export default function AboutScreen({ onNavigate }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.backBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>About</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.flag}>🇸🇱</Text>
        <Text style={styles.appName}>SL Court Rules</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>The High Court of Sierra Leone</Text>
        <Text style={styles.sectionText}>
          The High Court of Sierra Leone is established under Section 131 of the 1991 Constitution of Sierra Leone. It has unlimited original jurisdiction in civil and criminal matters and serves as the superior court of record in the country.
        </Text>
        <Text style={styles.sectionText}>
          The High Court Rules govern civil procedure in the Court, covering everything from the commencement of proceedings through writs of summons to the enforcement of judgments and orders.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This App</Text>
        <Text style={styles.sectionText}>
          This educational app is designed to help law students, legal practitioners, and anyone interested in Sierra Leonean law to learn and understand the High Court Rules.
        </Text>
        <Text style={styles.sectionText}>Features include:</Text>
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Feather name="book-open" size={16} color="#60A5FA" />
            <Text style={styles.featureText}>Browse rules organized by category</Text>
          </View>
          <View style={styles.featureItem}>
            <Feather name="help-circle" size={16} color="#34D399" />
            <Text style={styles.featureText}>Interactive quizzes with explanations</Text>
          </View>
          <View style={styles.featureItem}>
            <Feather name="bar-chart-2" size={16} color="#FBBF24" />
            <Text style={styles.featureText}>Track your learning progress</Text>
          </View>
          <View style={styles.featureItem}>
            <Feather name="layers" size={16} color="#A78BFA" />
            <Text style={styles.featureText}>Questions sorted by difficulty level</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Areas Covered</Text>
        <View style={styles.areaList}>
          {[
            'Preliminary provisions and interpretation',
            'Writs of summons and service of documents',
            'Parties, pleadings, and amendments',
            'Appearance and default judgments',
            'Interlocutory applications and injunctions',
            'Discovery, evidence, and admissions',
            'Trial procedure and judgments',
            'Appeals and enforcement of orders',
            'Special proceedings (judicial review, habeas corpus, probate)',
            'Costs, fees, and taxation',
          ].map((area, i) => (
            <View key={i} style={styles.areaItem}>
              <View style={styles.bullet} />
              <Text style={styles.areaText}>{area}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Disclaimer</Text>
        <Text style={styles.disclaimerText}>
          This app is intended for educational purposes only. While every effort has been made to ensure accuracy, users should consult the official High Court Rules and seek professional legal advice for any legal matters. This app does not constitute legal advice.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Made with ❤️ for Sierra Leone</Text>
        <Text style={styles.footerSub}>© 2026 SL Court Rules</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20 },
  backBtn: { marginRight: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  card: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  flag: { fontSize: 48, marginBottom: 12 },
  appName: { fontSize: 22, fontWeight: '800', color: '#FFFFFF' },
  version: { fontSize: 13, color: '#64748B', marginTop: 4 },
  section: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#FFFFFF', marginBottom: 12 },
  sectionText: { fontSize: 14, color: '#CBD5E1', lineHeight: 22, marginBottom: 8 },
  featureList: { marginTop: 8, gap: 12 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureText: { fontSize: 14, color: '#CBD5E1' },
  areaList: { gap: 8 },
  areaItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#60A5FA', marginTop: 7 },
  areaText: { fontSize: 14, color: '#CBD5E1', flex: 1, lineHeight: 20 },
  disclaimerText: { fontSize: 13, color: '#94A3B8', lineHeight: 20, fontStyle: 'italic' },
  footer: { alignItems: 'center', paddingVertical: 32 },
  footerText: { fontSize: 14, color: '#64748B' },
  footerSub: { fontSize: 12, color: '#475569', marginTop: 4 },
});
