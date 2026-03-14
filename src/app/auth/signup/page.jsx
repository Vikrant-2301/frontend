// src/app/auth/signup/page.jsx

import { Suspense } from "react";
import AuthForm from "@/components/auth/authForm";

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950/70" />}>
      <AuthForm isRegistering={true} />
    </Suspense>
  );
}
