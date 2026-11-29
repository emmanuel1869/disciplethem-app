import { router } from 'expo-router';
import React from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle, StyleProp,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius } from '../theme';
import { Icon, IconName } from './Icon';

type Weight = 'regular' | 'semi' | 'bold' | 'heavy';
const weightFont: Record<Weight, string> = {
  regular: fonts.body, semi: fonts.bodySemi, bold: fonts.bodyBold, heavy: fonts.bodyHeavy,
};

export function T({ weight = 'regular', size = 15, color = colors.ink, style, ...rest }: TextProps & { weight?: Weight; size?: number; color?: string }) {
  return <Text {...rest} style={[{ fontFamily: weightFont[weight], fontSize: size, color, lineHeight: Math.round(size * 1.35) }, style]} />;
}

export function H({ size = 30, color = colors.teal, style, bold, ...rest }: TextProps & { size?: number; color?: string; bold?: boolean }) {
  return <Text accessibilityRole="header" {...rest} style={[{ fontFamily: bold ? fonts.headingBold : fonts.heading, fontSize: size, lineHeight: Math.round(size * 1.15), color }, style]} />;
}

/** Small all-caps label, e.g. "TONIGHT · 5 MINUTES". */
export function Eyebrow({ children, color = colors.orangeText, size = 13, style }: { children: React.ReactNode; color?: string; size?: number; style?: StyleProp<TextStyle> }) {
  return <Text style={[{ fontFamily: fonts.bodyHeavy, fontSize: size, letterSpacing: 1.5, color }, style]}>{children}</Text>;
}

export type TagKind = 'free' | 'plan' | 'price' | 'new' | 'yours' | 'upgrade' | 'church';
const tagStyle: Record<TagKind, { bg: string; fg: string }> = {
  free: { bg: colors.green, fg: colors.onGreen },
  plan: { bg: colors.blueSoft, fg: colors.onBlue },
  price: { bg: colors.peach, fg: colors.onPeach },
  new: { bg: colors.yellow, fg: colors.onYellow },
  yours: { bg: colors.green, fg: colors.onGreen },
  upgrade: { bg: colors.yellow, fg: colors.onYellow },
  church: { bg: colors.blueSoft, fg: colors.onBlue },
};

export function Tag({ kind, label }: { kind: TagKind; label?: string }) {
  const s = tagStyle[kind];
  const text = label ?? { free: 'FREE', plan: 'WITH PLAN', price: '[PRICE]', new: 'NEW', yours: 'YOURS', upgrade: 'UPGRADE', church: 'CHURCH PLAN' }[kind];
  return (
    <View style={[styles.tag, { backgroundColor: s.bg }]}>
      {kind === 'plan' && <Icon name="lock" size={12} color={s.fg} strokeWidth={2.8} />}
      <Text style={[styles.tagText, { color: s.fg }]}>{text}</Text>
    </View>
  );
}

type ButtonVariant = 'primary' | 'outline' | 'soft' | 'dark' | 'ghost' | 'ghostLight' | 'outlineLight';
export function Button({
  label, onPress, variant = 'primary', icon, disabled, style, accessibilityLabel, size = 'lg',
}: {
  label: string; onPress?: () => void; variant?: ButtonVariant; icon?: IconName; disabled?: boolean;
  style?: StyleProp<ViewStyle>; accessibilityLabel?: string; size?: 'lg' | 'md';
}) {
  const v = {
    primary: { bg: colors.yellow, fg: colors.onYellow, border: colors.yellow },
    outline: { bg: 'transparent', fg: colors.teal, border: colors.teal },
    soft: { bg: colors.tealSoft, fg: colors.teal, border: colors.tealSoft },
    dark: { bg: colors.teal, fg: colors.white, border: colors.teal },
    ghost: { bg: 'transparent', fg: colors.teal, border: 'transparent' },
    ghostLight: { bg: 'transparent', fg: colors.white, border: 'transparent' },
    outlineLight: { bg: 'transparent', fg: colors.white, border: colors.tealLine },
  }[variant];
  const big = size === 'lg' && variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { minHeight: big ? 54 : 48, backgroundColor: v.bg, borderColor: v.border, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        style,
      ]}
    >
      {icon && <Icon name={icon} size={20} color={v.fg} />}
      <Text style={{ color: v.fg, fontFamily: big ? fonts.heading : fonts.bodyHeavy, fontSize: big ? 20 : 15, flexShrink: 1, textAlign: 'center' }} numberOfLines={2}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, style, dark }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; dark?: boolean }) {
  return <View style={[styles.card, dark && { backgroundColor: colors.teal }, style]}>{children}</View>;
}

/** White list row with a tinted icon square, two lines of text and a tag. */
export function ListRow({
  icon, iconBg, iconColor, title, subtitle, right, onPress, accessibilityHint,
}: {
  icon: IconName; iconBg: string; iconColor: string; title: string; subtitle?: string;
  right?: React.ReactNode; onPress?: () => void; accessibilityHint?: string;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityHint={accessibilityHint} onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}>
      <View style={[styles.rowIcon, { backgroundColor: iconBg }]}><Icon name={icon} color={iconColor} /></View>
      <View style={{ flex: 1, minWidth: 0, gap: 1 }}>
        <T weight="heavy" size={15}>{title}</T>
        {subtitle ? <T size={13} color={colors.inkSoft}>{subtitle}</T> : null}
      </View>
      {right}
    </Pressable>
  );
}

