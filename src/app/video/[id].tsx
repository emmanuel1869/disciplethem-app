import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { AccessTag } from '../../components/ItemRow';
import { Button, Card, Eyebrow, H, Screen, SectionHeader, T, TopBar, pad } from '../../components/ui';
import { ITEMS, getItem } from '../../content/catalog';
import { useApp } from '../../state/AppState';
import { colors } from '../../theme';

// Videos aren't made yet. When they are, host them on a video service (Mux, Vimeo or
// Cloudflare Stream), add `expo-video`, and play the item's stream URL in the box below.

export default function Video() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { canAccess, state, toggleSaved } = useApp();
  const [playing, setPlaying] = useState(false);
  const v = getItem(id);
  if (!v) return <Screen><TopBar /><T style={pad}>That video isn’t here.</T></Screen>;

  const unlocked = canAccess(v);
  const episodes = ITEMS.filter((i) => i.series === v.series);
  const upNext = episodes.filter((e) => (e.episode ?? 0) > (v.episode ?? 0)).slice(0, 2);
  const saved = state.saved.includes(v.id);

  return (
    <Screen>
      <TopBar eyebrow={`EPISODE ${v.episode} OF ${episodes.length}`} />
      <View style={[pad, { gap: 14 }]}>
        <View style={styles.player}>
          {unlocked ? (
            <Pressable accessibilityRole="button" accessibilityLabel={playing ? 'Pause video' : 'Play video'} onPress={() => setPlaying(!playing)} style={styles.play}>
              <Icon name="play" size={28} color={colors.onYellow} />
            </Pressable>
          ) : (
            <View style={[styles.play, { backgroundColor: colors.white }]}><Icon name="lock" size={28} color={colors.teal} /></View>
          )}
          <T weight="bold" size={13} color={colors.tealMist}>{unlocked ? (playing ? '[VIDEO PLAYS HERE]' : '[YOUR VIDEO GOES HERE]') : 'Included with the Family plan'}</T>
          <View style={styles.track}><View style={[styles.trackFill, { width: playing ? '30%' : '0%' }]} /></View>
        </View>

        <View style={{ gap: 6 }}>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <AccessTag item={v} />
            <T weight="bold" size={13} color={colors.inkSoft}>{v.minutes} min · All ages</T>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
            <H size={26} style={{ flex: 1 }}>{v.title}</H>
            <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Remove from saved' : 'Save for later'} accessibilityState={{ selected: saved }} onPress={() => toggleSaved(v.id)} style={styles.save}>
              <Icon name="bookmark" size={22} color={saved ? colors.orange : colors.teal} />
            </Pressable>
          </View>
          <T size={15} color={colors.inkSoft}>{v.description}</T>
        </View>

        {unlocked ? (
          <Card>
            <Eyebrow size={12} color={colors.teal}>TALK ABOUT IT AFTERWARD</Eyebrow>
            <T weight="bold" size={16}>[QUESTION FOR LITTLE ONES]</T>
            <T weight="bold" size={16}>[QUESTION FOR OLDER KIDS]</T>
            <Button label="Pray together" variant="soft" size="md" onPress={() => router.push('/reading/sampler')} />
          </Card>
        ) : (
          <Button label="Try the Family plan free" onPress={() => router.push('/subscribe')} />
        )}

        {upNext.length > 0 && (
          <View style={{ gap: 8 }}>
            <SectionHeader title="Up next" />
            {upNext.map((e) => (
              <Pressable key={e.id} accessibilityRole="button" onPress={() => router.replace(`/video/${e.id}`)} style={styles.next}>
                <View style={[styles.nextThumb, { backgroundColor: e.thumb }]}><Icon name="play" size={18} color={colors.white} /></View>
                <View style={{ flex: 1 }}>
                  <T weight="heavy" size={15}>{e.episode}. {e.title}</T>
                  <T size={13} color={colors.inkSoft}>{e.minutes} min · {e.access.kind === 'free' ? 'Free' : 'With plan'}</T>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  player: { height: 196, borderRadius: 20, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', gap: 10 },
  play: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' },
  track: { position: 'absolute', left: 14, right: 14, bottom: 12, height: 4, borderRadius: 2, backgroundColor: colors.tealLine, overflow: 'hidden' },
  trackFill: { height: 4, backgroundColor: colors.yellow },
  save: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  next: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52 },
  nextThumb: { width: 76, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
