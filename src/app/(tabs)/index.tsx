import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { AccessTag, ItemRow } from '../../components/ItemRow';
import { Chip, Eyebrow, H, Screen, SectionHeader, T, Tag, pad } from '../../components/ui';
import { AGE_GROUPS, AgeGroup, ITEMS } from '../../content/catalog';
import { useApp } from '../../state/AppState';
import { useTonight } from '../../state/tonight';
import { colors } from '../../theme';

const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
function greetingEyebrow(d = new Date()) {
  const h = d.getHours();
  const part = h < 12 ? 'MORNING' : h < 17 ? 'AFTERNOON' : 'EVENING';
  return `${DAYS[d.getDay()]} ${part}`;
}

export default function Home() {
  const { state, hasPlan } = useApp();
  const [age, setAge] = useState<AgeGroup | 'all'>('all');
  const tonight = useTonight();
  const videos = ITEMS.filter((i) => i.type === 'video').slice(0, 3);
  const toolkits = ITEMS.filter((i) => i.type === 'toolkit' && (age === 'all' || i.ages?.includes(age)));
  const fresh = ITEMS.filter((i) => i.isNew && i.type !== 'video');
  const isChurch = state.plan.type === 'church';

  return (
    <Screen>
      <View style={[pad, styles.header]}>
        <View style={{ flex: 1, gap: 2 }}>
          <Eyebrow>{greetingEyebrow()}</Eyebrow>
          <H>{state.familyName ? `Hello, ${state.familyName} family` : 'Hello, friend'}</H>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(isChurch ? '/leader' : '/church')}
          style={styles.churchPill}
        >
          <Icon name="church" size={16} color={colors.onBlue} strokeWidth={2.4} />
          <T weight="heavy" size={13} color={colors.onBlue}>{isChurch ? 'Leader home' : 'For churches'}</T>
        </Pressable>
      </View>

      <View style={[styles.tonight, { marginHorizontal: 24 }]}>
        <View style={{ flex: 1, gap: 3 }}>
          <Eyebrow size={11} color={colors.yellow}>TONIGHT · 5 MINUTES</Eyebrow>
          <H size={22} color={colors.white}>{tonight.reading.title}</H>
          <T size={14} color={colors.tealMist}>One question, one prayer</T>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Start tonight’s reading: ${tonight.reading.title}`}
          onPress={() => router.push(`/reading/${tonight.planId}?night=${tonight.night}`)}
          style={styles.start}
        >
          <H size={18} color={colors.onYellow}>Start</H>
        </Pressable>
      </View>

      {!hasPlan && (
        <Pressable accessibilityRole="button" onPress={() => router.push('/subscribe')} style={[styles.upsell, { marginHorizontal: 24 }]}>
          <Icon name="star" size={22} color={colors.orangeText} />
          <T weight="bold" size={14} style={{ flex: 1 }}>
            <T weight="heavy" size={14}>Unlock every devotional and video.</T> Try the Family plan free.
          </T>
          <Icon name="chevronRight" size={18} color={colors.teal} strokeWidth={2.6} />
        </Pressable>
      )}

      <View style={{ gap: 8 }}>
        <View style={pad}><SectionHeader title="Watch together" actionLabel="See all" onAction={() => router.push('/explore?type=video')} /></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: 24 }}>
          {videos.map((v) => (
            <Pressable key={v.id} accessibilityRole="button" accessibilityLabel={`${v.title}, ${v.minutes} minutes`} onPress={() => router.push(`/video/${v.id}`)} style={{ width: 158, gap: 6 }}>
              <View style={[styles.thumb, { backgroundColor: v.thumb }]}>
                <View style={styles.playDot}><Icon name="play" size={20} color={colors.teal} /></View>
                <View style={styles.duration}><T weight="heavy" size={11} color={colors.white}>{v.minutes} min</T></View>
              </View>
              <T weight="heavy" size={14}>{v.title}</T>
              {v.isNew ? <Tag kind="new" /> : <AccessTag item={v} />}
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={{ gap: 8 }}>
        <View style={pad}><SectionHeader title="For your kids" /></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 24 }}>
          {AGE_GROUPS.map((g) => <Chip key={g.id} label={g.label} selected={age === g.id} onPress={() => setAge(g.id)} />)}
        </ScrollView>
        <View style={[pad, { gap: 8 }]}>{toolkits.map((t) => <ItemRow key={t.id} item={t} />)}</View>
      </View>

      <View style={[pad, { gap: 8 }]}>
        <SectionHeader title="New this week" actionLabel="See all" onAction={() => router.push('/explore')} />
        {fresh.map((i) => <ItemRow key={i.id} item={i} />)}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 },
  churchPill: { height: 44, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.blueSoft, flexDirection: 'row', alignItems: 'center', gap: 6 },
  tonight: { backgroundColor: colors.teal, borderRadius: 22, paddingVertical: 16, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 14 },
  start: { height: 48, paddingHorizontal: 20, borderRadius: 24, backgroundColor: colors.yellow, justifyContent: 'center' },
  upsell: { minHeight: 52, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.yellow, borderRadius: 18, paddingVertical: 8, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  thumb: { height: 96, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  playDot: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  duration: { position: 'absolute', right: 8, bottom: 8, backgroundColor: 'rgba(20,40,46,.75)', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
});
