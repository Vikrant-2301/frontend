"use client";

import Link from "next/link";
import { Scale, Building, TrendingUp, Calculator, Network, LayoutGrid, Bot } from "lucide-react";
import { motion } from "framer-motion";

const tools = [
  {
    name: "Bubble Diagram",
    description: "Create professional adjacency diagrams and bubble charts. Enhanced with Canva-like controls.",
    href: "/tools/bubble-diagram",
    icon: <Network className="h-8 w-8 text-white" />,
    color: "from-pink-500 to-pink-700",
  },
  {
    name: "Space Planner",
    description: "Interactive adjacency matrix and space planning tool with area analysis.",
    href: "/tools/space-planner",
    icon: <LayoutGrid className="h-8 w-8 text-white" />,
    color: "from-indigo-500 to-indigo-700",
  },
  {
    name: "Scale Converter",
    description: "Convert measurements between different architectural scales.",
    href: "/tools/scale-converter",
    icon: <Scale className="h-8 w-8 text-white" />,
    color: "from-blue-500 to-blue-700",
  },
  // ... existing tools ...
  {
    name: "FAR Calculator",
    description: "Calculate Floor Area Ratio from plot and built-up areas.",
    href: "/tools/far-calculator",
    icon: <Building className="h-8 w-8 text-white" />,
    color: "from-purple-500 to-purple-700",
  },
  {
    name: "Salary Calculator",
    description: "A salary prediction for architects.",
    href: "/tools/salary-calculator",
    icon: <Calculator className="h-8 w-8 text-white" />,
    color: "from-amber-500 to-amber-700",
  },
  {
    name: "AI Text Checker",
    description: "Detect AI-generated content with detailed heuristic analysis.",
    href: "/tools/ai-detector",
    icon: <Bot className="h-8 w-8 text-white" />,
    color: "from-emerald-500 to-emerald-700",
  },
];

const ToolsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-16">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Architect's Toolkit
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            A suite of essential calculators to streamline your design workflow.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <Link href={tool.href} key={tool.name} className="group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative block p-8 h-full rounded-2xl overflow-hidden bg-white shadow-lg border border-gray-200 transition-all duration-300"
              >
                <div
                  className={`absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r ${tool.color}`}
                />

                <div className="flex items-start gap-6">
                  <div
                    className={`flex-shrink-0 p-4 rounded-xl bg-gradient-to-br ${tool.color} shadow-md`}
                  >
                    {tool.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {tool.name}
                    </h2>
                    <p className="mt-2 text-gray-600">{tool.description}</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ToolsPage;
