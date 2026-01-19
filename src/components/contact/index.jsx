"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  Building,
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
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ... [ConnectionAnimation and ContactMethodCard components remain unchanged] ...
const ConnectionAnimation = () => {
  const nodes = [
    { cx: 50, cy: 150 },
    { cx: 150, cy: 50 },
    { cx: 250, cy: 150 },
    { cx: 350, cy: 50 },
    { cx: 150, cy: 250 },
    { cx: 350, cy: 250 },
    { cx: 250, cy: 50 },
    { cx: 50, cy: 50 },
    { cx: 350, y: 150 },
  ];

  const lines = [
    [0, 1],
    [0, 4],
    [1, 2],
    [1, 4],
    [2, 3],
    [2, 5],
    [3, 5],
    [4, 5],
    [1, 6],
    [3, 6],
    [0, 7],
    [7, 1],
    [7, 6],
    [3, 8],
    [5, 8],
    [2, 8],
  ];

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 400 300"
      className="max-w-sm mx-auto w-full mb-4"
    >
      <defs>
        <radialGradient id="nodeGradient">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#6366f1" />
        </radialGradient>
      </defs>
      <g>
        {lines.map(([start, end], i) => (
          <motion.line
            key={`line-${i}`}
            x1={nodes[start].cx}
            y1={nodes[start].cy}
            x2={nodes[end].cx}
            y2={nodes[end].cy}
            stroke="#93c5fd"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{
              duration: 1,
              delay: i * 0.05 + 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </g>
      <g>
        {nodes.map((node, i) => (
          <motion.g
            key={`node-group-${i}`}
            initial={{ x: node.cx, y: node.cy }}
            animate={{
              x: [node.cx, node.cx + Math.random() * 8 - 4, node.cx],
              y: [node.cy, node.cy + Math.random() * 8 - 4, node.cy],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            <motion.circle
              r="6"
              fill="url(#nodeGradient)"
              stroke="#4f46e5"
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: i * 0.05,
              }}
            />
          </motion.g>
        ))}
      </g>
    </svg>
  );
};

const ContactMethodCard = ({ icon, title, description, href, cta, delay }) => (
  <motion.a
    href={href}
    target={
      href.startsWith("http") ||
      href.startsWith("mailto") ||
      href.startsWith("tel")
        ? "_blank"
        : "_self"
    }
    rel={href.startsWith("http") ? "noopener noreferrer" : ""}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5, delay: delay }}
    className="block p-6 bg-white border border-gray-200 rounded-2xl group hover:shadow-xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1"
  >
    <div className="flex items-center gap-4">
      <div className="p-3 bg-blue-100 rounded-full text-blue-800 transition-colors duration-300 group-hover:bg-blue-200">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
    <div className="mt-4 text-sm font-semibold flex items-center text-blue-600 group-hover:text-blue-800 transition-colors">
      {cta}
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </div>
  </motion.a>
);

const SocialIcon = ({ href, icon, "aria-label": ariaLabel }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className="text-gray-500 hover:text-blue-800 hover:scale-110 transition-all duration-300"
  >
    {React.cloneElement(icon, { size: 24 })}
  </a>
);

const NewsletterIllustration = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 300 200"
    className="max-w-xs md:max-w-sm mx-auto"
  >
    <defs>
      <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#818cf8" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
      <filter id="rocketGlow">
        <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {[...Array(20)].map((_, i) => (
      <motion.circle
        key={i}
        cx={Math.random() * 300}
        cy={Math.random() * 200}
        r={Math.random() * 1.5}
        fill="white"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
      />
    ))}

    <motion.g
      initial={{ x: -100, y: 150, rotate: -15 }}
      animate={{ x: 350, y: -100, rotate: 15 }}
      transition={{
        duration: 10,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      }}
    >
      <motion.path
        d="M 20 110 C 10 130, 30 130, 20 150 C 30 130, 50 130, 40 110 Z"
        fill="#facc15"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: [1, 1.3, 1] }}
        transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
      />
      <path d="M 30 30 L 60 100 L 0 100 Z" fill="url(#rocketGradient)" />
      <ellipse cx="30" cy="100" rx="30" ry="15" fill="#a5b4fc" />
      <circle cx="30" cy="65" r="10" fill="#e0e7ff" />
      <path d="M 25 62 h 10 v 8 h -10 z" fill="#fff" />
      <path
        d="M 25 62 l 5 4 l 5 -4"
        stroke="#60a5fa"
        strokeWidth="1"
        fill="none"
      />
    </motion.g>
  </svg>
);

