"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2,
  ShieldCheck,
  FileSearch,
  AlertCircle,
  Award,
  Clock,
  CheckCircle2,
} from "lucide-react";

const competitions = [
  {
    id: "socialhub",
    name: "The Social Hub",
    sub: "Reimagining Community Spaces",
    status: "available",
  },
  {
    id: "student-project-awards-2025",
    name: "Student Project Awards 2025",
    sub: "Certificates issuing on 10th April 2026",
    status: "soon",
  },
];

export default function GetCertificatePage() {
  const [formData, setFormData] = useState({ name: "", email: "", teamId: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/verify-certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Verification failed.");
      router.push(`/competitions/get-certificate/${data.certificateId}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f0] font-sans selection:bg-[#0F1F40] selection:text-white flex items-center justify-center pt-24 pb-8 px-4 relative overflow-hidden text-zinc-800">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-50">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-100 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#eaffda]/50 blur-[150px]" />
      </div>

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
          
          {/* ── LEFT: Title & Status Panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2 mb-3"
              >
                <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-[#335f8b]">
                  Certificate Portal
                </span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F1F40] mb-3 leading-tight"
              >
                Get Your Certificate
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#335f8b] text-sm md:text-base leading-relaxed max-w-lg"
              >
                Verify your participation and download your official DiscoverArch
                competition certificate seamlessly.
              </motion.p>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-500">
                Certificate availability
              </p>

              {competitions.map((comp, i) => (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
                  className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
                    comp.status === "available"
                      ? "bg-white border-blue-100 shadow-sm"
                      : "bg-[#f5f4ea] border-black/5 opacity-80"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center ${
                        comp.status === "available"
                          ? "bg-green-50 border-green-200"
                          : "bg-blue-50 border-blue-200"
                      }`}
                    >
                      {comp.status === "available" ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <Clock className="w-4 h-4 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F1F40]">
                        {comp.name}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {comp.sub}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-full border ${
                      comp.status === "available"
                        ? "bg-green-50 border-green-200 text-green-700"
                        : "bg-blue-50 border-blue-200 text-blue-700"
                    }`}
                  >
                    {comp.status === "available" ? "Available" : "Awaited"}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 relative"
          >
            {/* Elegant dark form card */}
            <div className="bg-[#0A1128] rounded-2xl border border-[#192A56] p-6 md:p-8 shadow-[0_20px_50px_rgba(10,17,40,0.15)] relative overflow-hidden">
               {/* Decorative subtle light */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 rounded-xl bg-[#192A56]/50 border border-[#273C75]">
                  <FileSearch className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Verify & Retrieve
                  </h2>
                  <p className="text-xs text-blue-200/60 mt-1">
                    Enter your registered details to access your certificate
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[10px] font-semibold text-blue-200/60 tracking-wider mb-1.5"
                  >
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter the name on your certificate"
                    className="w-full bg-[#192A56]/30 border border-[#273C75] rounded-xl px-4 py-3 text-sm text-white placeholder:text-blue-200/40 outline-none focus:border-blue-400/50 focus:bg-[#192A56]/50 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-semibold text-blue-200/60 tracking-wider mb-1.5"
                  >
                    REGISTERED EMAIL
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="The email you registered with"
                    className="w-full bg-[#192A56]/30 border border-[#273C75] rounded-xl px-4 py-3 text-sm text-white placeholder:text-blue-200/40 outline-none focus:border-blue-400/50 focus:bg-[#192A56]/50 transition-all duration-300"
                  />
                </div>

                {/* Team ID */}
                <div>
                  <label
                    htmlFor="teamId"
                    className="block text-[10px] font-semibold text-blue-200/60 tracking-wider mb-1.5"
                  >
                    TEAM UNIQUE ID
                  </label>
                  <input
                    type="text"
                    id="teamId"
                    name="teamId"
                    value={formData.teamId}
                    onChange={handleChange}
                    required
                    placeholder="e.g., archi_12345"
                    className="w-full bg-[#192A56]/30 border border-[#273C75] rounded-xl px-4 py-3 text-sm text-white placeholder:text-blue-200/40 outline-none focus:border-blue-400/50 focus:bg-[#192A56]/50 transition-all duration-300"
                  />
                </div>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -10, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mt-3">
                        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <p className="text-red-400 text-xs font-medium">
                          {error}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-white text-[#0A1128] hover:bg-zinc-200 active:bg-zinc-300 text-sm font-semibold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:scale-[0.98]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#0A1128]" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        Verify & Retrieve
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
