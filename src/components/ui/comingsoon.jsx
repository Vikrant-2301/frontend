// src/components/ui/comingsoon.jsx
// No 'next/head' import is needed here

export default function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gradient-to-r from-blue-100 to-blue-300 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg">
      <main className="text-center max-w-2xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
          Coming Soon
        </h1>
        <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-6">
          We’re working hard to bring something amazing to this section. Stay
          tuned!
        </p>

        <div className="flex justify-center mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-12 h-12 md:w-16 md:h-16 text-blue-900 animate-spin"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="6" x2="12" y2="12" />
            <line x1="12" y1="12" x2="16" y2="14" />
          </svg>
        </div>
      </main>
    </div>
  );
}
