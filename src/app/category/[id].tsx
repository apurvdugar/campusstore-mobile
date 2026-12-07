import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.summaryBar}>
            <View style={styles.countPill}>
              <Text style={styles.countPillText}>
                {categoryProducts.length === 1
                  ? '1 item available'
                  : `${categoryProducts.length} items available`}
              </Text>
            </View>
            <Text style={styles.summaryCaption}>Student Union Pickup</Text>
          </View>

          {categoryProducts.length > 0 ? (
            <View style={styles.productGrid}>
              {categoryProducts.map((product) => (
                <View key={product.id} style={styles.cardSlot}>
                  <ProductCard product={product} onAdd={handleAddProduct} />
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noProductsText}>No products in {category.name} yet.</Text>
          )}
        </ScrollView>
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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
  },
  summaryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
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
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardSlot: {
    width: '48.5%',
    marginBottom: 12,
  },
  noProductsText: {
    marginTop: 24,
    fontSize: 14,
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
