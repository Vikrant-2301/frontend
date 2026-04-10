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
} from "lucide-react";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/* ─── Shared animation helpers ─────────────────────────────── */
function FadeLine({ children, delay = 0, className = "", viewport = true }) {
  const props = viewport
    ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 } }
    : { animate: { opacity: 1, y: 0 } };
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      {...props}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Label({ text, dark = false }) {
  return (
    <span
      className={`text-[10px] font-bold tracking-[0.26em] uppercase ${
        dark ? "text-blue-400" : "text-blue-700"
      }`}
    >
      {text}
    </span>
  );
}

/* ─── Floating-label input ─────────────────────────────────── */
function ArchInput({ id, name, type = "text", label, value, onChange, required, dark = false }) {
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
        className={`peer w-full bg-transparent pt-6 pb-2 px-0 text-sm outline-none border-b transition-all duration-300 ${
          dark
            ? "text-white border-white/15 focus:border-blue-400 placeholder-transparent"
            : "text-slate-900 border-slate-200 focus:border-blue-600 placeholder-transparent"
        }`}
      />
      <label
        htmlFor={id}
        className={`absolute left-0 pointer-events-none transition-all duration-200 font-medium ${
          active
            ? `top-0 text-[10px] tracking-[0.22em] uppercase ${dark ? "text-blue-400" : "text-blue-600"}`
            : `top-5 text-sm ${dark ? "text-white/35" : "text-slate-400"}`
        }`}
      >
        {label}
      </label>
      <span
        className={`absolute bottom-0 left-0 h-[1.5px] bg-blue-500 transition-all duration-300 ${
          focused ? "w-full" : "w-0"
        }`}
      />
    </div>
  );
}

function ArchTextarea({ id, name, label, value, onChange, required, rows = 5, dark = false }) {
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
        className={`w-full bg-transparent pt-6 pb-2 px-0 text-sm outline-none border-b resize-none transition-all duration-300 ${
          dark
            ? "text-white border-white/15 focus:border-blue-400 placeholder-transparent"
            : "text-slate-900 border-slate-200 focus:border-blue-600 placeholder-transparent"
        }`}
      />
      <label
        htmlFor={id}
        className={`absolute left-0 pointer-events-none transition-all duration-200 font-medium ${
          active
            ? `top-0 text-[10px] tracking-[0.22em] uppercase ${dark ? "text-blue-400" : "text-blue-600"}`
            : `top-5 text-sm ${dark ? "text-white/35" : "text-slate-400"}`
        }`}
      >
        {label}
      </label>
      <span
        className={`absolute bottom-0 left-0 h-[1.5px] bg-blue-500 transition-all duration-300 ${
          focused ? "w-full" : "w-0"
        }`}
      />
    </div>
  );
}

