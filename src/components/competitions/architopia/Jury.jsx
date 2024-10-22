import Image from "next/image";

export const Jury = () => {
  return (
    <div className=" py-2">
      <div className="px-4 py-4 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-8">
        <div className="mx-auto mb-10 lg:max-w-xl sm:text-center">
          <p className="inline-block px-3 py-1 mb-4 text-3xl font-semibold tracking-wider text-black uppercase rounded-full bg-teal-accent-400">
            <strong>Jury Members</strong>
          </p>
          <p className="text-base text-gray-700 md:text-lg">
            Accomplished and Respected Members of Our Distinguished Jury Panel
          </p>
        </div>
        <div className="grid gap-10 mx-auto sm:grid-cols-2 lg:grid-cols-4 lg:max-w-screen-lg">
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64">
              <Image
                className="absolute object-cover w-full h-full rounded-lg"
                src="/assets/competitions/jury/jury_1.svg"
                alt="Ar. Nagendra Narayan"
                width={300}
                height={300}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">Ar. Nagendra Narayan</p>
              <p className="mb-5 text-xs text-gray-800">
                HOD, Lovely School of Architecture and Design, LPU
              </p>
            </div>
          </div>
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64">
              <Image
                className="absolute object-cover w-full h-full rounded-lg"
                src="/assets/competitions/jury/jury_2.svg"
                alt="Jury Member"
                width={300}
                height={300}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">Jury</p>
              <p className="mb-5 text-xs text-gray-800">Jury</p>
            </div>
          </div>
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64">
              <Image
                className="absolute object-cover w-full h-full rounded-lg"
                src="/assets/competitions/jury/jury_3.svg"
                alt="Jury Member"
                width={400}
                height={400}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">Jury</p>
              <p className="mb-5 text-xs text-gray-800">Jury</p>
            </div>
          </div>
          <div>
            <div className="relative pb-56 mb-4 rounded-lg shadow-lg lg:pb-64">
              <Image
                className="absolute object-cover w-full h-full rounded-lg"
                src="/assets/competitions/jury/jury_4.svg"
                alt="Jury Member"
                width={400}
                height={400}
              />
            </div>
            <div className="flex flex-col sm:text-center">
              <p className="text-lg font-bold">Jury</p>
              <p className="mb-5 text-xs text-gray-800">Jury</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
