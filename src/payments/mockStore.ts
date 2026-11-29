import { Alert, Platform } from 'react-native';
import { PRODUCTS } from './config';
import type { StoreProvider, StorePurchase } from './types';

// Demo store: shows a confirmation and pretends the purchase went through.
// No money moves and nothing talks to Apple or Google.

const unlocksFor = (productId: string): string => {
  if (productId.startsWith('dt_family')) return 'family';
  if (productId.startsWith('dt_church')) return 'church';
  if (productId === PRODUCTS.unitPromisedKing.id) return 'promised-king';
  if (productId === PRODUCTS.unitEaster.id) return 'easter-unit';
  return productId;
};

export const mockStore: StoreProvider = {
  async init() {},
  purchase(productId) {
    const result = { productId, unlocks: unlocksFor(productId), trial: productId.includes('yearly') || productId.includes('monthly') };
    if (Platform.OS === 'web') {
      // React Native's Alert has no buttons on web, so use the browser's confirm box.
      return Promise.resolve(window.confirm('Demo purchase: nothing is charged. Pretend to buy?') ? result : null);
    }
    return new Promise<StorePurchase | null>((resolve) => {
      Alert.alert(
        'Demo purchase',
        'This preview doesn’t charge anything. In the real app, Apple or Google shows their payment sheet here.',
        [
          { text: 'Cancel', style: 'cancel', onPress: () => resolve(null) },
          { text: 'Pretend to buy', onPress: () => resolve(result) },
        ],
      );
    });
  },
  async restore() {
    return [];
  },
};
