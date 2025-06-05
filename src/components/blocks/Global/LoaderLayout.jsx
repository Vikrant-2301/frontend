"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Loader from "./Loader";

const LoaderLayout = ({ children }) => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true); // Start with loader visible

  useEffect(() => {
    // Hide loader shortly after mount (first load)
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Show loader on route change
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {isLoading && <Loader />}
      <div
        className={`transition-opacity duration-300 ease-in-out ${
          isLoading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </>
  );
};

export default LoaderLayout;
