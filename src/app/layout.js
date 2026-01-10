import { Inter } from "next/font/google";
import "./globals.css";
import AppWrapper from "@/components/blocks/Global/AppWrapper";
import LoaderLayout from "@/components/blocks/Global/LoaderLayout";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/hooks/useAuth";
import WhatsAppButton from "@/components/blocks/Home/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], preload: true });

export const metadata = {
  // 1. ADD THIS LINE (Replace with your actual domain)
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"), 
  title: {
    default: "DiscoverArch - Discover architecture",
    template: "%s | DiscoverArch"
  },
  description: "Inspiring architectural innovation through competitions and resources.",
  // 2. Add Verification for Google Search Console
  verification: {
    google: "6EPn1wNTRAgUva7dGW10pZqg-3BL14IjvW9ebtyFUoo", // Get this from Google Search Console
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
      <body
        className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}
      >
        <AuthProvider>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1f2937', // Dark background
                color: '#f9fafb',      // Light text
                border: 'none',
                borderRadius: '0.75rem', // 12px
                padding: '1rem', // 16px
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.2), 0 4px 6px -4px rgb(0 0 0 / 0.2)',
              },
              success: {
                iconTheme: {
                  primary: '#4ade80',   // Green-400
                  secondary: '#1f2937', // Dark background
                },
              },
              error: {
                iconTheme: {
                  primary: '#f87171',   // Red-400
                  secondary: '#1f2937', // Dark background
                },
              },
            }}
          />
          <LoaderLayout>
            <AppWrapper>{children}</AppWrapper>
          </LoaderLayout>
        </AuthProvider>

        <WhatsAppButton />

        <Analytics />
        <SpeedInsights />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
        
        {/* Add this line for the mobile navigation */}
        <div id="mobile-nav-root"></div>
      </body>
    </html>
  );
}