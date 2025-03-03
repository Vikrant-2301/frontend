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

        {/* Text Content */}
        <div className="lg:pl-6 xl:pl-10">
          <h5 className="mb-6 text-2xl font-bold text-gray-900">
            Rules and Regulations
          </h5>
          <ul className="mb-8 space-y-3 text-gray-700 text-[16px] leading-[26px]">
            <li>
              1. Only undergraduate architecture students are eligible to
              participate.
            </li>
            <li>
              2. Submissions received after the deadline will not be considered.
            </li>
            <li>3. The registration fee is non-refundable.</li>
            <li>
              4. English is the designated language for all communication
              related to the competition.
            </li>
            <li>
              5. Selected participants will be required to provide a detailed
              explanation of their design to the jury.
            </li>
            <li>
              6. Only students submitting the project will be eligible
              for certificates.
            </li>
            <li>
              7. DiscoverArch retains the right to adjust the competition
              schedule. Participants will be notified promptly of any changes.
            </li>
          </ul>

          {/* Important Dates */}
          <h5 className="mb-4 text-xl font-bold text-gray-900">
            Important Dates:
          </h5>
          <ul className="mb-6 space-y-2 text-gray-700 text-[16px] leading-[26px]">
            <li>
              📅 Last date for Registration: <b>15 June, 2025</b>
            </li>
            <li>
              📅 Last date for Submission: <b>25 June, 2025</b>
            </li>
          </ul>

          <hr className="mt-6 border-gray-300" />
        </div>
      </div>
    </div>
  );
};

export default PageFour;
