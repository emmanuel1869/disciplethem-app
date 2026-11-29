// Sign-in. In this preview every button signs you in on this phone only.
//
// For launch, connect a sign-in service (Supabase Auth, Firebase Auth or Clerk all
// work with Expo). Apple requires "Sign in with Apple" if you offer Google sign-in.
// Packages: expo-apple-authentication, expo-auth-session (Google), and the service's SDK.

export type SignInMethod = 'apple' | 'google' | 'email';
export type Account = { id: string; method: SignInMethod; email?: string };

export async function signIn(method: SignInMethod): Promise<Account> {
  await new Promise((r) => setTimeout(r, 300));
  return { id: `demo-${Date.now()}`, method };
}

export async function signOut() {}
