import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Users,
  BookOpen,
  BadgeCheck,
  Award,
  FileText,
  Newspaper,
  PenTool,
  MessageSquare,
  Mail,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

// Icons mapping
const icons = {
  Users,
  BookOpen,
  BadgeCheck,
  Award,
  FileText,
  Newspaper,
  PenTool,
  MessageSquare,
  Mail,
};

// Enhanced color schemes with gradients
const colorSchemes = {
  blue: {
    icon: "text-blue-700",
    gradient: "from-blue-100 to-blue-200",
    shadow: "shadow-blue-500/30",
  },
  pink: {
    icon: "text-pink-700",
    gradient: "from-pink-100 to-pink-200",
    shadow: "shadow-pink-500/30",
  },
  green: {
    icon: "text-green-700",
    gradient: "from-green-100 to-green-200",
    shadow: "shadow-green-500/30",
  },
  purple: {
    icon: "text-purple-700",
    gradient: "from-purple-100 to-purple-200",
    shadow: "shadow-purple-500/30",
  },
  orange: {
    icon: "text-orange-700",
    gradient: "from-orange-100 to-orange-200",
    shadow: "shadow-orange-500/30",
  },
  teal: {
    icon: "text-teal-700",
    gradient: "from-teal-100 to-teal-200",
    shadow: "shadow-teal-500/30",
  },
  yellow: {
    icon: "text-yellow-700",
    gradient: "from-yellow-100 to-yellow-200",
    shadow: "shadow-yellow-500/30",
  },
  indigo: {
    icon: "text-indigo-700",
    gradient: "from-indigo-100 to-indigo-200",
    shadow: "shadow-indigo-500/30",
  },
  cyan: {
    icon: "text-cyan-700",
    gradient: "from-cyan-100 to-cyan-200",
    shadow: "shadow-cyan-500/30",
  },
};

const StatCard = ({
  title,
  value,
  icon,
  color,
  trend = "up",
  percentageChange = "0.0",
  period = "from last month",
}) => {
  const IconComponent = icons[icon] || Users;
  const scheme = colorSchemes[color] || colorSchemes.blue;
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;
  const trendColor = trend === "up" ? "text-green-600" : "text-red-600";

  return (
    <Card className="relative overflow-hidden border-gray-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>

      <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2 z-10">
        <CardTitle className="text-sm font-medium text-gray-500">
          {title}
        </CardTitle>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${scheme.gradient} shadow-md ${scheme.shadow}`}
        >
          <IconComponent className={`h-6 w-6 ${scheme.icon}`} />
        </div>
      </CardHeader>

      <CardContent className="relative z-10">
        <div className="text-4xl font-bold tracking-tight text-gray-900">
          {value}
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <TrendIcon className={`h-4 w-4 ${trendColor}`} />
          <span className={`font-semibold ${trendColor}`}>
            {percentageChange}%
          </span>
          <span className="truncate">{period}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
