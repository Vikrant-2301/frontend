"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Loader from "./loader";

const LoaderLayout = ({ children }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader shortly after mount (first load) or navigation complete
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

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
      {isLoading && <Loader />}
      <div>
        {children}
      </div>
    </>
  );
};

export default LoaderLayout;
