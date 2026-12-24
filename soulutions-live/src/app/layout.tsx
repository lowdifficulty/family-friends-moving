import type { Metadata, Viewport } from "next";
import { Belleza, Cormorant_Garamond, Roboto } from "next/font/google";
import { AttributionCapture } from "@/components/AttributionCapture";
import { ConnectDialog } from "@/components/ConnectDialog";
import { Footer } from "@/components/Footer";
import { Gtm } from "@/components/Gtm";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const belleza = Belleza({ subsets: ["latin"], weight: "400", variable: "--font-belleza", display: "swap" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-roboto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Dr. David Bokovoy | ${SITE.name}`, template: `%s | ${SITE.name}` },
  icons: { icon: "/images/emblem.webp", apple: "/images/emblem.webp" },
};

export const viewport: Viewport = { themeColor: "#0f2a1f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${belleza.variable} ${roboto.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ConnectDialog />
        <AttributionCapture />
        <Gtm />
      </body>
    </html>
  );
}
