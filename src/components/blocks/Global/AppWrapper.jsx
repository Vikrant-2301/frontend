// src/components/blocks/Global/AppWrapper.jsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import RegistrationPopup from "../Home/RegistrationPopup";

export default function AppWrapper({ children }) {
  const [showPopup, setShowPopup] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const popupShown = sessionStorage.getItem("winnersPopup_v1");
    if (!popupShown) {
      setShowPopup(true);
      sessionStorage.setItem("winnersPopup_v1", "true");
    }
  }, []);

  const isAuthPage = pathname.startsWith("/auth");
  // Hide site chrome (Navbar, Footer, popup) on dashboard pages — they have their own nav
  const isDashboardPage =
    pathname.startsWith("/dashboard") || pathname.startsWith("/admin");

  const showSiteChrome = !isAuthPage && !isDashboardPage;

  return (
    <>
      {showSiteChrome && (
        <div className="print:hidden">
          <Navbar />
        </div>
      )}

      <div id="mobile-nav-root" />
      <main>{children}</main>

      {showSiteChrome && (
        <div className="print:hidden">
          <Footer />
        </div>
      )}

      {showPopup && showSiteChrome && (
        <RegistrationPopup onClose={() => setShowPopup(false)} />
      )}
    </>
  );
}
