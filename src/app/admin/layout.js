"use client";

import "@/app/globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "react-hot-toast";

// This layout wraps all pages inside the /admin directory
export default function AdminLayout({ children }) {
  // Do NOT include <html> or <body> tags here.
  // This layout is nested inside the root layout.
  return (
    <AuthProvider>
      <Toaster position="top-center" />
      {children}
    </AuthProvider>
  );
}