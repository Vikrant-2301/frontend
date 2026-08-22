// src/components/blocks/Global/AppWrapper.jsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import RegistrationPopup from "../Home/RegistrationPopup";
import GlobalTour from "./GlobalTour";
import { useAuth } from "@/hooks/useAuth";

export default function AppWrapper({ children }) {
  const [showPopup, setShowPopup] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    try {
      const popupShown = sessionStorage.getItem("architopia2_cert_popup_v1");
      if (!popupShown) {
        setShowPopup(true);
        sessionStorage.setItem("architopia2_cert_popup_v1", "true");
      }
    } catch (e) {
      console.warn("Session storage error:", e);
    }
  }, []);

  const isAuthPage = pathname.startsWith("/auth");
  const isDashboardPage =
    pathname.startsWith("/dashboard") || pathname.startsWith("/admin");
  const isPublicPortfolioPage = pathname.startsWith("/u/");
  const isNostalgicPage = pathname && pathname.startsWith("/nostalgic");

  const showNavbar = !isAuthPage && !isPublicPortfolioPage;
  const showFooterAndPopup = !isAuthPage && !isDashboardPage && !isPublicPortfolioPage && !isNostalgicPage;

  return (
    <>
      {showNavbar && (
        <div className="print:hidden">
          <Navbar isNostalgicPage={isNostalgicPage} />
        </div>
      )}

      <div id="mobile-nav-root" />
      <main className={isDashboardPage ? "pt-[80px]" : ""}>{children}</main>

      {showFooterAndPopup && (
        <div className="print:hidden">
          <Footer />
        </div>
      )}

      {showPopup && showFooterAndPopup && (
        <RegistrationPopup onClose={() => setShowPopup(false)} />
      )}

      {/* Global Tour Engine */}
      <GlobalTour user={user} />
    </>
  );
}
