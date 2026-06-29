// src/components/portfolio/themes/minimal/ContactSection.jsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Loader2, Linkedin, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const AVAIL_COLORS = {
  available: "bg-emerald-400",
  open: "bg-blue-400",
  busy: "bg-amber-400",
  "prefer-not-to-say": "bg-gray-400",
};

export default function MinimalContactSection({ portfolio, userProfile, username }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading]   = useState(false);

  if (portfolio?.showContact === false) return null;

  const handleChange = e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/portfolio/contact/${username}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: formData.name,
          senderEmail: formData.email,
          message: formData.message
        })
      });
      if (!res.ok) throw new Error("Failed to send");
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const hasContactInfo = (portfolio?.contactShowEmail && userProfile?.email) || 
                         (portfolio?.contactShowLinkedin && userProfile?.socialLinks?.linkedin) ||
                         userProfile?.currentLocation;

  return (
    <section id="contact" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
          
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Connect</p>
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-8">
              Let's create<br />something <span className="text-white/40">great.</span>
            </h2>

            {portfolio?.contactAvailability && portfolio.contactAvailability !== "prefer-not-to-say" && (
              <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/[0.04] border border-white/[0.08] rounded-full mb-12">
                <span className={`w-2 h-2 rounded-full animate-pulse ${AVAIL_COLORS[portfolio.contactAvailability]}`} />
                <span className="text-sm font-semibold text-white/70">
                  {portfolio.contactAvailability.split("-").join(" ")}
                </span>
              </div>
            )}

            {hasContactInfo && (
              <div className="space-y-8 border-t border-white/[0.06] pt-12">
                {portfolio?.contactShowEmail && userProfile?.email && (
                  <a href={`mailto:${userProfile.email}`} className="group flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50 group-hover:bg-white group-hover:text-black transition-all">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">Email</p>
                      <p className="text-lg font-medium text-white group-hover:text-white/70 transition-colors">{userProfile.email}</p>
                    </div>
                  </a>
                )}
                
                {portfolio?.contactShowLinkedin && userProfile?.socialLinks?.linkedin && (
                  <a href={userProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50 group-hover:bg-[#0A66C2] group-hover:text-white group-hover:border-[#0A66C2] transition-all">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">LinkedIn</p>
                      <p className="text-lg font-medium text-white group-hover:text-white/70 transition-colors">View Profile</p>
                    </div>
                  </a>
                )}

                {userProfile?.currentLocation && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">Location</p>
                      <p className="text-lg font-medium text-white">{userProfile.currentLocation}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Right: Form */}
          {portfolio?.contactFormEnabled !== false && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-[#111] border border-white/[0.04] rounded-3xl p-8 sm:p-12 relative overflow-hidden"
            >
              <div className="mb-10">
                <h3 className="text-2xl font-bold text-white mb-2">{portfolio?.contactFormTitle || "Send a message"}</h3>
                <p className="text-white/40">{portfolio?.contactFormSubtitle || "I'll get back to you as soon as possible."}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Name</label>
                    <input
                      name="name" value={formData.name} onChange={handleChange} required
                      className="w-full bg-white/[0.03] border-b-2 border-white/[0.08] focus:border-white px-4 py-3 text-white placeholder:text-white/20 transition-colors outline-none rounded-t-xl"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Email</label>
                    <input
                      name="email" type="email" value={formData.email} onChange={handleChange} required
                      className="w-full bg-white/[0.03] border-b-2 border-white/[0.08] focus:border-white px-4 py-3 text-white placeholder:text-white/20 transition-colors outline-none rounded-t-xl"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Message</label>
                  <textarea
                    name="message" value={formData.message} onChange={handleChange} required rows={4}
                    className="w-full bg-white/[0.03] border-b-2 border-white/[0.08] focus:border-white px-4 py-3 text-white placeholder:text-white/20 transition-colors outline-none resize-none rounded-t-xl"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit" disabled={loading}
                  className="group w-full flex items-center justify-between bg-white hover:bg-white/90 text-black px-6 py-4 rounded-xl font-bold transition-all disabled:opacity-70 mt-4"
                >
                  <span className="text-lg">{loading ? "Sending..." : "Send Message"}</span>
                  <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
                  </div>
                </button>
              </form>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}
