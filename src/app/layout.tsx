import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "NEXUS_CORE — Competitive Esports Platform",
  description: "Tournament infrastructure for competitive gamers. Brackets, leaderboards, prize pools — the underground arcade for tier-1 operators.",
  authors: [{ name: "NEXUS_CORE" }],
  openGraph: {
    title: "NEXUS_CORE — Competitive Esports Platform",
    description: "Brackets, leaderboards, prize pools. Drop a coin, enter the arena.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Lovable",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&family=Tektur:wght@600;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
