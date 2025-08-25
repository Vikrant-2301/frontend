"use client";

import React from "react";
import { motion } from "framer-motion";

// Original data provided by the user
const reviews = [
  {
    name: "Tanvi Pawde",
    username: "@tanvipawde",
    body: "Enjoyed designing these community spaces. Thank you Discoverarch.",
    img: "https://avatar.vercel.sh/tanvi",
  },
  {
    name: "Priyanshu",
    username: "@priyanshu",
    body: "This competition is great opportunity to show the design skills and these types of affordable competition should be organised in future.",
    img: "https://avatar.vercel.sh/priyanshu",
  },
  {
    name: "Vartika Singh",
    username: "@vartikasingh",
    body: "Thank you so much for such a competition, it really help in building and understanding of design via community spaces has developed in me, I really enjoyed through all the process in my design period.",
    img: "https://avatar.vercel.sh/vartika1",
  },
  {
    name: "Vartika Singh",
    username: "@vartikasingh2",
    body: "Thank for the competition. I really enjoyed it and also will further wait for next one.",
    img: "https://avatar.vercel.sh/vartika2",
  },
  {
    name: "Subhiksha S",
    username: "@subhiksha",
    body: "You had given proper brief, guided us through responding mails.",
    img: "https://avatar.vercel.sh/subhiksha",
  },
  {
    name: "Ar. Disha Salhotra",
    username: "@dishasalhotra",
    body: "Its an amazing platform for young architects and students to show case their skills!",
    img: "https://avatar.vercel.sh/disha",
  },
  {
    name: "Srivatsa B",
    username: "@srivatsa",
    body: "Discover arch been an excellent guide through out the compitition this is my first compitition to participate and i like the guidence.",
    img: "https://avatar.vercel.sh/srivatsa",
  },
  {
    name: "Abishek K",
    username: "@abishek_k",
    body: "It was very nice experience for me thank you.",
    img: "https://avatar.vercel.sh/abishek2",
  },
  {
    name: "Priyanshi Arora",
    username: "@priyanshiarora",
    body: "Good overall experience. Good learning. Previous entries should be made available to the participants.",
    img: "https://avatar.vercel.sh/priyanshi",
  },
  {
    name: "Nupoor Sujit Desai",
    username: "@nupoordesai",
    body: "Thank you for organizing this competition to make us explore more and be more creative.",
    img: "https://avatar.vercel.sh/nupoor",
  },
  {
    name: "Aakanksha Sahu",
    username: "@aakanksha.sahu",
    body: "You're doing great work for creating great opportunity for students like us✨",
    img: "https://avatar.vercel.sh/aakanksha",
  },
  {
    name: "Noel R",
    username: "@noel.r",
    body: "Ur concept was so good and helpful to understand all the features in it thank you for your opportunity.",
    img: "https://avatar.vercel.sh/noel",
  },
  {
    name: "Saruthi S",
    username: "@saruthi",
    body: "This competition helps more students like me to be more active towards our vision.",
    img: "https://avatar.vercel.sh/saruthi",
  },
  {
    name: "Vishal M",
    username: "@vishalm",
    body: "Since we are first year b.arch student, thank you for giving this opportunities.",
    img: "https://avatar.vercel.sh/vishal",
  },
  {
    name: "Tharanya Shree S",
    username: "@tharanyashree",
    body: "You guys doing a great job, encouraging various students professionals to explore creatively.",
    img: "https://avatar.vercel.sh/tharanya",
  },
];

// Mapping the original 'reviews' data to the new 'testimonials' format
const testimonials = reviews.map((review) => ({
  text: review.body,
  image: review.img,
  name: review.name,
  role: review.username,
}));

// Splitting the testimonials into three columns for the layout
const numColumns = 3;
const testimonialsPerColumn = Math.ceil(testimonials.length / numColumns);
const firstColumn = testimonials.slice(0, testimonialsPerColumn);
const secondColumn = testimonials.slice(
  testimonialsPerColumn,
  testimonialsPerColumn * 2
);
const thirdColumn = testimonials.slice(testimonialsPerColumn * 2);

// This is the component for a single column of testimonials
const TestimonialsColumn = ({ testimonials, className, duration = 10 }) => {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {/* We duplicate the testimonials to create the infinite loop effect */}
        {[...testimonials, ...testimonials].map(
          ({ text, image, name, role }, i) => (
            <div
              className="p-6 rounded-2xl border border-slate-200 shadow-lg max-w-xs w-full bg-white"
              key={i}
            >
              <p className="text-sm text-gray-700">{text}</p>
              <div className="flex items-center gap-3 mt-5">
                <img
                  width={40}
                  height={40}
                  src={image}
                  alt={name}
                  className="h-10 w-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/40x40/e2e8f0/64748b?text=??";
                  }}
                />
                <div className="flex flex-col">
                  <div className="font-medium tracking-tight leading-5 text-gray-900">
                    {name}
                  </div>
                  <div className="leading-5 text-sm text-gray-500 tracking-tight">
                    {role}
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </motion.div>
    </div>
  );
};

// Main component that renders the entire testimonials section
export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20 relative font-sans">
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-2xl mx-auto text-center"
        >
          <div className="border py-1 px-4 rounded-full border-slate-300 bg-white text-sm text-slate-600 mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-slate-900 mt-2">
            What our users say
          </h2>
          <p className="mt-5 text-slate-600 max-w-lg">
            See what our customers have to say about their experience working
            with us.
          </p>
        </motion.div>

        <div className="relative flex justify-center gap-6 mt-12 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={25} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:flex"
            duration={30}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:flex"
            duration={28}
          />
        </div>
      </div>
    </section>
  );
}
