import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { ItemRow } from '../../components/ItemRow';
import { Eyebrow, H, Screen, SectionHeader, T, Tag, pad } from '../../components/ui';
import { ITEMS, getItem } from '../../content/catalog';
import { useApp } from '../../state/AppState';
import { colors } from '../../theme';

export default function MyStuff() {
  const { state, canAccess, hasPlan } = useApp();
  const samplerDone = state.progress.sampler?.length ?? 0;
  const dreamDone = state.progress['gods-dream']?.length ?? 0;
  const dream = getItem('gods-dream')!;
  const keepGoing = samplerDone < 7
    ? { id: 'sampler', title: '7-Day Dinner Table Prayer Sampler', next: samplerDone + 1, of: 7, label: 'Night' }
    : canAccess(dream) ? { id: 'gods-dream', title: 'God’s Dream for You', next: Math.min(dreamDone + 1, 52), of: 52, label: 'Week' } : null;

  const bought = ITEMS.filter((i) => (i.access.kind === 'purchase' && canAccess(i)) || (i.id === 'gods-dream' && state.bookAccessUntil));
  const saved = state.saved.map(getItem).filter(Boolean) as typeof ITEMS;

  return (
    <Screen>
      <View style={[pad, { gap: 2 }]}>
        <Eyebrow>YOUR LIBRARY</Eyebrow>
        <H>My stuff</H>
      </View>

      {keepGoing && (
        <View style={[styles.keep, { marginHorizontal: 24 }]}>
          <View style={{ flex: 1, gap: 3 }}>
            <Eyebrow size={11} color={colors.yellow}>KEEP GOING</Eyebrow>
            <H size={20} color={colors.white}>{keepGoing.title}</H>
            <T size={14} color={colors.tealMist}>{keepGoing.label} {keepGoing.next} of {keepGoing.of} is next</T>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${((keepGoing.next - 1) / keepGoing.of) * 100}%` }]} />
            </View>
          </View>
          <Pressable accessibilityRole="button" onPress={() => router.push(`/reading/${keepGoing.id}?night=${keepGoing.next}`)} style={styles.open}>
            <H size={18} color={colors.onYellow}>Open</H>
          </Pressable>
        </View>
      )}

      <View style={[pad, { gap: 8 }]}>
        <SectionHeader title="Bought" />
        {bought.length === 0 && <T color={colors.inkSoft}>Things you buy or unlock with a code show up here.</T>}
        {bought.map((i) => (
          <ItemRow
            key={i.id}
            item={i}
            subtitle={i.id === 'gods-dream' && state.bookAccessUntil ? `Book code added · app access until ${state.bookAccessUntil}` : undefined}
            tag={<Tag kind="yours" />}
          />
        ))}
        {hasPlan && <T size={13} color={colors.inkSoft}>Your plan also unlocks every devotional, video and toolkit.</T>}
      </View>

      <View style={[pad, { gap: 8 }]}>
        <SectionHeader title="Saved for later" />
        {saved.length === 0 && <T color={colors.inkSoft}>Tap the bookmark on a video or printable to save it here.</T>}
        {saved.map((i) => <ItemRow key={i.id} item={i} />)}
      </View>

      <Pressable accessibilityRole="link" onPress={() => router.push('/redeem')} style={[styles.codeLink, { marginHorizontal: 24 }]}>
        <Icon name="book" size={20} color={colors.teal} />
        <T weight="heavy" size={15} color={colors.teal}>Got a code from the book? Add it here</T>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  keep: { backgroundColor: colors.teal, borderRadius: 22, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 },
  open: { height: 48, paddingHorizontal: 20, borderRadius: 24, backgroundColor: colors.yellow, justifyContent: 'center' },
  progressTrack: { height: 6, borderRadius: 3, backgroundColor: colors.tealLine, marginTop: 6, overflow: 'hidden' },
  progressFill: { height: 6, borderRadius: 3, backgroundColor: colors.yellow },
  codeLink: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
