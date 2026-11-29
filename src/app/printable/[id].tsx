import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Share, StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { AccessTag } from '../../components/ItemRow';
import { Button, Eyebrow, H, Screen, T, TopBar, pad } from '../../components/ui';
import { getItem } from '../../content/catalog';
import { WEB, openWebCheckout } from '../../payments';
import { useApp } from '../../state/AppState';
import { colors } from '../../theme';

// Printables are PDFs. For launch, host each PDF (for example on disciplethem.org or a
// storage bucket) and put its link on the item. `expo-print` can print a PDF directly,
// or `expo-sharing` can hand it to the phone's Files, Mail or AirPrint.

export default function Printable() {
  const { id, preview } = useLocalSearchParams<{ id: string; preview?: string }>();
  const { canAccess, state, toggleSaved } = useApp();
  const item = getItem(id);
  if (!item) return <Screen><TopBar /><T style={pad}>That printable isn’t here.</T></Screen>;

  const unlocked = canAccess(item) || preview === '1';
  const pdfUrl = `${WEB.home}/[PDF-LINK-FOR-${item.id.toUpperCase()}]`;
  const saved = state.saved.includes(item.id);

  const print = () => openWebCheckout(pdfUrl);
  const email = () => Share.share({ message: `${item.title} from DiscipleThem: ${pdfUrl}` });

  return (
    <Screen
      footer={unlocked ? (
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button label="Send to email" variant="outline" size="md" icon="mail" onPress={email} style={{ flex: 1 }} />
            <Button label={saved ? 'Saved' : 'Save'} variant="outline" size="md" icon="save" onPress={() => { toggleSaved(item.id); if (!saved) Alert.alert('Saved', 'Find it in My stuff.'); }} style={{ flex: 1 }} />
          </View>
          <Button label="Print" icon="print" onPress={print} />
        </View>
      ) : (
        <Button label={item.access.kind === 'purchase' ? 'See buying options' : 'Try the Family plan free'} onPress={() => router.replace(item.access.kind === 'purchase' ? `/item/${item.id}` : '/subscribe')} />
      )}
    >
      <TopBar eyebrow={preview ? 'FREE SAMPLE WEEK' : 'PRINTABLE'} />
      <View style={[pad, { gap: 14 }]}>
        <View style={styles.preview}>
          <View style={styles.page}>
            <Eyebrow size={11}>{item.type === 'curriculum' ? 'WEEK 1' : 'NIGHT 1'}</Eyebrow>
            <H size={22}>{item.title}</H>
            <View style={{ alignItems: 'center', paddingVertical: 12 }}><Icon name="doc" size={48} color={colors.tealSoft} /></View>
            <T size={12} color={colors.inkSoft} style={{ textAlign: 'center' }}>[PAGE PREVIEW]</T>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AccessTag item={item} />
          <T weight="bold" size={13} color={colors.inkSoft}>{item.type === 'curriculum' ? 'Leader guides · PDF and Word' : '12 pages · Letter and A4'}</T>
        </View>
        <H size={26}>{item.title}</H>
        <T size={15} color={colors.inkSoft}>{item.description ?? 'Print it, cut it out and keep it on the table.'}</T>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  preview: { backgroundColor: colors.peach, borderRadius: 20, padding: 24, alignItems: 'center' },
  page: { width: 200, backgroundColor: colors.white, borderRadius: 8, padding: 16, gap: 4, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
});
