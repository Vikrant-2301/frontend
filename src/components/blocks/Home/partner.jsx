import Image from "next/image";
import Link from "next/link";

const partnerData = [
  {
    id: 1,
    name: "FSAI",
    image: "/assets/partners/fsai_logo.png",
  },
  {
    id: 2,
    name: "Ashrae",
    image: "/assets/partners/ashrae_logo.png",
  },
  {
    id: 3,
    name: "IIA",
    image: "/assets/partners/iia_logo.png",
  },
];

const Partners = () => {
  return (
    <section className="pt-10 md:pt-12 lg:pt-16">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 xl:px-28">
        <div className=" flex flex-wrap justify-center">
          <div className="w-full px-4">
            <div className="mx-auto max-w-7xl sm:py-4 lg:px-8">
              <div className="text-center">
                <h2 className="text-center max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
                  Our Partners
                </h2>
                <div
                  className="flex flex-wrap items-center justify-center border-2 border-blue-950 animate-accordion-up  py-6 px-2 sm:px-8 md:py-[30px] md:px-[40px] xl:p-[40px] 2xl:py-[50px] 2xl:px-[60px]"
                  data-wow-delay=".1s"
                >
                  {partnerData.map((partner) => (
                    <SinglePartner key={partner.id} partner={partner} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;

const SinglePartner = ({ partner }) => {
  const { image, name } = partner;

  return (
    <div className="mx-4 flex w-full max-w-[160px] items-center justify-center py-[15px] sm:mx-6 lg:max-w-[130px] xl:mx-8 xl:max-w-[150px] 2xl:mx-10 2xl:max-w-[160px]">
      <Link
        href={"/"}
        target="_blank"
        rel="nofollow noreferrer"
        className="relative h-20 w-full max-w-[160px] "
      >
        <Image
          src={image}
          alt={name}
          layout="fill"
          className="object-contain"
        />
      </Link>
    </div>
  );
};
