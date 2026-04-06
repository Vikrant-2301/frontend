"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  Building2,
  ArrowRight,
  Loader2,
  CheckCircle,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Send,
  ShieldCheck,
  Twitter,
  Hash,
  Users,
  MapPin,
  Clock,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { Textarea } from "@/components/ui/textarea";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ─────────────────────────────────────────────────────────────────────────────
// Floating-label input (architectural underline style)
// ─────────────────────────────────────────────────────────────────────────────
const ArchInput = ({ id, name, type = "text", label, value, onChange, required, dark = false }) => {
  const [focused, setFocused] = useState(false);
  const filled = value?.length > 0;
  const active = focused || filled;

  return (
    <div className="relative group">
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        placeholder=" "
        className={`
          peer w-full bg-transparent pt-6 pb-2 px-0 text-sm outline-none border-b transition-all duration-300
          ${dark
            ? "text-white border-white/20 focus:border-blue-400 placeholder-transparent"
            : "text-slate-900 border-slate-300 focus:border-blue-600 placeholder-transparent"
          }
        `}
      />
      <label
        htmlFor={id}
        className={`
          absolute left-0 pointer-events-none transition-all duration-200 font-medium
          ${active
            ? `top-0 text-[11px] tracking-widest uppercase ${dark ? "text-blue-400" : "text-blue-600"}`
            : `top-5 text-sm ${dark ? "text-white/40" : "text-slate-400"}`
          }
        `}
      >
        {label}
      </label>
      {/* animated underline */}
      <span
        className={`absolute bottom-0 left-0 h-[1.5px] bg-blue-500 transition-all duration-300 ${focused ? "w-full" : "w-0"}`}
      />
    </div>
  );
};

