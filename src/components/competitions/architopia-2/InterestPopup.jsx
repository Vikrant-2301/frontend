"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Rocket,
  Sparkles,
  Mail,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
  FaHashtag,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 350, damping: 35 },
  },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

const contentVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const socialLinks = [
  {
    href: "https://instagram.com/discoverarch",
    icon: <FaInstagram />,
    label: "Instagram",
  },
  {
    href: "https://www.facebook.com/discoverarch1",
    icon: <FaFacebookF />,
    label: "Facebook",
  },
  {
    href: "https://www.linkedin.com/company/discoverarch/",
    icon: <FaLinkedinIn />,
    label: "LinkedIn",
  },
  {
    href: "https://www.youtube.com/@discoverarch",
    icon: <FaYoutube />,
    label: "YouTube",
  },
  {
    href: "https://x.com/discoverarch",
    icon: <FaTwitter />,
    label: "X (Twitter)",
  },
  {
    href: "https://www.threads.com/@discoverarch",
    icon: <FaHashtag />,
    label: "Threads",
  },
  {
    href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K",
    icon: <FaUsers />,
    label: "Community",
  },
  {
    href: "https://wa.me/+919839101119",
    icon: <FaWhatsapp />,
    label: "Support",
  },
];

export default function InterestPopup({ isOpen, onClose }) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid work or personal email.");
      return;
    }

    setIsSubmitting(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "Architopia 2 Interest Redesign",
        }),
      });

      setIsSubmitted(true);
      toast.success("Welcome to the inner circle.");
      setTimeout(onClose, 4000);
    } catch (err) {
      toast.error("Connection error. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/60 backdrop-blur-xl p-4">
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-5xl bg-white rounded-[2rem] shadow-2xl overflow-hidden grid md:grid-cols-12 border border-white/20 ring-1 ring-black/5"
          >
            {/* === LEFT COLUMN (Details & Context) === */}
            <div className="hidden md:flex md:col-span-5 flex-col justify-between p-8 bg-slate-950 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="w-32 mb-6 opacity-90 filter invert brightness-0"
                  >
                    <Image
                      src="/assets/ui/discoverarch.svg"
                      alt="DiscoverArch Logo"
                      width={128}
                      height={40}
                      className="w-full h-auto"
                    />
                  </motion.div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md text-blue-400 text-[11px] font-bold uppercase tracking-widest mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Status: Early Access
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-blue-400" />
                      Waitlist Open
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                      Secure your spot in the next generation of architectural
                      competitions.
                    </p>
                    <div className="p-3 bg-white/5 rounded-lg border border-white/10 mt-4">
                      <p className="text-slate-300 text-xs font-medium mb-1">
                        Limited Benefit:
                      </p>
                      <p className="text-white text-sm font-semibold">
                        Exclusive 20% Discount
                      </p>
                      <p className="text-slate-400 text-xs">For first 1000 signups</p>
                    </div>
                  </motion.div>
                </div>

                <div className="flex flex-wrap gap-4 opacity-60 mt-8">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      className="hover:text-white hover:opacity-100 transition-all hover:scale-110"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* === RIGHT COLUMN (Form, Action) === */}
            <div className="col-span-12 md:col-span-7 p-7 sm:p-10 relative flex flex-col justify-center bg-white min-h-[400px]">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 sm:p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all hover:rotate-90 z-20"
                aria-label="Close modal"
              >
                <X size={24} className="sm:w-[18px] sm:h-[18px]" />
              </button>

              <motion.div
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                className="max-w-lg mx-auto w-full"
              >
                {!isSubmitted ? (
                  <>
                    <motion.div variants={itemVariants} className="mb-6">
                      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
                        Secure <span className="text-blue-600">Early Access</span>
                      </h2>
                      <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-lg font-bold text-sm sm:text-base">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span>Exclusive Launch Discount Included</span>
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mb-8">
                      <p className="text-slate-600 font-medium leading-relaxed mb-6">
                        Architopia 2.0 is arriving soon. Join the interest list
                        today to lock in your{" "}
                        <span className="text-slate-900 font-bold">
                          20% Discount Voucher
                        </span>{" "}
                        and be the first to receive the official brief.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                          </div>
                          <input
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isSubmitting}
                            className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400 font-medium"
                          />
                        </div>

                        <Button
                          disabled={isSubmitting}
                          type="submit"
                          size="lg"
                          className="w-full h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-base shadow-xl shadow-slate-900/10 transition-all flex items-center justify-center gap-3"
                        >
                          {isSubmitting ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              Get Early Access Now
                              <ArrowRight className="w-5 h-5" />
                            </>
                          )}
                        </Button>
                      </form>
                    </motion.div>

                    <motion.div
                      variants={itemVariants}
                      className="pt-6 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest"
                    >
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-500" />{" "}
                        Safe & Private
                      </span>
                      <span className="flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-blue-500" />{" "}
                        1,200+ Interested
                      </span>
                    </motion.div>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center"
                  >
                    <div className="relative mb-8">
                      <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-75" />
                      <div className="relative w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-green-200">
                        <CheckCircle2 size={48} className="text-white" />
                      </div>
                    </div>

                    <h3 className="text-3xl font-bold text-slate-900 mb-3">
                      Reservation Confirmed
                    </h3>
                    <p className="text-slate-600 font-medium mb-8 max-w-[300px]">
                      Your 20% discount is locked. Keep an eye on your inbox for
                      the launch announcement.
                    </p>

                    <div className="w-full bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-2">
                        CONFIRMATION SENT TO
                      </p>
                      <p className="text-slate-900 font-bold text-lg">{email}</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
