"use client";

import { useEffect, useState, Suspense, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Loader from "./loader";

const SearchParamsLoader = ({ onParamsChange }) => {
  const searchParams = useSearchParams();
  const searchString = searchParams ? searchParams.toString() : "";
  useEffect(() => {
    onParamsChange();
  }, [searchString, onParamsChange]);
  return null;
};

const LoaderLayout = ({ children }) => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  // Callback to handle loading state reset
  // Using useCallback to ensure stable reference for the child component
  const handleLoadingReset = useCallback(() => {
      const timer = setTimeout(() => setIsLoading(false), 500);
      return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Hide loader shortly after mount (first load) or navigation complete (pathname change)
    const cleanup = handleLoadingReset();
    return cleanup;
  }, [pathname, handleLoadingReset]);

  useEffect(() => {
    // Global click listener to detect navigation links
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        const target = anchor.getAttribute('target');

        // Check if it's a local link and not opening in a new tab
        if (
          href &&
          href.startsWith('/') &&
          (!target || target === '_self') &&
          href !== pathname && 
          !e.ctrlKey && 
          !e.metaKey
        ) {
          setIsLoading(true);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [pathname]);

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsLoader onParamsChange={handleLoadingReset} />
      </Suspense>
      {isLoading && <Loader />}
      <div>
        {children}
      </div>
    </>
  );
};

export default LoaderLayout;
