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
  AlertTriangle,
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
import { GoogleLogin } from '@react-oauth/google';

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

// --- Animation Variants ---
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
const AuthGraphic = ({ isRegisteringState, step }) => {
  const content = {
    login: {
      icon: <LogIn className="w-8 h-8 text-indigo-400" />,
      title: "Welcome Back",
      desc: "Access your dashboard to manage competitions and view submissions.",
    },
    signup: {
      icon: <UserPlus className="w-8 h-8 text-emerald-400" />,
      title: "Shape the future of architecture",
      desc: "Join thousands of visionary students and young architects pushing the boundaries of design.",
    },
    otp: {
      icon: <ShieldCheck className="w-8 h-8 text-amber-400" />,
      title: "Secure Access",
      desc: "We take security seriously. Please verify your identity.",
    },
  };

  let current = content.login;
  if (isRegisteringState) {
    if (step === 1) current = content.signup;
    if (step === 2) current = content.otp;
  }

  return (
    <div className="relative hidden md:flex flex-col justify-between w-5/12 lg:w-[45%] bg-slate-950 p-10 xl:p-14 text-white overflow-hidden h-screen shrink-0">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-[100px] opacity-40 animate-pulse mix-blend-screen" />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="w-48 mb-8">
          <Link href="/">
            <img src="/assets/ui/full_logo.png" alt="DiscoverArch Logo" className="w-full h-auto brightness-0 invert hover:opacity-80 transition-opacity cursor-pointer" />
          </Link>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col justify-center relative"
          >
            <div className="mb-6 inline-flex p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-xl w-fit">
              {current.icon}
            </div>
            <h2 className="text-4xl xl:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-100 to-indigo-400 leading-[1.1] mb-4">
              {current.title}
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed font-medium max-w-sm">
              {current.desc}
            </p>

            {isRegisteringState && step === 1 && (
                <div className="pt-6 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {['1','2','3','4'].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden shadow-lg">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}Arch&backgroundColor=b6e3f4,c0aede,d1d4f9`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                      +2k
                    </div>
                  </div>
                  <span className="text-sm text-indigo-300 font-medium">Already registered</span>
                </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mt-auto pt-8">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md w-fit">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest">System Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};


export default function AuthForm({ isRegistering }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, forgotPassword, googleLogin } = useAuth();

  // Instant state transition
  const [isRegisteringState, setIsRegisteringState] = useState(isRegistering);
  const [step, setStep] = useState(isRegistering ? 1 : 0);

  const handleSwitchMode = (toRegister) => {
    setIsRegisteringState(toRegister);
    setStep(toRegister ? 1 : 0);
    window.history.pushState(null, '', toRegister ? '/auth/signup' : '/auth/login');
  };

  useEffect(() => {
    setIsRegisteringState(isRegistering);
    setStep(isRegistering ? 1 : 0);
  }, [isRegistering]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const errorParam = urlParams.get("error");
        if (errorParam) {
            let userMessage = decodeURIComponent(errorParam).replace(/\+/g, ' '); 
            if (errorParam === 'AutodeskLoginFailed') userMessage = "Autodesk login failed or was cancelled.";
            if (errorParam === 'MissingAuthCode') userMessage = "Authentication code missing from Autodesk.";
            
            toast.error(userMessage, { duration: 6000 });
            router.replace(isRegisteringState ? "/auth/signup" : "/auth/login", { scroll: false });
        }
    }
  }, [router, isRegisteringState]);

  useEffect(() => {
    const returnUrl = searchParams.get("redirect");
    if (returnUrl) {
      sessionStorage.setItem("returnTo", returnUrl);
    }
  }, [searchParams]);

  // State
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
        : isRegisteringState
          ? "Create Account"
          : "Welcome Back";
    const subtitle =
      step === 2
        ? `We sent a code to ${form.email}`
        : isRegisteringState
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
          className="text-center md:text-left mb-5"
        >
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h1>
          <p className="text-slate-500 mt-1.5 text-[13px] font-medium">{subtitle}</p>
        </motion.div>

        {/* Compact Error Message Banner */}
        {!isRegisteringState && step === 0 && (
          <motion.div variants={itemVariants} className="mb-4 overflow-hidden rounded-lg bg-rose-50/80 border border-rose-100 shadow-[0_2px_10px_-3px_rgba(225,29,72,0.1)] relative group">
             <div className="absolute top-0 right-0 w-16 h-16 bg-rose-200/30 rounded-full blur-xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-rose-300/40 transition-all duration-500" />
             <div className="py-2.5 px-3.5 flex items-center gap-2.5 relative z-10">
                <div className="shrink-0 w-7 h-7 rounded-full bg-white flex items-center justify-center text-rose-500 shadow-sm border border-rose-100">
                  <AlertTriangle className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-slate-900 truncate">Facing login errors?</p>
                </div>
                <button 
                  type="button" 
                  onClick={() => handleSwitchMode(true)}
                  className="shrink-0 text-[12px] font-black text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 shadow-sm"
                >
                  Sign Up <ArrowRight className="w-3 h-3" />
                </button>
             </div>
          </motion.div>
        )}

        {step === 2 ? (
          <motion.form
            key="otp-form"
            variants={formVariants}
            onSubmit={handleOtpSubmit}
            className="space-y-4"
          >
            <motion.div variants={itemVariants} className="space-y-1.5">
              <Label className="text-[12px] font-bold text-slate-700 uppercase tracking-wider" htmlFor="otp">
                Verification Code
              </Label>
              <Input
                id="otp"
                name="otp"
                value={form.otp}
                onChange={handleChange}
                required
                placeholder="123456"
                className="h-11 border-slate-200 focus:border-indigo-500 text-lg tracking-widest text-center md:text-left bg-slate-50 focus:bg-white"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-xl hover:scale-[1.01] transition-all"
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
            key={isRegisteringState ? "register-form" : "login-form"}
            variants={formVariants}
            onSubmit={isRegisteringState ? handleSignupSubmit : handleLoginSubmit}
            className="space-y-3.5"
          >
            <motion.div variants={itemVariants} className="w-full flex flex-col items-center justify-center gap-2 mb-1">
                  <div className="flex justify-center w-full [&>div]:w-full relative z-10">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                          try { await googleLogin(credentialResponse.credential); } catch (err) {}
                      }}
                      onError={() => toast.error("Google Sign-In failed or was cancelled.")}
                      text={isRegisteringState ? "signup_with" : "signin_with"}
                      theme="filled_black"
                      shape="rectangular"
                      logo_alignment="left"
                      width="100%"
                    />
                  </div>
                
                <div className="relative w-full mt-3 mb-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200/70"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-white text-slate-400 font-bold tracking-widest text-[10px] uppercase">Or continue with email</span>
                  </div>
                </div>
            </motion.div>

            {isRegisteringState && (
              <motion.div variants={itemVariants} className="space-y-1">
                <Label
                  className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest"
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
                  className="h-10 text-[13px] bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                />
              </motion.div>
            )}

            <motion.div variants={itemVariants} className="space-y-1">
              <Label
                className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest"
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
                className="h-10 text-[13px] bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
              />
            </motion.div>

            <motion.div variants={itemVariants} className={isRegisteringState ? "grid grid-cols-2 gap-3" : "space-y-1"}>
              <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Label
                      className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest whitespace-nowrap"
                      htmlFor="password"
                    >
                      Password
                    </Label>
                    {!isRegisteringState && (
                      <button
                        type="button"
                        onClick={() => setForgotPasswordOpen(true)}
                        className="text-[10px] font-extrabold text-indigo-600 hover:text-indigo-500 hover:underline tracking-wide"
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
                      className="h-10 text-[13px] bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500 transition-colors"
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
                    <div className="flex items-center justify-between h-[15px]">
                        <Label
                          className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest whitespace-nowrap"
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
                        className="h-10 text-[13px] bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all pr-8"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500 transition-colors"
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

            {!isRegisteringState && (
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 pt-1"
              >
                <div className="flex items-center">
                  <input
                    id="rememberMe"
                    name="rememberMe"
                    type="checkbox"
                    checked={form.rememberMe}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-1 cursor-pointer"
                  />
                  <Label
                    htmlFor="rememberMe"
                    className="ml-2 text-[12px] font-bold text-slate-600 cursor-pointer select-none"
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
                className="w-full h-11 text-[13px] font-bold bg-slate-900 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 active:translate-y-0 duration-300"
              >
                {loading ? (
                  <Loader2 className="animate-spin w-4 h-4" />
                ) : isRegisteringState ? (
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
              className="text-[12px] text-center text-slate-500 font-semibold pt-1"
            >
              {isRegisteringState ? (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => handleSwitchMode(false)}
                    className="text-indigo-600 hover:text-indigo-800 hover:underline font-black transition-colors"
                  >
                    Log in
                  </button>
                </>
              ) : (
                <>
                  New to DiscoverArch?{" "}
                  <button
                    type="button"
                    onClick={() => handleSwitchMode(true)}
                    className="text-indigo-600 hover:text-indigo-800 hover:underline font-black transition-colors"
                  >
                    Create an account
                  </button>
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
      <div className="h-screen w-full flex flex-col md:flex-row bg-slate-50 overflow-hidden">
        <AuthGraphic isRegisteringState={isRegisteringState} step={step} />

        <div className="flex-1 w-full p-6 sm:p-8 lg:p-10 flex flex-col justify-center relative bg-white shadow-[-20px_0_40px_-10px_rgba(0,0,0,0.05)] z-10 h-screen overflow-hidden">
          {/* Subtle Right Side Background Enhancements */}
          <div className="absolute top-0 right-0 w-[40vw] h-[40vh] bg-indigo-50/50 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[30vw] h-[30vh] bg-emerald-50/50 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <button
            onClick={() => router.push('/')}
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all hover:rotate-90 shadow-sm border border-slate-100/60 backdrop-blur-md"
            aria-label="Back to Home"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-full max-w-sm mx-auto relative z-10 flex flex-col justify-center h-full">
             <div className="md:hidden mb-6 flex items-center justify-between border-b border-slate-100/50 pb-4 shrink-0">
                <Link href="/">
                  <img src="/assets/ui/full_logo.png" alt="DiscoverArch Logo" className="h-6 w-auto" />
                </Link>
             </div>
             
             <div className="w-full shrink-0">
               <AnimatePresence mode="wait">{renderForm()}</AnimatePresence>
             </div>
          </div>
        </div>
      </div>

      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-[400px] p-6 rounded-3xl gap-0 border-white/20 bg-white/95 backdrop-blur-xl shadow-2xl">
          <DialogHeader className="mb-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4 border border-indigo-100/50 shadow-inner">
              <KeyRound className="w-5 h-5 text-indigo-600" />
            </div>
            <DialogTitle className="text-xl font-extrabold text-slate-900">
              Reset Password
            </DialogTitle>
            <p className="text-[13px] text-slate-500 mt-1.5 leading-relaxed font-medium">
              Enter the email associated with your account and we'll send you a
              link to reset your password.
            </p>
          </DialogHeader>

          <div className="py-2 space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="reset-email"
                className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest"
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
                  className="pl-9 h-11 border-slate-200 focus:border-indigo-500 bg-slate-50 focus:bg-white transition-all text-[13px]"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              onClick={handlePasswordReset}
              disabled={resetLoading}
              className="w-full h-11 bg-slate-900 hover:bg-indigo-600 text-white font-bold transition-colors shadow-lg shadow-slate-900/10 hover:shadow-indigo-600/20"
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
