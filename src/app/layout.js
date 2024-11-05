import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/blocks/Global/Footer";
import Navbar from "@/components/blocks/Global/Navbar";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DiscoverArch - Discover architecture",
  description:
    "Inspiring architectural innovation through competitions and resources.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} custom-scrollbar overflow-x-hidden`}>
        <Navbar />
        {children}
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
