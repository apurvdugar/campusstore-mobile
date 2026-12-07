import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Matching Campus Navy Header */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>CAMPUS HUB</Text>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>Pickup desk hours and what is coming to the store.</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Student Union Pickup Desk</Text>
          <Text style={styles.cardBody}>
            Open Monday to Saturday, 8:30 AM – 8:00 PM near the North Quad walkway.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Coming Soon</Text>
          <Text style={styles.cardBody}>
            Category browsing, product listings and quick shortcuts will appear here as the
            catalog grows.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E3A8A',
  },
  header: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 18,
    gap: 4,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: '#FCD34D',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#DBEAFE',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: BottomTabInset + 40,
    gap: 14,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardBody: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#475569',
  },
});
