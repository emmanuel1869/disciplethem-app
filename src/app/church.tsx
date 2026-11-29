import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Button, CheckLine, Eyebrow, H, OptionCard, Screen, T, TopBar, pad } from '../components/ui';
import { PRODUCTS, TRIAL_LENGTH, WEB, openWebCheckout, store } from '../payments';
import { useApp } from '../state/AppState';
import { colors } from '../theme';

const PERKS = [
  'The full 2-year curriculum: 312 lessons for Sparks, Embers and Torchbearers',
  'Christmas and Easter units, leader guides and editable Word files',
  'A church code so your families get the Family plan too',
  'Logins for [NUMBER] leaders and volunteers',
];

const SIZES = [
  { id: 'small', name: 'Up to 50 kids', product: PRODUCTS.churchSmall },
  { id: 'mid', name: '51 to 150 kids', product: PRODUCTS.churchMid },
  { id: 'large', name: 'More than 150', product: PRODUCTS.churchLarge },
] as const;

export default function Church() {
  const { state, applyPurchase } = useApp();
  const [picked, setPicked] = useState<(typeof SIZES)[number]['id']>('mid');
  const [busy, setBusy] = useState(false);
  const chosen = SIZES.find((s) => s.id === picked)!;

  if (state.plan.type === 'church') {
    return (
      <Screen footer={<Button label="Go to leader home" onPress={() => router.replace('/leader')} />}>
        <TopBar eyebrow="DISCIPLETHEM CHURCH" />
        <View style={[pad, { gap: 8 }]}><H>Your church plan is active.</H><T color={colors.inkSoft}>Lessons, leader guides and your family code are on the leader home.</T></View>
      </Screen>
    );
  }

  const start = async () => {
    setBusy(true);
    try {
      const result = await store.purchase(chosen.product.id);
      if (result) {
        applyPurchase(result);
        router.replace('/leader');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen
      footer={
        <>
          <Button label={`Start ${TRIAL_LENGTH} free trial`} onPress={start} disabled={busy} />
          <T size={13} color={colors.inkSoft} style={{ textAlign: 'center' }}>Then {chosen.product.label.replace(' / year', '')} per year, billed yearly. Cancel anytime.</T>
          <Button label="Talk with us first" variant="ghost" size="md" onPress={() => openWebCheckout(WEB.churchContact)} />
        </>
      }
    >
      <TopBar eyebrow="DISCIPLETHEM CHURCH" />
      <View style={[pad, { gap: 10 }]}>
        <H size={30}>Teach kids on Sunday. Equip parents all week.</H>
        <View style={{ gap: 8 }}>{PERKS.map((p) => <CheckLine key={p}>{p}</CheckLine>)}</View>
      </View>
      <View style={[pad, { gap: 10 }]}>
        <Eyebrow size={12} color={colors.teal}>HOW MANY KIDS ON A SUNDAY?</Eyebrow>
        {SIZES.map((s) => <OptionCard key={s.id} selected={picked === s.id} onPress={() => setPicked(s.id)} title={s.name} right={s.product.label} />)}
        <Button label="Already in a church that has a plan? Enter its code" variant="ghost" size="md" onPress={() => router.push('/redeem?kind=church')} />
      </View>
    </Screen>
  );
}
