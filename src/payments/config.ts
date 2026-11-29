// Every price, trial length and store product ID in one place.
// Replace the [BRACKETS] once prices are decided. Product IDs must match what you
// create in App Store Connect, Google Play Console and RevenueCat.

export const TRIAL_LENGTH = '[TRIAL LENGTH]';

export const PRODUCTS = {
  // Subscriptions (sold in the app through Apple / Google)
  familyYearly: { id: 'dt_family_yearly', price: '[YOUR YEARLY PRICE]', label: '[YOUR YEARLY PRICE] per year' },
  familyMonthly: { id: 'dt_family_monthly', price: '[YOUR MONTHLY PRICE]', label: '[YOUR MONTHLY PRICE] per month' },
  churchSmall: { id: 'dt_church_small_yearly', price: '[PRICE]', label: '[PRICE] / year' },
  churchMid: { id: 'dt_church_mid_yearly', price: '[PRICE]', label: '[PRICE] / year' },
  churchLarge: { id: 'dt_church_large_yearly', price: '[PRICE]', label: '[PRICE] / year' },
  // One-time digital purchases (curriculum units)
  unitPromisedKing: { id: 'dt_unit_promised_king', price: '[YOUR PRICE]', label: '[YOUR PRICE]' },
  unitEaster: { id: 'dt_unit_easter', price: '[YOUR PRICE]', label: '[YOUR PRICE]' },
} as const;

/** RevenueCat "entitlements": what a purchase unlocks. */
export const ENTITLEMENTS = {
  family: 'family',
  church: 'church',
} as const;

// Physical goods and gifts are paid on the website, not in the app.
export const WEB = {
  home: 'https://disciplethem.org',
  hardcover: 'https://disciplethem.org/[HARDCOVER-PAGE]',
  giftCheckout: 'https://disciplethem.org/[GIFT-CHECKOUT-PAGE]',
  churchContact: 'https://disciplethem.org/[CHURCH-CONTACT-PAGE]',
  privacyPolicy: 'https://disciplethem.org/[PRIVACY-POLICY-PAGE]',
  help: 'https://disciplethem.org/[HELP-PAGE]',
};

/** Leave false until RevenueCat and the store products are set up (see README). */
export const USE_REAL_STORE = false;
