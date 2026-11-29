export type StorePurchase = {
  productId: string;
  /** What the purchase unlocks: 'family', 'church', or an item id for one-time buys. */
  unlocks: string;
  trial: boolean;
};

export interface StoreProvider {
  /** Called once at startup. */
  init(userId?: string): Promise<void>;
  /** Buy a subscription or one-time product. Resolves null if the person cancels. */
  purchase(productId: string): Promise<StorePurchase | null>;
  /** Re-check the store for things this Apple / Google account already bought. */
  restore(): Promise<StorePurchase[]>;
}
