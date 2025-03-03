import Image from "next/image";

const PageFour = () => {
  return (
    <div className="px-5 py-10 mx-auto max-w-screen-xl md:px-10 lg:px-14">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        {/* Image Section */}
        <div className="flex justify-center lg:justify-start">
          <Image
            className="object-cover w-full max-w-sm sm:max-w-md lg:max-w-lg rounded-md"
            src="/assets/ui/rules.svg"
            alt="Rules"
            width={600}
            height={600}
            loading="lazy"
          />
        </div>
        <div className="lg:pl-10 md:px-8 lg:px-12 xl:px-16">
          <h5 className="mb-6 mt-4 text-xl font-extrabold leading-none text-gray-900">
            RULES AND REGULATION
          </h5>
          <p className="mb-8 text-gray-700">
            1. English is the designated language for all drawing-related
            communication. <br />
            2. The deadline for submission is 25 December, 2024; submissions
            received after this date will not be considered. <br />
            3. The registration fee is non-refundable. <br />
            4. Under no circumstances should participants contact the jury.{" "}
            <br />
            5. Selected participants must present their designs to the jury
            using a laptop; mobile presentations are not accepted. <br />
            6. Failure to adhere to the rules may result in the disqualification
            of participants. <br />
            7. DiscoverArch retains the right to adjust the competition
            schedule.
          </p>
          <h5 className="mb-4 mt-8 text-xl font-extrabold leading-none text-gray-900">
            Important Dates:
          </h5>
          <p className="mb-8 text-gray-700">
            Last date for Registration: 20 October, 2024 <br />
            Last date for Submission: 25 December, 2024
          </p>
          <hr className="mt-8 mb-5 border-gray-300" />
        </div>
      </div>
    </div>
  );
};

export default PageFour;
