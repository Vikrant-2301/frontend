"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaBullhorn,
  FaBell,
  FaInfoCircle,
  FaChevronRight,
  FaTimes,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// --- Data ---
const socialLinks = [
  {
    href: "https://instagram.com/discoverarch",
    icon: <FaInstagram />,
    label: "Instagram",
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
];

// --- Animation Variants ---
const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 30, duration: 0.5 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 30,
    transition: { duration: 0.2 },
  },
};

const contentVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

// --- Main Component ---
export default function ComingSoonPopup({ onClose }) {
  const [view, setView] = useState("initial"); // 'initial', 'form', 'success'
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleClose = () => {
    document.body.style.overflow = "auto";
    onClose();
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Subscription failed.");
      }

      toast.success("Subscribed successfully! Welcome aboard.");
      setView("success");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-5"
      >
        {/* === Left Column: Visual/Branding (Desktop Only) === */}
        <div className="hidden md:flex md:col-span-2 flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-blue-950 to-black p-10 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:24px_24px]"
            style={{
              maskImage:
                "radial-gradient(ellipse at center, white 20%, transparent 70%)",
            }}
          ></div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaBullhorn className="relative text-7xl text-sky-400 drop-shadow-[0_4px_15px_rgba(56,189,248,0.4)] mb-6" />
          </motion.div>
          <h3 className="relative text-3xl font-bold text-white leading-tight z-10">
            A New Challenge Awaits
          </h3>
          <p className="relative text-slate-300 mt-2 z-10">
            The{" "}
            <span className="font-semibold">Student Project Award 2025</span> is
            on the horizon.
          </p>
        </div>

        {/* === Right Column: Content/Actions === */}
        <div className="col-span-5 md:col-span-3 p-6 sm:p-8 flex flex-col justify-center">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-20 h-9 w-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-800 transition-all"
            aria-label="Close popup"
          >
            <FaTimes />
          </button>

          {/* Mobile Header */}
          <div className="md:hidden flex items-center gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-gray-900 via-blue-950 to-black rounded-lg flex items-center justify-center">
              <FaBullhorn className="text-2xl text-sky-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Something Big is Coming
              </h2>
              <p className="text-sm text-slate-500">
                The Student Project Award 2025
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {view === "initial" && (
              <motion.div
                key="initial"
                variants={contentVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h2 className="hidden md:block text-3xl sm:text-4xl font-bold text-slate-900">
                  Something Big is Coming
                </h2>
                <p className="text-base text-slate-600 mt-1 md:mt-3 leading-relaxed">
                  Get ready to showcase your vision. A new platform for emerging
                  architectural talent is launching soon.
                </p>
                <div className="mt-8 space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setView("form")}
                    className="group w-full flex items-center justify-between text-left p-4 bg-blue-50 rounded-xl border-2 border-transparent hover:border-blue-500 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <FaBell className="text-2xl text-blue-500" />
                      <div>
                        <h4 className="font-semibold text-slate-800">
                          Get Notified on Launch
                        </h4>
                        <p className="text-sm text-slate-500">
                          Be the first to know when registrations open.
                        </p>
                      </div>
                    </div>
                    <FaChevronRight className="text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="/competitions/student-project-awards-2025"
                    onClick={handleClose}
                    className="group w-full flex items-center justify-between text-left p-4 bg-slate-50 rounded-xl border-2 border-transparent hover:border-slate-400 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <FaInfoCircle className="text-2xl text-slate-500" />
                      <div>
                        <h4 className="font-semibold text-slate-800">
                          Learn More
                        </h4>
                        <p className="text-sm text-slate-500">
                          Read about the upcoming competition.
                        </p>
                      </div>
                    </div>
                    <FaChevronRight className="text-slate-400 group-hover:text-slate-600 transition-transform group-hover:translate-x-1" />
                  </motion.a>
                </div>
              </motion.div>
            )}

            {view === "form" && (
              <motion.div
                key="form"
                variants={contentVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={() => setView("initial")}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <FaArrowLeft />
                  </button>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Get Notified
                  </h2>
                </div>
                <p className="text-base text-slate-600 mb-6 leading-relaxed">
                  Join our newsletter and we'll email you the moment
                  registrations go live.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-slate-700">
                      Name (Optional)
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Jane Doe"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-slate-700">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="you@example.com"
                      required
                      className="mt-1"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full text-base py-3 h-auto bg-blue-900 hover:bg-black"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin w-5 h-5" />
                    ) : (
                      "Subscribe for Updates"
                    )}
                  </Button>
                </form>
              </motion.div>
            )}

            {view === "success" && (
              <motion.div
                key="success"
                variants={contentVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 15,
                    delay: 0.2,
                  }}
                >
                  <FaCheckCircle className="mx-auto text-6xl text-green-500 mb-5" />
                </motion.div>
                <h2 className="text-3xl font-bold text-slate-900">
                  You're on the list!
                </h2>
                <p className="text-base text-slate-600 mt-3 leading-relaxed max-w-sm mx-auto">
                  Thank you! We've sent a confirmation to your email. Keep an
                  eye out for our launch announcement.
                </p>
                <Button
                  onClick={handleClose}
                  className="mt-8 text-base py-3 px-8 h-auto bg-blue-900 hover:bg-black"
                >
                  Close
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 text-center border-t border-slate-200 pt-6">
            <p className="text-xs text-slate-500 mb-3">
              Follow us for the latest updates!
            </p>
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-slate-400 hover:text-blue-900 hover:scale-110 transition-all text-xl"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
