"use client";

import CountUp from "react-countup";

const statsData = [
  { label: "Students Participated", count: 2000 },
  { label: "Colleges Worldwide", count: 250 },
  { label: "Countries Represented", count: 40 },
  { label: "Renowned Architects as Jury", count: 100 },
];

export default function AboutStats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {statsData.map(({ label, count }, i) => (
            <div key={i}>
              <h2 className="text-5xl font-bold text-blue-800 mb-2">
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
