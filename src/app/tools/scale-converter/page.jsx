import ScaleConverter from "@/components/tools/ScaleConverter";
import ToolWrapper from "@/components/tools/ToolWrapper";

const ScaleConverterPage = () => {
  return (
    // Set a clean, light background for the new professional design
    <ToolWrapper title="Scale Converter">
      <div className="bg-slate-50 h-full w-full overflow-y-auto">
        <ScaleConverter />
      </div>
    </ToolWrapper>
  );
};

export default ScaleConverterPage;
