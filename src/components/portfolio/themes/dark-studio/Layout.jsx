// themes/dark-studio/Layout.jsx
"use client";
import React from "react";

export default function DarkStudioLayout({ children }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        .ds-root {
          font-family: 'DM Sans', sans-serif;
          background: #080808;
          color: #E8E4DC;
          min-height: 100vh;
        }
        .ds-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .ds-accent { color: #C9A84C; }
        .ds-accent-bg { background: #C9A84C; }
        .ds-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
        }
        .ds-border { border: 1px solid rgba(255,255,255,0.1); }
        .ds-glow {
          box-shadow: 0 0 40px rgba(201, 168, 76, 0.15);
        }
        .ds-tag {
          border: 1px solid rgba(201,168,76,0.4);
          color: #C9A84C;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 5px 14px;
          display: inline-block;
        }
        .ds-divider {
          width: 40px; height: 1px; background: #C9A84C; display: block;
        }
      `}</style>
      <div className="ds-root">
        {children}
      </div>
    </>
  );
}
