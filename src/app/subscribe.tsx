import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { BackButton, Button, CheckLine, Eyebrow, H, OptionCard, Screen, T, pad } from '../components/ui';
import { PRODUCTS, TRIAL_LENGTH, store } from '../payments';
import { planLabel, useApp } from '../state/AppState';
import { colors } from '../theme';

const PERKS = [
  'Every devotional, one day at a time, with reminders',
  'All videos, with questions to talk about afterward',
  'Toolkits and printables for every age',
  'New resources added every month',
];

const PLANS = [
  { id: 'year', product: PRODUCTS.familyYearly, name: 'Yearly', best: true },
  { id: 'month', product: PRODUCTS.familyMonthly, name: 'Monthly', best: false },
] as const;

export default function Subscribe() {
  const { state, hasPlan, applyPurchase } = useApp();
  const [picked, setPicked] = useState<'year' | 'month'>('year');
  const [busy, setBusy] = useState(false);
  const chosen = PLANS.find((p) => p.id === picked)!;

  const start = async () => {
    setBusy(true);
    try {
      const result = await store.purchase(chosen.product.id);
      if (result) {
        applyPurchase(result);
        router.back();
      }
    } finally {
      setBusy(false);
    }
  };

  const restore = async () => {
    const found = await store.restore();
    found.forEach(applyPurchase);
    Alert.alert(found.length ? 'Purchases restored' : 'Nothing to restore', found.length ? 'Your plan is back.' : 'We didn’t find a plan on this Apple or Google account.');
  };

  return (
    <Screen bg={colors.teal}>
      <View style={{ paddingHorizontal: 20 }}><BackButton dark label="Close" /></View>
      <View style={[pad, { gap: 10 }]}>
        <Eyebrow color={colors.yellow}>DISCIPLETHEM FAMILY</Eyebrow>
        <H size={32} color={colors.white}>Everything your family needs to follow Jesus together.</H>
        <View style={{ gap: 8, marginTop: 4 }}>
          {PERKS.map((p) => <CheckLine key={p} color={colors.yellow} textColor={colors.white}>{p}</CheckLine>)}
        </View>
      </View>

      {hasPlan ? (
        <View style={[pad, { gap: 10 }]}>
          <View style={styles.current}>
            <T weight="heavy" size={16} color={colors.white}>You have: {planLabel(state.plan)}</T>
            <T size={14} color={colors.tealMist}>Manage or cancel it in your phone’s Settings, under your Apple ID or Google Play subscriptions.</T>
          </View>
        </View>
      ) : (
        <View style={[pad, { gap: 10 }]}>
          {PLANS.map((p) => (
            <OptionCard key={p.id} dark selected={picked === p.id} onPress={() => setPicked(p.id)} title={p.name} right={p.product.label} badge={p.best ? 'BEST VALUE' : undefined} />
          ))}
          <Button label={`Start ${TRIAL_LENGTH} free trial`} onPress={start} disabled={busy} />
          <T size={13} color={colors.tealMist} style={{ textAlign: 'center' }}>Free for {TRIAL_LENGTH}, then {chosen.product.label}. Cancel anytime.</T>
        </View>
      )}

      <View style={[pad, { gap: 4 }]}>
        <Button label="I have a code from the book" variant="ghostLight" size="md" onPress={() => router.replace('/redeem')} />
        <Button label="Restore purchase" variant="ghostLight" size="md" onPress={restore} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  current: { backgroundColor: colors.tealMid, borderRadius: 18, padding: 16, gap: 6 },
});
