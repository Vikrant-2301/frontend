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
  title: "DiscoverArch - Discover architecture",
  description:
    "Inspiring architectural innovation through competitions and resources.",
};

const Snowfall = () => {
  return (
    <div aria-hidden="true" className="snow-container">
      {/* Falling Snowflakes */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="snowflake text-2xl">
          ❄
        </div>
      ))}
      
      {/* Collected Snow Overlay */}
      <img 
        src="/assets/ui/snowbg.svg" 
        alt="Snowy ground" 
        className="snow-ground"
      />
    </div>
  );
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}
      >
        <Snowfall />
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
          strategy="beforeInteractive"
        />
        
        {/* Add this line for the mobile navigation */}
        <div id="mobile-nav-root"></div>
      </body>
    </html>
  );
}