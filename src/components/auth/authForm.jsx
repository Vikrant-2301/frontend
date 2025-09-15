// src/components/auth/authForm.jsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useAuth } from "@/hooks/useAuth"; // Import the useAuth hook
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import { Loader2, X } from "lucide-react";
import { toast } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { Label } from "../ui/label";

export default function AuthForm({ isRegistering }) {
  const router = useRouter();
  const { login, signup, resetPassword, error: authError } = useAuth();
  const modalRef = useRef();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    rememberMe: false,
  });
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (authError) {
      setFormError(authError);
      toast.error(authError);
    }
  }, [authError]);

  useEffect(() => {
    // Check both localStorage and sessionStorage for existing login
    const role = localStorage.getItem("role") || sessionStorage.getItem("role");
    const token = localStorage.getItem("jwtToken") || sessionStorage.getItem("jwtToken");
    
    if (role && token) {
      const targetDashboard =
        role === "admin" ? "/admin/dashboard" : "/dashboard";
      router.push(targetDashboard);
    }
  }, [router]);

  const handleChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const validateForm = () => {
    setFormError("");

    // Validate email format
    if (!form.email) {
      setFormError("Email is required");
      toast.error("Email is required");
      return false;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setFormError("Please enter a valid email address");
      toast.error("Please enter a valid email address");
      return false;
    }

    // Validate password
    if (!form.password) {
      setFormError("Password is required");
      toast.error("Password is required");
      return false;
    }

    if (isRegistering) {
      if (!form.fullName) {
        setFormError("Full name is required");
        toast.error("Full name is required");
        return false;
      }

      if (form.password.length < 6) {
        setFormError("Password must be at least 6 characters");
        toast.error("Password must be at least 6 characters");
        return false;
      }

      if (form.password !== form.confirmPassword) {
        setFormError("Passwords do not match");
        toast.error("Passwords do not match");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (isRegistering) {
        const nameParts = form.fullName.trim().split(" ");
        const firstName = nameParts[0] || "";
        const lastName = nameParts.slice(1).join(" ") || "";

        await signup({
          firstName,
          lastName,
          email: form.email,
          password: form.password,
        });

        toast.success("Account created! Redirecting to dashboard...");

        const loggedInUser = await login(
          form.email,
          form.password,
          form.rememberMe
        );
        const targetDashboard =
          loggedInUser.role === "admin" ? "/admin/dashboard" : "/dashboard";
        setTimeout(() => router.push(targetDashboard), 700);
      } else {
        const loggedInUser = await login(
          form.email,
          form.password,
          form.rememberMe
        );
        toast.success("Login successful! Redirecting...");

        const targetDashboard =
          loggedInUser.role === "admin" ? "/admin/dashboard" : "/dashboard";
        setTimeout(() => router.push(targetDashboard), 700);
      }
    } catch (err) {
      console.error("Auth error:", err);
      // Check for specific error types
      if (err.message?.includes("HTML instead of JSON")) {
        toast.error("Server communication error. Please try again later.");
      } else if (err.code === "ECONNABORTED" || err.message?.includes("timeout")) {
        toast.error("Request timed out. Please check your internet connection.");
      } else if (err.response?.status === 401) {
        toast.error("Invalid email or password. Please try again.");
      } else {
        toast.error(err.message || "Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Auth Form Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <motion.div
          ref={modalRef}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row"
        >
          <button
            onClick={() => router.back()}
            className="absolute top-3 right-3 z-10 p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="hidden md:flex flex-col items-center justify-center w-1/2 bg-gradient-to-br from-indigo-500 to-purple-600 p-10 text-white">
            <h2 className="text-3xl font-bold mb-4">
              {isRegistering ? "Create an Account!" : "Welcome Back!"}
            </h2>
            <p className="text-lg">
              {isRegistering
                ? "Join us and explore new opportunities."
                : "Log in to access your dashboard."}
            </p>
          </div>

          <div className="w-full md:w-1/2 p-8 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.form
                key={isRegistering ? "register" : "login"}
                initial={{ x: isRegistering ? 50 : -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: isRegistering ? -50 : 50, opacity: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {formError && (
                  <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
                    {formError}
                  </div>
                )}
                <h1 className="text-2xl font-bold mb-4">
                  {isRegistering ? "Create an Account" : "Login"}
                </h1>

                {isRegistering && (
                  <>
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <Input
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        required
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">
                        Confirm Password
                      </label>
                      <Input
                        name="confirmPassword"
                        type="password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                        placeholder="••••••••"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Password</label>
                  <Input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex items-center justify-between mb-4">
                  {!isRegistering && (
                    <>
                      <div className="flex items-center">
                        <input
                          id="rememberMe"
                          name="rememberMe"
                          type="checkbox"
                          checked={form.rememberMe}
                          onChange={handleChange}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label
                          htmlFor="rememberMe"
                          className="ml-2 block text-sm text-gray-900"
                        >
                          Remember me
                        </label>
                      </div>
                      <button
                        type="button"
                        onClick={() => setForgotPasswordOpen(true)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-500"
                      >
                        Forgot password?
                      </button>
                    </>
                  )}
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin w-4 h-4 mr-2" />{" "}
                      Processing...
                    </>
                  ) : isRegistering ? (
                    "Create Account"
                  ) : (
                    "Login"
                  )}
                </Button>

                <div className="text-sm text-center mt-4">
                  {isRegistering ? (
                    <p>
                      Already have an account?{" "}
                      <Link
                        href="/auth/login"
                        className="text-indigo-600 hover:underline"
                      >
                        Login here
                      </Link>
                    </p>
                  ) : (
                    <p>
                      Don't have an account?{" "}
                      <Link
                        href="/auth/signup"
                        className="text-indigo-600 hover:underline"
                      >
                        Create one here
                      </Link>
                    </p>
                  )}
                </div>
              </motion.form>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Forgot Password Dialog */}
      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resetEmail" className="text-right">
                Email
              </Label>
              <Input
                id="resetEmail"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="col-span-3"
                placeholder="Enter your email address"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              onClick={async () => {
                // Validate email format
                if (!resetEmail) {
                  toast.error("Please enter your email address");
                  return;
                }
                
                // Basic email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(resetEmail)) {
                  toast.error("Please enter a valid email address");
                  return;
                }
                
                setResetLoading(true);
                try {
                  await resetPassword(resetEmail);
                  toast.success("Reset link sent successfully");
                  setForgotPasswordOpen(false);
                  setResetEmail("");
                } catch (error) {
                  console.error("Password reset failed:", error);
                  
                  // Handle specific error cases
                  if (error.message?.includes("HTML instead of JSON")) {
                    toast.error("Server communication error. Please try again later.");
                  } else if (error.code === "ECONNABORTED" || error.message?.includes("timeout")) {
                    toast.error("Request timed out. Please check your internet connection.");
                  } else if (error.response?.status === 404) {
                    toast.error("Email not found. Please check your email address.");
                  } else {
                    toast.error(error.message || "Failed to send reset link");
                  }
                } finally {
                  setResetLoading(false);
                }
              }}
              disabled={resetLoading}
            >
              {resetLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
