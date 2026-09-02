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
import IntroLoader from "@/components/blocks/Global/IntroLoader";

import { CartProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"], preload: true });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"),
  title: {
    default: "DiscoverArch - Discover architecture",
    template: "%s | DiscoverArch"
  },
  description: "Inspiring architectural innovation through competitions and resources.",
  verification: {
    google: "6EPn1wNTRAgUva7dGW10pZqg-3BL14IjvW9ebtyFUoo",
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'DiscoverArch',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (!sessionStorage.getItem("introPlayed_v7")) {
                  document.documentElement.classList.add("da-intro-active");
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}
      >
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "1052121970713-3kbkqb0tge8498uucj5on9tlt8aslkdc.apps.googleusercontent.com"}>
          <IntroLoader />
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
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
              logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/icon.png`,
              sameAs: [
                "https://www.instagram.com/discoverarch.org_/",
                "https://www.linkedin.com/company/discoverarch",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}