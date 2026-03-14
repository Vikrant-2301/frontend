import SalaryCalculator from "@/components/tools/SalaryCalculator";
import ToolWrapper from "@/components/tools/ToolWrapper";

const SalaryCalculatorPage = () => {
  return (
    // Updated background for a more modern feel
    <ToolWrapper title="Salary Calculator">
      <div className="bg-slate-50 h-full w-full overflow-y-auto">
        <SalaryCalculator />
      </div>
    </ToolWrapper>
  );
};

export default SalaryCalculatorPage;
