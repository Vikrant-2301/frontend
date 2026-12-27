"use client";

import React, { useState, useEffect, useRef } from "react";

/**
 * Reusable lazy-loaded image with animated skeleton shimmer until loaded.
 */
export function LazyImage({
  src,
  alt = "",
  className = "",
  skeletonClassName = "bg-slate-200/80",
  style,
  wrapperClassName = "relative w-full h-full overflow-hidden",
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={wrapperClassName}>
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${skeletonClassName}`}
        />
      )}
      {!errored && src && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          style={style}
          className={`${className} transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          {...rest}
        />
      )}
    </div>
  );
}

export default LazyImage;