/* ─── Newsletter Form ──────────────────────────────────────── */
function NewsletterForm() {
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
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, token }),
      });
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
            className="space-y-4 mt-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <ArchInput id="nl-name" name="name" label="Your Name" value={form.name} onChange={handleChange} required dark />
              <ArchInput id="nl-email" name="email" type="email" label="Email Address" value={form.email} onChange={handleChange} required dark />
            </div>
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-7 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 shadow-[0_4px_20px_rgba(37,99,235,0.3)]"
              >
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                {loading ? "Subscribing…" : "Subscribe"}
                {!loading && <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />}
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="nl-success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mt-6"
          >
            <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
            <span className="text-white/70 text-sm">Subscribed — welcome to the community.</span>
          </motion.div>
        )}
      </AnimatePresence>
      <Dialog open={isCaptchaOpen} onOpenChange={setIsCaptchaOpen}>
        <DialogContent className="sm:max-w-xs flex flex-col items-center justify-center p-6">
          <DialogHeader>
            <DialogTitle className="text-center flex flex-col items-center gap-2">
              <ShieldCheck className="w-10 h-10 text-blue-600" />
              <span>Security Check</span>
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <ReCAPTCHA ref={recaptchaRef} sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY} onChange={handleCaptchaChange} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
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
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError("All fields are required.");
      return;
    }
    setIsCaptchaOpen(true);
  };
  const handleCaptchaChange = async (token) => {
    if (!token) return;
    setIsCaptchaOpen(false);
    setLoading(true);
    try {
      const res = await fetch("/api/contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: `Subject: ${form.subject}\n\n${form.message}`,
          token,
        }),
      });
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
    { icon: Twitter, label: "X / Twitter", href: "https://x.com/discoverarch" },
    { icon: Hash, label: "Threads", href: "https://www.threads.com/@discoverarch" },
    { icon: Users, label: "Community", href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K" },
  ];

  return (
    <div className="w-full antialiased font-sans">

      {/* ══════════════════════════════════════════════════════
          HERO — Dark navy (matches WhatWeDo from AboutSectionOne)
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "#02091a" }}
      >
        {/* Grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Top edge accent */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }}
        />
        {/* Ambient glow */}
        <div
          className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(29,78,216,0.1) 0%, transparent 70%)" }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          {/* Eyebrow label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <Label text="Get In Touch" dark />
          </motion.div>

          {/* Headline + subtitle grid */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end pb-14 border-b"
            style={{ borderColor: "rgba(255,255,255,0.05)" }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-tight text-white leading-[1.1]"
            >
              Let's start a<br />
              <span style={{ color: "#60a5fa" }}>conversation.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-slate-400 text-sm md:text-base leading-relaxed max-w-lg lg:pb-2"
            >
              Whether you have a project idea, a collaboration proposal, or simply a
              question — our team is here, ready to help you build something meaningful.
              We respond within 24 hours.
            </motion.p>
          </div>

          {/* Channel cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-10">
            {channels.map((ch, i) => (
              <motion.a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
                className="group flex flex-col gap-4 p-5 rounded-2xl border transition-all duration-300 hover:border-blue-500/30"
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.025)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-blue-400 transition-all duration-300 group-hover:text-blue-300"
                  style={{ background: "rgba(29,78,216,0.12)", border: "1px solid rgba(29,78,216,0.25)" }}
                >
                  <ch.icon size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.22em] mb-1">{ch.label}</p>
                  <p className="text-white text-sm font-semibold leading-snug">{ch.value}</p>
                </div>
                <ArrowRight
                  size={13}
                  className="text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTACT FORM — White (matches WhoWeAre from AboutSectionOne)
      ══════════════════════════════════════════════════════ */}
      <section className="relative py-20 md:py-28 bg-white overflow-hidden">
        {/* Soft blue tint */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(219,234,254,0.5) 0%, transparent 70%)" }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          {/* Section header */}
          <FadeLine className="mb-10">
            <Label text="Send a Message" />
          </FadeLine>

          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start pb-14 border-b border-slate-100"
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(1.75rem,3.5vw,2.8rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
            >
              We'd love to hear<br className="hidden sm:block" /> what you're working on.
            </motion.h2>

            <FadeLine delay={0.12} className="text-slate-500 text-sm leading-relaxed">
              Fill in the form and our team will get back to you within 24 hours. For
              urgent matters, reach us directly via WhatsApp or email.
            </FadeLine>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mt-14 items-start">

            {/* ── LEFT: Dark form card ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div
                className="rounded-2xl border p-7 md:p-10 shadow-[0_20px_60px_rgba(2,9,26,0.1)] relative overflow-hidden"
                style={{ background: "#02091a", borderColor: "rgba(255,255,255,0.07)" }}
              >
                {/* Inner grid texture */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.02]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <div
                  className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(29,78,216,0.1) 0%, transparent 70%)" }}
                />

                <div className="relative z-10">
                  <AnimatePresence mode="wait">
                    {!submitted ? (
                      <motion.form
                        key="main-form"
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
                          <div
                            className="flex items-center gap-3 rounded-xl px-4 py-3"
                            style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
                          >
                            <p className="text-red-400 text-xs">{error}</p>
                          </div>
                        )}

                        <div className="pt-2 flex items-center gap-4 flex-wrap">
                          <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="group inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-8 py-3.5 rounded-xl transition-all duration-200 disabled:opacity-50 shadow-[0_4px_24px_rgba(37,99,235,0.35)]"
                          >
                            {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={14} />}
                            {loading ? "Sending…" : "Send Message"}
                            {!loading && <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />}
                          </motion.button>
                          <p className="text-slate-600 text-xs">We respond within 24 hours.</p>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="main-success"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="flex flex-col items-start gap-5 py-10"
                      >
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center"
                          style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.25)" }}
                        >
                          <CheckCircle size={28} className="text-green-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white mb-2">Message Received</h3>
                          <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                            We'll review your message and respond within 24 hours. Thank you for reaching out.
                          </p>
                        </div>
                        <button
                          onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                          className="text-blue-400 text-sm font-semibold hover:text-blue-300 transition-colors underline underline-offset-4"
                        >
                          Send another message
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* ── RIGHT: Info sidebar ── */}
            <div className="lg:col-span-5 space-y-8">

              {/* Quick info */}
              <FadeLine delay={0.1}>
                <Label text="Quick Info" />
              </FadeLine>
              <div className="space-y-3">
                {[
                  { icon: Clock, title: "Response Time", sub: "Within 24 hours" },
                  { icon: MapPin, title: "Based in India", sub: "Serving architects worldwide" },
                  { icon: Users, title: "5,000+ Community", sub: "Students & professionals" },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.08 * i }}
                    className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                      <item.icon size={15} />
                    </div>
                    <div>
                      <p className="text-slate-800 text-sm font-semibold leading-none mb-0.5">{item.title}</p>
                      <p className="text-slate-400 text-xs">{item.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-slate-100" />

              {/* Socials */}
              <FadeLine delay={0.14}>
                <Label text="Follow Us" />
              </FadeLine>
              <p className="text-slate-500 text-sm leading-relaxed -mt-4">
                Daily inspiration, competitions, and community updates.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 shadow-sm"
                  >
                    <s.icon size={15} />
                  </motion.a>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-slate-100" />

              {/* Career CTA */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Link href="/career" className="group block">
                  <div
                    className="relative rounded-2xl border p-6 overflow-hidden transition-all duration-300 group-hover:border-blue-500/30"
                    style={{ background: "#02091a", borderColor: "rgba(255,255,255,0.07)" }}
                  >
                    <div
                      className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                      style={{ background: "radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 70%)" }}
                    />
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-blue-400 mb-4"
                      style={{ background: "rgba(29,78,216,0.12)", border: "1px solid rgba(29,78,216,0.25)" }}
                    >
                      <Briefcase size={15} />
                    </div>
                    <p className="text-[10px] font-bold text-blue-400 tracking-[0.22em] uppercase mb-2">Join the Team</p>
                    <h3 className="text-white text-sm font-bold leading-snug mb-2">Become a Representative</h3>
                    <p className="text-white/40 text-xs leading-relaxed mb-4">
                      Passionate about architecture? We're always looking for driven individuals.
                    </p>
                    <span className="inline-flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all duration-200">
                      Explore Careers <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          NEWSLETTER — Dark navy (matches WhatWeDo rhythm)
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 md:py-28 overflow-hidden"
        style={{ background: "#02091a" }}
      >
        {/* Grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.4),transparent)" }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start pb-14 border-b"
            style={{ borderColor: "rgba(255,255,255,0.05)" }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(1.75rem,3.5vw,2.8rem)] font-bold tracking-tight text-white leading-[1.15]"
            >
              Stay ahead of<br className="hidden sm:block" /> the curve.
            </motion.h2>
            <FadeLine delay={0.12} className="text-slate-500 text-sm leading-relaxed">
              Competitions, resources, and architectural insights — straight to your inbox. Join 5,000+ students and professionals already in the community.
            </FadeLine>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-14 items-start">
            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <FadeLine className="mb-6">
                <Label text="Newsletter" dark />
              </FadeLine>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { n: "5K+", l: "Members globally" },
                  { n: "18+", l: "Media partners" },
                  { n: "24h", l: "Response time" },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.07 * i }}
                    className="flex flex-col gap-1 p-4 rounded-xl border"
                    style={{ borderColor: "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.025)" }}
                  >
                    <span className="text-xl font-bold text-white">{s.n}</span>
                    <span className="text-[10px] text-slate-600 leading-tight">{s.l}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-slate-600 text-xs">No spam. Unsubscribe anytime.</p>
            </motion.div>

            {/* Newsletter form */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <NewsletterForm />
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
              <span>Verify You're Human</span>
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
