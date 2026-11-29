// Sample content for the first version. Anything in [BRACKETS] is a placeholder
// to replace with real titles, prices and text before launch.
//
// When the app moves to a content backend (a CMS or simple JSON on disciplethem.org),
// this file's shape is the contract: fetch a list of `Item`s and the screens keep working.
import type { IconName } from '../components/Icon';
import { colors } from '../theme';
import { PRODUCTS } from '../payments/config';

export type AgeGroup = '0-3' | '3-K' | '1-5' | 'teens';
export const AGE_GROUPS: { id: AgeGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'All ages' },
  { id: '0-3', label: '0–3' },
  { id: '3-K', label: '3–K' },
  { id: '1-5', label: 'Grades 1–5' },
  { id: 'teens', label: 'Teens' },
];

export type ItemType = 'devotional' | 'video' | 'printable' | 'toolkit' | 'curriculum' | 'book';

/**
 * How someone gets an item:
 * - free: anyone, no account needed
 * - plan: Family plan (or a Church plan family code, or a book code for the book's devotional)
 * - purchase: bought once in the app (digital, via the app store)
 * - web: bought on disciplethem.org (physical items such as the hardcover)
 */
export type Access =
  | { kind: 'free' }
  | { kind: 'plan' }
  | { kind: 'purchase'; productId: string; price: string }
  | { kind: 'web'; url: string; price: string };

export type Item = {
  id: string;
  type: ItemType;
  title: string;
  subtitle: string;
  description?: string;
  access: Access;
  ages?: AgeGroup[];
  isNew?: boolean;
  /** Included with a Church plan even though families buy it separately. */
  inChurchPlan?: boolean;
  /** For videos: series and episode. */
  series?: string;
  episode?: number;
  minutes?: number;
  thumb?: string;
};

export const typeIcon: Record<ItemType, { icon: IconName; bg: string; fg: string }> = {
  devotional: { icon: 'book', bg: colors.tealSoft, fg: colors.teal },
  video: { icon: 'video', bg: '#F6D9CB', fg: '#8F3A12' },
  printable: { icon: 'doc', bg: colors.peach, fg: colors.onPeach },
  toolkit: { icon: 'toolkit', bg: colors.green, fg: colors.onGreen },
  curriculum: { icon: 'church', bg: colors.blueSoft, fg: colors.onBlue },
  book: { icon: 'bag', bg: colors.peach, fg: colors.onPeach },
};

const SERIES = '[VIDEO SERIES TITLE]';

export const ITEMS: Item[] = [
  {
    id: 'sampler', type: 'devotional', title: '7-Day Dinner Table Prayer Sampler', subtitle: 'Guide · 7 nights',
    description: 'Seven nights of one question and one prayer at the dinner table.', access: { kind: 'free' },
  },
  {
    id: 'gods-dream', type: 'devotional', title: 'God’s Dream for You', subtitle: 'Devotional · 52 weeks',
    description: 'A 52-week family devotional for the dinner table.', access: { kind: 'plan' },
  },
  // Video series: episode 1 is free, the rest come with the Family plan.
  ...[1, 2, 3, 4, 5, 6].map<Item>((n) => ({
    id: `video-${n}`, type: 'video', title: '[VIDEO TITLE]', subtitle: `Video · ${[4, 6, 3, 5, 4, 6][n - 1]} min`,
    description: '[ONE SENTENCE ABOUT THIS VIDEO]', access: n === 1 ? { kind: 'free' } : { kind: 'plan' },
    series: SERIES, episode: n, minutes: [4, 6, 3, 5, 4, 6][n - 1], isNew: n === 3,
    thumb: [colors.orange, colors.tealMid, colors.purple, colors.teal, colors.orange, colors.tealMid][n - 1],
    ages: ['0-3', '3-K', '1-5', 'teens'],
  })),
  {
    id: 'christmas-cards', type: 'printable', title: 'Christmas table cards', subtitle: 'Printable · 12 pages',
    description: 'One card per night of Advent. Cut, fold and set one by each plate.', access: { kind: 'free' }, isNew: true,
  },
  { id: 'toolkit-0-3', type: 'toolkit', title: 'Family toolkit: Ages 0–3', subtitle: 'Toolkit · printable', access: { kind: 'plan' }, ages: ['0-3'] },
  { id: 'toolkit-3-k', type: 'toolkit', title: 'Family toolkit: Ages 3–K', subtitle: 'Toolkit · printable', access: { kind: 'plan' }, ages: ['3-K'] },
  { id: 'toolkit-1-5', type: 'toolkit', title: 'Family toolkit: Grades 1–5', subtitle: 'Toolkit · printable', access: { kind: 'free' }, ages: ['1-5'] },
  { id: 'toolkit-teens', type: 'toolkit', title: 'Family toolkit: Teens', subtitle: 'Toolkit · printable', access: { kind: 'plan' }, ages: ['teens'] },
  {
    id: 'promised-king', type: 'curriculum', title: 'The Promised King', subtitle: 'Church curriculum · 4 weeks',
    description: 'Four weeks of children’s ministry lessons, from Isaiah’s promise to the wise men.',
    access: { kind: 'purchase', productId: PRODUCTS.unitPromisedKing.id, price: PRODUCTS.unitPromisedKing.price }, inChurchPlan: true, isNew: true,
  },
  {
    id: 'easter-unit', type: 'curriculum', title: '[EASTER UNIT TITLE]', subtitle: 'Church curriculum · [NUMBER] weeks',
    description: '[ONE SENTENCE ABOUT THE EASTER UNIT]',
    access: { kind: 'purchase', productId: PRODUCTS.unitEaster.id, price: PRODUCTS.unitEaster.price }, inChurchPlan: true,
  },
  {
    id: 'hardcover', type: 'book', title: 'God’s Dream for You, hardcover', subtitle: 'Book · ships from disciplethem.org',
    description: 'The 52-week family devotional as a hardcover book. Comes with a code for the app.',
    access: { kind: 'web', url: 'https://disciplethem.org/[HARDCOVER-PAGE]', price: '[PRICE]' },
  },
];

export const getItem = (id: string) => ITEMS.find((i) => i.id === id);

/** Where tapping an item goes. */
export function itemRoute(item: Item): string {
  switch (item.type) {
    case 'devotional': return `/reading/${item.id}`;
    case 'video': return `/video/${item.id}`;
    case 'printable':
    case 'toolkit': return `/printable/${item.id}`;
    case 'curriculum':
    case 'book': return `/item/${item.id}`;
  }
}

export const EXPLORE_CATEGORIES: { id: ItemType | 'church' | 'shop'; label: string; sub: string; icon: IconName; bg: string; fg: string }[] = [
  { id: 'devotional', label: 'Devotionals', sub: 'Daily readings', icon: 'book', bg: colors.teal, fg: colors.white },
  { id: 'video', label: 'Videos', sub: 'Watch together', icon: 'video', bg: colors.orange, fg: colors.white },
  { id: 'printable', label: 'Printables', sub: 'Cards and charts', icon: 'doc', bg: colors.yellow, fg: colors.onYellow },
  { id: 'toolkit', label: 'Toolkits', sub: 'By age', icon: 'toolkit', bg: colors.green, fg: colors.onGreen },
  { id: 'church', label: 'Churches', sub: 'Curriculum', icon: 'church', bg: colors.blueSoft, fg: colors.onBlue },
  { id: 'shop', label: 'Shop', sub: 'Books and more', icon: 'bag', bg: colors.peach, fg: colors.onPeach },
];
