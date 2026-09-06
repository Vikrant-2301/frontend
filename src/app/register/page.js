"use client";

import React, { Suspense } from "react";
import RegistrationForm from "@/components/register";

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading registration...</div>}>
      <RegistrationForm />
    </Suspense>
  );
}

