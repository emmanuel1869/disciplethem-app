import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Account } from '../auth/auth';
import type { Item } from '../content/catalog';
import type { DayId } from '../notifications/reminders';
import type { StorePurchase } from '../payments';

export type Role = 'parent' | 'church';
export type Member = { id: string; name: string; kind: 'parent' | 'child'; age?: number };

export type Plan =
  | { type: 'free' }
  | { type: 'family'; source: 'store' | 'gift'; trial?: boolean }
  | { type: 'church-member'; churchName: string; code: string }
  | { type: 'church'; churchName: string; code: string; trial?: boolean };

export type State = {
  account?: Account;
  role: Role;
  familyName: string;
  members: Member[];
  plan: Plan;
  /** Set when a book code is redeemed. Unlocks God's Dream for You. */
  bookAccessUntil?: string;
  /** Item ids bought once. */
  purchases: string[];
  saved: string[];
  /** Nights done per reading plan, e.g. { sampler: [1, 2] } */
  progress: Record<string, number[]>;
  /** ISO dates (YYYY-MM-DD) when the family did a reading. */
  doneDates: string[];
  reminder?: { time: string; days: Record<DayId, boolean>; on: boolean };
};

const initial: State = {
  role: 'parent',
  familyName: '',
  members: [],
  plan: { type: 'free' },
  purchases: [],
  saved: [],
  progress: {},
  doneDates: [],
};

const KEY = 'disciplethem-state-v1';

type Ctx = {
  state: State;
  ready: boolean;
  update: (patch: Partial<State> | ((s: State) => Partial<State>)) => void;
  canAccess: (item: Item) => boolean;
  hasPlan: boolean;
  markNightDone: (planId: string, night: number) => number;
  toggleSaved: (itemId: string) => void;
  applyPurchase: (p: StorePurchase) => void;
  reset: () => void;
};

const AppStateContext = createContext<Ctx | null>(null);

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => { if (raw) setState({ ...initial, ...JSON.parse(raw) }); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const update = useCallback<Ctx['update']>((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const hasPlan = state.plan.type !== 'free';

  const canAccess = useCallback((item: Item) => {
    const a = item.access;
    if (a.kind === 'free') return true;
    if (a.kind === 'plan') {
      if (hasPlan) return true;
      if (item.id === 'gods-dream' && state.bookAccessUntil) return true;
      return false;
    }
    if (a.kind === 'purchase') {
      if (state.purchases.includes(item.id)) return true;
      if (item.inChurchPlan && state.plan.type === 'church') return true;
      return false;
    }
    return false; // web items are bought on disciplethem.org
  }, [hasPlan, state.bookAccessUntil, state.purchases, state.plan.type]);

  const markNightDone = useCallback((planId: string, night: number) => {
    const count = new Set([...(state.progress[planId] ?? []), night]).size;
    setState((s) => {
      const done = Array.from(new Set([...(s.progress[planId] ?? []), night])).sort((a, b) => a - b);
      const today = todayKey();
      return { ...s, progress: { ...s.progress, [planId]: done }, doneDates: s.doneDates.includes(today) ? s.doneDates : [...s.doneDates, today] };
    });
    return count;
  }, [state.progress]);

  const toggleSaved = useCallback((itemId: string) => {
    setState((s) => ({ ...s, saved: s.saved.includes(itemId) ? s.saved.filter((i) => i !== itemId) : [...s.saved, itemId] }));
  }, []);

  const applyPurchase = useCallback((p: StorePurchase) => {
    setState((s) => {
      if (p.unlocks === 'family') return { ...s, plan: { type: 'family', source: 'store', trial: p.trial } };
      if (p.unlocks === 'church') return { ...s, role: 'church', plan: { type: 'church', churchName: '[CHURCH NAME]', code: '[CHURCH-CODE]', trial: p.trial } };
      return { ...s, purchases: Array.from(new Set([...s.purchases, p.unlocks])) };
    });
  }, []);

  const reset = useCallback(() => setState(initial), []);

  const value = useMemo(() => ({ state, ready, update, canAccess, hasPlan, markNightDone, toggleSaved, applyPurchase, reset }),
    [state, ready, update, canAccess, hasPlan, markNightDone, toggleSaved, applyPurchase, reset]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useApp must be used inside AppStateProvider');
  return ctx;
}

export const planLabel = (p: Plan) =>
  p.type === 'free' ? 'Free'
    : p.type === 'family' ? (p.trial ? 'Family plan (free trial)' : 'Family plan')
    : p.type === 'church-member' ? `Family plan through ${p.churchName}`
    : p.trial ? 'Church plan (free trial)' : 'Church plan';