export function SectionHeader({ title, actionLabel, onAction }: { title: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <H size={20}>{title}</H>
      {actionLabel && (
        <Pressable accessibilityRole="link" onPress={onAction} hitSlop={12}>
          <T weight="heavy" size={14} color={colors.teal}>{actionLabel}</T>
        </Pressable>
      )}
    </View>
  );
}

export function Chip({ label, selected, onPress, accessibilityLabel }: { label: string; selected?: boolean; onPress?: () => void; accessibilityLabel?: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[styles.chip, selected ? { backgroundColor: colors.teal, borderColor: colors.teal } : null]}
    >
      <Text style={{ fontFamily: fonts.bodyHeavy, fontSize: 13, color: selected ? colors.white : colors.ink }}>{label}</Text>
    </Pressable>
  );
}

export function CheckLine({ children, color = colors.onGreen, textColor = colors.ink }: { children: React.ReactNode; color?: string; textColor?: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
      <View style={{ marginTop: 1 }}><Icon name="check" size={20} color={color} strokeWidth={3} /></View>
      <T size={15} color={textColor} style={{ flex: 1 }}>{children}</T>
    </View>
  );
}

/** Radio-style option card used on Subscribe, Church plan, Gift and Sign up. */
export function OptionCard({
  selected, onPress, title, subtitle, right, badge, dark,
}: {
  selected: boolean; onPress: () => void; title: string; subtitle?: string; right?: string; badge?: string; dark?: boolean;
}) {
  const ring = dark ? (selected ? colors.yellow : colors.tealLine) : (selected ? colors.teal : colors.line);
  const bg = dark ? (selected ? colors.tealMid : colors.teal) : colors.white;
  const fg = dark ? colors.white : colors.ink;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.option, { borderColor: ring, backgroundColor: bg }]}
    >
      <View style={[styles.radio, { borderColor: ring }]}>
        {selected && <View style={[styles.radioDot, { backgroundColor: dark ? colors.yellow : colors.yellow }]} />}
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <T weight="heavy" size={16} color={fg}>{title}</T>
          {badge && <Tag kind="new" label={badge} />}
        </View>
        {subtitle ? <T size={13} color={dark ? colors.tealMist : colors.inkSoft}>{subtitle}</T> : null}
      </View>
      {right ? <T weight="heavy" size={14} color={fg} style={{ maxWidth: 140, textAlign: 'right' }}>{right}</T> : null}
    </Pressable>
  );
}

export function BackButton({ onPress, label = 'Back', dark }: { onPress?: () => void; label?: string; dark?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
      style={[styles.back, dark && { backgroundColor: colors.tealMid }]}
    >
      <Icon name="back" size={22} color={dark ? colors.white : colors.ink} strokeWidth={2.4} />
    </Pressable>
  );
}

/** Top bar for pushed screens: back button, centered eyebrow, spacer. */
export function TopBar({ eyebrow, dark, onBack }: { eyebrow?: string; dark?: boolean; onBack?: () => void }) {
  return (
    <View style={styles.topBar}>
      <BackButton dark={dark} onPress={onBack} />
      {eyebrow ? <Eyebrow color={dark ? colors.yellow : colors.orangeText}>{eyebrow}</Eyebrow> : <View />}
      <View style={{ width: 44, height: 44 }} />
    </View>
  );
}

/** Full-height screen with safe-area padding, optional scrolling and a pinned footer. */
export function Screen({
  children, footer, scroll = true, bg = colors.cream, footerBg = colors.white, padTop = true, contentStyle,
}: {
  children: React.ReactNode; footer?: React.ReactNode; scroll?: boolean; bg?: string; footerBg?: string; padTop?: boolean; contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  const body = (
    <View style={[{ paddingTop: padTop ? insets.top + 8 : 0, paddingBottom: footer ? 16 : insets.bottom + 24, gap: 14 }, contentStyle]}>
      {children}
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      {scroll ? <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>{body}</ScrollView> : body}
      {footer && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 14, backgroundColor: footerBg, borderTopColor: footerBg === colors.white ? colors.creamLine : 'transparent' }]}>
          {footer}
        </View>
      )}
    </View>
  );
}

export const pad = { paddingHorizontal: 24 } as const;

const styles = StyleSheet.create({
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: radius.chip, paddingHorizontal: 9, paddingVertical: 4, alignSelf: 'flex-start' },
  tagText: { fontFamily: fonts.bodyHeavy, fontSize: 11, letterSpacing: 1 },
  button: { borderRadius: 999, borderWidth: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 18 },
  card: { backgroundColor: colors.white, borderRadius: radius.card, padding: 16, gap: 9 },
  row: { backgroundColor: colors.white, borderRadius: radius.row, paddingVertical: 10, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chip: { height: 44, paddingHorizontal: 14, borderRadius: 22, borderWidth: 2, borderColor: colors.line, backgroundColor: colors.white, justifyContent: 'center' },
  option: { borderWidth: 2, borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64 },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 12, height: 12, borderRadius: 6 },
  back: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  topBar: { paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footer: { paddingHorizontal: 24, paddingTop: 12, gap: 8, borderTopWidth: 1 },
});
