"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaArrowRight,
  FaUsers,
  FaTwitter,
  FaHashtag,
} from "react-icons/fa";
import { toast } from "sonner";
import { Loader2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Footer = ({ newsletterEnabled = true }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Captcha state
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const recaptchaRef = useRef(null);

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
      href: "https://wa.me/+919839101119",
      icon: <FaWhatsapp />,
      label: "Support",
    },
    {
      href: "https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K",
      icon: <FaUsers />,
      label: "Community Channel",
    },
  ];

  const footerLinkGroups = [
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

  const marqueeText = "DiscoverArch • ".repeat(16);

  const handlePreSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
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
        body: JSON.stringify({ email, token }),
      });
      if (!res.ok)
        throw new Error("Subscription failed. You may already be subscribed.");
      toast.success("Subscribed successfully! Welcome to the community.");
      setEmail("");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
      if (recaptchaRef.current) recaptchaRef.current.reset();
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <>
      <footer className="relative bg-slate-950 text-slate-300 font-sans overflow-hidden">
        {/* Animated Aurora Background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute bottom-0 left-[-20%] right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(56,189,248,0.15),rgba(255,255,255,0))]"></div>
          <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(56,189,248,0.15),rgba(255,255,255,0))]"></div>
        </div>

        <motion.div
          className="relative z-10 container mx-auto px-6 pt-24 pb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.15 }}
        >
          {/* === Top Section: Newsletter CTA === */}
          {newsletterEnabled && (
          <motion.div
            variants={sectionVariants}
            className="text-center bg-black/20 border border-white/10 rounded-2xl p-8 md:p-12 mb-20 backdrop-blur-sm"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join the Architectural Vanguard
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 mb-8">
              Subscribe to our newsletter for the latest competitions, featured
              projects, and insights shaping the future of design.
            </p>
            <form
              onSubmit={handlePreSubscribe}
              className="flex flex-col items-center justify-center max-w-lg mx-auto gap-3"
            >
              <div className="flex flex-col sm:flex-row w-full gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email address..."
                  className="bg-white/5 text-white border-slate-700 placeholder:text-slate-500 rounded-full focus:ring-2 focus:ring-white/50 focus:border-white h-12 px-5 flex-grow w-full"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
                <Button
                  type="submit"
                  className="bg-white text-black rounded-full hover:bg-slate-200 h-12 px-6 w-full sm:w-auto flex items-center gap-2 group"
                  disabled={loading}
                  aria-label="Subscribe"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <span>Join Now</span>
                      <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
          )}

          {/* === Middle Section: Links and Brand === */}
          <motion.div
            variants={sectionVariants}
            className="grid grid-cols-1 md:grid-cols-12 gap-10 text-center md:text-left"
          >
            <div className="md:col-span-3 flex flex-col items-center md:items-start">
              <Link href="/" className="inline-block mb-4">
                <Image
                  src="/assets/ui/discoverarch.svg"
                  alt="Discover Arch Logo"
                  width={150}
                  height={50}
                />
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                A global platform for showcasing and discovering architectural
                talent.
              </p>
            </div>
            <div className="md:col-span-9 grid grid-cols-2 lg:grid-cols-3 gap-8">
              {footerLinkGroups.map((group) => (
                <div key={group.title} className="text-sm">
                  <h3 className="font-semibold text-white mb-4 tracking-wider uppercase">
                    {group.title}
                  </h3>
                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-slate-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* === Bottom Bar: Copyright & Socials === */}
          <motion.div
            variants={sectionVariants}
            className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row-reverse justify-between items-center text-sm text-slate-500 gap-6"
          >
            <div className="flex flex-wrap justify-center md:justify-end gap-5">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-slate-400 hover:text-white transition-colors text-xl"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-xs">
              Copyright © {new Date().getFullYear()} DiscoverArch. All Rights
              Reserved.
            </p>
          </motion.div>
        </motion.div>

        {/* === Seamless Animated Marquee === */}
        <div className="relative w-full overflow-hidden mt-8 pointer-events-none">
          <motion.div
            className="flex whitespace-nowrap"
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{
              duration: 40,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
          >
            <div className="font-sans font-black text-[15vw] leading-none bg-clip-text text-transparent bg-gradient-to-r from-white/10 via-white/20 to-white/10 select-none pr-8">
              {marqueeText}
            </div>
            <div className="font-sans font-black text-[15vw] leading-none bg-clip-text text-transparent bg-gradient-to-r from-white/10 via-white/20 to-white/10 select-none pr-8">
              {marqueeText}
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Footer Captcha Modal */}
      <Dialog open={isCaptchaOpen} onOpenChange={setIsCaptchaOpen}>
        <DialogContent className="sm:max-w-xs flex flex-col items-center justify-center p-6">
          <DialogHeader>
            <DialogTitle className="text-center flex flex-col items-center gap-2">
              <ShieldCheck className="w-10 h-10 text-blue-600" />
              <span>Security Check</span>
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
              onChange={handleCaptchaChange}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Footer;
