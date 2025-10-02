// src/app/admin/layout.js
"use client";

import "@/app/globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "react-hot-toast";

const NAVBAR_HEIGHT = "80px";

// This layout wraps all pages inside the /admin directory
export default function AdminLayout({ children }) {
  return (
    <AuthProvider>
      <Toaster position="top-center" />
      <div
        className="pt-[--navbar-height]"
        style={{ "--navbar-height": NAVBAR_HEIGHT }}
      >
        
          {children}
        
      </div>
    </AuthProvider>
  );
}
