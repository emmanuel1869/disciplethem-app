import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export type DayId = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';
export const DAYS: { id: DayId; label: string; full: string }[] = [
  { id: 'sun', label: 'S', full: 'Sunday' },
  { id: 'mon', label: 'M', full: 'Monday' },
  { id: 'tue', label: 'T', full: 'Tuesday' },
  { id: 'wed', label: 'W', full: 'Wednesday' },
  { id: 'thu', label: 'T', full: 'Thursday' },
  { id: 'fri', label: 'F', full: 'Friday' },
  { id: 'sat', label: 'S', full: 'Saturday' },
];

/** "6:30 PM" -> { hour: 18, minute: 30 } */
function parseTime(t: string) {
  const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return { hour: 18, minute: 0 };
  let hour = Number(m[1]) % 12;
  if (m[3].toUpperCase() === 'PM') hour += 12;
  return { hour, minute: Number(m[2]) };
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

/**
 * Schedules one local reminder per chosen day. Local reminders work without a server.
 * Returns false if the person said no to notifications.
 */
export async function scheduleDinnerReminders(time: string, days: Record<DayId, boolean>, tonightTitle: string) {
  try {
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return false;
    if (Platform.OS === 'android') {
      // eslint-disable-next-line import/namespace -- AndroidImportance is re-exported through a type module
      await Notifications.setNotificationChannelAsync('reminders', { name: 'Dinner reminders', importance: Notifications.AndroidImportance.DEFAULT });
    }
    await Notifications.cancelAllScheduledNotificationsAsync();
    const { hour, minute } = parseTime(time);
    for (const [i, d] of DAYS.entries()) {
      if (!days[d.id]) continue;
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Dinner table time!',
          body: `Tonight: “${tonightTitle}.” One question, one prayer, 5 minutes.`,
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday: i + 1, hour, minute, channelId: 'reminders' },
      });
    }
    return true;
  } catch {
    // Web preview and some simulators can't schedule notifications.
    return false;
  }
}

export async function cancelDinnerReminders() {
  try { await Notifications.cancelAllScheduledNotificationsAsync(); } catch {}
}
