// src/app/admin/layout.js
"use client";

import "@/app/globals.css";
import { AuthProvider } from "@/hooks/useAuth";

// This layout wraps all pages inside the /admin directory
// No top padding needed — Navbar is hidden on admin routes via AppWrapper
export default function AdminLayout({ children }) {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        {children}
      </div>
    </AuthProvider>
  );
}
