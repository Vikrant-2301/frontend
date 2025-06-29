import { Inter } from "next/font/google";
import "./globals.css";
import AppWrapper from "@/components/blocks/Global/AppWrapper";
import SessionWrapper from "@/components/blocks/Global/SessionWrapper";
import LoaderLayout from "@/components/blocks/Global/LoaderLayout";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";

// ✅ Import WhatsAppButton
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
      <body className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}>
        <SessionWrapper>
          <LoaderLayout>
            <AppWrapper>{children}</AppWrapper>
          </LoaderLayout>
        </SessionWrapper>

        {/* ✅ Floating WhatsApp Button */}
        <WhatsAppButton />

        <Analytics />
        <SpeedInsights />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
