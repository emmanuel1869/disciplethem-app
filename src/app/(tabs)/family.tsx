import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Icon, IconName } from '../../components/Icon';
import { Button, Card, Eyebrow, H, Screen, T, Tag, pad } from '../../components/ui';
import { DAYS } from '../../notifications/reminders';
import { WEB, openWebCheckout, store } from '../../payments';
import { planLabel, todayKey, useApp } from '../../state/AppState';
import { colors, fonts } from '../../theme';

function weekDates() {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay());
  return DAYS.map((d, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    return { ...d, key: todayKey(date), isToday: i === now.getDay() };
  });
}

function SettingRow({ icon, title, subtitle, onPress, right }: { icon: IconName; title: string; subtitle?: string; onPress: () => void; right?: React.ReactNode }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.setting}>
      <View style={styles.settingIcon}><Icon name={icon} color={colors.teal} /></View>
      <View style={{ flex: 1 }}>
        <T weight="heavy" size={15}>{title}</T>
        {subtitle ? <T size={13} color={colors.inkSoft}>{subtitle}</T> : null}
      </View>
      {right ?? <Icon name="chevronRight" size={18} color={colors.teal} strokeWidth={2.6} />}
    </Pressable>
  );
}

export default function Family() {
  const { state, update, hasPlan, applyPurchase, reset } = useApp();
  const [adding, setAdding] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');
  const week = weekDates();
  const doneThisWeek = week.filter((d) => state.doneDates.includes(d.key)).length;
  const r = state.reminder;
  const reminderText = r?.on
    ? `${r.time}, ${DAYS.filter((d) => r.days[d.id]).map((d) => d.full.slice(0, 3)).join(', ')}`
    : 'Off. Set a dinner-time nudge';

  const addMember = () => {
    const name = newName.trim();
    if (!name) return;
    const age = Number(newAge);
    update((s) => ({ members: [...s.members, { id: String(Date.now()), name, kind: newAge ? 'child' : 'parent', age: Number.isFinite(age) && newAge ? age : undefined }] }));
    setNewName(''); setNewAge(''); setAdding(false);
  };

  const restore = async () => {
    const found = await store.restore();
    found.forEach(applyPurchase);
    Alert.alert(found.length ? 'Purchases restored' : 'Nothing to restore', found.length ? 'Everything you bought is back.' : 'We didn’t find any purchases on this Apple or Google account.');
  };

  return (
    <Screen>
      <View style={[pad, { gap: 2 }]}>
        <Eyebrow>YOUR HOME</Eyebrow>
        {editingName ? (
          <View style={styles.nameRow}>
            <TextInput
              value={state.familyName}
              onChangeText={(familyName) => update({ familyName })}
              placeholder="Family last name"
              placeholderTextColor={colors.inkMuted}
              accessibilityLabel="Family last name"
              autoFocus
              onSubmitEditing={() => setEditingName(false)}
              style={[styles.field, { flex: 1 }]}
            />
            <Button label="Done" variant="dark" size="md" onPress={() => setEditingName(false)} />
          </View>
        ) : (
          <Pressable accessibilityRole="button" accessibilityHint="Edit your family name" onPress={() => setEditingName(true)}>
            <H>{state.familyName ? `The ${state.familyName} family` : 'Your family'}</H>
            <T weight="heavy" size={13} color={colors.teal}>{state.familyName ? 'Edit name' : 'Add your family name'}</T>
          </Pressable>
        )}
      </View>

      <Card style={{ marginHorizontal: 24 }}>
        <Eyebrow size={12} color={colors.teal}>WHO’S AT THE TABLE</Eyebrow>
        <View style={styles.members}>
          {state.members.map((m) => (
            <Pressable
              key={m.id}
              accessibilityRole="button"
              accessibilityLabel={`${m.name}. Tap and hold to remove.`}
              onLongPress={() => update((s) => ({ members: s.members.filter((x) => x.id !== m.id) }))}
              style={styles.member}
            >
              <View style={[styles.avatar, { backgroundColor: m.kind === 'parent' ? colors.tealSoft : colors.peach }]}>
                <T weight="heavy" size={20} color={m.kind === 'parent' ? colors.teal : colors.onPeach}>{m.name[0]?.toUpperCase()}</T>
              </View>
              <T weight="heavy" size={14} numberOfLines={1}>{m.name}</T>
              <T size={12} color={colors.inkSoft}>{m.kind === 'parent' ? 'Parent' : `Age ${m.age}`}</T>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" accessibilityLabel="Add a family member" onPress={() => setAdding(true)} style={styles.member}>
            <View style={[styles.avatar, styles.addAvatar]}><Icon name="plus" color={colors.teal} /></View>
            <T weight="heavy" size={14} color={colors.teal}>Add</T>
          </Pressable>
        </View>
        {adding && (
          <View style={{ gap: 8 }}>
            <TextInput value={newName} onChangeText={setNewName} placeholder="Name" placeholderTextColor={colors.inkMuted} accessibilityLabel="Name" style={styles.field} autoFocus />
            <TextInput value={newAge} onChangeText={(t) => setNewAge(t.replace(/\D/g, ''))} placeholder="Age (leave empty for a parent)" placeholderTextColor={colors.inkMuted} accessibilityLabel="Age" keyboardType="number-pad" style={styles.field} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button label="Cancel" variant="outline" size="md" onPress={() => setAdding(false)} style={{ flex: 1 }} />
              <Button label="Add" variant="dark" size="md" onPress={addMember} style={{ flex: 1 }} />
            </View>
          </View>
        )}
        <T size={13} color={colors.inkSoft}>Kids’ ages pick the right questions and toolkits. Kids don’t get their own logins.</T>
      </Card>

      <Card style={{ marginHorizontal: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Eyebrow size={12} color={colors.teal}>THIS WEEK</Eyebrow>
          <T weight="heavy" size={14} color={colors.teal}>{doneThisWeek} of 7 nights</T>
        </View>
        <View style={styles.week}>
          {week.map((d) => {
            const done = state.doneDates.includes(d.key);
            return (
              <View key={d.key} accessible accessibilityLabel={`${d.full}: ${done ? 'done' : 'not yet'}`} style={[styles.day, done && styles.dayDone, d.isToday && !done && styles.dayToday]}>
                {done ? <Icon name="check" size={16} color={colors.onYellow} strokeWidth={3} /> : <T weight="heavy" size={13} color={colors.inkSoft}>{d.label}</T>}
              </View>
            );
          })}
        </View>
        <T size={13} color={colors.inkSoft}>Missed a night? That’s fine. Pick up tonight.</T>
      </Card>

      <View style={[pad, { gap: 8 }]}>
        <SettingRow icon="bell" title="Dinner reminder" subtitle={reminderText} onPress={() => router.push('/reminders')} />
        <SettingRow
          icon="star"
          title={`Your plan: ${planLabel(state.plan)}`}
          subtitle={hasPlan ? 'Every devotional, video and toolkit' : 'Try DiscipleThem Family free'}
          onPress={() => router.push('/subscribe')}
          right={hasPlan ? undefined : <Tag kind="upgrade" />}
        />
        {state.plan.type === 'church' ? (
          <SettingRow icon="church" title="Leader home" subtitle={state.plan.churchName} onPress={() => router.push('/leader')} />
        ) : state.plan.type === 'church-member' ? (
          <SettingRow icon="church" title="Our church" subtitle={`${state.plan.churchName} · Sunday recap`} onPress={() => router.push('/recap')} />
        ) : (
          <SettingRow icon="church" title="Our church" subtitle="Join with your church’s code" onPress={() => router.push('/redeem?kind=church')} />
        )}
        <SettingRow icon="gift" title="Give a gift" subtitle="A year at the table for another family" onPress={() => router.push('/gift')} />
      </View>

      <Card style={{ marginHorizontal: 24 }}>
        <Eyebrow size={12} color={colors.teal}>ACCOUNT AND PRIVACY</Eyebrow>
        <T size={14} color={colors.inkSoft}>Signed in{state.account?.method ? ` with ${state.account.method === 'email' ? 'email' : state.account.method === 'apple' ? 'Apple' : 'Google'}` : ''}.</T>
        <Button label="Add a book or gift code" variant="soft" size="md" onPress={() => router.push('/redeem')} />
        <Button label="Restore purchases" variant="soft" size="md" onPress={restore} />
        <Button label="Privacy policy" variant="ghost" size="md" onPress={() => openWebCheckout(WEB.privacyPolicy)} />
        <Button
          label="Sign out"
          variant="ghost"
          size="md"
          onPress={() => Alert.alert('Sign out?', 'In this preview, signing out also clears your demo progress.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign out', style: 'destructive', onPress: () => { reset(); router.replace('/welcome'); } },
          ])}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  members: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  member: { width: 68, alignItems: 'center', gap: 2 },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  addAvatar: { backgroundColor: colors.white, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.line },
  field: { height: 48, borderRadius: 14, borderWidth: 2, borderColor: colors.line, paddingHorizontal: 14, fontFamily: fonts.body, fontSize: 15, color: colors.ink },
  week: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.grayChip, alignItems: 'center', justifyContent: 'center' },
  dayDone: { backgroundColor: colors.yellow },
  dayToday: { borderWidth: 2, borderColor: colors.teal },
  setting: { backgroundColor: colors.white, borderRadius: 18, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60 },
  settingIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.tealSoft, alignItems: 'center', justifyContent: 'center' },
});
