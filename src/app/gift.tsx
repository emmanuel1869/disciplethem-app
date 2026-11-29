import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { BackButton, Button, Eyebrow, H, OptionCard, Screen, T, pad } from '../components/ui';
import { WEB, openWebCheckout } from '../payments';
import { colors, fonts } from '../theme';

const GIFTS = [
  { id: 'plan', name: '1 year of Family plan', sub: 'Every devotional, video and toolkit', price: '[PRICE]' },
  { id: 'bundle', name: 'Hardcover + 1 year', sub: 'The book shipped, plus the app', price: '[PRICE]' },
  { id: 'book', name: 'Hardcover book', sub: 'Shipped with a gift note', price: '[PRICE]' },
];

export default function Gift() {
  const [picked, setPicked] = useState('plan');
  const [note, setNote] = useState('');
  const chosen = GIFTS.find((g) => g.id === picked)!;

  // Gifts are paid on disciplethem.org. The web checkout gets the choice and note,
  // takes payment, and texts or emails the recipient a GIFT code they redeem in the app.
  const send = () => openWebCheckout(`${WEB.giftCheckout}?gift=${picked}&note=${encodeURIComponent(note)}`);

  return (
    <Screen bg={colors.teal} footerBg={colors.teal} footer={
      <>
        <Button label={`Send gift · ${chosen.price}`} onPress={send} />
        <T size={13} color={colors.tealMist} style={{ textAlign: 'center' }}>They get a text or email with a code. Gifts are paid on disciplethem.org.</T>
      </>
    }>
      <View style={{ paddingHorizontal: 20 }}><BackButton dark /></View>
      <View style={[pad, { gap: 6 }]}>
        <Eyebrow color={colors.yellow}>GIVE A GIFT</Eyebrow>
        <H size={30} color={colors.white}>Give a family a year at the table</H>
        <T size={15} color={colors.tealMist}>Great for grandparents, godparents, new parents and baby dedications.</T>
      </View>
      <View style={[pad, { gap: 10 }]}>
        {GIFTS.map((g) => <OptionCard key={g.id} dark selected={picked === g.id} onPress={() => setPicked(g.id)} title={g.name} subtitle={g.sub} right={g.price} />)}
      </View>
      <View style={[pad, { gap: 8 }]}>
        <Eyebrow size={12} color={colors.yellow}>A NOTE TO GO WITH IT</Eyebrow>
        <TextInput
          value={note}
          onChangeText={setNote}
          multiline
          placeholder="We’re praying for your family…"
          placeholderTextColor={colors.tealLine}
          accessibilityLabel="Gift note"
          style={styles.note}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { minHeight: 96, borderRadius: 18, borderWidth: 2, borderColor: colors.tealLine, padding: 14, fontFamily: fonts.body, fontSize: 15, color: colors.white, textAlignVertical: 'top' },
});
