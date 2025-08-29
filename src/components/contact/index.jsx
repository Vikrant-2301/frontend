// src/components/contact/index.jsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  Building,
  UserPlus,
  ArrowRight,
  Loader2,
  CheckCircle,
  Instagram,
  Linkedin,
  Youtube,
  Send,
} from "lucide-react";
import Link from "next/link";

// A reusable component for each contact method
const ContactMethod = ({ icon, title, description, href, cta, target }) => (
  <motion.a
    href={href}
    target={target}
    rel={target === "_blank" ? "noopener noreferrer" : undefined}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5 }}
    className="block p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
  >
    <div className="p-3 bg-blue-100 rounded-full text-blue-800 mb-4 w-fit">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    <p className="text-gray-600 mt-2">{description}</p>
    <div className="font-semibold text-sm mt-4 flex items-center text-blue-600 group-hover:text-blue-800 transition-colors">
      {cta}{" "}
      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </div>
  </motion.a>
);

export default function UnifiedContactPage() {
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [newsletter, setNewsletter] = useState({ name: "", email: "" });

  const [submittedContact, setSubmittedContact] = useState(false);
  const [loadingContact, setLoadingContact] = useState(false);
  const [contactError, setContactError] = useState("");

  const [submittedNewsletter, setSubmittedNewsletter] = useState(false);
  const [loadingNewsletter, setLoadingNewsletter] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleContactChange = (e) =>
    setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleNewsletterChange = (e) =>
    setNewsletter((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoadingContact(true);
    setContactError("");
    try {
      const res = await fetch("/api/contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      if (!res.ok) throw new Error("Submission failed. Please try again.");
      setSubmittedContact(true);
    } catch (err) {
      setContactError(err.message);
    } finally {
      setLoadingContact(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoadingNewsletter(true);
    setNewsletterError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newsletter),
      });
      if (!res.ok) throw new Error("Subscription failed. Please try again.");
      setSubmittedNewsletter(true);
    } catch (err) {
      setNewsletterError(err.message);
    } finally {
      setLoadingNewsletter(false);
    }
  };

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div className="relative pt-40 pb-24 text-center overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[url('/assets/ui/squares.svg')] opacity-5"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 container mx-auto px-4"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tighter">
            Let's Connect
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Whether you have a question, a project proposal, or just want to
            connect, we are here for you.
          </p>
        </motion.div>
      </div>

      {/* Contact Methods Section */}
      <div className="py-24 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            How Can We Help?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ContactMethod
              icon={<Mail size={24} />}
              title="General Inquiries"
              description="For questions, support, or feedback."
              href="mailto:contact.discoverarch@gmail.com"
              cta="contact.discoverarch@gmail.com"
            />
            <ContactMethod
              icon={<Building size={24} />}
              title="Business & Partnerships"
              description="For collaborations and media inquiries."
              href="mailto:business.discoverarch@gmail.com"
              cta="business.discoverarch@gmail.com"
            />
            <ContactMethod
              icon={<UserPlus size={24} />}
              title="Become a Representative"
              description="Join our team as a campus ambassador."
              href="/career"
              cta="Learn More & Apply"
            />
            <ContactMethod
              icon={<MessageSquare size={24} />}
              title="WhatsApp"
              description="Chat with us for quick answers."
              href="https://wa.me/919877909808"
              cta="+91 98779 09808"
              target="_blank"
            />
            <ContactMethod
              icon={<Phone size={24} />}
              title="Phone Call"
              description="Speak directly with our support team."
              href="tel:+919889101119"
              cta="+91 98891 01119"
            />
          </div>
        </div>
      </div>

      {/* Combined Form Section */}
      <div className="py-24 px-4 bg-white">
        <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="w-full">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Send a Message
            </h2>
            <p className="text-gray-600 mb-8">
              We'll get back to you within one business day.
            </p>
            <AnimatePresence>
              {!submittedContact ? (
                <motion.form
                  key="form"
                  onSubmit={handleContactSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={contact.name}
                      onChange={handleContactChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={contact.email}
                      onChange={handleContactChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Your Message"
                    value={contact.message}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  ></textarea>
                  <button
                    type="submit"
                    disabled={loadingContact}
                    className="w-full bg-blue-800 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-900 transition flex items-center justify-center disabled:bg-gray-400"
                  >
                    {loadingContact ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      "Send Inquiry"
                    )}
                  </button>
                  {contactError && (
                    <p className="text-red-500 text-sm mt-2">{contactError}</p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-10 bg-green-50 border border-green-200 rounded-lg"
                >
                  <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Thank you for your inquiry. We'll be in touch soon.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Newsletter */}
          <div className="w-full bg-blue-800 text-white rounded-2xl p-8 lg:p-12 mt-10 lg:mt-0">
            <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
            <p className="text-blue-200 mb-8">
              Get the latest on competitions, resources, and architectural
              insights delivered to your inbox.
            </p>
            <AnimatePresence>
              {!submittedNewsletter ? (
                <motion.form
                  key="newsletter-form"
                  onSubmit={handleNewsletterSubmit}
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={newsletter.name}
                    onChange={handleNewsletterChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg placeholder-white/60 focus:ring-2 focus:ring-white focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={newsletter.email}
                    onChange={handleNewsletterChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg placeholder-white/60 focus:ring-2 focus:ring-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loadingNewsletter}
                    className="w-full bg-white text-blue-800 py-3.5 rounded-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center disabled:bg-gray-300"
                  >
                    {loadingNewsletter ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      "Subscribe Now"
                    )}
                  </button>
                  {newsletterError && (
                    <p className="text-red-300 text-sm mt-2">
                      {newsletterError}
                    </p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="newsletter-success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle className="mx-auto h-12 w-12 text-green-300 mb-4" />
                  <h3 className="text-xl font-bold">You're Subscribed!</h3>
                  <p className="text-blue-200 mt-2">
                    Welcome to the community. Check your inbox for a
                    confirmation.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Socials Footer */}
      <div className="py-20 text-center bg-gray-100">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">
          Follow Our Journey
        </h2>
        <p className="text-gray-600 mb-8">
          Connect with us on social media for daily inspiration and updates.
        </p>
        <div className="flex justify-center gap-8">
          <SocialIcon
            href="https://instagram.com/discoverarch"
            icon={<Instagram />}
          />
          <SocialIcon
            href="https://www.linkedin.com/company/discoverarch/"
            icon={<Linkedin />}
          />
          <SocialIcon
            href="https://www.youtube.com/@discoverarch"
            icon={<Youtube />}
          />
        </div>
      </div>
    </div>
  );
}

const SocialIcon = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-500 hover:text-blue-800 hover:scale-110 transition-all duration-300"
  >
    {React.isValidElement(icon) && React.cloneElement(icon, { size: 32 })}
  </a>
);
