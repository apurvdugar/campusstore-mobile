import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <View style={styles.idPill}>
            <Text style={styles.idPillText}>Category ID: {category.id}</Text>
          </View>
          <Text style={styles.title}>{category.name}</Text>
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderBody}>
              Items for {category.name} will be listed here soon. Check back after the next
              catalog update!
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.invalidContainer}>
          <Text style={styles.invalidTitle}>Category not found</Text>
          <Text style={styles.invalidBody}>
            We could not find a campus category matching ID &ldquo;{id ?? 'unknown'}&rdquo;.
          </Text>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 18,
    gap: 12,
  },
  idPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  idPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  placeholderBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 20,
    gap: 6,
  },
  placeholderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  placeholderBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  invalidContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 10,
  },
  invalidTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  invalidBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 8,
  },
  backButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.75,
  },
});
