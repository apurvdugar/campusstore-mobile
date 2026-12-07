import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAddProduct = (product: Product) => {
    Alert.alert('Cart Coming Soon', `${product.name} (₹${product.price}) — Cart is coming soon!`);
  };

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.invalidContainer}>
          <Text style={styles.invalidCode}>404</Text>
          <Text style={styles.invalidTitle}>Category not found</Text>
          <Text style={styles.invalidBody}>
            We could not find a campus category matching ID &ldquo;{id ?? 'unknown'}&rdquo;.
          </Text>
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const itemCountLabel =
    categoryProducts.length === 1 ? '1 item available' : `${categoryProducts.length} items available`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentInsetAdjustmentBehavior="automatic"
        columnWrapperStyle={styles.columnRow}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardSlot}>
            <ProductCard product={item} onAdd={handleAddProduct} />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>{category.name}</Text>
            <View style={styles.summaryBar}>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>{itemCountLabel}</Text>
              </View>
              <Text style={styles.summaryCaption}>Student Union Pickup</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No products here yet</Text>
            <Text style={styles.emptyBody}>
              {category.name} currently has 0 products in stock. Check back soon for campus
              updates!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
    flexGrow: 1,
  },
  listHeader: {
    marginBottom: 14,
    gap: 8,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countPill: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  summaryCaption: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#64748B',
  },
  columnRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardSlot: {
    width: '48.5%',
  },
  emptyBox: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'center',
  },
  invalidContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 10,
  },
  invalidCode: {
    fontSize: 32,
    fontWeight: '800',
    color: '#B91C1C',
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
