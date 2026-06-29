// themes/dark-studio/ContactSection.jsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Linkedin, Send, Loader2 } from "lucide-react";

export default function DarkStudioContactSection({ portfolio, userProfile, username }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSending(true);
    try {
      const res = await fetch(`/api/portfolio/contact/${username}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: name,
          senderEmail: email,
          message: message
        })
      });
      if (!res.ok) throw new Error("Failed to send");
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-28 ds-border border-x-0 border-t-0">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center gap-4 mb-16">
          <span className="ds-divider" />
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Contact</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left */}
          <div>
            <h2 className="ds-serif font-bold italic text-[clamp(3rem,8vw,6rem)] leading-none text-white/90 mb-8">
              Let's Work<br/>
              <span className="ds-accent">Together</span>
            </h2>

            <p className="text-white/40 leading-relaxed mb-10 max-w-md">
              {portfolio?.contactFormSubtitle || "Ready to create something meaningful. Let's start a conversation about your project."}
            </p>

            <div className="flex flex-col gap-4">
              {portfolio?.contactShowEmail !== false && userProfile?.email && (
                <a href={`mailto:${userProfile.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-white/50 hover:text-white transition-colors group">
                  <span className="w-9 h-9 flex items-center justify-center ds-card hover:border-[#C9A84C]/30 group-hover:bg-[#C9A84C]/10 transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  {userProfile.email}
                </a>
              )}
              {portfolio?.contactShowLinkedin !== false && userProfile?.socialLinks?.linkedin && (
                <a href={userProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-medium text-white/50 hover:text-white transition-colors group">
                  <span className="w-9 h-9 flex items-center justify-center ds-card hover:border-[#C9A84C]/30 group-hover:bg-[#C9A84C]/10 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  LinkedIn Profile
                </a>
              )}
            </div>
          </div>

          {/* Right: form */}
          {portfolio?.contactFormEnabled !== false && (
            <div>
              {sent ? (
                <div className="ds-card p-12 text-center ds-glow">
                  <p className="ds-serif ds-accent text-5xl italic mb-4">✓</p>
                  <h3 className="ds-serif font-semibold text-2xl italic text-white/80 mb-2">Message Received</h3>
                  <p className="text-white/40 text-sm">I'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="ds-serif font-semibold text-2xl italic text-white/80 mb-8">
                    {portfolio?.contactFormTitle || "Send a Message"}
                  </p>
                  {[
                    { label: "Name", val: name, set: setName, type: "text" },
                    { label: "Email", val: email, set: setEmail, type: "email" },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 block mb-2">{f.label}</label>
                      <input type={f.type} value={f.val} onChange={e => f.set(e.target.value)} required
                        className="w-full px-4 py-3.5 bg-transparent ds-border text-white text-sm outline-none focus:border-[#C9A84C]/50 transition-colors" />
                    </div>
                  ))}
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-white/30 block mb-2">Message</label>
                    <textarea rows={5} value={message} onChange={e => setMessage(e.target.value)} required
                      className="w-full px-4 py-3.5 bg-transparent ds-border text-white text-sm outline-none focus:border-[#C9A84C]/50 transition-colors resize-none" />
                  </div>
                  <button type="submit" disabled={sending}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-[#C9A84C] text-black font-semibold text-sm tracking-wider hover:bg-[#E5C06A] transition-colors disabled:opacity-50">
                    {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {sending ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="mt-24 pt-6 ds-border border-x-0 border-b-0 flex items-center justify-between">
          <span className="text-[10px] text-white/20 uppercase tracking-widest">
            © {new Date().getFullYear()} {fullName || username}
          </span>
          <span className="text-[10px] text-white/15">DiscoverArch Portfolio</span>
        </div>
      </div>
    </section>
  );
}
