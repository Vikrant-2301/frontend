// src/components/portfolio/themes/minimal/Layout.jsx
"use client";
import React from "react";
import dynamic from "next/dynamic";

const NavbarSection = dynamic(() => import("./NavbarSection"), { ssr: false });
const FooterSection = dynamic(() => import("./FooterSection"));

export default function MinimalLayout({ children, portfolio, userProfile }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-white/20">
      <NavbarSection portfolio={portfolio} userProfile={userProfile} />
      <main>{children}</main>
      <FooterSection portfolio={portfolio} userProfile={userProfile} />
    </div>
  );
}
