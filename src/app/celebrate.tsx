import { router } from 'expo-router';
import { Share, StyleSheet, View } from 'react-native';
import { Icon } from '../components/Icon';
import { Button, Card, Eyebrow, H, Screen, T, pad } from '../components/ui';
import { TRIAL_LENGTH, WEB } from '../payments';
import { useApp } from '../state/AppState';
import { colors } from '../theme';

export default function Celebrate() {
  const { state, hasPlan } = useApp();
  const name = state.familyName ? `${state.familyName} family` : 'friends';

  return (
    <Screen bg={colors.teal} footerBg={colors.teal} footer={
      <>
        {hasPlan
          ? <Button label="Start God’s Dream for You" onPress={() => router.replace('/reading/gods-dream')} />
          : <Button label="Keep going with the Family plan" onPress={() => router.replace('/subscribe')} />}
        <Button label="Invite another family to try it" variant="outlineLight" size="md" onPress={() => Share.share({ message: `Our family just finished the 7-Day Dinner Table Prayer Sampler from DiscipleThem. Try it free: ${WEB.home}` })} />
        <Button label="Back to home" variant="ghostLight" size="md" onPress={() => router.replace('/')} />
      </>
    }>
      <View style={[pad, { alignItems: 'center', gap: 10, paddingTop: 40 }]}>
        <View style={styles.badge}>
          <H size={44} color={colors.onYellow}>7 of 7</H>
          <Eyebrow size={12} color={colors.onYellow}>NIGHTS</Eyebrow>
        </View>
        <H size={32} color={colors.white} style={{ textAlign: 'center' }}>You did it, {name}!</H>
        <T size={16} color={colors.tealMist} style={{ textAlign: 'center' }}>Seven nights of talking with your kids about Jesus. That’s a habit worth keeping.</T>
      </View>
      <Card style={{ marginHorizontal: 24, backgroundColor: colors.tealMid }}>
        <Eyebrow size={12} color={colors.yellow}>KEEP GOING</Eyebrow>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
          <Icon name="book" color={colors.yellow} />
          <T weight="heavy" size={16} color={colors.white} style={{ flex: 1 }}>God’s Dream for You: 52 weeks of dinner table devotions</T>
        </View>
        <T size={14} color={colors.tealMist}>{hasPlan ? 'Included with your plan.' : `Included with the Family plan. Try it free for ${TRIAL_LENGTH}.`}</T>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  badge: { width: 168, height: 168, borderRadius: 84, backgroundColor: colors.yellow, alignItems: 'center', justifyContent: 'center' },
});
