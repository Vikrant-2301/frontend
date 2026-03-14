"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, MonitorSmartphone, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const ToolWrapper = ({ children, title, requireDesktop = false }) => {
  const [isMobile, setIsMobile] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [hasAccess, setHasAccess] = useState(null);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Build the redirect URL dynamically based on the current tool route
        router.push(`/auth?redirect=${pathname || "/tools"}`);
        setHasAccess(false);
      } else {
        setHasAccess(true);
      }
    }
  }, [user, loading, router, pathname]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // Block on anything smaller than large tablet/desktop
    };
    if (requireDesktop) {
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }
  }, [requireDesktop]);

  if (loading || hasAccess === null) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-8 text-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-4" />
        <p className="text-slate-500 animate-pulse">Verifying access...</p>
      </div>
    );
  }

  if (!hasAccess) {
    return null; // The useEffect will handle the redirect
  }

  if (requireDesktop && isMobile) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-8 text-center">
        <MonitorSmartphone className="w-16 h-16 text-indigo-600 mb-6" />
        <h2 className="text-2xl font-bold mb-2">Desktop Required</h2>
        <p className="text-slate-600 mb-6 max-w-md">
          This professional design tool requires a larger screen and mouse/trackpad interaction for the best experience. Please open this page on your computer.
        </p>
        <Link href="/">
          <Button variant="outline">Return Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      {/* HEADER */}
      <header className="h-14 border-b border-slate-200 flex items-center justify-between px-6 bg-white shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/tools" className="text-slate-500 hover:text-indigo-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-3">
             <h1 className="font-bold text-lg">{title}</h1>
             <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-amber-200">
                Beta
             </span>
          </div>
        </div>
        <div className="text-xs text-slate-400 font-mono">
            DiscoverArch Tools v2.0
        </div>
      </header>

      {/* CONTENT AREA - NO SCROLL ON BODY, SCROLL INSIDE IF NEEDED */}
      <main className="flex-1 overflow-hidden relative bg-slate-50">
        {children}
      </main>

      {/* DISCLAIMER TOAST / BANNER */}
      <div className="absolute bottom-4 right-4 z-50 pointer-events-none">
         <div className="bg-black/80 text-white text-[10px] px-3 py-1.5 rounded-full backdrop-blur-sm pointer-events-auto shadow-lg border border-white/10">
            ⚠️ Development Version - Data may not persist
         </div>
      </div>
    </div>
  );
};

export default ToolWrapper;
