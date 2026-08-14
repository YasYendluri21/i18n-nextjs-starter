"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  const { t, i18n } = useTranslation();
  const [count, setCount] = useState(1);

  return (
    <main style={{ maxWidth: 640, margin: "64px auto", padding: "0 24px" }}>
      <h1 style={{ marginBottom: 4 }}>{t("app.title")}</h1>
      <p style={{ color: "#666", marginTop: 0 }}>{t("app.subtitle")}</p>

      <div style={{ margin: "24px 0" }}>
        <LanguageSwitcher />
      </div>

      <section style={{ padding: 24, border: "1px solid #eee", borderRadius: 12 }}>
        <p style={{ fontSize: 24, margin: "0 0 8px" }}>{t("demo.greeting")}</p>
        <p style={{ margin: "0 0 8px" }}>
          {t("demo.currentLanguage")}: <strong>{i18n.language}</strong>
        </p>
        <p style={{ margin: "0 0 16px" }}>{t("demo.itemCount", { count })}</p>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{ padding: "8px 16px", borderRadius: 8, cursor: "pointer" }}
        >
          {t("demo.cta")}
        </button>
      </section>
    </main>
  );
}
