import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { signIn, SignInMethod } from '../auth/auth';
import { Icon } from '../components/Icon';
import { Button, H, OptionCard, Screen, T, pad } from '../components/ui';
import { WEB, openWebCheckout } from '../payments';
import { Role, useApp } from '../state/AppState';
import { colors } from '../theme';

const ROLES: { id: Role; name: string; sub: string }[] = [
  { id: 'parent', name: 'My family', sub: 'I’m a parent or grandparent' },
  { id: 'church', name: 'My church', sub: 'I lead kids’ or family ministry' },
];

export default function Welcome() {
  const { update } = useApp();
  const [role, setRole] = useState<Role>('parent');
  const [busy, setBusy] = useState(false);

  const go = async (method: SignInMethod) => {
    setBusy(true);
    const account = await signIn(method);
    update({ account, role });
    setBusy(false);
    router.replace('/');
    if (role === 'church') router.push('/church');
  };

  return (
    <Screen contentStyle={{ paddingTop: 80 }}>
      <View style={[pad, { gap: 8, alignItems: 'center' }]}>
        <View style={styles.logo}><Icon name="heart" size={40} color={colors.yellow} strokeWidth={2.4} /></View>
        <H size={40}>DiscipleThem</H>
        <H size={22} color={colors.orangeText} bold>Faith starts at home.</H>
        <T size={16} color={colors.inkSoft} style={{ textAlign: 'center' }}>Short readings, videos and printables to help you lead your kids to Jesus.</T>
      </View>

      <View style={[pad, { gap: 10 }]}>
        <H size={20}>Who’s this for?</H>
        {ROLES.map((r) => (
          <OptionCard key={r.id} selected={role === r.id} onPress={() => setRole(r.id)} title={r.name} subtitle={r.sub} />
        ))}
      </View>

      <View style={[pad, { gap: 10 }]}>
        <Button label="Continue with Apple" variant="dark" disabled={busy} onPress={() => go('apple')} />
        <Button label="Continue with Google" variant="outline" disabled={busy} onPress={() => go('google')} />
        <Button label="Continue with email" variant="soft" disabled={busy} onPress={() => go('email')} />
        <Button label="I already have an account" variant="ghost" size="md" disabled={busy} onPress={() => go('email')} />
      </View>

      <View style={[pad, { alignItems: 'center', gap: 2 }]}>
        <T size={13} color={colors.inkSoft} style={{ textAlign: 'center' }}>Free to start. We never sell your family’s information.</T>
        <Pressable accessibilityRole="link" onPress={() => openWebCheckout(WEB.privacyPolicy)} hitSlop={10}>
          <T weight="heavy" size={13} color={colors.teal}>[PRIVACY POLICY]</T>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logo: { width: 80, height: 80, borderRadius: 24, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
});
