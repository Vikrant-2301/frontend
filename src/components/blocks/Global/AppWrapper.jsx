// src/components/blocks/Global/AppWrapper.jsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import ScrollIndicator from "./ScrollIndicator";
import RegistrationPopup from "../Home/RegistrationPopup";
import NewYearPopup from "../Home/NewYearPopup";
import GlobalTour from "./GlobalTour";
import { useAuth } from "@/hooks/useAuth";
import { fetchSystemSettings } from "@/hooks/api";
import { ShieldAlert, ArrowRight, X, Wrench } from "lucide-react";

const MODULE_GATES = [
  { prefix: "/wallpapers", key: "wallpapersEnabled", label: "Wallpapers Vault" },
  { prefix: "/dashboard/portfolio", key: "portfolioBuilderEnabled", label: "Portfolio Builder" },
  { prefix: "/ai", key: "aiAssistantEnabled", label: "DiscoverArch AI Assistant" },
  { prefix: "/competitions/get-certificate", key: "certificatesEnabled", label: "Certificate Portal" },
  { prefix: "/games", key: "gamesEnabled", label: "Games" },
  { prefix: "/dashboard/add-blog", key: "blogSubmissionsOpen", label: "Blog Submissions" },
];

export default function AppWrapper({ children }) {
  const [showPopup, setShowPopup] = useState(false);
  const [settings, setSettings] = useState(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const pathname = usePathname() || "/";
  const { user } = useAuth();

  useEffect(() => {
    try {
      const shown = sessionStorage.getItem("da_new_year_2027_popup_v1");
      if (!shown) {
        setShowPopup(true);
        sessionStorage.setItem("da_new_year_2027_popup_v1", "true");
      }
    } catch { }

    const handleOpenNewYear = () => setShowPopup(true);
    window.addEventListener("da:open-new-year-popup", handleOpenNewYear);
    return () => window.removeEventListener("da:open-new-year-popup", handleOpenNewYear);
  }, []);

  useEffect(() => {
    let active = true;
    fetchSystemSettings()
      .then((data) => {
        if (active && data) setSettings(data);
      })
      .catch(() => { });

    const handleUpdate = (e) => {
      if (e?.detail) {
        setSettings(e.detail);
        setBannerDismissed(false);
      }
    };
    window.addEventListener("da:settings-updated", handleUpdate);
    return () => {
      active = false;
      window.removeEventListener("da:settings-updated", handleUpdate);
    };
  }, []);

  const isAuthPage = pathname.startsWith("/auth");
  const isAdminPage = pathname.startsWith("/admin");
  const isUserDashboardPage = pathname.startsWith("/dashboard");
  const isDashboardPage = isUserDashboardPage || isAdminPage;
  const isPublicPortfolioPage = pathname.startsWith("/u/");
  const isNostalgicPage = pathname.startsWith("/nostalgic");
  const isAdminUser = user?.role === "admin";

  const showNavbar = !isAuthPage && !isPublicPortfolioPage && !isAdminPage;
  const showFooterAndPopup = !isAuthPage && !isDashboardPage && !isPublicPortfolioPage && !isNostalgicPage;

  // Maintenance mode gate (bypassed for /admin, /auth, and admin users)
  const isMaintenanceBlocked =
    Boolean(settings?.maintenanceMode) && !isAdminPage && !isAuthPage && !isAdminUser;

  // Module route gate (bypassed for admin users)
  const blockedModule =
    !isAdminUser && settings
      ? MODULE_GATES.find(
        (g) => pathname.startsWith(g.prefix) && settings[g.key] === false
      )
      : null;

  const banner = settings?.announcementBanner;
  const showBanner =
    !bannerDismissed &&
    Boolean(banner?.enabled) &&
    Boolean(banner?.text?.trim()) &&
    !isAdminPage &&
    !isAuthPage;

  const bannerDot = {
    info: "bg-[#3B82F6]",
    success: "bg-[#10B981]",
    warning: "bg-[#F59E0B]",
  };

  return (
    <>
      {showBanner && (
        <div className="fixed top-[84px] left-1/2 -translate-x-1/2 z-[45] max-w-[calc(100vw-2rem)] pointer-events-auto">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#121417]/88 backdrop-blur-md border border-white/15 text-white text-xs font-medium shadow-lg">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${bannerDot[banner.type] || bannerDot.info}`} />
            <span className="truncate max-w-[70vw] sm:max-w-md">{banner.text}</span>
            {banner.link && (
              <Link
                href={banner.link}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white transition-colors flex-shrink-0"
              >
                Open <ArrowRight className="w-3 h-3" />
              </Link>
            )}
            <button
              onClick={() => setBannerDismissed(true)}
              className="p-0.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
              aria-label="Dismiss announcement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {showNavbar && (
        <div className="print:hidden">
          <Navbar isNostalgicPage={isNostalgicPage} />
        </div>
      )}

      {isMaintenanceBlocked ? (
        <main className="min-h-[calc(100vh-80px)] pt-[80px] bg-[#F7F7F5] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E5E5E0] rounded-lg p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-lg bg-amber-50 text-[#D97706] border border-amber-200 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-semibold text-[#111315]">
              Platform under maintenance
            </h1>
            <p className="text-sm text-[#5C626B] leading-relaxed">
              DiscoverArch is currently undergoing scheduled maintenance. Please check back shortly.
            </p>
            <Link
              href="/auth/login"
              className="inline-block text-xs font-medium text-[#1D4ED8] hover:underline"
            >
              Admin sign in
            </Link>
          </div>
        </main>
      ) : blockedModule ? (
        <main className={`${isUserDashboardPage ? "pt-[80px]" : ""} min-h-screen bg-[#F7F7F5] flex items-center justify-center p-6`}>
          <div className="max-w-md w-full bg-white border border-[#E5E5E0] rounded-lg p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-lg bg-[#F7F7F5] text-[#5C626B] border border-[#E5E5E0] flex items-center justify-center mx-auto">
              <Wrench className="w-6 h-6" />
            </div>
            <h1 className="text-lg font-semibold text-[#111315]">
              {blockedModule.label} is currently paused
            </h1>
            <p className="text-sm text-[#5C626B]">
              This module has been temporarily disabled by the administrator.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111315] text-white text-xs font-medium rounded-lg hover:bg-black"
            >
              Back to home
            </Link>
          </div>
        </main>
      ) : (
        <main className={isUserDashboardPage ? "pt-[80px]" : ""}>{children}</main>
      )}

      {showFooterAndPopup && (
        <div className="print:hidden">
          <Footer newsletterEnabled={settings?.newsletterEnabled !== false} />
        </div>
      )}

      {showFooterAndPopup && <ScrollToTop />}
      {showFooterAndPopup && <ScrollIndicator />}

      <AnimatePresence>
        {showPopup && showFooterAndPopup && !isMaintenanceBlocked && (
          <NewYearPopup onClose={() => setShowPopup(false)} />
        )}
      </AnimatePresence>

      {/* Temporarily hidden popup
      {showPopup && showFooterAndPopup && !isMaintenanceBlocked && (
        <RegistrationPopup onClose={() => setShowPopup(false)} />
      )}
      */}

      <GlobalTour user={user} />
    </>
  );
}
