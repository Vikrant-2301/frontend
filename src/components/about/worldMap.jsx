"use client";
import WorldMap from "@/components/ui/world-map";
import { motion } from "motion/react";

export function WorldMapDemo() {
  return (
    <div className="py-7 dark:bg-black bg-white w-full">
      <div className="max-w-7xl mx-auto text-center">
        <p className="font-bold text-xl md:text-4xl dark:text-white text-black">
          Participants{" "}
          <span className="text-blue-900">
            {"Across the Globe".split("").map((word, idx) => (
              <motion.span
                key={idx}
                className="inline-block"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </p>
        <p className="text-sm md:text-lg text-neutral-500 max-w-2xl mx-auto py-4">
          A Growing Design Community Across 20+ Countries
        </p>
      </div>
      <WorldMap
        dots={[
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: 64.2008, lng: -119.4937 }, // Alaska (Fairbanks)
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: {
              lat: 34.0522,
              lng: -108.2437,
            }, // Los Angeles
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: -15.7975, lng: -47.8919 }, // Brazil (Brasília)
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: 39.7223, lng: -6.1393 }, // Lisbon
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: 51.5074, lng: -0.1278 }, // London
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: 31.2304, lng: 119.4737 }, // Shanghai
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: 20.276987, lng: 55.296249 }, // Dubai
          },
          {
            start: { lat: 26.6139, lng: 77.209 }, // New Delhi
            end: { lat: 27.7172, lng: 85.324 }, // Kathmandu (Nepal)
          },
        ]}
      />
    </div>
  );
}
