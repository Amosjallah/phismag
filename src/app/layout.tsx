import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/context/app-providers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { LiveChatWidget } from "@/components/features/live-chat-widget";
import { PageLoader } from "@/components/ui/page-loader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Phismag | African Luxury Reimagined",
    template: "%s | Phismag",
  },
  description:
    "Exclusive jewellery, artistic décor, and timeless furniture from Ghana to the world. Phismag — premium African luxury lifestyle.",
  metadataBase: new URL("https://www.phismag.online"),
  openGraph: {
    title: "Phismag | African Luxury Reimagined",
    description:
      "Exclusive jewellery, artistic décor, and timeless furniture. Worldwide delivery.",
    siteName: "Phismag",
    locale: "en_GH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} selection:bronze h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <AppProviders>
          <PageLoader />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <LiveChatWidget />
        </AppProviders>
      </body>
    </html>
  );
}
