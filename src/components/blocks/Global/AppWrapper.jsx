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

  return (
    <>
      <div className="print:hidden">
        {!isAuthPage && <Navbar />}
      </div>

      <div id="mobile-nav-root" />
      <main>{children}</main>

      <div className="print:hidden">
        {!isAuthPage && <Footer />}
      </div>

      {showPopup && !isAuthPage && (
        <RegistrationPopup onClose={() => setShowPopup(false)} />
      )}
    </>
  );
}
