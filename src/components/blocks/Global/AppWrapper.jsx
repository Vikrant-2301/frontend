"use client";

import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import RegistrationPopup from "../Home/RegistrationPopup";

export default function AppWrapper({ children }) {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const popupShown = sessionStorage.getItem("popupShown");

    if (!popupShown) {
      setShowPopup(true);
      sessionStorage.setItem("popupShown", "true"); // ensures it shows only once per tab session
    }
  }, []);

  return (
    <>
      <Navbar />
      <div id="mobile-nav-root" />
      <main>{children}</main>
      <Footer />

      {showPopup && <RegistrationPopup onClose={() => setShowPopup(false)} />}
    </>
  );
}
