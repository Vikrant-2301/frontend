"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// NewsletterBox Component
const NewsLetterBox = () => {
  const [newsletter, setNewsletter] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setNewsletter((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newsletter),
      });

      if (!res.ok) throw new Error("Failed to subscribe");

      setSubmitted(true);
      setNewsletter({ name: "", email: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative z-10 rounded-md p-8 sm:p-11 lg:p-8 xl:p-8 bg-white shadow-lg">
      <h3 className="mb-6 text-2xl font-bold leading-tight text-blue-900">
        Subscribe to receive future updates
      </h3>

      <AnimatePresence>
        {!submitted ? (
          <motion.form
            key="newsletter-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={newsletter.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-blue-300 px-4 py-3 text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
              disabled={loading}
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={newsletter.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-blue-300 px-4 py-3 text-sm shadow-sm transition focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-600"
              disabled={loading}
            />
            <input
              type="submit"
              value={loading ? "Submitting..." : "Subscribe"}
              className="w-full cursor-pointer rounded-full bg-blue-900 py-3 text-white font-semibold transition hover:bg-black disabled:opacity-60"
              disabled={loading}
            />
            {error && (
              <p className="text-red-600 text-sm mt-2 font-medium">{error}</p>
            )}
          </motion.form>
        ) : (
          <motion.div
            key="newsletter-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center text-blue-900 font-semibold"
          >
            <p>Thank you for subscribing DiscoverArch!</p>
            <button
              onClick={() => {
                setSubmitted(false);
                setError("");
              }}
              className="mt-4 underline text-blue-700 hover:text-black"
            >
              Subscribe again
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft SVG Background */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-full opacity-10 -z-10">
        {/* Your SVG background goes here */}
      </div>
    </div>
  );
};

// Contact Component
const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ticketId, setTicketId] = useState(""); // ✅ new state for ticket ID

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send message");

      const data = await res.json();
      setTicketId(data.ticketId || ""); // ✅ set ticket ID if available
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact-section"
      className="py-16 md:py-20 lg:py-24 bg-white text-gray-900"
    >
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Contact Form */}
          <div className="flex-1 bg-blue-50 rounded-3xl p-10 shadow-lg">
            <h2 className="text-3xl font-extrabold mb-8 text-blue-900">
              Need Help? Open a Ticket
            </h2>

            <AnimatePresence>
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-2 font-semibold text-blue-900"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-blue-300 px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-400 transition outline-none"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 font-semibold text-blue-900"
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-lg border border-blue-300 px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-400 transition outline-none"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block mb-2 font-semibold text-blue-900"
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full rounded-lg border border-blue-300 px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-400 transition outline-none resize-none"
                      disabled={loading}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-900 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-black transition disabled:opacity-60"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Submit Ticket"}
                  </button>
                  {error && (
                    <p className="text-red-600 text-sm mt-2 font-medium">
                      {error}
                    </p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center py-16"
                >
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">
                    Thank you for reaching out!
                  </h3>
                  <p className="text-blue-800 max-w-md mx-auto">
                    We have received your message and will get back to you as
                    soon as possible.
                  </p>
                  {ticketId && (
                    <p className="mt-4 text-blue-700 text-sm font-medium">
                      Your Ticket ID:{" "}
                      <span className="font-semibold">{ticketId}</span>
                    </p>
                  )}
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setError("");
                      setTicketId(""); // Clear ticket ID
                    }}
                    className="mt-8 bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-black transition"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Newsletter Sidebar */}
          <div className="w-full lg:w-5/12">
            <NewsLetterBox />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
