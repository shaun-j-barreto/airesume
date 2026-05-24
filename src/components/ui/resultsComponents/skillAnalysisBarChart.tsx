import { useResumeContext } from "@/context/ResumeContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ChartNoAxesCombined, Pointer } from "lucide-react";
import { CustomTooltipProps } from "@/types/customtooltip";

export default function SkillAnalysisBarChart() {
  const { data } = useResumeContext();

  // Fallback data for empty states during development/loading
  const chartData = data?.skillsAnalysis && data.skillsAnalysis.length > 0
    ? data.skillsAnalysis
    : [
      { skill: "Awaiting Data", score: 0 }
    ];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-orange-100 shadow-sm p-6 md:p-8 flex flex-col relative overflow-hidden group">

      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400/5 rounded-full blur-3xl pointer-events-none transition-all duration-700 group-hover:bg-orange-400/10" />

      {/* Header Section */}
      <div className="flex items-start gap-4 mb-8 relative z-10">
        <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex-shrink-0 flex items-center justify-center shadow-sm">
          <ChartNoAxesCombined size={24} className="text-orange-600" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-slate-900 text-2xl font-bold tracking-tight">
            Evidence Strength
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-0.5">
            How well your resume proves each skill to an ATS parser.
          </p>

          {/* Mobile-only instruction badge */}
          <div className="mt-3 inline-flex items-center gap-1.5 md:hidden bg-orange-50 border border-orange-100 px-2.5 py-1.5 rounded-lg w-fit shadow-sm">
            <Pointer size={16} className="text-orange-500" />
            <span className="text-xs font-bold text-orange-700 uppercase tracking-wider">
              Tap bars for details
            </span>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="w-full h-[400px] relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 10, left: -20, bottom: 40 }}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#f1f5f9"
            />

            <XAxis
              dataKey="skill"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
              dy={15}
              angle={-45}
              textAnchor="end"
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              domain={[0, 100]}
              tickCount={5}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(251, 146, 60, 0.05)" }}
            />

            <Bar
              dataKey="score"
              radius={[6, 6, 0, 0]}
              maxBarSize={60}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.score >= 80 ? '#f97316' : entry.score >= 50 ? '#fb923c' : '#fdba74'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Custom Tooltip 
const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const score = payload[0].value;

    let feedback = "No contextual evidence found.";
    if (score >= 90) feedback = "Strongly proven with metrics.";
    else if (score >= 70) feedback = "Proven, but lacks hard metrics.";
    else if (score >= 50) feedback = "Weak evidence. Too passive.";

    return (
      <div className="bg-white/95 backdrop-blur-md border border-orange-200 rounded-xl p-4 shadow-lg min-w-[200px]">
        <p className="text-slate-900 font-bold text-base mb-2">{label}</p>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-slate-500 text-sm font-medium">Evidence Score:</span>
          <span className="text-orange-600 font-black text-lg">{score}/100</span>
        </div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mt-2 pt-2 border-t border-slate-100">
          {feedback}
        </p>
      </div>
    );
  }
  return null;
};