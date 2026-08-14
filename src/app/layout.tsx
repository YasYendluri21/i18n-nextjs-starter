import type { Metadata } from "next";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "i18n Next.js Starter",
  description:
    "Internationalization starter: device-locale detection, persisted preference, and a key-parity guardrail.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif", margin: 0, color: "#1a1a1a" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
