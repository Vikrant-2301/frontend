"use client";

import React, { Suspense } from "react";

const LoaderLayout = ({ children }) => {
  return (
    <>
      <Suspense fallback={null}>
        {/* Next.js internal suspense boundary */}
      </Suspense>
      <div>{children}</div>
    </>
  );
};

export default LoaderLayout;
