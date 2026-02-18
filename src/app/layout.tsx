import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "G∴L∴N∴T∴ – Grande Loge Nationale Togolaise",
  description:
    "Site officiel de la Grande Loge Nationale Togolaise. Sagesse, Unité, Lumière.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
