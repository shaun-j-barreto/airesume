"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { SkillDistribution } from "@/lib/analyzer/types";

const COLORS = ["#111113", "#EA580C", "#D97706", "#8A8678"];

export function SkillDistributionChart({
  data,
}: {
  data: SkillDistribution[];
}) {
  return (
    <div aria-hidden className="relative h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={76}
            paddingAngle={2}
            startAngle={90}
            endAngle={-270}
            stroke="none"
            isAnimationActive={false}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-lg leading-none tabular-nums text-ink">
          100%
        </span>
        <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          classified
        </span>
      </div>
    </div>
  );
}
