import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { CodeResult, checkCode, formatCode } from '../codes/redeem';
import { Icon } from '../components/Icon';
import { Button, Eyebrow, H, Screen, T, TopBar, pad } from '../components/ui';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme';

export default function Redeem() {
  const { kind } = useLocalSearchParams<{ kind?: string }>();
  const isChurch = kind === 'church';
  const { update } = useApp();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<CodeResult | null>(null);

  const redeem = async () => {
    setBusy(true);
    const r = await checkCode(code);
    setBusy(false);
    setResult(r);
    if (!r.ok) return;
    if (r.kind === 'book') update({ bookAccessUntil: r.until });
    if (r.kind === 'church') update({ plan: { type: 'church-member', churchName: r.churchName, code: r.code } });
    if (r.kind === 'gift') update({ plan: { type: 'family', source: 'gift' } });
  };

  const success = result?.ok
    ? result.kind === 'book' ? 'Unlocked! God’s Dream for You is in My stuff.'
      : result.kind === 'church' ? `You’re in! ${result.churchName} gives your family the Family plan.`
      : 'Gift unlocked! You have a year of the Family plan.'
    : null;

  return (
    <Screen
      footer={success ? (
        <Button label={result?.ok && result.kind === 'church' ? 'See this Sunday’s recap' : 'Go to My stuff'} onPress={() => router.replace(result?.ok && result.kind === 'church' ? '/recap' : '/my-stuff')} />
      ) : (
        <>
          <Button label={isChurch ? 'Join my church' : 'Unlock my book'} onPress={redeem} disabled={busy || code.length < 9} />
          {!isChurch && <Button label="Don’t have the book yet? Get the hardcover" variant="ghost" size="md" onPress={() => router.push('/item/hardcover')} />}
        </>
      )}
    >
      <TopBar eyebrow={isChurch ? 'CHURCH CODE' : 'BOOK CODE'} />
      {!isChurch && (
        <View style={[styles.book, { marginHorizontal: 24 }]}>
          <Icon name="book" size={32} color={colors.yellow} />
          <View style={{ flex: 1 }}>
            <H size={22} color={colors.white}>God’s Dream for You</H>
            <T size={14} color={colors.tealMist}>Look inside the front cover for your code.</T>
          </View>
        </View>
      )}
      <View style={[pad, { gap: 6 }]}>
        <H size={28}>{isChurch ? 'Join your church.' : 'Got the book? Unlock it here.'}</H>
        <T size={15} color={colors.inkSoft}>
          {isChurch
            ? 'Ask your kids’ ministry leader for your church’s family code. It gives your family the Family plan and the Sunday recap.'
            : 'Your code opens the 52-week devotional in the app, plus [WHAT ELSE THE CODE INCLUDES]. Gift codes work here too.'}
        </T>
      </View>
      <View style={[pad, { gap: 8 }]}>
        <Eyebrow size={12} color={colors.teal}>YOUR CODE</Eyebrow>
        <TextInput
          value={code}
          onChangeText={(t) => { setCode(formatCode(t)); setResult(null); }}
          placeholder="XXXX-XXXX"
          placeholderTextColor={colors.inkMuted}
          accessibilityLabel={isChurch ? 'Church code' : 'Book code'}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={9}
          style={styles.input}
          onSubmitEditing={redeem}
        />
        {result && !result.ok && <T weight="bold" size={14} color={colors.onPeach} accessibilityLiveRegion="polite">{result.message}</T>}
        {success && (
          <View style={styles.ok} accessibilityLiveRegion="polite">
            <Icon name="check" size={20} color={colors.onGreen} strokeWidth={3} />
            <T weight="heavy" size={15} color={colors.onGreen} style={{ flex: 1 }}>{success}</T>
          </View>
        )}
        <T size={12} color={colors.inkMuted}>Preview demo codes: BOOK-2027 (book), FNDY-0001 (church), GIFT-0001 (gift).</T>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  book: { backgroundColor: colors.teal, borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 },
  input: { height: 60, borderRadius: 18, borderWidth: 2, borderColor: colors.teal, backgroundColor: colors.white, paddingHorizontal: 18, fontFamily: fonts.heading, fontSize: 26, letterSpacing: 3, color: colors.teal, textAlign: 'center' },
  ok: { backgroundColor: colors.green, borderRadius: 14, padding: 12, flexDirection: 'row', gap: 8, alignItems: 'center' },
});
