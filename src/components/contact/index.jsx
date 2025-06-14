"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function UnifiedContactNewsletter() {
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [newsletter, setNewsletter] = useState({ name: "", email: "" });
  const [submittedContact, setSubmittedContact] = useState(false);
  const [submittedNewsletter, setSubmittedNewsletter] = useState(false);
  const [loadingContact, setLoadingContact] = useState(false);
  const [loadingNewsletter, setLoadingNewsletter] = useState(false);
  const [error, setError] = useState("");

  const handleContactChange = (e) =>
    setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleNewsletterChange = (e) =>
    setNewsletter((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoadingContact(true);
    setError("");

    try {
      const res = await fetch("/api/contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      if (!res.ok) throw new Error("Contact form failed.");
      setSubmittedContact(true);
      setContact({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingContact(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoadingNewsletter(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newsletter),
      });
      if (!res.ok) throw new Error("Newsletter form failed.");
      setSubmittedNewsletter(true);
      setNewsletter({ name: "", email: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingNewsletter(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-4 py-16 flex items-center justify-center">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left: Contact Form */}
        <div className="p-8 md:p-12 bg-white">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">Contact Us</h2>
          <AnimatePresence mode="wait">
            {!submittedContact ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleContactSubmit}
                className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={contact.name}
                  onChange={handleContactChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  disabled={loadingContact}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={contact.email}
                  onChange={handleContactChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  disabled={loadingContact}
                />
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your Message"
                  value={contact.message}
                  onChange={handleContactChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-gray-300 shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                  disabled={loadingContact}
                ></textarea>
                <button
                  type="submit"
                  disabled={loadingContact}
                  className="w-full bg-blue-900 text-white py-3 rounded-md font-semibold hover:bg-black transition"
                >
                  {loadingContact ? "Sending..." : "Send Message"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center text-blue-900"
              >
                <h3 className="text-xl font-bold mb-2">Thank you!</h3>
                <p>We've received your message and will reply soon.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Newsletter */}
        <div className="p-8 md:p-12 bg-gradient-to-tr from-blue-900 to-blue-700 text-white">
          <h2 className="text-2xl font-bold mb-6">Subscribe for Updates</h2>
          <AnimatePresence mode="wait">
            {!submittedNewsletter ? (
              <motion.form
                key="newsletter-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleNewsletterSubmit}
                className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={newsletter.name}
                  onChange={handleNewsletterChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-blue-300 bg-white text-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                  disabled={loadingNewsletter}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={newsletter.email}
                  onChange={handleNewsletterChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-blue-300 bg-white text-black shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                  disabled={loadingNewsletter}
                />
                <button
                  type="submit"
                  disabled={loadingNewsletter}
                  className="w-full bg-white text-blue-900 font-semibold py-3 rounded-md hover:bg-gray-100 transition"
                >
                  {loadingNewsletter ? "Submitting..." : "Subscribe"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="newsletter-success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <h3 className="text-xl font-bold mb-2">You're in!</h3>
                <p>Thanks for subscribing to DiscoverArch.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
