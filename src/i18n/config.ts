import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import es from "./locales/es.json";

export const LANGUAGES = [
  { code: "en", labelKey: "language.en" },
  { code: "es", labelKey: "language.es" },
] as const;

export const STORAGE_KEY = "app_language";
export const FALLBACK_LNG = "en";

/**
 * Resolve the initial language: a persisted choice wins, else the device locale,
 * else the fallback. Returns FALLBACK on the server so SSR and the first client
 * render agree — the real language is applied on the client after mount.
 */
export function getInitialLanguage(): string {
  if (typeof window === "undefined") return FALLBACK_LNG;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored) return stored;
  const device = window.navigator.language?.split("-")[0];
  return LANGUAGES.some((l) => l.code === device) ? device : FALLBACK_LNG;
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
    lng: FALLBACK_LNG, // start consistent for SSR; switch on the client after mount
    fallbackLng: FALLBACK_LNG,
    interpolation: { escapeValue: false },
    react: { useSuspense: false }, // never suspend on missing bundles (SSR / Capacitor-safe)
  });
}

/** Change language and persist the choice. */
export function setAppLanguage(code: string) {
  i18n.changeLanguage(code);
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, code);
}

export default i18n;
