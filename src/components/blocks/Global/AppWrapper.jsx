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

  return (
    <>
      {/* Navbar is now always rendered */}
      <Navbar />

      <div id="mobile-nav-root" />
      <main>{children}</main>

      {/* Footer is now always rendered */}
      <Footer />

      {/* Popup will still not show on auth pages */}
      {showPopup && !pathname.startsWith("/auth") && (
        <RegistrationPopup onClose={() => setShowPopup(false)} />
      )}
    </>
  );
}
