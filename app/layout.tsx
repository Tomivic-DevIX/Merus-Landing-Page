import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";

import { AreaProvider } from "@/components/site/area-context";
import { SiteFooter } from "@/components/site/footer";
import { FooterGate } from "@/components/site/footer-gate";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { CookieNotice } from "@/components/site/cookie-notice";
import { AreaStrip } from "@/components/site/marquees";
import { Navbar } from "@/components/site/navbar";
import { QuickActions } from "@/components/site/quick-actions";
import { WelcomeModal } from "@/components/site/welcome-modal";
import { getServiceAreas } from "@/lib/areas";
import { LocaleProvider } from "@/lib/locale";
import { MARQUEE_STYLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "MERUS: rides and parcels in one app", template: "%s · MERUS" },
  description: "Book a car ride, send a parcel by bike or car, and pay from one wallet. See the price before you book. Live in Ilorin and Oyo State.",
  applicationName: "MERUS",
  openGraph: {
    type: "website",
    siteName: "MERUS",
    title: "MERUS: rides and parcels in one app",
    description: "Book a ride, send a parcel and pay from one wallet. See the price before you book.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MERUS: rides and parcels in one app" }],
  },
  twitter: { card: "summary_large_image", title: "MERUS: rides and parcels in one app", description: "Book a ride, send a parcel and pay from one wallet.", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#041f3c" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const areas = await getServiceAreas();
  return (
    <html lang="en" className={`${manrope.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-white text-ink">
        <a href="#main" className="button-sm sr-only z-50 rounded-xl bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <LocaleProvider>
          <AreaProvider areas={areas}>
            <AreaStrip style={MARQUEE_STYLE} />
            <Navbar />
            <main id="main" className="flex-1">{children}</main>
            <FooterGate>
              <SiteFooter />
            </FooterGate>
            <QuickActions />
            <SmoothScroll />
            <WelcomeModal />
            <CookieNotice />
          </AreaProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
