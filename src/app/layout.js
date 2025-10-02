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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}
      >
        <AuthProvider>
          <Toaster />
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