"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ChevronDown } from "lucide-react";

// --- UPDATED & EXPANDED FAQ DATA ---
const faqData = [
  {
    id: 1,
    question: "Who can participate in this competition?",
    answer:
      "The competition is open to all undergraduate and post-graduate students currently enrolled in architecture, urban planning, landscape design, or related programs worldwide.",
  },
  {
    id: 2,
    question: "How will our team receive its Unique ID Code?",
    answer:
      "Your Unique Identification Code will be sent to your registered email address along with the registration confirmation mail.",
  },
  {
    id: 3,
    question: "Can team members be from different universities?",
    answer:
      "Yes, you are welcome to form a team with students from different colleges or universities.",
  },
  {
    id: 4,
    question: "Is it possible to change team members after registering?",
    answer:
      "Yes, you can add new members as long as the total does not exceed four. To request changes, please send an email with your team's unique code and the new member's details.",
  },
  {
    id: 5,
    question: "What is the maximum team size?",
    answer:
      "Each team can have a maximum of four members. Individual participation is also allowed.",
  },
  {
    id: 6,
    question: "What is the submission file size limit?",
    answer: "The total file size of your submission must not exceed 50MB.",
  },
  {
    id: 7,
    question: "Where do I submit my project?",
    answer:
      "After logging in to your dashboard on the DiscoverArch website, you will find the submission portal where you can upload your project files.",
  },
  {
    id: 8,
    question: "What payment methods are accepted?",
    answer:
      "We accept all major credit cards, debit cards, and UPI payments through our secure online payment gateway during registration.",
  },
  {
    id: 9,
    question: "Who owns the rights to the submitted projects?",
    answer:
      "The participant retains full copyright to their work. By entering, you grant DiscoverArch promotional rights to publish and feature your project on our platforms and in related publications, always with due credit.",
  },
];

const emailAddress = "contact.discoverarch@gmail.com";

const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};
const contentVariants = {
  collapsed: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  open: {
    opacity: 1,
    height: "auto",
    marginTop: "1.5rem",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// --- MAIN COMPONENT ---
const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null); // Set first question open by default
  const itemRefs = useRef([]);

  // This effect handles the smooth scrolling
  useEffect(() => {
    if (activeIndex !== null && itemRefs.current[activeIndex]) {
      setTimeout(() => {
        itemRefs.current[activeIndex].scrollIntoView({
          behavior: "smooth",
          block: "center",
          inline: "center",
        });
      }, 300); // Small delay to allow the accordion to start opening
    }
  }, [activeIndex]);

  return (
    <div className="w-full bg-[#EAFFDA] py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C0B19]">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* --- Scrolling Spotlight List --- */}
        <div className="flex flex-col">
          {faqData.map((faq) => {
            const isActive = activeIndex === faq.id;
            return (
              <motion.div
                // @ts-ignore
                ref={(el) => (itemRefs.current[faq.id] = el)}
                key={faq.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: faq.id * 0.05 }}
                className="border-b border-gray-900/10"
              >
                <button
                  onClick={() => setActiveIndex(isActive ? null : faq.id)}
                  className="w-full py-8 flex justify-between items-center text-left"
                >
                  <h3
                    className={`text-xl md:text-2xl font-semibold transition-colors ${
                      isActive ? "text-[#140D4F]" : "text-[#1C0B19]"
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    className="text-2xl text-gray-500 ml-4"
                  >
                    <ChevronDown />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={contentVariants}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-gray-700 text-lg leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* --- "Still have questions?" CTA --- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 md:mt-24 text-center"
        >
          <h3 className="text-3xl font-bold text-[#1C0B19]">
            Still have questions?
          </h3>
          <p className="mt-3 text-lg text-gray-700 max-w-2xl mx-auto">
            If you can't find the answer you're looking for, we're here to help.
          </p>
          <motion.a
            href={`mailto:${emailAddress}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 inline-flex items-center gap-2 text-lg font-bold text-white bg-[#140D4F] py-4 px-8 rounded-full shadow-lg hover:bg-[#1C0B19] transition-colors"
          >
            <Mail className="w-5 h-5" /> Contact Support
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;
