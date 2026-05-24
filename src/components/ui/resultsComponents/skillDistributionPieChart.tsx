import { useResumeContext } from "@/context/ResumeContext";
import { CustomPieTooltipProps } from "@/types/customtooltip";
import { ChartPie } from "lucide-react";
import { Cell, Pie, PieChart, Tooltip, ResponsiveContainer } from "recharts";

// A cohesive, warm palette that matches the landing page theme
const THEME_COLORS = [
  "#ea580c", // Deep Orange (Technical)
  "#f59e0b", // Amber (Soft Skills)
  "#fb923c", // Light Orange (Industry)
  "#94a3b8", // Slate (Certifications)
];

export default function SkillDistributionPieChart() {
  const { data } = useResumeContext();

  // Fallback data for empty states
  const chartData = data?.skillDistribution && data.skillDistribution.length > 0
    ? data.skillDistribution
    : [
      { name: "Technical Skills", value: 40 },
      { name: "Soft Skills", value: 30 },
      { name: "Industry Knowledge", value: 20 },
      { name: "Certifications", value: 10 },
    ];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-orange-100 shadow-sm p-6 md:p-8 flex flex-col relative overflow-hidden group h-[500px]">

      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-400/5 rounded-full blur-3xl pointer-events-none transition-all duration-700 group-hover:bg-orange-400/10" />

      {/* Header Section */}
      <div className="flex items-start gap-4 mb-2 relative z-10">
        <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex-shrink-0 flex items-center justify-center shadow-sm">
          <ChartPie size={24} className="text-orange-600" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-slate-900 text-2xl font-bold tracking-tight">
            Profile Distribution
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-0.5">
            The thematic balance of your resume content.
          </p>
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-grow w-full relative z-10 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomPieTooltip />} />
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${entry.name}`}
                  fill={THEME_COLORS[index % THEME_COLORS.length]}
                  className="hover:opacity-80 transition-opacity duration-300 outline-none"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Grid Legend */}
      <div className="grid grid-cols-2 gap-x-2 gap-y-4 mt-4 relative z-10">
        {chartData.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-2.5">
            <div
              className="w-3 h-3 rounded-full shadow-sm flex-shrink-0"
              style={{ backgroundColor: THEME_COLORS[index % THEME_COLORS.length] }}
            />
            <span className="text-sm font-semibold text-slate-700 truncate">
              {entry.name}
            </span>
            <span className="text-sm font-bold text-slate-400 ml-auto pr-2">
              {entry.value}%
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

// Light theme tooltip matching the other components
const CustomPieTooltip = ({ active, payload }: CustomPieTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-md border border-orange-200 rounded-xl p-3 shadow-lg">
        <p className="text-slate-900 font-bold text-sm mb-1">{payload[0].name}</p>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 text-xs font-medium">Content Focus:</span>
          <span className="text-orange-600 font-black text-sm">{payload[0].value}%</span>
        </div>
      </div>
    );
  }
  return null;
};