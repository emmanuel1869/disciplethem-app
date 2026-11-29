import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Button, Card, CheckLine, Eyebrow, H, Screen, T, TopBar, pad } from '../../components/ui';
import { getItem } from '../../content/catalog';
import { openWebCheckout, store } from '../../payments';
import { useApp } from '../../state/AppState';
import { colors } from '../../theme';

const CURRICULUM_PERKS = [
  'Leader guides for three age groups: Sparks, Embers and Torchbearers',
  'Printable crafts and take-home pages for every week',
  'PDF to print, plus Word files you can edit',
];
const BOOK_PERKS = [
  '52 weeks of dinner table devotions',
  'A code inside the front cover for the app',
  'Ships from disciplethem.org',
];

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { canAccess, applyPurchase } = useApp();
  const [busy, setBusy] = useState(false);
  const item = getItem(id);
  if (!item) return <Screen><TopBar /><T style={pad}>That item isn’t here.</T></Screen>;

  const owned = canAccess(item);
  const isBook = item.type === 'book';
  const a = item.access;

  const buy = async () => {
    if (a.kind === 'web') return openWebCheckout(a.url);
    if (a.kind !== 'purchase') return;
    setBusy(true);
    try {
      const result = await store.purchase(a.productId);
      if (result) {
        applyPurchase(result);
        Alert.alert('It’s yours', `${item.title} is now in My stuff.`);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen
      footer={
        <>
          {owned ? (
            <Button label="Open leader guides" onPress={() => router.push(`/printable/${item.id}`)} />
          ) : (
            <Button label={isBook ? `Buy the hardcover · ${'price' in a ? a.price : ''}` : `Buy this unit · ${'price' in a ? a.price : ''}`} onPress={buy} disabled={busy} />
          )}
          {!isBook && !owned && <Button label="Or get everything with a Church plan" variant="outline" size="md" onPress={() => router.push('/church')} />}
          {isBook && <Button label="Already have the book? Add your code" variant="outline" size="md" onPress={() => router.push('/redeem')} />}
          <T size={13} color={colors.inkSoft} style={{ textAlign: 'center' }}>{isBook ? 'Paid on disciplethem.org' : 'Also available at disciplethem.org'}</T>
        </>
      }
    >
      <TopBar eyebrow={isBook ? 'SHOP' : 'FOR CHURCHES'} />
      <View style={[pad, { gap: 14 }]}>
        <View style={[styles.hero, { backgroundColor: isBook ? colors.teal : colors.onBlue }]}>
          <Eyebrow size={12} color={colors.yellow}>{isBook ? 'HARDCOVER BOOK' : item.id === 'promised-king' ? 'YEAR 1 · CHRISTMAS' : 'YEAR 1 · EASTER'}</Eyebrow>
          <H size={30} color={colors.white}>{isBook ? 'God’s Dream for You' : item.title}</H>
        </View>
        <T size={15} color={colors.inkSoft}>{item.description}</T>
        <Card>
          <Eyebrow size={12} color={colors.teal}>WHAT YOU GET</Eyebrow>
          {(isBook ? BOOK_PERKS : CURRICULUM_PERKS).map((p) => <CheckLine key={p}>{p}</CheckLine>)}
        </Card>
        {!isBook && !owned && (
          <Button label="Preview a free sample week" variant="ghost" size="md" icon="doc" onPress={() => router.push(`/printable/${item.id}?preview=1`)} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { height: 150, borderRadius: 20, padding: 18, justifyContent: 'flex-end', gap: 2 },
});
