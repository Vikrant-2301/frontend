"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import { Loader2, X } from "lucide-react";

export default function AuthForm({ isRegistering }) {
  const router = useRouter();
  const modalRef = useRef();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    const jwtToken = localStorage.getItem("jwtToken");
    if (jwtToken) {
      const redirectTo = localStorage.getItem("redirectAfterLogin");
      if (redirectTo) {
        localStorage.removeItem("redirectAfterLogin");
        router.push(redirectTo);
      } else {
        router.push("/dashboard");
      }
    }
  }, [router]);

  // Close modal on outside click
  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      router.back(); // Close modal
    }
  };

  // Close modal on ESC
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      router.back();
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const baseURL = "https://backend-09d7.onrender.com/api/v1/auth";
      if (isRegistering) {
        const [firstName, ...rest] = form.fullName.trim().split(" ");
        const lastName = rest.join(" ") || "";

        const { data } = await axios.post(`${baseURL}/signup`, {
          firstName,
          lastName,
          email: form.email,
          password: form.password,
        });

        setSuccess("Account created! Redirecting to login...");
        setTimeout(() => router.push("/auth/login"), 1000);
      } else {
        const { data } = await axios.post(`${baseURL}/login`, {
          email: form.email,
          password: form.password,
        });

        localStorage.setItem("jwtToken", data.jwtToken);
        localStorage.setItem("email", data.email);
        localStorage.setItem("role", data.role);
        localStorage.setItem("userId", data.userId);

        setSuccess("Login successful! Redirecting...");

        setTimeout(() => {
          const redirectTo = localStorage.getItem("redirectAfterLogin");
          if (redirectTo) {
            localStorage.removeItem("redirectAfterLogin");
            router.push(redirectTo);
          } else {
            router.push("/dashboard");
          }
        }, 700); // Reduced delay for faster redirect
      }
    } catch (err) {
      console.error("Auth error:", err.response?.data || err.message);
      setError(err.response?.data?.error || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.95, opacity: 0, x: isRegistering ? -50 : 50 }}
        animate={{ scale: 1, opacity: 1, x: 0 }}
        exit={{ scale: 0.95, opacity: 0, x: isRegistering ? 50 : -50 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row"
      >
        {/* Close Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-3 right-3 z-10 p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side */}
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

        {/* Right Side (Form) */}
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
              <h1 className="text-2xl font-bold mb-4">
                {isRegistering ? "Create an Account" : "Login"}
              </h1>

              {isRegistering && (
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

              {error && (
                <div className="text-red-500 text-sm mt-2">{error}</div>
              )}
              {success && (
                <div className="text-green-500 text-sm mt-2">{success}</div>
              )}

              <Button type="submit" disabled={loading} fullWidth>
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-4 h-4 mr-2" />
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
  );
}
