import StairCalculator from "@/components/tools/StairCalculator";
import ToolWrapper from "@/components/tools/ToolWrapper";

const StairCalculatorPage = () => {
  return (
    <ToolWrapper title="Stair Calculator">
      <div className="bg-gray-50 h-full w-full overflow-y-auto">
        <StairCalculator />
      </div>
    </ToolWrapper>
  );
};

export default StairCalculatorPage;
