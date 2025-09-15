// src/app/auth/page.jsx
import { redirect } from "next/navigation";

export default function AuthPage() {
  // This will permanently redirect any traffic from /auth to /auth/login
  redirect("/auth/login");
}
