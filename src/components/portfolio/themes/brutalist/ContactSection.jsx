// themes/brutalist/ContactSection.jsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Linkedin, Send, Loader2 } from "lucide-react";

const AVAIL_MAP = {
  available: "Available for new projects",
  open: "Open to opportunities",
  busy: "Currently busy — limited availability",
  "prefer-not-to-say": "Let's connect",
};

export default function BrutalistContactSection({ portfolio, userProfile, username }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const availText = AVAIL_MAP[portfolio?.contactAvailability] || AVAIL_MAP["prefer-not-to-say"];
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
    <section id="contact" className="py-24 bg-[#0D0D0D] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: Big typography */}
          <div>
            <p className="brut-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Get In Touch</p>

            <div className="mb-10">
              <span className="brut-mono text-[10px] font-bold uppercase text-[#00D4FF] opacity-60">YOU</span>
              <div className="flex items-start gap-4 mt-3">
                <div className="w-3 h-3 rounded-full bg-[#00D4FF] mt-2 flex-shrink-0 animate-pulse" />
                <h2 className="font-black leading-none tracking-tighter"
                  style={{ fontSize: "clamp(3rem, 10vw, 7rem)", lineHeight: 0.95 }}>
                  LET'S<br/>TALK
                </h2>
              </div>
            </div>

            <p className="text-white/50 text-[15px] leading-relaxed mb-8 max-w-md">
              {portfolio?.contactFormSubtitle || "I'm most energized by projects where I can dig into complex problems and create meaningful work."}
            </p>

            {/* Comment-card style availability */}
            <div className="bg-white text-black p-5 max-w-xs shadow-[6px_6px_0_rgba(0,212,255,0.5)]">
              <div className="flex items-center gap-2 mb-3">
                {userProfile?.profilePic ? (
                  <Image src={userProfile.profilePic} alt={fullName} width={32} height={32}
                    className="w-8 h-8 rounded-full object-cover border border-black/20" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-black">
                    {userProfile?.firstName?.[0]}
                  </div>
                )}
                <span className="font-black text-sm">{fullName || "Architect"}</span>
              </div>
              <p className="text-sm text-black/70 leading-relaxed">{availText}.</p>
              <div className="mt-3 flex items-center gap-1.5 border border-[#00D4FF] px-2 py-1 w-fit">
                <span className="text-[#00D4FF]">⚡</span>
                <span className="brut-mono text-[10px] font-bold text-[#00D4FF]">1</span>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-8 flex gap-4">
              {portfolio?.contactShowEmail !== false && userProfile?.email && (
                <a href={`mailto:${userProfile.email}`}
                  className="flex items-center gap-2 px-5 py-3 border-2 border-white/20 text-white hover:bg-white hover:text-black transition-colors text-sm font-bold">
                  <Mail className="w-4 h-4" /> Email
                </a>
              )}
              {portfolio?.contactShowLinkedin !== false && userProfile?.socialLinks?.linkedin && (
                <a href={userProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border-2 border-white/20 text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-colors text-sm font-bold">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              )}
            </div>
          </div>

          {/* Right: Contact form */}
          {portfolio?.contactFormEnabled !== false && (
            <div>
              {sent ? (
                <div className="border-2 border-[#00D4FF] p-10 text-center">
                  <p className="text-6xl mb-4">✉️</p>
                  <h3 className="font-black text-2xl mb-2">Message Sent!</h3>
                  <p className="text-white/50 text-sm">I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="font-black text-xl mb-6">{portfolio?.contactFormTitle || "Send a Message"}</p>
                  {[
                    { label: "Your Name", val: name, set: setName, type: "text", required: true },
                    { label: "Email Address", val: email, set: setEmail, type: "email", required: true },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="brut-mono text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-1.5">{f.label}</label>
                      <input type={f.type} value={f.val} onChange={e => f.set(e.target.value)} required={f.required}
                        className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/15 text-white text-sm outline-none focus:border-[#00D4FF] transition-colors" />
                    </div>
                  ))}
                  <div>
                    <label className="brut-mono text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-1.5">Message</label>
                    <textarea rows={5} value={message} onChange={e => setMessage(e.target.value)} required
                      className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/15 text-white text-sm outline-none focus:border-[#00D4FF] transition-colors resize-none" />
                  </div>
                  <button type="submit" disabled={sending}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-[#00D4FF] text-black font-black text-sm uppercase tracking-wider border-2 border-[#00D4FF] hover:bg-white hover:border-white transition-colors disabled:opacity-60">
                    {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {sending ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="mt-20 border-t-2 border-white/10 pt-6 px-6 max-w-6xl mx-auto flex items-center justify-between">
        <span className="brut-mono text-[10px] text-white/25 uppercase tracking-widest">
          © {new Date().getFullYear()} {[userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ") || username}
        </span>
        <span className="brut-mono text-[10px] text-white/20">DiscoverArch Portfolio</span>
      </div>
    </section>
  );
}