const ArchTextarea = ({ id, name, label, value, onChange, required, rows = 5, dark = false }) => {
  const [focused, setFocused] = useState(false);
  const filled = value?.length > 0;
  const active = focused || filled;

  return (
    <div className="relative">
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        rows={rows}
        placeholder=" "
        className={`
          w-full bg-transparent pt-6 pb-2 px-0 text-sm outline-none border-b resize-none transition-all duration-300
          ${dark
            ? "text-white border-white/20 focus:border-blue-400 placeholder-transparent"
            : "text-slate-900 border-slate-300 focus:border-blue-600 placeholder-transparent"
          }
        `}
      />
      <label
        htmlFor={id}
        className={`
          absolute left-0 top-0 pointer-events-none transition-all duration-200 font-medium
          ${active
            ? `text-[11px] tracking-widest uppercase ${dark ? "text-blue-400" : "text-blue-600"}`
            : `top-5 text-sm ${dark ? "text-white/40" : "text-slate-400"}`
          }
        `}
      >
        {label}
      </label>
      <span className={`absolute bottom-0 left-0 h-[1.5px] bg-blue-500 transition-all duration-300 ${focused ? "w-full" : "w-0"}`} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Newsletter Form (inside dark footer band)
// ─────────────────────────────────────────────────────────────────────────────
const NewsletterForm = () => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const recaptchaRef = useRef(null);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handlePreSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.name) { setError("Please fill in all fields."); return; }
    setIsCaptchaOpen(true);
  };
  const handleCaptchaChange = async (token) => {
    if (!token) return;
    setIsCaptchaOpen(false);
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, token }) });
      if (!res.ok) throw new Error("Subscription failed. Please try again.");
      setSubmitted(true);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); if (recaptchaRef.current) recaptchaRef.current.reset(); }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="nl-form"
            onSubmit={handlePreSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col sm:flex-row gap-0 mt-8 w-full max-w-xl border-b border-white/15"
          >
            <input type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} required
              className="flex-1 bg-transparent border-r border-white/15 px-0 pr-5 py-3 text-white text-sm placeholder-white/30 outline-none focus:placeholder-white/10 transition-colors"
            />
            <input type="email" name="email" placeholder="Email address" value={form.email} onChange={handleChange} required
              className="flex-1 bg-transparent px-5 py-3 text-white text-sm placeholder-white/30 outline-none focus:placeholder-white/10 transition-colors"
            />
            <button type="submit" disabled={loading}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 transition-colors text-sm whitespace-nowrap disabled:opacity-60 rounded-none"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : null}
              {loading ? "Subscribing…" : "Subscribe →"}
            </button>
          </motion.form>
        ) : (
          <motion.div key="nl-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mt-8 text-white">
            <CheckCircle size={16} className="text-green-400" />
            <span className="font-medium text-sm">Subscribed — welcome to the community.</span>
          </motion.div>
        )}
      </AnimatePresence>
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
      <Dialog open={isCaptchaOpen} onOpenChange={setIsCaptchaOpen}>
        <DialogContent className="sm:max-w-xs flex flex-col items-center justify-center p-6">
          <DialogHeader><DialogTitle className="text-center flex flex-col items-center gap-2"><ShieldCheck className="w-10 h-10 text-blue-600" /><span>Security Check</span></DialogTitle></DialogHeader>
          <div className="mt-4"><ReCAPTCHA ref={recaptchaRef} sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY} onChange={handleCaptchaChange} /></div>
        </DialogContent>
      </Dialog>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const recaptchaRef = useRef(null);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handlePreSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.subject || !form.message) { setError("All fields are required."); return; }
    setIsCaptchaOpen(true);
  };
  const handleCaptchaChange = async (token) => {
    if (!token) return;
    setIsCaptchaOpen(false);
    setLoading(true);
    try {
      const res = await fetch("/api/contact-email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.name, email: form.email, message: `Subject: ${form.subject}\n\n${form.message}`, token }) });
      if (!res.ok) throw new Error("Failed to send message.");
      setSubmitted(true);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); if (recaptchaRef.current) recaptchaRef.current.reset(); }
  };

  const channels = [
    { icon: Mail, label: "General Inquiries", value: "contact.discoverarch@gmail.com", href: "mailto:contact.discoverarch@gmail.com" },
    { icon: MessageSquare, label: "WhatsApp", value: "+91 98891 01119", href: "https://wa.me/919889101119" },
    { icon: Phone, label: "Phone", value: "+91 98891 01119", href: "tel:+919889101119" },
    { icon: Building2, label: "Partnerships", value: "Collaborations & Media", href: "mailto:contact.discoverarch@gmail.com" },
  ];

  const socials = [
    { icon: Instagram, label: "Instagram", href: "https://instagram.com/discoverarch" },
    { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/discoverarch1" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/discoverarch/" },
    { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@discoverarch" },
    { icon: Twitter, label: "X", href: "https://x.com/discoverarch" },
    { icon: Hash, label: "Threads", href: "https://www.threads.com/@discoverarch" },
    { icon: Users, label: "Community", href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K" },
  ];

  return (
    <div className="w-full antialiased bg-white">
      {/* ════════════════════════════════════════════════════════════════════
          SECTION 1 — HERO (pure white, editorial)
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative bg-white pt-32 pb-20 px-6 md:px-12 overflow-hidden">
        {/* Subtle background geometry */}
        <div className="absolute top-0 right-0 w-[520px] h-[520px] pointer-events-none">
          <svg viewBox="0 0 520 520" fill="none" className="w-full h-full opacity-[0.045]">
            <circle cx="420" cy="100" r="300" stroke="#1d4ed8" strokeWidth="1" />
            <circle cx="420" cy="100" r="220" stroke="#1d4ed8" strokeWidth="1" />
            <circle cx="420" cy="100" r="140" stroke="#1d4ed8" strokeWidth="1" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-8 h-px bg-blue-600" />
            <span className="text-blue-600 text-xs font-bold tracking-[4px] uppercase">Contact</span>
          </motion.div>

          {/* Headline — refined, not massive */}
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-slate-900 leading-[1.1] tracking-tight">
                Let&apos;s Start a{" "}
                <span className="relative inline-block">
                  <span className="text-blue-600">Conversation</span>
                  <svg className="absolute -bottom-1.5 left-0 w-full" height="4" viewBox="0 0 200 4">
                    <path d="M0 2 Q100 0 200 2" stroke="#2563eb" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  </svg>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-500 text-base leading-relaxed lg:pb-2 max-w-md"
            >
              Whether you have a project idea, a collaboration proposal, or a
              question — our team is available and ready to help you build
              something meaningful.
            </motion.p>
          </div>

          {/* ── Horizontal channel bar ── */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-0 border border-slate-200 rounded-2xl overflow-hidden">
            {channels.map((ch, i) => (
              <motion.a
                key={ch.label}
                href={ch.href}
                target={ch.href.startsWith("http") || ch.href.startsWith("mailto") || ch.href.startsWith("tel") ? "_blank" : "_self"}
                rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                className={`group flex flex-col gap-3 p-6 bg-white hover:bg-slate-50 transition-colors duration-200 ${i < channels.length - 1 ? "border-r border-slate-200 last:border-r-0" : ""} ${i >= 2 ? "border-t border-slate-200 lg:border-t-0" : ""}`}
              >
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
                  <ch.icon size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-1">{ch.label}</p>
                  <p className="text-slate-800 text-sm font-semibold leading-snug">{ch.value}</p>
                </div>
                <ArrowRight size={13} className="text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 2 — SPLIT: Dark form left | Light sidebar right
      ════════════════════════════════════════════════════════════════════ */}
      <section className="grid lg:grid-cols-[1fr_420px] min-h-[680px]">
        {/* ── LEFT: Dark Navy Form Panel ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#071428] px-8 md:px-14 py-16 relative overflow-hidden"
        >
          {/* Subtle blue glow top-left */}
          <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-blue-700/10 rounded-full blur-[100px] pointer-events-none" />
          {/* Grid texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)", backgroundSize: "40px 40px" }}
          />

          <div className="relative w-full">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-6 h-px bg-blue-500" />
              <span className="text-blue-400 text-[11px] font-bold tracking-[4px] uppercase">Direct Message</span>
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handlePreSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
                    <ArchInput id="name" name="name" label="Full Name" value={form.name} onChange={handleChange} required dark />
                    <ArchInput id="email" name="email" type="email" label="Email Address" value={form.email} onChange={handleChange} required dark />
                  </div>
                  <ArchInput id="subject" name="subject" label="Subject" value={form.subject} onChange={handleChange} required dark />
                  <ArchTextarea id="message" name="message" label="Your Message" value={form.message} onChange={handleChange} required rows={5} dark />

                  {error && (
                    <p className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-8 py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_24px_rgba(37,99,235,0.35)] hover:shadow-[0_4px_32px_rgba(37,99,235,0.5)]"
                    >
                      {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                      {loading ? "Sending…" : "Send Message"}
                      {!loading && <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />}
                    </motion.button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="flex flex-col items-start gap-4 py-12"
                >
                  <div className="w-14 h-14 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle size={28} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Message Received</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      We&apos;ll review your message and respond within 24 hours. Thank you for reaching out.
                    </p>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-2 text-blue-400 text-sm font-semibold hover:text-blue-300 transition-colors underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ── RIGHT: Light Info Sidebar ── */}
        <div className="bg-slate-50 border-l border-slate-200 px-8 md:px-10 py-16 flex flex-col gap-10">
          {/* Social */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-6 h-px bg-blue-600" />
              <span className="text-blue-600 text-[11px] font-bold tracking-[4px] uppercase">Follow Us</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              Daily inspiration, architecture competitions, and community updates.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  title={s.label}
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 shadow-sm"
                >
                  <s.icon size={15} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-slate-200" />

          {/* Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-6 h-px bg-blue-600" />
              <span className="text-blue-600 text-[11px] font-bold tracking-[4px] uppercase">Quick Info</span>
            </div>
            <div className="space-y-5">
              {[
                { icon: Clock, title: "Response Time", sub: "Within 24 hours" },
                { icon: MapPin, title: "Based in India", sub: "Serving architects worldwide" },
                { icon: Users, title: "5,000+ Community", sub: "Students & professionals" },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                    <item.icon size={15} />
                  </div>
                  <div>
                    <p className="text-slate-800 text-sm font-semibold leading-none mb-0.5">{item.title}</p>
                    <p className="text-slate-400 text-xs">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-slate-200" />

          {/* Career CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href="/career" className="group block">
              <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 to-[#071428] p-7 overflow-hidden border border-slate-800">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 mb-4">
                  <Briefcase size={15} />
                </div>
                <p className="text-[11px] font-bold text-blue-400 tracking-widest uppercase mb-2">Join the Team</p>
                <h3 className="text-white text-base font-bold leading-snug mb-2">
                  Become a Representative
                </h3>
                <p className="text-white/40 text-xs leading-relaxed mb-5">
                  Passionate about architecture? We&apos;re always looking for driven individuals.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all duration-200">
                  Explore Careers <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 3 — NEWSLETTER BAND (architectural, editorial)
      ════════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#071428] border-t border-white/[0.06] relative overflow-hidden">
        {/* Very subtle background accent */}
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid md:grid-cols-[1fr_1fr] divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
            {/* Left: editorial text */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="px-10 md:px-14 py-14"
            >
              <p className="text-blue-400 text-[11px] font-bold tracking-[4px] uppercase mb-5">Newsletter</p>
              <h2 className="text-2xl font-bold text-white mb-3 leading-snug">
                Stay Ahead of<br />the Curve
              </h2>
              <p className="text-white/35 text-sm leading-relaxed max-w-xs">
                Competitions, resources, and architectural insights — straight to your inbox.
              </p>

              {/* Stats row */}
              <div className="flex gap-8 mt-8 pt-8 border-t border-white/[0.06]">
                {[
                  { number: "5K+", label: "Members" },
                  { number: "24h", label: "Response" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-white text-xl font-bold">{stat.number}</p>
                    <p className="text-white/30 text-xs mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: clean subscription form */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="px-10 md:px-14 py-14 flex flex-col justify-center"
            >
              <p className="text-white/50 text-sm mb-2">Subscribe for free updates</p>
              <NewsletterForm />
              <p className="text-white/20 text-xs mt-4">No spam. Unsubscribe anytime.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Contact Form Captcha Modal ── */}
      <Dialog open={isCaptchaOpen} onOpenChange={setIsCaptchaOpen}>
        <DialogContent className="sm:max-w-xs flex flex-col items-center justify-center p-6">
          <DialogHeader>
            <DialogTitle className="text-center flex flex-col items-center gap-2">
              <ShieldCheck className="w-10 h-10 text-blue-600" />
              <span>Verify You&apos;re Human</span>
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <ReCAPTCHA ref={recaptchaRef} sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY} onChange={handleCaptchaChange} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
