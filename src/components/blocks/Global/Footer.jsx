"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaUsers,
} from "react-icons/fa";
import { FaXTwitter, FaThreads } from "react-icons/fa6";
import { toast } from "sonner";
import { Loader2, ShieldCheck, ArrowUp, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import ReCAPTCHA from "react-google-recaptcha";
import LensWordmark from "@/components/ui/lens-wordmark";

const SOCIAL_LINKS = [
  { href: "https://instagram.com/discoverarch", icon: FaInstagram, label: "Instagram" },
  { href: "https://www.facebook.com/discoverarch1", icon: FaFacebookF, label: "Facebook" },
  { href: "https://www.linkedin.com/company/discoverarch/", icon: FaLinkedinIn, label: "LinkedIn" },
  { href: "https://www.youtube.com/@discoverarch", icon: FaYoutube, label: "YouTube" },
  { href: "https://x.com/discoverarch", icon: FaXTwitter, label: "X (Twitter)" },
  { href: "https://www.threads.com/@discoverarch", icon: FaThreads, label: "Threads" },
];

const COMMUNITY_LINKS = [
  { href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K", icon: FaUsers, label: "Community" },
  { href: "https://wa.me/919839101119", icon: FaWhatsapp, label: "WhatsApp" },
];

const LINK_GROUPS = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/team", label: "Our Team" },
      { href: "/contact", label: "Contact" },
      { href: "/career", label: "Careers" },
    ],
  },
  {
    title: "Engage",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/competitions", label: "Competitions" },
      { href: "/featured", label: "Featured" },
      { href: "/gallery", label: "Gallery" },
      { href: "/jobs", label: "Jobs" },
      { href: "/competitions/get-certificate", label: "Certificate" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-conditions", label: "Terms & Conditions" },
      { href: "/refund-policy", label: "Refund Policy" },
    ],
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BEAM_CSS = `
@keyframes daBeamSweep {
  0%, 100% {
    transform: translate3d(-8%, -4%, 0) rotate(-24deg);
    opacity: 0.45;
  }
  50% {
    transform: translate3d(8%, 4%, 0) rotate(-21deg);
    opacity: 0.72;
  }
}
.da-footer-beam {
  animation: daBeamSweep 14s ease-in-out infinite;
  will-change: transform, opacity;
}
@media (prefers-reduced-motion: reduce) {
  .da-footer-beam { animation: none; }
}
`;

const Footer = ({ newsletterEnabled = true }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaSize, setCaptchaSize] = useState("normal");
  const [pointer, setPointer] = useState({ x: 50, y: 35, active: false });
  const recaptchaRef = useRef(null);
  const footerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reduceMotion || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const handlePreSubscribe = (e) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setCaptchaSize(window.innerWidth < 400 ? "compact" : "normal");
    setShowCaptcha(true);
  };

  const handleCaptchaChange = async (token) => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.message || "Subscription failed. You may already be subscribed."
        );
      }
      toast.success("Subscribed successfully! Welcome to the community.");
      setEmail("");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
      recaptchaRef.current?.reset();
      setShowCaptcha(false);
    }
  };

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="relative bg-[#02091a] text-slate-300 overflow-hidden border-t border-white/10"
    >
      <style dangerouslySetInnerHTML={{ __html: BEAM_CSS }} />

      {/* Slow Diagonal Shaft of Ambient Light (Beam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 left-[-10%] w-[120%] h-[180%] da-footer-beam"
        style={{
          background:
            "linear-gradient(90deg, transparent 20%, rgba(59,130,246,0.12) 45%, rgba(147,197,253,0.18) 50%, rgba(59,130,246,0.10) 55%, transparent 80%)",
          filter: "blur(36px)",
        }}
      />

      {/* Interactive Pointer Glow passing behind columns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0.35,
          background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(37, 99, 235, 0.16), transparent 65%)`,
        }}
      />

      {/* Fine Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16">
        {/* Top Row: Brand & Motto + Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-lg">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/assets/ui/discoverarch.svg"
                alt="DiscoverArch"
                width={150}
                height={48}
                className="h-auto w-[140px]"
              />
            </Link>
            <p className="text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
              Shaping spatial thinkers.
              <br />
              <span className="text-slate-400 font-normal">
                Built for students and emerging architects worldwide.
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start sm:self-end px-4 py-2 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md hover:bg-white hover:text-[#02091a] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Middle Grid: Newsletter + Structured Nav Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 border-b border-white/10">
          {/* Left: Newsletter & Community */}
          <div className="lg:col-span-5 space-y-6">
            {newsletterEnabled && (
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Stay updated
                </p>
                <p className="text-sm text-slate-400 max-w-sm">
                  Get competition briefs, jury announcements, and featured architectural projects delivered to your inbox.
                </p>

                <form onSubmit={handlePreSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    required
                    disabled={loading}
                    className="flex-1 h-10 px-4 rounded-full bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-400 backdrop-blur-md"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="h-10 px-5 rounded-full bg-[#1D4ED8] hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer flex-shrink-0"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        Subscribe <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>

                {showCaptcha && (
                  <div className="pt-2 space-y-2">
                    <p className="flex items-center gap-1.5 text-xs text-slate-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                      Complete verification to subscribe
                    </p>
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                      onChange={handleCaptchaChange}
                      size={captchaSize}
                      theme="dark"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              {COMMUNITY_LINKS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md hover:border-blue-400 hover:bg-blue-500/15 text-xs font-medium text-white transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-blue-400" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Link Columns */}
          <nav
            aria-label="Footer"
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-8"
          >
            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-400 mb-3.5">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Legal & Glassy Social Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} <span className="font-raisah tracking-wide">DiscoverArch</span>. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-2">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md hover:bg-white hover:text-[#02091a] flex items-center justify-center text-slate-300 transition-all hover:-translate-y-0.5"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Giant Interactive Lens Wordmark */}
      <div className="relative z-10 w-full pt-4">
        <LensWordmark
          text="discoverarch"
          backgroundColor="transparent"
          mistColor="#02091a"
          mist={85}
          inset={1.5}
          color="#F8FAFC"
          midColor="rgba(191, 219, 254, 0.72)"
          bottomColor="rgba(29, 78, 216, 0.45)"
          outlineColor="rgba(147, 197, 253, 0.9)"
          glassColor="rgba(59, 130, 246, 0.1)"
          glowColor="rgba(147, 197, 253, 0.35)"
          boxColor="rgba(255, 255, 255, 0.45)"
          labelColor="rgba(148, 163, 184, 0.85)"
          lineColor="#3B82F6"
          font={{ fontFamily: 'Raisah', fontWeight: 500, letterSpacing: '-0.02em' }}
          showGuides={false}
          align="bottom"
        />
      </div>
    </footer>
  );
};

export default Footer;
