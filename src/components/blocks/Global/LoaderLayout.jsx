// src/components/blocks/Global/LoaderLayout.jsx
"use client";

import React, { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Loader from "./loader";

/**
 * RouteChangeTracker monitors pathname and searchParams changes within a Suspense boundary.
 * When a navigation completes, it triggers onRouteComplete.
 */
function RouteChangeTracker({ onRouteComplete }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams ? searchParams.toString() : "";
  const currentRoute = `${pathname}${searchString ? `?${searchString}` : ""}`;

  const initialRouteRef = useRef(currentRoute);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      initialRouteRef.current = currentRoute;
      return;
    }

    if (currentRoute !== initialRouteRef.current) {
      initialRouteRef.current = currentRoute;
      onRouteComplete();
    }
  }, [currentRoute, onRouteComplete]);

  return null;
}

const LoaderLayout = ({ children }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const trickleTimerRef = useRef(null);
  const finishTimeoutRef = useRef(null);
  const safetyTimeoutRef = useRef(null);
  const isNavigatingRef = useRef(false);

  // Clear all running timers
  const clearAllTimers = useCallback(() => {
    if (trickleTimerRef.current) {
      clearInterval(trickleTimerRef.current);
      trickleTimerRef.current = null;
    }
    if (finishTimeoutRef.current) {
      clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
    if (safetyTimeoutRef.current) {
      clearTimeout(safetyTimeoutRef.current);
      safetyTimeoutRef.current = null;
    }
  }, []);

  // Start progress bar animation
  const startLoader = useCallback(() => {
    clearAllTimers();
    isNavigatingRef.current = true;

    // Immediately show and set starting progress
    setIsVisible(true);
    setProgress(28);

    // Realistic trickle increment
    trickleTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 88) return prev;
        // Exponential decay trickle
        const step = (90 - prev) * 0.15;
        return Math.min(prev + Math.max(step, 0.8), 88);
      });
    }, 180);

    // Safety timeout: auto-complete after 7s to prevent indefinite hanging
    safetyTimeoutRef.current = setTimeout(() => {
      if (isNavigatingRef.current) {
        completeLoader();
      }
    }, 7000);
  }, [clearAllTimers]);

  // Complete progress bar and fade out
  const completeLoader = useCallback(() => {
    if (trickleTimerRef.current) {
      clearInterval(trickleTimerRef.current);
      trickleTimerRef.current = null;
    }
    if (safetyTimeoutRef.current) {
      clearTimeout(safetyTimeoutRef.current);
      safetyTimeoutRef.current = null;
    }

    isNavigatingRef.current = false;
    setIsVisible(true);
    setProgress(100);

    // After reaching 100%, fade out smoothly
    finishTimeoutRef.current = setTimeout(() => {
      setIsVisible(false);
      finishTimeoutRef.current = setTimeout(() => {
        setProgress(0);
      }, 250);
    }, 200);
  }, []);

  useEffect(() => {
    // Intercept clicks on local <a> navigation links
    const handleAnchorClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const target = anchor.getAttribute("target");
      if (target && target !== "_self") return;

      if (anchor.hasAttribute("download")) return;
      if (
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      )
        return;

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        const currentUrl = new URL(window.location.href);

        // Cross-origin link
        if (targetUrl.origin !== currentUrl.origin) return;

        // Same URL or hash-only in-page link
        const isSamePathname = targetUrl.pathname === currentUrl.pathname;
        const isSameSearch = targetUrl.search === currentUrl.search;
        if (isSamePathname && isSameSearch) return;
        if (targetUrl.hash && isSamePathname) return;

        startLoader();
      } catch (err) {
        // Ignore URL parsing errors
      }
    };

    // Monkey-patch history.pushState & history.replaceState for programmatic navigation
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;

    window.history.pushState = function (...args) {
      const nextUrl = args[2];
      if (nextUrl) {
        try {
          const target = new URL(nextUrl, window.location.href);
          if (
            target.origin === window.location.origin &&
            (target.pathname !== window.location.pathname ||
              target.search !== window.location.search)
          ) {
            startLoader();
          }
        } catch (e) {}
      }
      return originalPushState.apply(this, args);
    };

    window.history.replaceState = function (...args) {
      const nextUrl = args[2];
      if (nextUrl) {
        try {
          const target = new URL(nextUrl, window.location.href);
          if (
            target.origin === window.location.origin &&
            (target.pathname !== window.location.pathname ||
              target.search !== window.location.search)
          ) {
            startLoader();
          }
        } catch (e) {}
      }
      return originalReplaceState.apply(this, args);
    };

    // Listen for browser back / forward buttons
    const handlePopState = () => {
      startLoader();
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
      window.removeEventListener("popstate", handlePopState);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      clearAllTimers();
    };
  }, [startLoader, completeLoader, clearAllTimers]);

  return (
    <>
      <Suspense fallback={null}>
        <RouteChangeTracker onRouteComplete={completeLoader} />
      </Suspense>
      <Loader progress={progress} isVisible={isVisible} />
      <div>{children}</div>
    </>
  );
};

export default LoaderLayout;
