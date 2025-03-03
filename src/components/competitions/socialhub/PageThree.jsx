const Benefits = [
  {
    title: "PROJECT SCOPE",
    description: `Participants are free to select projects such as museums, memorials, libraries, convention centers, spiritual centers, or multi-purpose community spaces, etc. The key requirement is that the chosen design should address the challenges and aspirations of the people it serves, promoting inclusivity, accessibility, and sustainability. The design must integrate seamlessly with its surroundings, reflecting the cultural, historical, or environmental context of the site.`,
  },
  {
    title: "SITE SELECTION",
    description: `Participants are required to select a site that aligns with the socio-cultural theme of their project, offering a unique context to inspire and shape the design. The chosen site should reflect the community's cultural, historical, or social essence while presenting opportunities for meaningful integration with its surroundings. A thorough analysis of the site’s attributes, including its history, environment, and relevance to the proposed project, is essential.`,
  },
];

const DesignConsideration = [
  {
    title: "LOW CARBON FOOTPRINT",
    description: `Prioritize designs that minimize energy consumption, utilize renewable resources, and employ sustainable construction techniques.`,
  },
  {
    title: "SUSTAINABILITY AND RESILIENCE",
    description: `Integrate eco-friendly materials, energy-efficient systems, and climate-responsive strategies.`,
  },
  {
    title: "COMMUNITY CENTRIC APPROACH",
    description: `Design spaces that encourage interaction, collaboration, and cultural exchange.`,
  },
  {
    title: "ADAPTABILITY AND FLEXIBILITY",
    description: `Create designs that are versatile and can evolve with changing community needs.`,
  },
  {
    title: "INNOVATION AND TECHNOLOGY",
    description: `Explore innovative solutions such as smart building technologies, interactive installations, etc.`,
  },
  {
    title: "MATERIAL SELECTION",
    description: `Use locally sourced, recyclable, and low-maintenance materials that reduce waste and energy use during construction and operation.`,
  },
];

const SubmissionDetails = [
  {
    title: "SUBMISSION",
    description: [
      "Site plan showing orientation & connection to the building.",
      "Floor plans illustrating spatial arrangements and zoning.",
      "Large-scale drawings of innovative design details.",
      "3D perspectives and rendered views.",
      "Building/site elevations and sections.",
      "Material selection and construction techniques.",
    ],
  },
];

const PageThree = () => {
  return (
    <div className="w-full pb-14 bg-[#F8B700] px-5">
      <div className="w-full max-w-6xl mx-auto">
        <div className="max-w-3xl pt-20 md:pt-24">
          <h3 className="text-black/70 text-[40px] leading-[50px] md:text-[56px] md:leading-[70px] font-semibold font-inter">
            Design Brief
          </h3>
        </div>

        {/* Project Overview */}
        <h4 className="text-black/80 text-[28px] font-semibold mt-8">
          Project Overview
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 my-5">
          {Benefits.map((item, i) => (
            <div key={i} className="max-w-lg flex flex-col gap-3">
              <h3 className="font-bold font-inter text-[18px] text-black/70">
                {item.title}
              </h3>
              <p
                className="leading-[34px] font-inter font-medium text-[18px] text-black/60"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>

        {/* Design Considerations */}
        <h4 className="text-black/80 text-[28px] font-semibold mt-8">
          Design Consideration
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 my-5">
          {DesignConsideration.map((item, i) => (
            <div key={i} className="max-w-lg flex flex-col gap-3">
              <h3 className="font-bold font-inter text-[18px] text-black/70">
                {item.title}
              </h3>
              <p
                className="leading-[34px] font-inter font-medium text-[18px] text-black/60"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>

        {/* Submission Details */}
        <h4 className="text-black/80 text-[28px] font-semibold mt-8">
          Submission Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 my-5">
          {SubmissionDetails.map((item, i) => (
            <div key={i} className="max-w-lg flex flex-col gap-3">
              {/* <h3 className="font-bold font-inter text-[18px] text-black/70">
                {item.title}
              </h3> */}
              <ul className="list-disc pl-5 text-black/60 font-inter font-medium text-[18px] leading-[34px]">
                {item.description.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PageThree;
