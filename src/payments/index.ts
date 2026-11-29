import * as WebBrowser from 'expo-web-browser';
import { USE_REAL_STORE } from './config';
import { mockStore } from './mockStore';
import { revenueCatStore } from './revenueCatStore';
import type { StoreProvider } from './types';

export const store: StoreProvider = (USE_REAL_STORE && revenueCatStore) || mockStore;

/**
 * Physical items (the hardcover) and gifts are paid on disciplethem.org.
 * Apple and Google take 15–30% of in-app digital sales, and physical goods
 * must be sold outside the store anyway.
 */
export async function openWebCheckout(url: string) {
  await WebBrowser.openBrowserAsync(url);
}

export * from './config';
export type { StorePurchase } from './types';
