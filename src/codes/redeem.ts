// Code redemption: book codes (inside the hardcover), church family codes, and gift codes.
//
// In this preview, codes are checked against a few demo codes on the phone.
// For launch, replace `checkCode` with a call to a small server (for example a
// Supabase or Firebase function) that looks the code up, marks it used, and
// returns what it unlocks. Codes must be checked on a server so they can't be guessed or reused.

export type CodeResult =
  | { ok: true; kind: 'book'; until: string }
  | { ok: true; kind: 'church'; churchName: string; code: string }
  | { ok: true; kind: 'gift'; until: string }
  | { ok: false; message: string };

export const CODE_FORMAT = /^[A-Z0-9]{4}-[A-Z0-9]{4}$/;

/** Demo codes that work in the preview. */
export const DEMO_CODES = {
  book: 'BOOK-2027',
  church: 'FNDY-0001',
  gift: 'GIFT-0001',
};

const oneYearFromNow = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString();
};

export function formatCode(raw: string) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  return clean.length > 4 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
}

export async function checkCode(code: string): Promise<CodeResult> {
  const c = formatCode(code);
  if (!CODE_FORMAT.test(c)) return { ok: false, message: 'Codes look like XXXX-XXXX. Check the inside front cover.' };
  await new Promise((r) => setTimeout(r, 400));
  // TODO(server): replace these with a lookup on disciplethem.org.
  if (c === DEMO_CODES.book) return { ok: true, kind: 'book', until: '[DATE]' };
  if (c === DEMO_CODES.church) return { ok: true, kind: 'church', churchName: 'The Foundry', code: c };
  if (c === DEMO_CODES.gift) return { ok: true, kind: 'gift', until: oneYearFromNow() };
  return { ok: false, message: 'We couldn’t find that code. Check it and try again.' };
}
