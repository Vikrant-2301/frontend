import FaqSection from "@/components/ui/faqSection";
import SingleFaq from "@/components/ui/SingleFaq";
import Link from "next/link";

const emailAddress = "contact.discoverarch@gmail.com"; // Replace with actual email address
const linkStyle = { color: "#007BFF" }; // Adjust the style as needed

const Faq = () => {
  return (
    <section className="relative z-20 overflow-hidden bg-[#CCE6FF] py-20 lg:py-24">
      <div className="container mx-auto px-8 lg:px-32">
        {/* Increased padding here for mobile view */}
        <FaqSection
          title="Frequently asked questions."
          paragraph="Here are some of the most common questions we get. If you need more information, feel free to reach out!"
          width="640px"
        />
        <div className="flex flex-wrap -mx-4 mt-10 lg:mt-16">
          <div className="w-full px-4 lg:w-1/2">
            <SingleFaq
              question="Who can participate?"
              answer="The competition is open to architecture students and individuals with a keen interest in Architecture design. Participants must be enrolled in or have completed a recognized program."
            />
            <SingleFaq
              question="Can I change team members after I register?"
              answer={
                <>
                  Participants are prohibited from swapping or removing any
                  existing team members after registration. To make changes,
                  please send your request to <br />
                  <Link href={`mailto:${emailAddress}`} style={linkStyle}>
                    {emailAddress}
                  </Link>{" "}
                  with the details of the new team member requested. Include
                  your team's unique code in the email.
                </>
              }
            />
          </div>

          <div className="w-full px-4 lg:w-1/2">
            <SingleFaq
              question="What are the modes of submissions?"
              answer="Participants are requested to submit their work in PDF format with up to 2 sheets (digital or hand-drafted). Include the DiscoverArch logo on each sheet."
            />
            <SingleFaq
              question="What is the maximum team size allowed?"
              answer="Each team can have a maximum of four members and cannot exceed this limit. Participants who wish to participate individually can do so by filling out and submitting the details as a team leader."
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-0">
        <span className="absolute left-4 top-4 -z-10 hidden lg:block">
          <svg
            width="48"
            height="134"
            viewBox="0 0 48 134"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="45.6673" cy="132" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="117.333" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="102.667" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="88.0001" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="73.3335" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="45.0001" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="16.0001" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="59.0001" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="30.6668" r="1.66667" fill="#13C296" />
            <circle cx="45.6673" cy="1.66683" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="132" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="117.333" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="102.667" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="88.0001" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="73.3335" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="45.0001" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="16.0001" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="59.0001" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="30.6668" r="1.66667" fill="#13C296" />
            <circle cx="31.0013" cy="1.66683" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="132" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="117.333" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="102.667" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="88.0001" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="73.3335" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="45.0001" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="16.0001" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="59.0001" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="30.6668" r="1.66667" fill="#13C296" />
            <circle cx="16.3333" cy="1.66683" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="132" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="117.333" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="102.667" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="88.0001" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="73.3335" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="45.0001" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="16.0001" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="59.0001" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="30.6668" r="1.66667" fill="#13C296" />
            <circle cx="1.66732" cy="1.66683" r="1.66667" fill="#13C296" />
          </svg>
        </span>
        <span className="absolute bottom-4 right-4 -z-10 hidden lg:block">
          <svg
            width="48"
            height="134"
            viewBox="0 0 48 134"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="45.6673" cy="132" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="117.333" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="102.667" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="88.0001" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="73.3335" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="45.0001" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="16.0001" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="59.0001" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="30.6668" r="1.66667" fill="#3758F9" />
            <circle cx="45.6673" cy="1.66683" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="132" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="117.333" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="102.667" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="88.0001" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="73.3335" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="45.0001" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="16.0001" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="59.0001" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="30.6668" r="1.66667" fill="#3758F9" />
            <circle cx="31.0013" cy="1.66683" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="132" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="117.333" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="102.667" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="88.0001" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="73.3335" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="45.0001" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="16.0001" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="59.0001" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="30.6668" r="1.66667" fill="#3758F9" />
            <circle cx="16.3333" cy="1.66683" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="132" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="117.333" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="102.667" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="88.0001" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="73.3335" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="45.0001" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="16.0001" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="59.0001" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="30.6668" r="1.66667" fill="#3758F9" />
            <circle cx="1.66732" cy="1.66683" r="1.66667" fill="#3758F9" />
          </svg>
        </span>
      </div>
    </section>
  );
};

export default Faq;
