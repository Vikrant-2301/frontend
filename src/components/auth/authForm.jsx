"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import {
  Loader2,
  X,
  ShieldCheck,
  UserPlus,
  LogIn,
  KeyRound,
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  Globe,
  Award,
  BookOpen,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { GoogleLogin } from "@react-oauth/google";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

/* ─── Animation helpers ─────────────────────────────────────────── */
const fadeVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

const leftGraphicVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─── Left Side Graphic Showcase ────────────────────────────────── */
function LeftShowcase({ isRegisteringState, step }) {
  return (
    <div
      className="relative hidden lg:flex flex-col justify-between w-full lg:w-[48%] xl:w-[45%] text-white p-8 xl:p-12 overflow-hidden shrink-0 border-r border-white/[0.06]"
      style={{ background: "#02091a" }}
    >
      {/* Grid Pattern overlay matching DiscoverArch theme */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Atmospheric ambient blue radial glows */}
      <div
        className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(29,78,216,0.22) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(29,78,216,0.6), transparent)",
        }}
      />

      {/* Top Brand Header */}
      <div className="relative z-10">
        <Link href="/" className="inline-flex flex-col gap-1 group">
          <img
            src="/assets/ui/full_logo.png"
            alt="DiscoverArch Logo"
            className="h-8 xl:h-9 w-auto brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
          />
        </Link>

        <div className="mt-4 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-blue-400">
            Global Architecture Ecosystem
          </span>
        </div>
      </div>

      {/* Center Dynamic Showcase */}
      <div className="relative z-10 my-auto py-6">
        <AnimatePresence mode="wait">
          {!isRegisteringState && step === 0 && (
            <motion.div
              key="left-login"
              variants={leftGraphicVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border mb-4"
                  style={{
                    background: "rgba(29,78,216,0.12)",
                    borderColor: "rgba(29,78,216,0.28)",
                    color: "#93c5fd",
                  }}>
                  <LogIn className="w-3 h-3" /> Member Access
                </span>
                <h2 className="text-3xl xl:text-4xl font-bold tracking-tight text-white leading-[1.18]">
                  The platform where architecture&apos;s next generation thrives.
                </h2>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed font-light">
                  Access your active competition entries, jury feedback, global portfolio, and studio community.
                </p>
              </div>

              {/* Bento Stats preview */}
              <div className="grid grid-cols-2 gap-2.5">
                <div
                  className="p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
                >
                  <p className="text-lg font-bold text-white tracking-tight">5,000+</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Students & Architects</p>
                </div>
                <div
                  className="p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
                >
                  <p className="text-lg font-bold text-white tracking-tight">25+ Countries</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">250+ Partner Universities</p>
                </div>
                <div
                  className="p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
                >
                  <p className="text-lg font-bold text-blue-400 tracking-tight">100% Free</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Lifetime Portfolios</p>
                </div>
                <div
                  className="p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
                >
                  <p className="text-lg font-bold text-white tracking-tight">18+ Partners</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Global Media Network</p>
                </div>
              </div>

              {/* Manifesto quote card */}
              <div
                className="p-4 rounded-xl border border-white/[0.08] relative overflow-hidden"
                style={{ background: "rgba(255,255,255,0.025)" }}
              >
                <div className="text-2xl font-serif text-blue-400 opacity-30 leading-none mb-1.5 select-none">&ldquo;</div>
                <p className="text-xs text-slate-300 italic leading-relaxed font-light">
                  Your portfolio speaks louder than your postcode. Great design has no zip code.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-3 h-px bg-blue-500" />
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-blue-400">DiscoverArch Philosophy</span>
                </div>
              </div>
            </motion.div>
          )}

          {isRegisteringState && step === 1 && (
            <motion.div
              key="left-signup"
              variants={leftGraphicVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border mb-4"
                  style={{
                    background: "rgba(29,78,216,0.12)",
                    borderColor: "rgba(29,78,216,0.28)",
                    color: "#93c5fd",
                  }}>
                  <Sparkles className="w-3 h-3" /> Open Membership
                </span>
                <h2 className="text-3xl xl:text-4xl font-bold tracking-tight text-white leading-[1.18]">
                  Shape the future of spatial thinking.
                </h2>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed font-light">
                  Join a thriving global network of designers, participate in prestigious competitions, and showcase your work.
                </p>
              </div>

              {/* Value pillars */}
              <div className="space-y-2.5">
                {[
                  {
                    icon: <Award className="w-4 h-4 text-blue-400 shrink-0" />,
                    title: "Open International Competitions",
                    desc: "Compete in landmark briefs judged by world-class juries.",
                  },
                  {
                    icon: <Globe className="w-4 h-4 text-blue-400 shrink-0" />,
                    title: "100% Free Lifetime Portfolio",
                    desc: "No paywalls or trials. Publish your architectural work permanently.",
                  },
                  {
                    icon: <Layers className="w-4 h-4 text-blue-400 shrink-0" />,
                    title: "Studio Culture & Peer Network",
                    desc: "Collaborate, receive peer critiques, and discover opportunities.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] flex items-start gap-3"
                  >
                    <div className="p-1.5 rounded-lg bg-blue-900/30 border border-blue-500/20">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-200">{item.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Member count strip */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2 overflow-hidden">
                  {["#2563eb", "#3b82f6", "#1d4ed8", "#60a5fa"].map((color, i) => (
                    <div
                      key={i}
                      className="inline-block h-7 w-7 rounded-full ring-2 ring-[#02091a] flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ backgroundColor: color }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-[12px] text-slate-300 font-medium">
                  <span className="text-white font-bold">5,000+</span> architects registered globally
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="left-otp"
              variants={leftGraphicVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border mb-4"
                  style={{
                    background: "rgba(16,185,129,0.12)",
                    borderColor: "rgba(16,185,129,0.28)",
                    color: "#6ee7b7",
                  }}>
                  <ShieldCheck className="w-3 h-3" /> Security Verification
                </span>
                <h2 className="text-3xl xl:text-4xl font-bold tracking-tight text-white leading-[1.18]">
                  Protecting your intellectual property.
                </h2>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed font-light">
                  We use secure email verification to protect your competition submissions, portfolio assets, and account data.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> Two-Factor Email Confirmation
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  A 6-digit verification code has been dispatched to your email address. It remains valid for 15 minutes.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Trust Status */}
      <div className="relative z-10 pt-4 border-t border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-bold text-slate-400 tracking-[0.16em] uppercase">
            DiscoverArch Network Active
          </span>
        </div>
        <span className="text-[10px] text-slate-500 tracking-wide font-mono">
          256-bit Encrypted
        </span>
      </div>
    </div>
  );
}

/* ─── Main Auth Component ───────────────────────────────────────── */
export default function AuthForm({ isRegistering }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, forgotPassword, googleLogin } = useAuth();

  const [isRegisteringState, setIsRegisteringState] = useState(isRegistering);
  const [step, setStep] = useState(isRegistering ? 1 : 0);

  const handleSwitchMode = (toRegister) => {
    setIsRegisteringState(toRegister);
    setStep(toRegister ? 1 : 0);
    window.history.pushState(null, "", toRegister ? "/auth/signup" : "/auth/login");
  };

  useEffect(() => {
    setIsRegisteringState(isRegistering);
    setStep(isRegistering ? 1 : 0);
  }, [isRegistering]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const errorParam = urlParams.get("error");
      if (errorParam) {
        let userMessage = decodeURIComponent(errorParam).replace(/\+/g, " ");
        if (errorParam === "AutodeskLoginFailed")
          userMessage = "Autodesk login failed or was cancelled.";
        if (errorParam === "MissingAuthCode")
          userMessage = "Authentication code missing from Autodesk.";

        toast.error(userMessage, { duration: 6000 });
        router.replace(isRegisteringState ? "/auth/signup" : "/auth/login", {
          scroll: false,
        });
      }
    }
  }, [router, isRegisteringState]);

  useEffect(() => {
    const returnUrl = searchParams.get("redirect");
    if (returnUrl) {
      sessionStorage.setItem("returnTo", returnUrl);
    }
  }, [searchParams]);

  // Form State
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    rememberMe: true,
  });

  // Password Visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading States
  const [loading, setLoading] = useState(false);
  const [legacyPrompt, setLegacyPrompt] = useState(null);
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
      toast.success("Verification code sent to your email!");
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to send verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm(0);
    if (error) return toast.error(error);

    setLegacyPrompt(null);
    setLoading(true);
    try {
      await login(form.email, form.password, form.rememberMe);
    } catch (err) {
      try {
        const res = await fetch("/api/auth/check-legacy-user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email }),
        });
        const check = await res.json();
        if (check?.isLegacyUser) {
          setLegacyPrompt({ fullName: check.fullName || "", email: form.email });
          toast.info("Please create a new account to restore access with this email.", { duration: 6000 });
          return;
        }
      } catch {}
      toast.error(err.message || "Login failed. Please check your credentials.");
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

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#02091a] selection:bg-blue-600 selection:text-white">
      {/* Left Showcase (Dark Theme, Architectural) */}
      <LeftShowcase isRegisteringState={isRegisteringState} step={step} />

      {/* Right Form Container (Crisp, High-End Architectural Canvas) */}
      <div className="flex-1 min-h-screen flex flex-col justify-between bg-white relative overflow-y-auto">
        {/* Subtle Ambient Radial Lighting */}
        <div
          className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(241,245,249,0.8) 0%, transparent 70%)",
          }}
        />

        {/* Top Bar Navigation */}
        <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 lg:px-12 pt-6 pb-4">
          <div className="lg:hidden flex items-center gap-2">
            <Link href="/" className="inline-block">
              <img
                src="/assets/ui/full_logo.png"
                alt="DiscoverArch Logo"
                className="h-7 w-auto"
              />
            </Link>
          </div>

          <div className="hidden lg:block">
            {/* Desktop breadcrumb tag */}
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-slate-400">
              DiscoverArch Portal
            </span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/60 transition-all"
            title="Return to homepage"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to site</span>
          </Link>
        </header>

        {/* Form Main Body */}
        <main className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-6 max-w-md w-full mx-auto">
          {/* Segmented Control Pill (Toggle between Sign In and Create Account) */}
          {step !== 2 && (
            <div className="mb-6 p-1 rounded-xl bg-slate-100/90 border border-slate-200/80 flex items-center relative">
              <button
                type="button"
                onClick={() => handleSwitchMode(false)}
                className={`relative flex-1 py-2 text-xs font-bold rounded-lg transition-all z-10 text-center ${
                  !isRegisteringState
                    ? "text-slate-900"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {!isRegisteringState && (
                  <motion.div
                    layoutId="activeAuthTab"
                    className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/60"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">Sign In</span>
              </button>

              <button
                type="button"
                onClick={() => handleSwitchMode(true)}
                className={`relative flex-1 py-2 text-xs font-bold rounded-lg transition-all z-10 text-center ${
                  isRegisteringState
                    ? "text-slate-900"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {isRegisteringState && (
                  <motion.div
                    layoutId="activeAuthTab"
                    className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/60"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">Create Account</span>
              </button>
            </div>
          )}

          {/* Form Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-blue-600">
                {step === 2
                  ? "CONFIRMATION"
                  : isRegisteringState
                  ? "GET STARTED"
                  : "MEMBER ACCESS"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {step === 2
                ? "Verify Email"
                : isRegisteringState
                ? "Join DiscoverArch"
                : "Welcome Back"}
            </h1>

            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal leading-relaxed">
              {step === 2
                ? `Enter the 6-digit code sent to ${form.email}`
                : isRegisteringState
                ? "Create your profile to participate in global competitions."
                : "Sign in to access your dashboard, entries, and portfolio."}
            </p>
          </div>

          {/* AnimatePresence for smooth form transitions */}
          <AnimatePresence mode="wait">
            {step === 2 ? (
              /* OTP Form */
              <motion.form
                key="otp-step"
                variants={fadeVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleOtpSubmit}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="otp"
                    className="text-[10px] font-bold text-slate-700 uppercase tracking-wider"
                  >
                    6-Digit Verification Code
                  </label>
                  <div className="relative">
                    <input
                      id="otp"
                      name="otp"
                      type="text"
                      maxLength={6}
                      value={form.otp}
                      onChange={handleChange}
                      required
                      autoFocus
                      placeholder="••••••"
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 font-mono text-center text-xl tracking-[0.4em] placeholder:tracking-normal placeholder:text-slate-300 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin w-4 h-4" />
                    ) : (
                      <>
                        Verify & Complete Account <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-slate-500 hover:text-slate-800 font-medium transition-colors"
                  >
                    ← Edit email address
                  </button>
                </div>
              </motion.form>
            ) : (
              /* Sign In / Sign Up Form */
              <motion.form
                key={isRegisteringState ? "signup-step" : "login-step"}
                variants={fadeVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={isRegisteringState ? handleSignupSubmit : handleLoginSubmit}
                className="space-y-4"
              >
                {/* Legacy User Migration Prompt */}
                {!isRegisteringState && legacyPrompt && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
                    <p className="text-xs font-bold">
                      {legacyPrompt.fullName ? `Welcome back, ${legacyPrompt.fullName}!` : "Welcome back!"}
                    </p>
                    <p className="text-[11px] leading-relaxed text-amber-800">
                      Your previous account ({legacyPrompt.email}) was deactivated due to prolonged inactivity. Please create a new account to continue — your competition registrations and portfolio data remain linked to your email.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const parts = (legacyPrompt.fullName || "").trim().split(/\s+/);
                        setForm((prev) => ({
                          ...prev,
                          firstName: prev.firstName || parts[0] || "",
                          lastName: prev.lastName || parts.slice(1).join(" ") || "",
                          password: "",
                        }));
                        setLegacyPrompt(null);
                        toggleMode(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold transition-colors"
                    >
                      Create New Account →
                    </button>
                  </div>
                )}

                {/* Google Sign In Option */}
                <div className="w-full">
                  <div className="w-full flex justify-center [&>div]:w-full">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                        try {
                          await googleLogin(credentialResponse.credential);
                        } catch (err) {}
                      }}
                      onError={() =>
                        toast.error("Google Sign-In failed or was cancelled.")
                      }
                      text={isRegisteringState ? "signup_with" : "signin_with"}
                      theme="filled_black"
                      shape="rectangular"
                      logo_alignment="left"
                      width="100%"
                    />
                  </div>

                  <div className="relative w-full my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200/80" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="px-3 bg-white text-slate-400 font-bold tracking-widest text-[9px] uppercase">
                        Or continue with email
                      </span>
                    </div>
                  </div>
                </div>

                {/* Full Name field (Signup only) */}
                {isRegisteringState && (
                  <div className="space-y-1">
                    <label
                      htmlFor="fullName"
                      className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Maya Lin"
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Email field */}
                <div className="space-y-1">
                  <label
                    htmlFor="email"
                    className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="name@university.edu"
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Password field(s) */}
                <div className={isRegisteringState ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-1"}>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block"
                      >
                        Password
                      </label>
                      {!isRegisteringState && (
                        <button
                          type="button"
                          onClick={() => setForgotPasswordOpen(true)}
                          className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          Forgot?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={form.password}
                        onChange={handleChange}
                        required
                        placeholder="••••••••"
                        className="w-full h-11 pl-10 pr-10 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isRegisteringState && (
                    <div className="space-y-1">
                      <label
                        htmlFor="confirmPassword"
                        className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block"
                      >
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={form.confirmPassword}
                          onChange={handleChange}
                          required
                          placeholder="••••••••"
                          className="w-full h-11 pl-10 pr-10 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                          aria-label={
                            showConfirmPassword
                              ? "Hide confirm password"
                              : "Show confirm password"
                          }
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
                </div>

                {/* Remember Me checkbox (Login only) */}
                {!isRegisteringState && (
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={form.rememberMe}
                        onChange={handleChange}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <span className="text-xs text-slate-600 font-medium">
                        Remember this device
                      </span>
                    </label>
                  </div>
                )}

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin w-4 h-4" />
                    ) : isRegisteringState ? (
                      <>
                        <span>Create DiscoverArch Account</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <LogIn className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </div>

                {/* Switch helper footnote */}
                <div className="text-center pt-2">
                  <p className="text-xs text-slate-500 font-medium">
                    {isRegisteringState ? (
                      <>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => handleSwitchMode(false)}
                          className="font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                        >
                          Sign In
                        </button>
                      </>
                    ) : (
                      <>
                        New to DiscoverArch?{" "}
                        <button
                          type="button"
                          onClick={() => handleSwitchMode(true)}
                          className="font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                        >
                          Create an account
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </main>

        {/* Footer Legal & Copyright */}
        <footer className="relative z-10 px-6 sm:px-10 lg:px-12 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 font-medium">
          <div>
            © {new Date().getFullYear()} DiscoverArch. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-slate-600 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-conditions" className="hover:text-slate-600 transition-colors">
              Terms of Service
            </Link>
          </div>
        </footer>
      </div>

      {/* Forgot Password Dialog */}
      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-[420px] p-6 rounded-2xl border-slate-200 bg-white shadow-2xl">
          <DialogHeader className="mb-4 text-left">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-3 border border-blue-100">
              <KeyRound className="w-5 h-5" />
            </div>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Reset Password
            </DialogTitle>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Enter your registered email address and we&apos;ll send you instructions to reset your password.
            </p>
          </DialogHeader>

          <div className="space-y-3 py-1">
            <div className="space-y-1">
              <label
                htmlFor="reset-email"
                className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="reset-email"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all outline-none"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-5 sm:justify-between flex flex-col-reverse sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => setForgotPasswordOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePasswordReset}
              disabled={resetLoading}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {resetLoading ? (
                <Loader2 className="animate-spin w-4 h-4" />
              ) : (
                "Send Reset Link"
              )}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
