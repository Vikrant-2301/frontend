"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppWrapper({ children }) {
  return (
    <>
      <Navbar />
      <div id="mobile-nav-root" />
      <main>{children}</main>
      <Footer />
    </>
  );
}
