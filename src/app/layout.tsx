import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BackToTop } from "@/components/BackToTop";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LAKEA Records — etichetta indipendente e studio di registrazione",
  description:
    "Label indipendente e studio di registrazione a Catania, Sicilia. Produzione, mix, master e sviluppo artistico.",
  metadataBase: new URL("https://lakearecords.com"),
  openGraph: {
    title: "LAKEA Records",
    description:
      "Label indipendente e studio di registrazione a Catania, Sicilia.",
    type: "website",
    locale: "it_IT",
  },
  icons: {
    icon: "/lakea-favicon.png",
    shortcut: "/lakea-favicon.png",
    apple: "/lakea-favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full bg-paper text-ink antialiased">
        <SmoothScroll />
        <BackToTop />
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
