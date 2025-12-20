"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import { Loader2, X, ShieldCheck } from "lucide-react";
import { toast } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { Label } from "../ui/label";

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

const AuthGraphic = ({ isRegistering, step }) => {
  const content = {
    login: {
      title: "Welcome Back!",
      desc: "Access your dashboard to manage competitions, view submissions, and connect with peers.",
    },
    signup: {
      title: "Create an Account!",
      desc: "Join our community of architects and designers to unlock a world of creativity and collaboration.",
    },
    otp: {
      title: "Almost There!",
      desc: "Just one more step to secure your account and join the community.",
    },
  };

  let currentContent = content.login;
  if (isRegistering) {
    if (step === 1) currentContent = content.signup;
    if (step === 2) currentContent = content.otp;
  }

  return (
    <div className="relative hidden md:flex flex-col items-center justify-center w-1/2 bg-gradient-to-br from-gray-800 to-gray-900 p-10 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,white_5%,transparent_70%)]"></div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentContent.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 text-center"
        >
          <ShieldCheck className="mx-auto w-16 h-16 mb-6 text-blue-400" />
          <h2 className="text-3xl font-bold mb-4">{currentContent.title}</h2>
          <p className="text-lg text-gray-300">{currentContent.desc}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default function AuthForm({ isRegistering }) {
  const router = useRouter();
  const { login, forgotPassword } = useAuth();
  const [step, setStep] = useState(isRegistering ? 1 : 0);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    rememberMe: false,
  });
  const [loading, setLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = (currentStep) => {
    if (currentStep === 1) {
      if (!form.fullName.trim() || !form.email.trim() || !form.password) {
        return "All fields are required.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        return "Please enter a valid email address.";
      }
      if (form.password.length < 6) {
        return "Password must be at least 6 characters long.";
      }
      if (form.password !== form.confirmPassword) {
        return "Passwords do not match.";
      }
    }
    if (currentStep === 0) {
      if (!form.email.trim() || !form.password) {
        return "Email and password are required.";
      }
    }
    if (currentStep === 2) {
      if (!form.otp.trim() || form.otp.length !== 6) {
        return "Please enter a valid 6-digit OTP.";
      }
    }
    return "";
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm(1);
    if (error) return toast.error(error);

    setLoading(true);
    try {
      await axios.post(
        `${API_URL}/auth/send-otp`,
        {
          fullName: form.fullName,
          email: form.email,
          password: form.password,
        },
        { timeout: 15000 }
      );
      toast.success("OTP sent to your email!");
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm(0);
    if (error) return toast.error(error);

    setLoading(true);
    try {
      await login(form.email, form.password, form.rememberMe);
    } catch (err) {
      toast.error(
        err.message || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm(2);
    if (error) return toast.error(error);

    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/auth/verify-and-create`, {
        email: form.email,
        otp: form.otp,
      });

      const storage = form.rememberMe ? localStorage : sessionStorage;
      storage.setItem("jwtToken", data.jwtToken);
      storage.setItem("email", data.email);
      storage.setItem("role", data.role);
      storage.setItem("userId", data.userId || "");
      storage.setItem("isVerified", "true");

      toast.success("Account created successfully! Redirecting...");
      const returnTo =
        sessionStorage.getItem("returnTo") || localStorage.getItem("returnTo");
      if (returnTo) {
        sessionStorage.removeItem("returnTo");
        localStorage.removeItem("returnTo");
        router.replace(returnTo);
      } else {
        router.replace("/dashboard?new=true");
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!resetEmail) return toast.error("Please enter your email.");
    setResetLoading(true);
    try {
      await forgotPassword(resetEmail);
      setForgotPasswordOpen(false);
    } catch (error) {
      // Error toast is handled by the useAuth hook
    } finally {
      setResetLoading(false);
    }
  };

  const renderForm = () => {
    if (step === 2) {
      return (
        <motion.form
          key="otp"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          onSubmit={handleOtpSubmit}
          className="space-y-5"
        >
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-800">
              Verify Your Email
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              Enter the 6-digit code sent to {form.email}.
            </p>
          </div>
          <div>
            <Label htmlFor="otp">Verification Code</Label>
            <Input
              id="otp"
              name="otp"
              value={form.otp}
              onChange={handleChange}
              required
              placeholder="123456"
              className="mt-1"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full text-base py-3"
          >
            {loading ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : (
              "Verify Account"
            )}
          </Button>
        </motion.form>
      );
    }
    return (
      <motion.form
        key={isRegistering ? "register" : "login"}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        onSubmit={isRegistering ? handleSignupSubmit : handleLoginSubmit}
        className="space-y-5"
      >
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-800">
            {isRegistering ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            {isRegistering
              ? "Let's get you started."
              : "Please enter your details."}
          </p>
        </div>
        {isRegistering && (
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              placeholder="Jane Doe"
              className="mt-1"
            />
          </div>
        )}
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            placeholder="••••••••"
            className="mt-1"
          />
        </div>
        {isRegistering && (
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="mt-1"
            />
          </div>
        )}
        {!isRegistering && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={form.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <Label htmlFor="rememberMe" className="font-normal text-gray-600">
                Remember me
              </Label>
            </div>
            <button
              type="button"
              onClick={() => setForgotPasswordOpen(true)}
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Forgot password?
            </button>
          </div>
        )}
        <Button
          type="submit"
          disabled={loading}
          className="w-full text-base py-3"
        >
          {loading ? (
            <Loader2 className="animate-spin w-5 h-5" />
          ) : isRegistering ? (
            "Create Account"
          ) : (
            "Login"
          )}
        </Button>
        <div className="text-sm text-center text-gray-500">
          {isRegistering ? (
            <>
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-medium text-blue-600 hover:underline"
              >
                Log in
              </Link>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <Link
                href="/auth/signup"
                className="font-medium text-blue-600 hover:underline"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </motion.form>
    );
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="relative w-full max-w-4xl flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <button
            onClick={() => router.back()}
            className="absolute top-4 right-4 z-20 p-1.5 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <AuthGraphic isRegistering={isRegistering} step={step} />
          <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
            <AnimatePresence mode="wait">{renderForm()}</AnimatePresence>
          </div>
        </motion.div>
      </div>
      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Label htmlFor="reset-email">Enter your account email</Label>
            <Input
              id="reset-email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <DialogFooter>
            <Button onClick={handlePasswordReset} disabled={resetLoading}>
              {resetLoading ? (
                <Loader2 className="animate-spin" />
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
