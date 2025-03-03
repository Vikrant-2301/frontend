const people = [
  { img: "/assets/ui/prizes/2s.png" },
  { img: "/assets/ui/prizes/1s.png" },
  { img: "/assets/ui/prizes/3s.png" },
];

const PageTwo = () => {
  return (
    <div className="w-full bg-[#faf9f0] relative">
      <div className="w-full h-auto relative z-10">
        <div className="w-full h-auto p-2 md:p-10 z-10">
          <div className="w-full max-w-7xl mx-auto px-0 md:px-5 z-10">
            <div className="w-full bg-blue-900 h-auto rounded-[32px] px-5 py-10 md:py-16 md:px-10">
              <div className="max-w-6xl mx-auto flex flex-col gap-5 items-center">
                <h2 className="text-[30px] md:text-[50px] text-center max-w-2xl leading-[40px] md:leading-[60px] font-semibold font-inter text-white">
                  PRIZES WORTH Rs.20000
                </h2>

                {/* Prize Images */}
                <div className="grid grid-cols-3 gap-6 sm:gap-8 items-center justify-center">
                  {people.map((peep, i) => (
                    <div
                      key={i}
                      className="flex justify-center items-center overflow-hidden w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] lg:w-[130px] lg:h-[130px] rounded-full bg-white bg-opacity-10 border-4 border-white border-opacity-20 shadow-md cursor-pointer transition-all duration-300 hover:scale-110"
                    >
                      {peep?.img && (
                        <img
                          className="object-cover h-full rounded-full transition-transform duration-300"
                          src={peep?.img}
                          alt={peep?.alt}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <h3 className="text-white/80 max-w-xl text-[18px] font-inter leading-[32px] text-center">
                  10 HONOURABLE MENTIONS <br /> Honourable mentions will get
                  appreciation certificates and will be published on{" "}
                  <span className="font-bold">DiscoverArch</span> website.
                </h3>

                <h3 className="text-white/80 max-w-xl text-[18px] font-inter leading-[32px] text-center">
                  PARTICIPATION CERTIFICATES <br /> To show our appreciation,
                  all participants will receive a participation certificate.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 w-full">
        <img
          className="w-full translate-y-[4px] z-0"
          src="/assets/ui/tilt-section.svg"
          alt="Tilt Section"
        />
        <div className="w-full h-[100px] md:h-[200px] bg-[#F8B700]"></div>
      </div>
    </div>
  );
};

export default PageTwo;
