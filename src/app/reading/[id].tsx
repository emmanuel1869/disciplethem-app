import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { Button, Card, Eyebrow, H, Screen, T, TopBar, pad } from '../../components/ui';
import { getItem } from '../../content/catalog';
import { READINGS } from '../../content/readings';
import { useApp } from '../../state/AppState';
import { colors } from '../../theme';

export default function Reading() {
  const { id, night: nightParam } = useLocalSearchParams<{ id: string; night?: string }>();
  const { state, canAccess, markNightDone } = useApp();
  const plan = READINGS[id];
  const item = getItem(id);
  const doneList = state.progress[id] ?? [];
  const defaultNight = Math.min(doneList.length + 1, plan?.nights.length ?? 1);
  const [night, setNight] = useState(Number(nightParam) || defaultNight);

  if (!plan || !item) return <Screen><View style={pad}><TopBar /><T>That reading isn’t here.</T></View></Screen>;

  if (!canAccess(item)) {
    return (
      <Screen footer={<><Button label="Try the Family plan free" onPress={() => router.replace('/subscribe')} /><Button label="I have a code from the book" variant="outline" onPress={() => router.replace('/redeem')} /></>}>
        <TopBar eyebrow={plan.unit === 'WEEK' ? '52 WEEKS' : 'DEVOTIONAL'} />
        <View style={[pad, { gap: 10 }]}>
          <H size={32}>{item.title}</H>
          <T size={16} color={colors.inkSoft}>{item.description}</T>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icon name="lock" color={colors.onBlue} />
            <T weight="bold" style={{ flex: 1 }}>Included with the Family plan, or unlock it with the code inside the hardcover.</T>
          </Card>
        </View>
      </Screen>
    );
  }

  const n = plan.nights[night - 1];
  const done = doneList.includes(night);
  const total = plan.nights.length;

  const finish = () => {
    const count = markNightDone(id, night);
    if (id === 'sampler' && count >= 7) router.push('/celebrate');
  };

  return (
    <Screen
      footer={
        <View style={{ gap: 10 }}>
          {done ? (
            <View style={styles.doneBanner} accessibilityLiveRegion="polite">
              <Icon name="check" size={22} color={colors.onGreen} strokeWidth={3} />
              <H size={20} color={colors.onGreen}>{plan.unit === 'DAY' ? 'Night' : 'Week'} {night} done!</H>
            </View>
          ) : (
            <Button label="We did it tonight" onPress={finish} />
          )}
          {done && night < total && <Button label={`Next: ${plan.unit === 'DAY' ? 'night' : 'week'} ${night + 1}`} variant="outline" size="md" onPress={() => setNight(night + 1)} />}
        </View>
      }
      footerBg={colors.cream}
    >
      <TopBar eyebrow={`${plan.unit} ${night} OF ${total}`} />
      <View style={[pad, { gap: 6 }]}>
        <H size={34}>{n.title}</H>
        <T weight="bold" size={16}>{n.bigIdea}</T>
        <T size={14} color={colors.inkSoft}>{n.verse} ({n.verseRef})</T>
      </View>

      <Card style={{ marginHorizontal: 24, padding: 18, gap: 12, borderRadius: 22 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <Eyebrow size={12} color={colors.teal}>TONIGHT’S QUESTION</Eyebrow>
          <View style={styles.parents}><T weight="heavy" size={11} color={colors.inkSoft} style={{ letterSpacing: 1 }}>PARENTS GO FIRST</T></View>
        </View>
        <H size={25}>{n.question}</H>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={styles.ageBox}>
            <Eyebrow size={11}>LITTLE ONES</Eyebrow>
            <T weight="bold" size={14}>{n.littleOnes}</T>
          </View>
          <View style={styles.ageBox}>
            <Eyebrow size={11}>OLDER KIDS</Eyebrow>
            <T weight="bold" size={14}>{n.olderKids}</T>
          </View>
        </View>
      </Card>

      <Card dark style={{ marginHorizontal: 24, padding: 18, borderRadius: 22, gap: 8 }}>
        <Eyebrow size={12} color={colors.yellow}>PRAY TOGETHER</Eyebrow>
        <H size={19} bold color={colors.white} style={{ lineHeight: 26 }}>{n.prayer}</H>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  parents: { backgroundColor: colors.grayChip, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  ageBox: { flex: 1, backgroundColor: colors.cream, borderRadius: 14, padding: 12, gap: 4 },
  doneBanner: { height: 54, borderRadius: 27, backgroundColor: colors.green, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
