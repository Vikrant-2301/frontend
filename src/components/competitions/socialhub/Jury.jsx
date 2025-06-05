import Image from "next/image";

export const Jury = () => {
  return (
    <div className="py-2">
      <div className="px-4 py-4 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-8">
        <div className="mx-auto mb-10 lg:max-w-xl sm:text-center">
          <p className="inline-block px-3 py-1 mb-4 text-2xl font-bold uppercase tracking-wider text-black rounded-full bg-teal-accent-400">
            Jury Members
          </p>
          <p className="text-base text-gray-700 md:text-lg">
            Accomplished and Respected Members of Our Distinguished Jury Panel
          </p>
        </div>
        <div className="grid gap-10 mx-auto sm:grid-cols-2 lg:grid-cols-3 lg:max-w-screen-lg">
          {/* Jury Member 1 */}
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64">
              <Image
                className="absolute object-cover w-full h-full rounded-lg"
                src="/assets/competitions/jury/UTSAV.jpg"
                alt="Ar. Utsav Kamboj"
                width={300}
                height={300}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">Ar. Utsav Kamboj</p>
              <p className="mb-5 text-xs text-gray-800">
                Founder of Archea <br /> Co-founder of Upscale Architects.
              </p>
            </div>
          </div>

          {/* Jury Member 2 */}
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64">
              <Image
                className="absolute object-cover w-full h-full rounded-lg"
                src="/assets/competitions/jury/RUCHIPURNA.jpg"
                alt="Ar. Ruchipurna Jena"
                width={300}
                height={300}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">Ar. Ruchipurna Jena</p>
              <p className="mb-5 text-xs text-gray-800">
                Principal Architect at Prakriti Architects, India &
                Subcontinent.
              </p>
            </div>
          </div>

          {/* Jury Member 3 - To be announced */}
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64 bg-gray-100">
              <Image
                className="absolute object-cover w-full h-full rounded-lg opacity-50"
                src="/assets/competitions/jury/jury_3.svg"
                alt="To Be Announced"
                width={300}
                height={300}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">To Be Announced</p>
              <p className="mb-5 text-xs text-gray-800">
                Stay tuned for updates
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
