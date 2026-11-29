import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Button, Card, Eyebrow, H, Screen, T, TopBar, pad } from '../components/ui';
import { DAYS, DayId, cancelDinnerReminders, scheduleDinnerReminders } from '../notifications/reminders';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme';
import { useTonight } from '../state/tonight';

const TIMES = ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM'];
const DEFAULT_DAYS: Record<DayId, boolean> = { sun: true, mon: true, tue: true, wed: true, thu: true, fri: false, sat: false };

export default function Reminders() {
  const { state, update } = useApp();
  const tonight = useTonight();
  const [time, setTime] = useState(state.reminder?.time ?? '6:00 PM');
  const [days, setDays] = useState<Record<DayId, boolean>>(state.reminder?.days ?? DEFAULT_DAYS);
  const count = Object.values(days).filter(Boolean).length;
  const summary = count === 7 ? 'Every night. Change it anytime in Family.' : `${count} nights a week. Change it anytime in Family.`;

  const save = async () => {
    const ok = await scheduleDinnerReminders(time, days, tonight.reading.title);
    update({ reminder: { time, days, on: true } });
    if (!ok) Alert.alert('Reminder saved', 'Turn on notifications for DiscipleThem in your phone’s Settings so we can nudge you.');
    router.back();
  };

  const turnOff = async () => {
    await cancelDinnerReminders();
    update({ reminder: state.reminder ? { ...state.reminder, on: false } : undefined });
    router.back();
  };

  return (
    <Screen footer={<><Button label={`Remind me at ${time}`} onPress={save} disabled={count === 0} /><Button label={state.reminder?.on ? 'Turn reminders off' : 'Not now'} variant="ghost" size="md" onPress={state.reminder?.on ? turnOff : () => router.back()} /></>}>
      <TopBar eyebrow="REMINDERS" />
      <View style={[pad, { gap: 6 }]}>
        <H size={30}>When do you eat dinner?</H>
        <T size={15} color={colors.inkSoft}>We’ll send one nudge so tonight’s question is ready when you sit down.</T>
      </View>
      <View style={[pad, { gap: 8 }]}>
        <Eyebrow size={12} color={colors.teal}>TIME</Eyebrow>
        <View style={styles.row}>
          {TIMES.map((t) => {
            const on = t === time;
            return (
              <Pressable key={t} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={t} onPress={() => setTime(t)} style={[styles.pill, on && styles.pillOn]}>
                <T weight="heavy" size={16} color={on ? colors.white : colors.ink}>{t.replace(' PM', '')}</T>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={[pad, { gap: 8 }]}>
        <Eyebrow size={12} color={colors.teal}>DAYS</Eyebrow>
        <View style={styles.days}>
          {DAYS.map((d) => {
            const on = !!days[d.id];
            return (
              <Pressable key={d.id} accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={d.full} onPress={() => setDays({ ...days, [d.id]: !on })} style={[styles.day, on && styles.pillOn]}>
                <T weight="heavy" size={15} color={on ? colors.white : colors.ink}>{d.label}</T>
              </Pressable>
            );
          })}
        </View>
        <T size={13} color={colors.inkSoft}>{summary}</T>
      </View>
      <View style={[pad, { gap: 8 }]}>
        <Eyebrow size={12} color={colors.teal}>WHAT IT LOOKS LIKE</Eyebrow>
        <Card style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
          <View style={styles.appIcon}><T style={{ fontFamily: fonts.heading, color: colors.yellow, fontSize: 20 }}>D</T></View>
          <View style={{ flex: 1, gap: 2 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <T weight="heavy" size={14}>DiscipleThem</T>
              <T size={12} color={colors.inkSoft}>{time}</T>
            </View>
            <T size={14}>Dinner table time! Tonight: “{tonight.reading.title}.” One question, one prayer, 5 minutes.</T>
          </View>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  days: { flexDirection: 'row', justifyContent: 'space-between' },
  pill: { flex: 1, minWidth: 64, height: 48, borderRadius: 24, borderWidth: 2, borderColor: colors.line, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: colors.teal, borderColor: colors.teal },
  day: { width: 44, height: 44, borderRadius: 22, flexShrink: 1, borderWidth: 2, borderColor: colors.line, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  appIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
});
