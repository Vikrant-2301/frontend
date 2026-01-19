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
import CommunityAlert from "@/components/blocks/Global/CommunityAlert";

const inter = Inter({ subsets: ["latin"], preload: true });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org"), 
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
      <body
        className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}
      >
        <AuthProvider>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1f2937', 
                color: '#f9fafb',      
                border: 'none',
                borderRadius: '0.75rem', 
                padding: '1rem', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.2), 0 4px 6px -4px rgb(0 0 0 / 0.2)',
              },
              success: {
                iconTheme: {
                  primary: '#4ade80',   
                  secondary: '#1f2937', 
                },
              },
              error: {
                iconTheme: {
                  primary: '#f87171',   
                  secondary: '#1f2937', 
                },
              },
            }}
          />
          <LoaderLayout>
            <AppWrapper>{children}</AppWrapper>
          </LoaderLayout>
        </AuthProvider>

        {/* Global Floating Widgets */}
        <WhatsAppButton />
        <CommunityAlert />

        <Analytics />
        <SpeedInsights />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
        
        <div id="mobile-nav-root"></div>
      </body>
    </html>
  );
}