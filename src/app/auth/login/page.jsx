// src/app/auth/login/page.jsx

import { Suspense } from "react";
import AuthForm from "@/components/auth/authForm";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950/70" />}>
      <AuthForm isRegistering={false} />
    </Suspense>
  );
}
