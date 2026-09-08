import { Inter } from "next/font/google";
import "./globals.css";

import AppWrapper from "@/components/blocks/Global/AppWrapper";
import LoaderLayout from "@/components/blocks/Global/LoaderLayout";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/hooks/useAuth";
import WhatsAppButton from "@/components/blocks/Home/WhatsAppButton";
import { GoogleOAuthProvider } from '@react-oauth/google';

import { CartProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"], preload: true });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"),
  title: {
    default: "DiscoverArch - Discover architecture",
    template: "%s | DiscoverArch",
  },
  description:
    "DiscoverArch is the leading architecture ecosystem empowering students and emerging architects through international competitions, verified portfolios, student awards, and architectural discourse.",
  verification: {
    google: "6EPn1wNTRAgUva7dGW10pZqg-3BL14IjvW9ebtyFUoo",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "DiscoverArch",
    title: "DiscoverArch - Discover architecture",
    description:
      "DiscoverArch is the leading architecture ecosystem empowering students and emerging architects through international competitions, verified portfolios, student awards, and architectural discourse.",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "DiscoverArch Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DiscoverArch - Discover architecture",
    description:
      "DiscoverArch is the leading architecture ecosystem empowering students and emerging architects through international competitions, verified portfolios, student awards, and architectural discourse.",
    images: ["/icon.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}
      >
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "1052121970713-3kbkqb0tge8498uucj5on9tlt8aslkdc.apps.googleusercontent.com"}>
          <AuthProvider>
            <CartProvider>
              <Toaster
                position="top-right"
                theme="dark"
              />
              <LoaderLayout>
                <AppWrapper>{children}</AppWrapper>
              </LoaderLayout>
            </CartProvider>
          </AuthProvider>
        </GoogleOAuthProvider>

        {/* Global Floating Widgets */}
        {/* <WhatsAppButton /> */}

        <Analytics />
        <SpeedInsights />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />

        <div id="mobile-nav-root"></div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "DiscoverArch",
              alternateName: "Discover Architecture",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
              logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/icon.png`,
              description: "The leading global architecture platform empowering students and architects through international competitions, verified portfolios, student awards, and architectural discourse.",
              foundingDate: "2022",
              sameAs: [
                "https://www.instagram.com/discoverarch.org_/",
                "https://www.linkedin.com/company/discoverarch",
                "https://x.com/discoverarch",
                "https://www.youtube.com/@discoverarch",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}