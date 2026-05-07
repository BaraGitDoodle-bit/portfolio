import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bara-c53.pages.dev"),
  title: "Nur Toha Mubarak (Bara) — AI Builder · Vibe Coder",
  description:
    "Vibe coder dari Poco F4 — bikin bot, agent, image, video, musik & web pakai AI co-pilot. Modal gratisan, ship yang nyata. HSE Fire Watcher × AI eksperimen, Indonesia.",
  keywords: [
    "AI Builder Indonesia",
    "Vibe Coder",
    "Mobile-first Developer",
    "Bot Telegram",
    "AI Agent",
    "Image Generation",
    "Video Generation",
    "VEO 3",
    "Lyria 3",
    "Nano Banana",
    "Hermes Agent",
    "Doodle Jakarta",
    "Jakarta",
    "Bekasi",
    "HSE Fire Watcher",
  ],
  authors: [{ name: "Nur Toha Mubarak (Bara)" }],
  creator: "Nur Toha Mubarak",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://bara-c53.pages.dev",
    title: "Nur Toha Mubarak (Bara) — AI Builder · Vibe Coder",
    description:
      "Vibe coder dari Poco F4 — bikin bot, agent, image, video, musik & web pakai AI co-pilot. Modal gratisan, ship yang nyata.",
    siteName: "Bara · Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 627,
        alt: "Nur Toha Mubarak (Bara) — AI Builder · Vibe Coder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nur Toha Mubarak (Bara) — AI Builder · Vibe Coder",
    description:
      "Vibe coder dari Poco F4 — bot, agent, image, video, musik & web. Modal gratisan, ship yang nyata.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
