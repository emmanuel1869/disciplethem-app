import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';
import { Icon, IconName } from './Icon';

export type TabDef = { key: string; label: string; icon: IconName };

/** Bottom navigation in the style of the design (white bar, teal active item). */
export function BrandTabBar({ tabs, active, onPress }: { tabs: TabDef[]; active: string; onPress: (key: string) => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View accessibilityRole="tablist" style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {tabs.map((t) => {
        const on = t.key === active;
        const color = on ? colors.teal : colors.inkMuted;
        return (
          <Pressable
            key={t.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={t.label}
            onPress={() => onPress(t.key)}
            style={styles.item}
          >
            <Icon name={t.icon} color={color} />
            <Text style={{ fontFamily: on ? fonts.bodyHeavy : fonts.bodyBold, fontSize: 12, color }}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.creamLine, paddingTop: 8, paddingHorizontal: 8 },
  item: { flex: 1, alignItems: 'center', gap: 3, paddingVertical: 6, minHeight: 44 },
});
