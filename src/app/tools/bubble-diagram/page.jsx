import BubbleDiagramTool from "@/components/tools/BubbleDiagramTool";
import { Network } from "lucide-react";

export const metadata = {
  title: "Architectural Bubble Diagram Tool",
  description:
    "Create professional adjacency diagrams and bubble charts for your architectural projects.",
};

export default function BubbleDiagramPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-16">
      <div className="container mx-auto px-4 h-full flex flex-col">
        <BubbleDiagramTool />
      </div>
    </div>
  );
}
