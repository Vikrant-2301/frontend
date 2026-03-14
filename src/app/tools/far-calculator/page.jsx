import FARCalculator from "@/components/tools/FARCalculator";
import ToolWrapper from "@/components/tools/ToolWrapper";

const FARCalculatorPage = () => {
  return (
    <ToolWrapper title="FAR Calculator">
      <div className="bg-gray-50 h-full w-full overflow-y-auto">
        <FARCalculator />
      </div>
    </ToolWrapper>
  );
};

export default FARCalculatorPage;
