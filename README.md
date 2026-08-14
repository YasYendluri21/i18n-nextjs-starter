# i18n Next.js Starter

A production-minded **internationalization (i18n)** starter for React / Next.js. It demonstrates the parts that actually make localization maintainable at scale — not just wiring up a translation library.

Switch languages live, and see how the app stays honest as locales grow.

## What it demonstrates

- **Device-locale detection with graceful fallback** — picks the user's language on first load (`navigator.language`) and falls back to English.
- **Persisted preference** — the chosen language is saved to `localStorage` and restored on return. (In a mobile / Capacitor app this maps to the native preferences store.)
- **A dead-simple component API** — one hook, one call: `t("some.key")`. Adding coverage is mechanical, not clever.
- **Server-safe initialization** — i18next starts on a fixed fallback so SSR and the first client render agree (no hydration mismatch); the real language is applied in an effect after mount.
- **An automated key-parity guardrail** — a script (and CI check) that fails the build if any locale is missing or has extra keys versus the source.

## Why the key-parity check matters

The hard part of i18n isn't the first language — it's the fifth, when locale files drift and screens silently ship half-translated.

`scripts/check-locale-parity.mjs` flattens every locale to a set of dotted keys and compares each against the source (`en`). Missing or extra keys fail with a clear diff. Wired into CI (`.github/workflows/i18n-parity.yml`), **adding a new language becomes a config change, not a QA project.**

```bash
npm run check:i18n
```

```
✅ es.json — 9 keys, in parity

All locales in parity.
```

Delete a key from `es.json` and re-run to see it fail:

```
❌ es.json is out of parity with en.json
   missing (1): demo.cta
```

## Adding a language

1. Copy `src/i18n/locales/en.json` → `fr.json` and translate the values.
2. Add `{ code: "fr", labelKey: "language.fr" }` to `LANGUAGES` in `src/i18n/config.ts` (plus a `language.fr` key).
3. `npm run check:i18n` to confirm parity.

No component changes.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run check:i18n # locale parity check
```

## Stack

React · Next.js (App Router) · TypeScript · i18next · react-i18next

## Project layout

```
src/
  i18n/
    config.ts              # init, language list, device detection, persistence
    locales/{en,es}.json   # translations (source = en)
  components/
    LanguageSwitcher.tsx
  app/
    layout.tsx
    providers.tsx          # applies device/stored language after mount
    page.tsx               # demo screen
scripts/
  check-locale-parity.mjs  # the guardrail
.github/workflows/
  i18n-parity.yml          # runs the guardrail in CI
```

## License

MIT
