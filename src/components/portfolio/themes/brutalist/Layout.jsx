// themes/brutalist/Layout.jsx
"use client";
import React from "react";
import { Analytics } from "@vercel/analytics/react";

export default function BrutalistLayout({ children, portfolio, userProfile }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Dancing+Script:wght@700&display=swap');

        .brut-root {
          font-family: 'Space Grotesk', sans-serif;
          background: #FFFFFF;
          color: #0D0D0D;
          min-height: 100vh;
        }
        .brut-mono {
          font-family: 'Space Mono', monospace;
        }
        .brut-grid-bg {
          background-image:
            linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .brut-ruler {
          background: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 99px,
            rgba(0,0,0,0.12) 99px,
            rgba(0,0,0,0.12) 100px
          );
        }
        .brut-border { border: 2.5px solid #0D0D0D; }
        .brut-border-cyan { border: 2.5px solid #00D4FF; }
        .brut-tag-cyan { background:#00D4FF; color:#0D0D0D; }
        .brut-tag-yellow { background:#FFD60A; color:#0D0D0D; }
        .brut-tag-magenta { background:#FF2D6B; color:#FFF; }
        .brut-tag-black { background:#0D0D0D; color:#FFF; }
        .brut-tag-white { background:#FFF; color:#0D0D0D; border: 2px solid #0D0D0D; }

        .brut-project-cyan { background:#00D4FF; }
        .brut-project-dark { background:#0D0D0D; color:#FFF; }

        .brut-sticky {
          background: #FFD60A;
          transform: rotate(-1.5deg);
          box-shadow: 3px 3px 0 rgba(0,0,0,0.25);
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 700;
          display: inline-block;
          white-space: nowrap;
        }
        .brut-sticky-cyan {
          background: #C8F7FF;
          transform: rotate(1.2deg);
        }
      `}</style>
      <div className="brut-root">
        {children}
      </div>
    </>
  );
}
