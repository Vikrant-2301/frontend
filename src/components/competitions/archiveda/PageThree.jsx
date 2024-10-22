const Benefits = [
  {
    title: "CHALLENGE",
    description: `Participants are tasked with designing a modern, fire-safe library featuring multifunctional spaces for all ages. The library should include traditional reading materials and modern formats like e-books, audiobooks, and audiovisual books. Crucially, the design must incorporate fire safety measures, such as fire-resistant materials, emergency exits, fire suppression systems, and clear evacuation plans.`,
  },
  {
    title: "SITE SELECTION",
    description: `Participants should select a site within an urban or rural context, with a maximum area of 1 acre. The chosen site should have the potential to transform into a vibrant public space that promotes communal activities, gatherings, and interactions, significantly benefiting from educational and self-learning facilities. The site should be in dire need of change that can be well-achieved through a well-designed, fire-safe library.`,
  },
  {
    title: "ARCHITECTURAL AESTHETICS",
    description: `The library's look and feel matters from the colors to the layout works in harmony, making it not just nice to look at but also easy to use.`,
  },
  {
    title: "SPATIAL PLANNING",
    description: `Optimize the use of space within the library to provide functional, comfortable, innovative, and aesthetically pleasing spaces.`,
  },
  {
    title: "PRESENTATION QUALITY",
    description: `Pay careful attention to the clarity, visual appeal, and storytelling aspect of your sheets.`,
  },
  {
    title: "INNOVATIVE FEATURES",
    description: `Integrate innovative architectural elements and sustainable features, to showcase your creativity.`,
  },
  {
    title: "SUBMISSION",
    description: `1. The project must be submitted using two (2) A1-sized sheets, whether in digital or hand-drawn format.<br /> 2. Floor plans should show furniture arrangements.<br /> 3. Site plan should show the orientation and connectivity of the building.<br /> 4. Elevations and sections of the building.<br /> 5. Materials and innovative construction techniques.<br /> 6. All drawings should be presented at a scale.`,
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10 my-5">
          {Benefits.map((item, i) => {
            return (
              <div key={i} className="max-w-lg flex flex-col gap-3">
                <h3 className="font-bold font-inter text-[18px] text-black/70">
                  {item.title}
                </h3>
                <p
                  className="leading-[34px] font-inter font-medium text-[18px] text-black/60"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PageThree;
