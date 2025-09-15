// src/app/admin/login/page.js
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Loader from '@/components/blocks/Global/loader';

export default function AdminLoginPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the unified login page
    router.replace('/auth/login');
  }, [router]);

  // Display a loader while redirecting
  return <Loader />;
}