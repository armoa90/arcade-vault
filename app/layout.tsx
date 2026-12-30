import type { Metadata } from "next";
import { Courier_Prime, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

// next/font/google empaqueta Press Start 2P sin hinting y en Windows se dibuja
// distinta que en la plantilla. Este es el subconjunto latino con hinting.
const pressStartHinted = localFont({
  variable: "--font-press-start-hinted",
  src: "./fonts/press-start-2p-latin-hinted.woff2",
  weight: "400",
  adjustFontFallback: false,
});

// Respaldo para caracteres que el archivo latino no incluye.
const pressStart = Press_Start_2P({
  preload: false,
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  adjustFontFallback: false,
});

const courierPrime = Courier_Prime({
  variable: "--font-courier",
  weight: ["400", "700"],
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Arcade Vault · Portal Retro",
  description: "Juega y compite por la mayor cantidad de puntos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${pressStartHinted.variable} ${pressStart.variable} ${jetbrainsMono.variable} ${courierPrime.variable}`}
    >
      <body>
        <div className="av-bg" />
        <div className="av-noise" />
        <div id="root">
          <Nav />
          <main className="av-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
