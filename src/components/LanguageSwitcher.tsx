"use client";

import { useTranslation } from "react-i18next";
import { LANGUAGES, setAppLanguage } from "@/i18n/config";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <label style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
      <span>{t("language.label")}:</span>
      <select
        value={i18n.language}
        onChange={(e) => setAppLanguage(e.target.value)}
        style={{ padding: "6px 8px", borderRadius: 8 }}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {t(l.labelKey)}
          </option>
        ))}
      </select>
    </label>
  );
}
