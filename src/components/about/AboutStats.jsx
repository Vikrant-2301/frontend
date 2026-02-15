// src/components/about/AboutStats.jsx
"use client";

import CountUp from "react-countup";
import { Users, School, Globe, Award } from "lucide-react";

const statsData = [
  { icon: Users, label: "Students Participated", count: 2500 },
  { icon: School, label: "Colleges Worldwide", count: 250 },
  { icon: Globe, label: "Countries Represented", count: 25 },
  { icon: Award, label: "Projects Featured", count: 40 },
];

export default function AboutStats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {statsData.map(({ icon: Icon, label, count }, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="p-4 bg-blue-100 rounded-full mb-4 text-slate-800">
                <Icon className="w-8 h-8" />
              </div>
              <h2 className="text-5xl font-bold text-slate-800 mb-2">
                <CountUp
                  end={count}
                  duration={3}
                  separator=","
                  enableScrollSpy
                  scrollSpyDelay={200}
                />
                +
              </h2>
              <p className="uppercase text-sm font-semibold tracking-wide text-gray-600">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
