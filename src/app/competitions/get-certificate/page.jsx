"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2,
  ShieldCheck,
  FileSearch,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const competitions = [
  {
    id: "socialhub",
    name: "The Social Hub",
    sub: "Reimagining Community Spaces",
    status: "available",
    year: "2024",
  },
  {
    id: "student-project-awards-2025",
    name: "Student Project Awards 2025",
    sub: "Certificates are live and available",
    status: "available",
    year: "2025",
  },
  {
    id: "architopia-2",
    name: "Architopia 2.0",
    sub: "Certificates are live and available",
    status: "available",
    year: "2026",
  },
];

/* ─── Animation helpers ───────────────────────────────────── */
function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-[10px] font-bold tracking-[0.26em] uppercase ${
          dark ? "text-blue-400" : "text-blue-700"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

export default function GetCertificatePage() {
  const [formData, setFormData] = useState({ name: "", email: "", teamId: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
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
      
      setIsNavigating(true);
      router.push(`/competitions/get-certificate/${data.certificateId}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#0F1F40] selection:text-white certificate-page">
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-md"
          >
            <div className="flex flex-col items-center">
              <Loader2 className="w-10 h-10 animate-spin text-blue-600 mb-4" />
              <p className="text-[12px] font-bold text-slate-800 uppercase tracking-widest">
                Loading Certificate...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        .certificate-page input:-webkit-autofill,
        .certificate-page input:-webkit-autofill:hover, 
        .certificate-page input:-webkit-autofill:focus, 
        .certificate-page input:-webkit-autofill:active,
        .certificate-page input[type="email"]:-webkit-autofill,
        .certificate-page input[type="email"]:-webkit-autofill:hover,
        .certificate-page input[type="email"]:-webkit-autofill:focus,
        .certificate-page input[type="email"]:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 1000px #0A1021 inset !important;
            box-shadow: 0 0 0 1000px #0A1021 inset !important;
            -webkit-text-fill-color: white !important;
            color: white !important;
            background-color: transparent !important;
            transition: background-color 5000s ease-in-out 0s !important;
        }
      `}} />

      {/* ── HERO STRIP — Dark navy (matches AboutSectionOne dark sections) ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "#02091a" }}
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Top edge glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)",
          }}
        />
        {/* Blue ambient */}
        <div
          className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(29,78,216,0.1) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <FadeLine className="mb-5">
            <Label text="Certificate Portal" dark />
          </FadeLine>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-14 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-tight text-white leading-[1.12]"
            >
              Get Your Certificate
            </motion.h1>
            <FadeLine delay={0.15} className="text-slate-400 text-sm md:text-base leading-relaxed max-w-lg">
              Verify your participation and download your official DiscoverArch
              competition certificate. Both competitions are now live — enter
              your registered details below.
            </FadeLine>
          </div>

          {/* Availability cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10">
            <FadeLine className="mb-1">
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-slate-600">
                Certificate Availability
              </p>
            </FadeLine>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
            {competitions.map((comp, i) => (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
                className="flex items-center justify-between p-5 rounded-2xl border transition-all duration-300"
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.25)" }}>
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{comp.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{comp.sub}</p>
                  </div>
                </div>
                <span className="text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full" style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.25)", color: "#4ade80" }}>
                  Live
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM SECTION — White (matches AboutSectionOne white sections) ── */}
      <section className="relative py-20 md:py-28 bg-white overflow-hidden">
        {/* Soft blue tint top-right */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(219,234,254,0.5) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

            {/* Left — editorial text */}
            <div className="lg:col-span-5 space-y-8">
              <FadeLine className="mb-0">
                <Label text="Verify & Retrieve" />
              </FadeLine>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-tight text-slate-900 leading-[1.18]"
              >
                Your achievement,<br />officially recognised.
              </motion.h2>

              <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
                Enter the full name you used during registration, your registered
                email address, and your unique Team ID. Your certificate will be
                instantly verified and ready to download.
              </FadeLine>

              {/* How-to steps */}
              <div className="space-y-4">
                {[
                  { n: "01", label: "Enter your registered name", desc: "Exactly as submitted during competition registration." },
                  { n: "02", label: "Provide your email", desc: "The email address linked to your competition entry." },
                  { n: "03", label: "Enter your Team ID", desc: "Unique identifier provided at registration (e.g. archi_12345)." },
                ].map((step, i) => (
                  <motion.div
                    key={step.n}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.08 * i }}
                    className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50"
                  >
                    <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-blue-600 mt-0.5 shrink-0">{step.n}</span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{step.label}</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right — Dark form card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div
                className="rounded-2xl border p-7 md:p-10 shadow-[0_20px_60px_rgba(2,9,26,0.12)] relative overflow-hidden"
                style={{ background: "#02091a", borderColor: "rgba(255,255,255,0.07)" }}
              >
                {/* Grid pattern inside card */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.02]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                {/* Blue ambient glow */}
                <div
                  className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 70%)",
                  }}
                />

                <div className="relative z-10">
                  {/* Card header */}
                  <div
                    className="flex items-center gap-4 pb-7 mb-7 border-b"
                    style={{ borderColor: "rgba(255,255,255,0.05)" }}
                  >
                    <div
                      className="p-3 rounded-xl"
                      style={{ background: "rgba(29,78,216,0.12)", border: "1px solid rgba(29,78,216,0.25)" }}
                    >
                      <FileSearch className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Verify & Retrieve</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Enter your registered details to access your certificate
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" style={{ colorScheme: "dark" }}>
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[10px] font-bold text-slate-500 tracking-[0.22em] uppercase mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="off"
                        placeholder="Enter the name on your certificate"
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-300"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "rgba(29,78,216,0.5)";
                          e.target.style.background = "rgba(29,78,216,0.06)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "rgba(255,255,255,0.08)";
                          e.target.style.background = "rgba(255,255,255,0.03)";
                        }}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[10px] font-bold text-slate-500 tracking-[0.22em] uppercase mb-2"
                      >
                        Registered Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="off"
                        placeholder="The email you registered with"
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-300"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "rgba(29,78,216,0.5)";
                          e.target.style.background = "rgba(29,78,216,0.06)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "rgba(255,255,255,0.08)";
                          e.target.style.background = "rgba(255,255,255,0.03)";
                        }}
                      />
                    </div>

                    {/* Team ID */}
                    <div>
                      <label
                        htmlFor="teamId"
                        className="block text-[10px] font-bold text-slate-500 tracking-[0.22em] uppercase mb-2"
                      >
                        Team Unique ID
                      </label>
                      <input
                        type="text"
                        id="teamId"
                        name="teamId"
                        value={formData.teamId}
                        onChange={handleChange}
                        required
                        autoComplete="off"
                        placeholder="e.g., archi_12345"
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-300"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "rgba(29,78,216,0.5)";
                          e.target.style.background = "rgba(29,78,216,0.06)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "rgba(255,255,255,0.08)";
                          e.target.style.background = "rgba(255,255,255,0.03)";
                        }}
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
                          <div
                            className="flex items-center gap-3 rounded-xl px-4 py-3"
                            style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
                          >
                            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                            <p className="text-red-400 text-xs font-medium">{error}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2.5 text-sm font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 disabled:opacity-50"
                        style={{ background: "#1d4ed8", color: "#fff" }}
                        onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = "#1e40af"; }}
                        onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = "#1d4ed8"; }}
                      >
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Verifying…
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-4 w-4" />
                            Verify & Retrieve
                          </>
                        )}
                      </button>
                    </div>

                    {/* Helper note */}
                    <p className="text-center text-[11px] text-slate-600 leading-relaxed pt-1">
                      Having trouble?{" "}
                      <a href="/contact" className="text-blue-500 hover:text-blue-400 transition-colors duration-200">
                        Contact support
                      </a>
                    </p>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