// --- NEWSLETTER FORM COMPONENT ---
const NewsletterForm = () => {
  const [newsletterForm, setNewsletterForm] = useState({ name: "", email: "" });
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  // Captcha state
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const recaptchaRef = useRef(null);

  const handleNewsletterChange = (e) => {
    const { name, value } = e.target;
    setNewsletterForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreSubmit = (e) => {
    e.preventDefault();
    setNewsletterError("");
    if (!newsletterForm.email || !newsletterForm.name) {
      setNewsletterError("Please fill in all fields.");
      return;
    }
    setIsCaptchaOpen(true); // Open captcha modal
  };

  const handleCaptchaChange = async (token) => {
    if (!token) return;

    // Close modal and start loading
    setIsCaptchaOpen(false);
    setNewsletterLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newsletterForm, token }), // Send token if needed by backend
      });
      if (!res.ok) throw new Error("Subscription failed. Please try again.");
      setNewsletterSubmitted(true);
    } catch (err) {
      setNewsletterError(err.message);
    } finally {
      setNewsletterLoading(false);
      if (recaptchaRef.current) recaptchaRef.current.reset();
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!newsletterSubmitted ? (
          <motion.form
            key="newsletter-form"
            onSubmit={handlePreSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-full">
                <Label htmlFor="newsletter-name" className="sr-only">
                  Name
                </Label>
                <Input
                  id="newsletter-name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={newsletterForm.name}
                  onChange={handleNewsletterChange}
                  required
                  className="bg-white text-black"
                />
              </div>
              <div className="w-full">
                <Label htmlFor="newsletter-email" className="sr-only">
                  Email
                </Label>
                <Input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={newsletterForm.email}
                  onChange={handleNewsletterChange}
                  required
                  className="bg-white text-black"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={newsletterLoading}
              className="w-full sm:w-auto bg-gray-900 text-white font-bold hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 px-6 py-3 h-auto"
            >
              {newsletterLoading ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : (
                "Subscribe"
              )}
            </Button>
            {newsletterError && (
              <p className="text-red-300 text-sm mt-2 text-center w-full bg-red-900/20 p-2 rounded">
                {newsletterError}
              </p>
            )}
          </motion.form>
        ) : (
          <motion.div
            key="newsletter-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 text-white flex items-center justify-center gap-2"
          >
            <CheckCircle className="h-6 w-6" />
            <p className="font-semibold">Thank you for subscribing!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Newsletter Captcha Modal */}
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

// --- MAIN PAGE COMPONENT ---
export default function LightFuturisticContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Contact Form Captcha State
  const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
  const recaptchaRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreSubmit = (e) => {
    e.preventDefault();
    setError("");
    // Basic validation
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
      const contactRes = await fetch("/api/contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: `Subject: ${form.subject}\n\n${form.message}`,
          token, // Send token if backend validates it
        }),
      });
      if (!contactRes.ok) throw new Error("Failed to send message.");
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      if (recaptchaRef.current) recaptchaRef.current.reset();
    }
  };

  const contactMethods = [
    {
      icon: <Mail size={20} />,
      title: "General Inquiries",
      description: "Questions, support, or feedback.",
      href: "mailto:contact.discoverarch@gmail.com",
      cta: "Email Us",
      delay: 0.1,
    },
    {
      icon: <Building size={20} />,
      title: "Partnerships",
      description: "Collaborations & media inquiries.",
      href: "mailto:contact.discoverarch@gmail.com",
      cta: "Email Us",
      delay: 0.2,
    },
    {
      icon: <MessageSquare size={20} />,
      title: "WhatsApp",
      description: "Chat with us for quick answers.",
      href: "https://wa.me/919889101119",
      cta: "Message Us",
      delay: 0.3,
    },
    {
      icon: <Phone size={20} />,
      title: "Phone Call",
      description: "Speak with our support team.",
      href: "tel:+919889101119",
      cta: "Call Us",
      delay: 0.4,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-gray-50 relative antialiased pt-24 md:pt-32 pb-16 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_#bfdbfe,_transparent_60%)] -z-10"></div>

      <div className="container mx-auto max-w-6xl p-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <ConnectionAnimation />
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tighter mt-4">
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Connect
            </span>
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto my-4 text-sm md:text-lg">
            Have a question, a project idea, or want to collaborate? We’re
            building the future of architecture, and we want you to be a part of
            it.
          </p>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-16">
          {contactMethods.map((method) => (
            <ContactMethodCard key={method.title} {...method} />
          ))}
        </div>

        {/* Form and Socials Section */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-gray-200">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handlePreSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full space-y-6"
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Send a Direct Message
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="mb-2 block">
                          Name
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className="bg-gray-50 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="mb-2 block">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          name="email"
                          placeholder="Your Email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className="bg-gray-50 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="subject" className="mb-2 block">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="bg-gray-50 border-gray-300 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message" className="mb-2 block">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Your Message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        className="bg-gray-50 border-gray-300 focus:ring-blue-500 resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-end">
                      <Button
                        type="submit"
                        disabled={loading}
                        className="bg-gray-900 text-white font-bold hover:bg-gray-700 transition-colors flex items-center gap-2 px-6 py-3"
                      >
                        {loading ? (
                          <Loader2 className="animate-spin h-5 w-5" />
                        ) : (
                          <Send className="h-5 w-5" />
                        )}
                        Send Message
                      </Button>
                    </div>
                    {error && (
                      <p className="text-red-500 text-sm mt-2 text-center bg-red-50 p-2 rounded">
                        {error}
                      </p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full text-center bg-green-50 border border-green-200 p-12 rounded-2xl"
                  >
                    <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900">
                      Message Sent!
                    </h3>
                    <p className="text-neutral-600 mt-2">
                      Thank you for reaching out. We'll be in touch soon.
                    </p>
                    <Button
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: "",
                          email: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="mt-6 bg-gray-900 text-white font-bold hover:bg-gray-700"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-2 space-y-8 lg:pt-12">
              <div className="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Social Channels
                </h3>
                <p className="text-neutral-600 text-sm mb-6">
                  Follow us for daily inspiration, updates, and community
                  highlights.
                </p>
                <div className="flex justify-start gap-6 flex-wrap">
                  <SocialIcon
                    href="https://instagram.com/discoverarch"
                    icon={<Instagram />}
                    aria-label="Instagram"
                  />
                  <SocialIcon
                    href="https://www.facebook.com/discoverarch1"
                    icon={<Facebook />}
                    aria-label="Facebook"
                  />
                  <SocialIcon
                    href="https://www.linkedin.com/company/discoverarch/"
                    icon={<Linkedin />}
                    aria-label="LinkedIn"
                  />
                  <SocialIcon
                    href="https://www.youtube.com/@discoverarch"
                    icon={<Youtube />}
                    aria-label="Youtube"
                  />
                  <SocialIcon
                    href="https://x.com/discoverarch"
                    icon={<Twitter />}
                    aria-label="X (Twitter)"
                  />
                  <SocialIcon
                    href="https://www.threads.com/@discoverarch"
                    icon={<Hash />}
                    aria-label="Threads"
                  />
                  <SocialIcon
                    href="https://chat.whatsapp.com/DOlLTDMAO711b4zWZtb00K"
                    icon={<Users />}
                    aria-label="Community"
                  />
                </div>
              </div>
              <div className="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Career Opportunities
                </h3>
                <p className="text-neutral-600 text-sm mb-6">
                  Want to be part of our team? We're always looking for
                  passionate individuals.
                </p>
                <Link href="/career">
                  <Button
                    variant="outline"
                    className="w-full bg-transparent text-gray-800 border-gray-300 hover:bg-gray-100 hover:text-gray-900"
                  >
                    Become a Representative{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 sm:p-12 order-2 md:order-1 text-white">
              <h2 className="text-3xl font-bold">Stay Ahead of the Curve</h2>
              <p className="mt-2 text-blue-100">
                Join our newsletter for the latest on competitions, resources,
                and architectural insights.
              </p>
              <NewsletterForm />
            </div>
            <div className="order-1 md:order-2 h-full min-h-[250px] md:min-h-full flex items-center justify-center p-4">
              <NewsletterIllustration />
            </div>
          </div>
        </div>
      </div>

      {/* Main Contact Form Captcha Modal */}
      <Dialog open={isCaptchaOpen} onOpenChange={setIsCaptchaOpen}>
        <DialogContent className="sm:max-w-xs flex flex-col items-center justify-center p-6">
          <DialogHeader>
            <DialogTitle className="text-center flex flex-col items-center gap-2">
              <ShieldCheck className="w-10 h-10 text-blue-600" />
              <span>Verify</span>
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
    </div>
  );
}
