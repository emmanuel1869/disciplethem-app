// Real store, through RevenueCat (handles Apple + Google subscriptions, trials and receipts).
//
// To switch it on:
//   1. Create the products from ./config.ts in App Store Connect and Google Play Console.
//   2. Create a RevenueCat project, add both apps, and add entitlements "family" and "church".
//   3. `npx expo install react-native-purchases`, then make a development build
//      (`npx eas-cli build --profile development`). Expo Go can't run real purchases.
//   4. Put the public RevenueCat SDK keys in app config (EXPO_PUBLIC_RC_IOS_KEY / EXPO_PUBLIC_RC_ANDROID_KEY).
//   5. Uncomment the code below and set USE_REAL_STORE = true in ./config.ts.
//
// The rest of the app only talks to the StoreProvider interface, so no screen changes.

import type { StoreProvider } from './types';

export const revenueCatStore: StoreProvider | null = null;

/*
import { Platform } from 'react-native';
import Purchases from 'react-native-purchases';
import type { StorePurchase } from './types';

const key = Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_RC_IOS_KEY! : process.env.EXPO_PUBLIC_RC_ANDROID_KEY!;

function fromCustomerInfo(info: any): StorePurchase[] {
  const active = Object.values(info.entitlements.active) as any[];
  const subs = active.map((e) => ({ productId: e.productIdentifier, unlocks: e.identifier, trial: e.periodType === 'TRIAL' }));
  const once = (info.nonSubscriptionTransactions ?? []).map((t: any) => ({ productId: t.productIdentifier, unlocks: t.productIdentifier, trial: false }));
  return [...subs, ...once];
}

export const revenueCatStore: StoreProvider = {
  async init(userId) {
    Purchases.configure({ apiKey: key, appUserID: userId });
  },
  async purchase(productId) {
    try {
      const [product] = await Purchases.getProducts([productId]);
      const { customerInfo } = await Purchases.purchaseStoreProduct(product);
      return fromCustomerInfo(customerInfo).find((p) => p.productId === productId) ?? null;
    } catch (e: any) {
      if (e.userCancelled) return null;
      throw e;
    }
  },
  async restore() {
    return fromCustomerInfo(await Purchases.restorePurchases());
  },
};
*/
