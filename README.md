# DiscipleThem app

The mobile home for DiscipleThem resources: devotionals, videos, printables, toolkits and church curriculum for families and churches. *Faith starts at home.*

Built with [Expo](https://expo.dev) (React Native + TypeScript), so one codebase runs on iPhone and Android.

## Try it on your phone

1. Install **Expo Go** from the App Store or Google Play.
2. On a computer with [Node.js](https://nodejs.org) (version 20 or newer):
   ```bash
   git clone https://github.com/emmanuel1869/disciplethem-app.git
   cd disciplethem-app
   npm install
   npx expo start
   ```
3. Scan the QR code in the terminal: with the Camera app on iPhone, or from inside Expo Go on Android. Phone and computer must be on the same Wi-Fi (or run `npx expo start --tunnel`).

`npx expo start --web` opens it in a browser instead.

**Demo codes** for the Redeem screen: `BOOK-2027` (book), `FNDY-0001` (church family code), `GIFT-0001` (gift). Purchases in this version are pretend: a box asks "Pretend to buy?" and nothing is charged. Signing out on the Family tab resets the demo.

## What's in this first version

All 17 screens from the design canvas, wired together:

| Design screen | File |
|---|---|
| 1 Home | `src/app/(tabs)/index.tsx` |
| 2 Explore | `src/app/(tabs)/explore.tsx` |
| 3 Watch a video | `src/app/video/[id].tsx` |
| 4 A resource to buy | `src/app/item/[id].tsx` |
| 5 Tonight's reading | `src/app/reading/[id].tsx` |
| 6 Subscribe | `src/app/subscribe.tsx` |
| 7 My stuff | `src/app/(tabs)/my-stuff.tsx` |
| 8 Family | `src/app/(tabs)/family.tsx` |
| 9 Sign up | `src/app/welcome.tsx` |
| 10 Reminder setup | `src/app/reminders.tsx` |
| 11 Church plan | `src/app/church.tsx` |
| 12 Redeem a code | `src/app/redeem.tsx` |
| 13 Print a printable | `src/app/printable/[id].tsx` |
| 14 Sunday recap | `src/app/recap.tsx` |
| 15 Church leader home | `src/app/leader.tsx` |
| 16 Give a gift | `src/app/gift.tsx` |
| 17 Week complete | `src/app/celebrate.tsx` |

What works now: sign-up choice (family or church), progress through the 7-night sampler with the "week complete" screen at the end, the weekly tracker, dinner reminders (real local notifications), saving items, age filters, search, locked vs. free vs. bought content, book / church / gift codes (demo codes), and pretend purchases that unlock the right things. Progress is saved on the phone.

## Placeholders to fill in

Everything in `[BRACKETS]` is a placeholder. The main places:

- **Prices and trial length:** `src/payments/config.ts`
- **Content (titles, video titles, which toolkits are free):** `src/content/catalog.ts`
- **Readings:** `src/content/readings.ts`. Night 1 of the sampler is real text; nights 2–7 and the 52 weeks are placeholders.
- **Bible verses:** placeholders until NLT permission from Tyndale is granted.
- **Sunday lesson:** `src/content/sunday.ts`
- **Website links** (hardcover, gift checkout, privacy policy): `WEB` in `src/payments/config.ts`

## How money works (and what's left to connect)

| What | How it's paid | Code |
|---|---|---|
| Family plan, Church plan (subscriptions) | Apple / Google in-app, via RevenueCat | `src/payments/` |
| Curriculum units (one-time digital) | Apple / Google in-app | `src/payments/` |
| Hardcover book, gifts | disciplethem.org (web checkout) | `openWebCheckout` |
| Book, church and gift codes | Checked by a small server | `src/codes/redeem.ts` |

Every screen talks to one `store` object (`src/payments/index.ts`). Today it's a demo store. To go live:

1. Create the ministry's Apple Developer and Google Play developer accounts.
2. Create the products listed in `src/payments/config.ts` in both stores.
3. Set up RevenueCat and follow the steps at the top of `src/payments/revenueCatStore.ts`.
4. Set `USE_REAL_STORE = true`.

Real purchases need a development build (`npx eas-cli build --profile development`); Expo Go can't run them.

Other pieces to connect for launch:

- **Sign-in:** `src/auth/auth.ts` (Supabase, Firebase or Clerk; Apple requires Sign in with Apple when Google sign-in is offered).
- **Code checking:** `src/codes/redeem.ts` needs a server lookup so codes can't be guessed or reused.
- **Videos:** host on Mux, Vimeo or Cloudflare Stream and play with `expo-video` (`src/app/video/[id].tsx`).
- **Printables:** host the PDFs and link them (`src/app/printable/[id].tsx`).
- **Content updates without an app release:** move `src/content/` to a CMS or a JSON file on disciplethem.org.

Note for app review: Apple and Google require digital content bought inside the app to use their payment system (15–30% fee). Physical books can be sold on the web. Gifted *digital* subscriptions paid on the website are a review risk outside the US; check before launch.

## Developer commands

```bash
npm run typecheck     # TypeScript
npx expo lint         # lint
npx expo start        # dev server
```

Brand: teal `#1F4D5C`, yellow `#F2B134`, cream `#FBF3E4`, orange accents; Baloo 2 headings, Nunito Sans body (`src/theme.ts`).
