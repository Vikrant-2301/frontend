import Head from "next/head";

export default function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-blue-300 dark:from-gray-800 dark:to-gray-900 p-4">
      <Head>
        <title>Coming Soon</title>
        <meta
          name="description"
          content="A new experience is coming your way!"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="text-center max-w-2xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
          Coming Soon
        </h1>
        <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-6">
          We’re working hard to bring something amazing. Stay tuned!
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

        <form className="w-full max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 mb-4 text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full px-4 py-2 font-bold text-white bg-gradient-to-r from-blue-900 to-blue-950 rounded-lg shadow-lg hover:from-blue-600 hover:to-blue-800 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
          >
            Notify Me
          </button>
        </form>
      </main>
    </div>
  );
}
