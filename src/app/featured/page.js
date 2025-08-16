// src/app/featured/page.js
'use client'; // Required for using React hooks

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// --- Helper function to generate image paths, with an option to exclude specific numbers ---
const generateImagePaths = (compName, winners, specialMentions, exclusions = []) => {
  const paths = [];
  // Add paths for winners (w1, w2, w3...)
  for (let i = 1; i <= winners; i++) {
    paths.push(`/assets/competitions/${compName}/winner/w${i}-2.png`);
    paths.push(`/assets/competitions/${compName}/winner/w${i}-3.png`);
  }
  // Add paths for special mentions (s1, s2, s3...), skipping excluded numbers
  for (let i = 1; i <= specialMentions; i++) {
    if (!exclusions.includes(i)) {
      paths.push(`/assets/competitions/${compName}/winner/s${i}-2.png`);
      paths.push(`/assets/competitions/${compName}/winner/s${i}-3.png`);
    }
  }
  return paths;
};

// --- Combined Data for Competitions and their winning images ---
const competitionsData = {
  main: [
    {
      slug: 'student-project-awards-2025',
      title: 'Student Project Awards 2025',
      description: 'The premier annual showcase for visionary student work in architecture and design.',
      status: 'Upcoming',
    },
    {
      slug: 'social-hub',
      title: 'The Social Hub',
      description: 'Reimagine public spaces to foster community interaction and social connection.',
      status: 'Completed',
    },
    {
      slug: 'archiveda',
      title: 'ArchiVeda',
      description: 'A design challenge to create the library of the future, blending physical and digital realms.',
      status: 'Completed',
    },
    {
      slug: 'architopia',
      title: 'Architopia',
      description: 'Envision and design a utopian city that balances nature, technology, and human well-being.',
      status: 'Completed',
    },
  ],
  images: {
    'social-hub': generateImagePaths('socialhub', 3, 12, [5, 6, 9, 11]),
    // UPDATED: Changed special mentions from 10 to 9 for ArchiVeda
    'archiveda': generateImagePaths('archiveda', 3, 9),
  }
};

// --- Helper Icon Component ---
const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

export default function FeaturedPage() {
  const competitions = competitionsData.main;
  // Create one master array of all images to cycle through
  const allSlideshowImages = Object.values(competitionsData.images).flat();

  const [slideshowIndex, setSlideshowIndex] = useState(0);

  useEffect(() => {
    // This interval will now cycle through the master `allSlideshowImages` array
    const interval = setInterval(() => {
      setSlideshowIndex((prevIndex) => (prevIndex + 1) % allSlideshowImages.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [allSlideshowImages.length]); // Effect only depends on the total number of images

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <main className="container mx-auto px-4 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Information & Competition List */}
          <div className="py-12 lg:py-24">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tighter">
                Featured Entries
              </h1>
              <p className="mt-4 text-lg text-zinc-600">
                Explore a curated selection of our most innovative competitions. Click on any title to see the winning entries.
              </p>
            </div>

            <div className="mt-12 space-y-4">
              {/* REMOVED: onMouseEnter behavior from the Link component */}
              {competitions.map((comp) => (
                <Link
                  key={comp.slug}
                  href={`/featured/${comp.slug}`}
                  className="group block p-6 rounded-2xl bg-white border border-zinc-200 transition-all duration-300 hover:border-teal-500 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold text-zinc-800 transition-colors duration-300 group-hover:text-teal-600">
                        {comp.title}
                      </h2>
                      <p className="text-zinc-500 mt-2 line-clamp-2">
                        {comp.description}
                      </p>
                    </div>
                    <div className="hidden lg:block text-zinc-400 transition-colors duration-300 group-hover:text-teal-500 ml-4 mt-1">
                      <ArrowIcon />
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      comp.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                      comp.status === 'Live' ? 'bg-teal-100 text-teal-800' : 
                      'bg-zinc-100 text-zinc-800'
                    }`}>
                      {comp.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky INDEPENDENT SLIDESHOW Preview */}
          <div className="hidden lg:block lg:sticky lg:top-0 h-screen py-24">
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
              {/* UPDATED: Mapping over the single master array of all images */}
              {allSlideshowImages.map((imageUrl, index) => (
                <div
                  key={`slideshow-image-${index}`}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === slideshowIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {/* Blurred Background Image */}
                  <Image
                    src={imageUrl}
                    alt="A featured project image from one of the competitions."
                    fill
                    style={{ objectFit: 'cover' }}
                    className="blur-2xl scale-110 brightness-75"
                  />
                  {/* Main Foreground Image */}
                  <Image
                    src={imageUrl}
                    alt="A featured project image from one of the competitions."
                    fill
                    style={{ objectFit: 'contain' }}
                    className="z-10"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}