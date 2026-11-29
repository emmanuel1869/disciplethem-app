import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '../components/Icon';
import { Button, Card, Eyebrow, H, ListRow, Screen, T, TopBar, pad } from '../components/ui';
import { THIS_SUNDAY } from '../content/sunday';
import { useApp } from '../state/AppState';
import { colors } from '../theme';

export default function Recap() {
  const { state } = useApp();
  const churchName = state.plan.type === 'church-member' || state.plan.type === 'church' ? state.plan.churchName : 'Your church';
  const inChurch = state.plan.type === 'church-member' || state.plan.type === 'church';

  return (
    <Screen>
      <TopBar eyebrow="FROM YOUR CHURCH" />
      <View style={[pad, { gap: 4 }]}>
        <T weight="heavy" size={14} color={colors.inkSoft}>{churchName} · This Sunday</T>
        <H size={30}>What your kids learned today</H>
      </View>
      <Card dark style={{ marginHorizontal: 24, gap: 4 }}>
        <Eyebrow size={12} color={colors.yellow}>{THIS_SUNDAY.label}</Eyebrow>
        <H size={24} color={colors.white}>{THIS_SUNDAY.title}</H>
        <T size={14} color={colors.tealMist}>{THIS_SUNDAY.story} · {THIS_SUNDAY.verseRef}</T>
      </Card>
      <Card style={{ marginHorizontal: 24, gap: 12 }}>
        <Eyebrow size={12} color={colors.teal}>ASK ON THE WAY HOME</Eyebrow>
        {THIS_SUNDAY.groups.map((g) => (
          <View key={g.id} style={{ gap: 2 }}>
            <Eyebrow size={11}>{g.name.toUpperCase()} · {g.ages}</Eyebrow>
            <T weight="bold" size={16}>{g.question}</T>
          </View>
        ))}
      </Card>
      <View style={[pad, { gap: 8 }]}>
        <ListRow icon="doc" iconBg={colors.peach} iconColor={colors.onPeach} title="Keep it going this week" subtitle="5 dinner questions on the same story" right={<Icon name="chevronRight" size={18} color={colors.teal} />} onPress={() => router.push('/reading/sampler')} />
        {inChurch ? (
          <T size={13} color={colors.inkSoft}>Your church has a DiscipleThem Church plan, so this is free for your family.</T>
        ) : (
          <Button label="Join with your church’s code" variant="outline" size="md" onPress={() => router.push('/redeem?kind=church')} />
        )}
      </View>
    </Screen>
  );
}
