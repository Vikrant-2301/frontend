import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/blocks/Global/Footer";
import Navbar from "@/components/blocks/Global/Navbar";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], preload: true });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>DiscoverArch - Discover architecture</title>
        <meta name="description" content="Inspiring architectural innovation through competitions and resources." />
        <Script 
          src="https://checkout.razorpay.com/v1/checkout.js" 
          strategy="beforeInteractive" 
        />
      </head>
      <body className={`${inter.className} custom-scrollbar overflow-x-hidden scroll-smooth`}>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
