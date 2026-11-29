import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { ItemRow } from '../../components/ItemRow';
import { Chip, H, Screen, T, pad } from '../../components/ui';
import { EXPLORE_CATEGORIES, ITEMS, ItemType } from '../../content/catalog';
import { colors, fonts } from '../../theme';

type Filter = 'all' | 'free' | 'plan' | 'buy';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'free', label: 'Free' }, { id: 'plan', label: 'With plan' }, { id: 'buy', label: 'To buy' },
];

export default function Explore() {
  const params = useLocalSearchParams<{ type?: string }>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [type, setType] = useState<ItemType | 'shop' | null>((params.type as ItemType) ?? null);
  // When another screen opens Explore with a new ?type=, follow it.
  const [lastParam, setLastParam] = useState(params.type);
  if (params.type !== lastParam) {
    setLastParam(params.type);
    setType((params.type as ItemType) ?? null);
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter((i) => {
      // Show one row per video series, not every episode, unless searching.
      if (i.type === 'video' && i.episode !== 1 && !q && type !== 'video') return false;
      if (type === 'shop' && !(i.type === 'book' || i.type === 'curriculum')) return false;
      if (type && type !== 'shop' && i.type !== type) return false;
      if (filter === 'free' && i.access.kind !== 'free') return false;
      if (filter === 'plan' && i.access.kind !== 'plan') return false;
      if (filter === 'buy' && !(i.access.kind === 'purchase' || i.access.kind === 'web')) return false;
      if (q && !`${i.title} ${i.subtitle} ${i.description ?? ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, filter, type]);

  return (
    <Screen>
      <View style={[pad, { gap: 10 }]}>
        <H>Explore</H>
        <View style={styles.search}>
          <Icon name="search" size={20} color={colors.inkSoft} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search videos, printables, lessons"
            placeholderTextColor={colors.inkMuted}
            accessibilityLabel="Search resources"
            returnKeyType="search"
            style={styles.input}
          />
        </View>
      </View>

      <View style={[pad, styles.grid]}>
        {EXPLORE_CATEGORIES.map((c) => {
          const on = type === c.id;
          return (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${c.label}: ${c.sub}`}
              onPress={() => (c.id === 'church' ? router.push('/church') : setType(on ? null : (c.id as ItemType | 'shop')))}
              style={[styles.cat, { backgroundColor: c.bg, borderColor: on ? colors.ink : c.bg }]}
            >
              <Icon name={c.icon} size={26} color={c.fg} />
              <View>
                <T weight="heavy" size={15} color={c.fg} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>{c.label}</T>
                <T weight="bold" size={12} color={c.fg} style={{ opacity: 0.85 }}>{c.sub}</T>
              </View>
            </Pressable>
          );
        })}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 24 }}>
        {FILTERS.map((f) => <Chip key={f.id} label={f.label} selected={filter === f.id} onPress={() => setFilter(f.id)} />)}
      </ScrollView>

      <View style={[pad, { gap: 8 }]}>
        {results.map((i) => (
          <ItemRow key={i.id} item={i} subtitle={i.type === 'video' && i.episode === 1 && !query && type !== 'video' ? 'Video series · 6 episodes' : undefined} />
        ))}
        {results.length === 0 && <T color={colors.inkSoft} style={{ textAlign: 'center', paddingVertical: 24 }}>Nothing matches yet. Try another word or filter.</T>}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 48, paddingHorizontal: 16, borderRadius: 24, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.line },
  input: { flex: 1, fontFamily: fonts.body, fontSize: 15, color: colors.ink, height: '100%' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cat: { width: '31.5%', flexGrow: 1, borderRadius: 18, padding: 12, gap: 6, minHeight: 60, borderWidth: 2 },
});
