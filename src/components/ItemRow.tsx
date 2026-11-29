import { router } from 'expo-router';
import { Item, itemRoute, typeIcon } from '../content/catalog';
import { useApp } from '../state/AppState';
import { ListRow, Tag } from './ui';

export function AccessTag({ item, owned }: { item: Item; owned?: boolean }) {
  const { canAccess, hasPlan } = useApp();
  const a = item.access;
  if (a.kind === 'free') return <Tag kind="free" />;
  if (owned || (a.kind === 'purchase' && canAccess(item))) return <Tag kind="yours" />;
  if (a.kind === 'plan') return hasPlan || canAccess(item) ? <Tag kind="yours" label="UNLOCKED" /> : <Tag kind="plan" />;
  return <Tag kind="price" label={a.price} />;
}

export function ItemRow({ item, subtitle, tag }: { item: Item; subtitle?: string; tag?: React.ReactNode }) {
  const t = typeIcon[item.type];
  return (
    <ListRow
      icon={t.icon}
      iconBg={t.bg}
      iconColor={t.fg}
      title={item.title}
      subtitle={subtitle ?? item.subtitle}
      right={tag ?? <AccessTag item={item} />}
      onPress={() => router.push(itemRoute(item) as never)}
    />
  );
}
