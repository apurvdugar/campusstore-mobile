import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* CampusStore Header */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.brandName}>CAMPUSSTORE</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.campusBadge}>
            <Text style={styles.campusBadgeText}>NORTH QUAD</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationTextGroup}>
            <Text style={styles.locationLabel}>Student Union &amp; Hostel Block B</Text>
            <Text style={styles.locationAddress}>Campus Pickup &amp; Essentials Catalog</Text>
          </View>
        </View>

        {/* Search Bar (uncontrolled for now) */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, pens, bottles..."
            placeholderTextColor="#64748B"
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
          />
        </View>
      </View>

      {/* Scrollable Main Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <View style={styles.categorySection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <Text style={styles.sectionCount}>Opening soon</Text>
          </View>
          <Text style={styles.sectionIntro}>
            Explore stationery, snacks, study gear, bottles, and hostel essentials. Every aisle of
            the campus store will be listed here so you can check prices and pack sizes before
            walking to the pickup desk.
          </Text>
        </View>

        <View style={styles.campusNoticeCard}>
          <Text style={styles.campusNoticeTitle}>Student Union Pickup Desk</Text>
          <Text style={styles.campusNoticeBody}>
            Open Mon–Sat, 8:30 AM – 8:00 PM. Bring your student ID when collecting items from the
            desk.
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
    paddingTop: 10,
    paddingBottom: 18,
    gap: 12,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandBlock: {
    flex: 1,
    paddingRight: 10,
  },
  brandName: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: '#FCD34D',
  },
  tagline: {
    fontSize: 21,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  campusBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  campusBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: '#0F172A',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 9,
  },
  locationTextGroup: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  locationAddress: {
    fontSize: 11.5,
    color: '#DBEAFE',
    marginTop: 1,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    shadowColor: '#0F172A',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  searchIcon: {
    fontSize: 15,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    color: '#0F172A',
    paddingVertical: 0,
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
    gap: 16,
  },
  categorySection: {
    gap: 6,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionCount: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
  },
  sectionIntro: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#475569',
    marginBottom: 8,
  },
  campusNoticeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    gap: 5,
  },
  campusNoticeTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  campusNoticeBody: {
    fontSize: 13,
    lineHeight: 19,
    color: '#475569',
  },
});
