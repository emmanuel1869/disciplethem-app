import { router } from 'expo-router';
import { Alert, Pressable, Share, StyleSheet, View } from 'react-native';
import { Icon } from '../components/Icon';
import { BrandTabBar } from '../components/TabBar';
import { Button, Card, Eyebrow, H, Screen, T, Tag, pad } from '../components/ui';
import { THIS_SUNDAY } from '../content/sunday';
import { useApp } from '../state/AppState';
import { colors } from '../theme';

const GROUP_COLORS = [
  { bg: colors.peach, fg: colors.onPeach },
  { bg: colors.green, fg: colors.onGreen },
  { bg: colors.blueSoft, fg: colors.onBlue },
];

export default function Leader() {
  const { state } = useApp();
  const plan = state.plan.type === 'church' ? state.plan : null;
  const churchName = plan?.churchName ?? 'Your church';
  const code = plan?.code ?? '[CHURCH-CODE]';

  const shareCode = () => Share.share({ message: `Join ${churchName} on DiscipleThem! Download the app and enter our family code: ${code}` });

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen>
        <View style={[pad, { gap: 2 }]}>
          <Eyebrow>{churchName.toUpperCase()} · LEADER</Eyebrow>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <H>This Sunday</H>
            <Tag kind="church" />
          </View>
        </View>

        <Card dark style={{ marginHorizontal: 24, gap: 4 }}>
          <Eyebrow size={12} color={colors.yellow}>{THIS_SUNDAY.label}</Eyebrow>
          <H size={24} color={colors.white}>{THIS_SUNDAY.title}</H>
        </Card>

        <View style={[pad, styles.groups]}>
          {THIS_SUNDAY.groups.map((g, i) => (
            <Pressable key={g.id} accessibilityRole="button" accessibilityLabel={`${g.name} leader guide`} onPress={() => router.push('/printable/promised-king')} style={[styles.group, { backgroundColor: GROUP_COLORS[i].bg }]}>
              <Icon name="doc" color={GROUP_COLORS[i].fg} />
              <T weight="heavy" size={15} color={GROUP_COLORS[i].fg} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{g.name}</T>
              <T weight="bold" size={12} color={GROUP_COLORS[i].fg}>{g.guide}</T>
            </Pressable>
          ))}
        </View>

        <Card style={{ marginHorizontal: 24 }}>
          <Eyebrow size={12} color={colors.teal}>SEND IT HOME</Eyebrow>
          <T size={15}>After service, families get the Sunday recap with questions for the car ride home.</T>
          <Button label="Preview what parents see" variant="soft" size="md" onPress={() => router.push('/recap')} />
        </Card>

        <View style={[pad, { flexDirection: 'row', gap: 10 }]}>
          <Card style={{ flex: 1, gap: 2 }}><H size={28}>[#]</H><T size={13} color={colors.inkSoft}>families joined</T></Card>
          <Card style={{ flex: 1, gap: 2 }}><H size={28}>[#]</H><T size={13} color={colors.inkSoft}>talked at home this week</T></Card>
        </View>

        <Card style={{ marginHorizontal: 24 }}>
          <Eyebrow size={12} color={colors.teal}>FAMILY CODE</Eyebrow>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <H size={26}>{code}</H>
            <Pressable accessibilityRole="button" accessibilityLabel="Share family code" onPress={shareCode} style={styles.copy}>
              <Icon name="copy" size={20} color={colors.teal} />
            </Pressable>
          </View>
          <T size={13} color={colors.inkSoft}>Families enter this code in the app to get the Family plan through your church.</T>
        </Card>
      </Screen>
      <BrandTabBar
        tabs={[
          { key: 'sunday', label: 'Sunday', icon: 'calendar' },
          { key: 'lessons', label: 'Lessons', icon: 'book' },
          { key: 'team', label: 'Team', icon: 'users' },
          { key: 'home', label: 'Family app', icon: 'home' },
        ]}
        active="sunday"
        onPress={(k) => {
          if (k === 'lessons') router.push('/explore?type=curriculum');
          if (k === 'team') Alert.alert('Team', 'Inviting leaders and volunteers comes in the next version. Logins for [NUMBER] leaders.');
          if (k === 'home') router.replace('/');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  groups: { flexDirection: 'row', gap: 8 },
  group: { flex: 1, borderRadius: 18, padding: 12, gap: 4, minHeight: 96 },
  copy: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.tealSoft, alignItems: 'center', justifyContent: 'center' },
});
