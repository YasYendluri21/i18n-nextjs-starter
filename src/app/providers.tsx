"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { getInitialLanguage } from "@/i18n/config";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Apply the persisted/device language once on the client to avoid an SSR
    // hydration mismatch (server always rendered the fallback language).
    i18n.changeLanguage(getInitialLanguage());
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
