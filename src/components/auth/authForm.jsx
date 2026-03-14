"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  Loader2,
  X,
  ShieldCheck,
  UserPlus,
  LogIn,
  KeyRound,
  ArrowRight,
  Mail,
  Eye,
  EyeOff,
} from "lucide-react";
import { toast } from "sonner";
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

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
};

const formVariants = {
  hidden: { opacity: 0, x: 20, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    filter: "blur(5px)",
    transition: { duration: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// --- Left Side Graphic Component ---
const AuthGraphic = ({ isRegistering, step }) => {
  const content = {
    login: {
      icon: <LogIn className="w-8 h-8 text-indigo-400" />,
      title: "Welcome Back",
      desc: "Access your dashboard to manage competitions and view submissions.",
    },
    signup: {
      icon: <UserPlus className="w-8 h-8 text-emerald-400" />,
      title: "Join the Future",
      desc: "Create an account to unlock a world of architectural creativity.",
    },
    otp: {
      icon: <ShieldCheck className="w-8 h-8 text-amber-400" />,
      title: "Secure Access",
      desc: "We take security seriously. Please verify your identity.",
    },
  };

  let current = content.login;
  if (isRegistering) {
    if (step === 1) current = content.signup;
    if (step === 2) current = content.otp;
  }

  return (
    <div className="relative hidden md:flex flex-col justify-between w-5/12 bg-slate-950 p-10 text-white overflow-hidden h-full">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-600/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-blue-500/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

      <div className="relative z-10 h-full flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-6 inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-xl">
              {current.icon}
            </div>
            <h2 className="text-3xl font-bold tracking-tight mb-3 text-white">
              {current.title}
            </h2>
            <p className="text-base text-slate-400 leading-relaxed font-medium">
              {current.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 mt-auto pt-8">
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          DiscoverArch System
        </div>
      </div>
    </div>
  );
};

import { GoogleLogin } from '@react-oauth/google';

export default function AuthForm({ isRegistering }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, forgotPassword, googleLogin } = useAuth();

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const errorParam = urlParams.get("error");
        if (errorParam) {
            let userMessage = decodeURIComponent(errorParam).replace(/\+/g, ' '); 
            if (errorParam === 'AutodeskLoginFailed') userMessage = "Autodesk login failed or was cancelled.";
            if (errorParam === 'MissingAuthCode') userMessage = "Authentication code missing from Autodesk.";
            
            toast.error(userMessage, { duration: 6000 });
            router.replace(isRegistering ? "/auth/signup" : "/auth/login", { scroll: false });
        }
    }
  }, [router, isRegistering]);

  useEffect(() => {
    // Intercept the URL 'redirect' query parameter so the login process knows where to return us
    const returnUrl = searchParams.get("redirect");
    if (returnUrl) {
      sessionStorage.setItem("returnTo", returnUrl);
    }
  }, [searchParams]);

  // State
  const [step, setStep] = useState(isRegistering ? 1 : 0);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    rememberMe: false,
  });

  // Visibility Toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading States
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
        { timeout: 15000 },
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
        err.message || "Login failed. Please check your credentials.",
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

      toast.success("Account created successfully!");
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
      toast.success("Password reset link sent!");
    } catch (error) {
      // handled by hook
    } finally {
      setResetLoading(false);
    }
  };

  // --- Render Forms ---
  const renderForm = () => {
    const title =
      step === 2
        ? "Verify Email"
        : isRegistering
          ? "Create Account"
          : "Welcome Back";
    const subtitle =
      step === 2
        ? `We sent a code to ${form.email}`
        : isRegistering
          ? "Enter your details to get started."
          : "Please enter your details to sign in.";

    return (
      <motion.div
        className="w-full max-w-sm mx-auto"
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <motion.div
          variants={itemVariants}
          className="text-center md:text-left mb-6"
        >
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {title}
          </h1>
          <p className="text-slate-500 mt-1 text-sm font-medium">{subtitle}</p>
        </motion.div>

        {step === 2 ? (
          <motion.form
            key="otp-form"
            variants={formVariants}
            onSubmit={handleOtpSubmit}
            className="space-y-5"
          >
            <motion.div variants={itemVariants} className="space-y-1.5">
              <Label className="text-slate-700 font-semibold" htmlFor="otp">
                Verification Code
              </Label>
              <Input
                id="otp"
                name="otp"
                value={form.otp}
                onChange={handleChange}
                required
                placeholder="123456"
                className="h-11 border-slate-200 focus:border-indigo-500 text-lg tracking-widest text-center md:text-left"
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 text-base font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-xl"
              >
                {loading ? (
                  <Loader2 className="animate-spin w-5 h-5" />
                ) : (
                  "Verify & Create"
                )}
              </Button>
            </motion.div>
          </motion.form>
        ) : (
          <motion.form
            key={isRegistering ? "register-form" : "login-form"}
            variants={formVariants}
            onSubmit={isRegistering ? handleSignupSubmit : handleLoginSubmit}
            className="space-y-4"
          >
            <motion.div variants={itemVariants} className="w-full flex flex-col items-center justify-center gap-3 mb-2">
                  <div className="flex justify-center w-full [&>div]:w-full">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                          try { await googleLogin(credentialResponse.credential); } catch (err) {}
                      }}
                      onError={() => toast.error("Google Sign-In failed or was cancelled.")}
                      text={isRegistering ? "signup_with" : "signin_with"}
                      theme="filled_black"
                      shape="rectangular"
                      logo_alignment="left"
                      width="100%"
                    />
                  </div>
                
                <div className="relative w-full mt-4 mb-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500 font-medium tracking-wide text-xs uppercase">Or continue with email</span>
                  </div>
                </div>
            </motion.div>

            {isRegistering && (
              <motion.div variants={itemVariants} className="space-y-1">
                <Label
                  className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                  htmlFor="fullName"
                >
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Jane Doe"
                  className="h-10 bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 transition-all"
                />
              </motion.div>
            )}

            <motion.div variants={itemVariants} className="space-y-1">
              <Label
                className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                htmlFor="email"
              >
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="h-10 bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 transition-all"
              />
            </motion.div>

            <motion.div variants={itemVariants} className={isRegistering ? "grid grid-cols-2 gap-3" : "space-y-1"}>
              <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Label
                      className="text-[11px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                      htmlFor="password"
                    >
                      Password
                    </Label>
                    {!isRegistering && (
                      <button
                        type="button"
                        onClick={() => setForgotPasswordOpen(true)}
                        className="text-[11px] font-bold text-indigo-600 hover:text-indigo-500 hover:underline"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={handleChange}
                      required
                      placeholder="••••••••"
                      className="h-10 bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 transition-all pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
              </div>
              
              {isRegistering && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between h-[16px]">
                        <Label
                          className="text-[11px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                          htmlFor="confirmPassword"
                        >
                          Confirm
                        </Label>
                    </div>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                        placeholder="••••••••"
                        className="h-10 bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 transition-all pr-8"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
              )}
            </motion.div>

            {!isRegistering && (
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 py-1"
              >
                <div className="flex items-center">
                  <input
                    id="rememberMe"
                    name="rememberMe"
                    type="checkbox"
                    checked={form.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <Label
                    htmlFor="rememberMe"
                    className="ml-2 text-sm font-medium text-slate-600 cursor-pointer select-none"
                  >
                    Remember me
                  </Label>
                </div>
              </motion.div>
            )}

            <motion.div variants={itemVariants} className="pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 text-base font-bold bg-slate-900 hover:bg-indigo-900 text-white shadow-lg shadow-indigo-900/10 transition-all hover:scale-[1.01] active:scale-[0.98]"
              >
                {loading ? (
                  <Loader2 className="animate-spin w-5 h-5" />
                ) : isRegistering ? (
                  <span className="flex items-center gap-2">
                    Create Account <ArrowRight className="w-4 h-4" />
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In <LogIn className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="text-sm text-center text-slate-500 font-medium pt-1"
            >
              {isRegistering ? (
                <>
                  Already have an account?{" "}
                  <Link
                    href="/auth/login"
                    replace
                    className="text-indigo-600 hover:text-indigo-800 hover:underline font-bold transition-colors"
                  >
                    Log in
                  </Link>
                </>
              ) : (
                <>
                  New to DiscoverArch?{" "}
                  <Link
                    href="/auth/signup"
                    replace
                    className="text-indigo-600 hover:text-indigo-800 hover:underline font-bold transition-colors"
                  >
                    Create an account
                  </Link>
                </>
              )}
            </motion.div>
          </motion.form>
        )}
      </motion.div>
    );
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 overflow-y-auto">
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          // Fixed height of 580px
          className="relative w-full max-w-4xl flex flex-col md:flex-row bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-white/20 ring-1 ring-black/5 md:h-[580px]"
        >
          <button
            onClick={() => router.back()}
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all hover:rotate-90"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <AuthGraphic isRegistering={isRegistering} step={step} />

          <div className="w-full md:w-7/12 p-8 sm:p-10 flex flex-col justify-center bg-white relative h-full">
            <div className="md:hidden mb-6 flex justify-center">
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            <AnimatePresence mode="wait">{renderForm()}</AnimatePresence>
          </div>
        </motion.div>
      </div>

      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-[425px] p-6 rounded-2xl gap-0">
          <DialogHeader className="mb-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
              <KeyRound className="w-6 h-6 text-indigo-600" />
            </div>
            <DialogTitle className="text-xl font-bold text-slate-900">
              Reset Password
            </DialogTitle>
            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
              Enter the email associated with your account and we'll send you a
              link to reset your password.
            </p>
          </DialogHeader>

          <div className="py-2 space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="reset-email"
                className="text-xs font-bold text-slate-500 uppercase tracking-wider"
              >
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  id="reset-email"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="pl-9 h-10 border-slate-200 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              onClick={handlePasswordReset}
              disabled={resetLoading}
              className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white font-bold"
            >
              {resetLoading ? (
                <Loader2 className="animate-spin w-4 h-4 mr-2" />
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
