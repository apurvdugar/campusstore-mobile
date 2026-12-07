import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { BottomTabInset } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Matching Campus Navy Header */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>CAMPUS HUB</Text>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>
          Catalog summary, pickup desk hours, and quick route checks.
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{categories.length}</Text>
            <Text style={styles.statLabel}>Categories</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{products.length}</Text>
            <Text style={styles.statLabel}>Campus Items</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Student Union Pickup Desk</Text>
          <Text style={styles.cardBody}>
            Open Monday to Saturday, 8:30 AM – 8:00 PM near the North Quad walkway.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Quick Category Shortcuts</Text>
          <Text style={styles.cardBody}>
            Jump directly to a valid category, an empty category, or an unknown route.
          </Text>

          <View style={styles.linksList}>
            <Pressable
              onPress={() =>
                router.push({ pathname: '/category/[id]', params: { id: 'stationery' } })
              }
              style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
            >
              <Text style={styles.linkButtonText}>Stationery &amp; Notes (3 items)</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push({ pathname: '/category/[id]', params: { id: 'merch' } })}
              style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
            >
              <Text style={styles.linkButtonText}>Campus Merch (Empty State)</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push({ pathname: '/category/[id]', params: { id: '999' } })}
              style={({ pressed }) => [
                styles.linkButton,
                styles.invalidButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.invalidButtonText}>Unknown Category (/category/999)</Text>
              <Text style={styles.invalidChevron}>›</Text>
            </Pressable>
          </View>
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
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E3A8A',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginTop: 2,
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
  linksList: {
    gap: 8,
    marginTop: 4,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  linkButtonText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1E3A8A',
  },
  chevron: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  invalidButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  invalidButtonText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#B91C1C',
  },
  invalidChevron: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B91C1C',
  },
  pressed: {
    opacity: 0.75,
  },
});
