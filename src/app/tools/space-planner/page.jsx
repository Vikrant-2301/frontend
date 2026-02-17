import SpacePlannerTool from "@/components/tools/SpacePlannerTool";
import ToolWrapper from "@/components/tools/ToolWrapper";

export const metadata = {
  title: "Architectural Space Planner | DiscoverArch",
  description:
    "Design and optimize architectural layouts with our interactive adjacency matrix and space planning tool.",
};

export default function SpacePlannerPage() {
  return (
    <ToolWrapper title="Space Planner">
      <div className="h-full w-full p-4">
        <SpacePlannerTool />
      </div>
    </ToolWrapper>
  );
}
