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
              className="relative p-8 rounded-3xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white/60 backdrop-blur-xl max-w-xs w-full transition-transform hover:-translate-y-1 hover:shadow-xl"
              key={i}
            >
              {/* Decorative Quote Icon Background */}
              <div className="absolute top-6 right-6 text-blue-100/50 pointer-events-none">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L16.417 14.593C18.497 12.008 19.347 9.8 19.347 7.962c0-2.31-1.602-3.962-3.957-3.962-2.148 0-3.619 1.488-3.619 3.518 0 1.956 1.418 3.398 3.238 3.398 0.17 0 0.334-0.016 0.493-0.045l-1.485 5.536H14.017zM6.697 21l2.4-6.407c2.08-2.585 2.93-4.793 2.93-6.631 0-2.31-1.602-3.962-3.957-3.962-2.148 0-3.619 1.488-3.619 3.518 0 1.956 1.418 3.398 3.238 3.398 0.17 0 0.334-0.016 0.493-0.045l-1.485 5.536H6.697z" />
                </svg>
              </div>

              <div className="relative z-10">
                <p className="text-[15px] leading-relaxed text-slate-700 italic">"{text}"</p>
                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-slate-200/60">
                  <img
                    width={48}
                    height={48}
                    src={image}
                    alt={name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-50"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/40x40/e2e8f0/64748b?text=??";
                    }}
                  />
                  <div className="flex flex-col">
                    <div className="font-semibold tracking-tight leading-5 text-slate-900">
                      {name}
                    </div>
                    <div className="leading-5 text-sm text-blue-600/80 font-medium tracking-tight mt-0.5">
                      {role}
                    </div>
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
    <section className="bg-gradient-to-b from-slate-50 to-white py-24 relative font-sans overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/40 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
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

        <div className="relative flex justify-center gap-8 mt-16 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[800px] overflow-hidden px-4">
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
