"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#2D96FF", "#334155", "#10B981", "#F59E0B", "#0D9488"];

interface DonutDataItem {
  name: string;
  value: number;
}

const defaultData: DonutDataItem[] = [
  { name: "Indonesia", value: 42 },
  { name: "Singapore", value: 26 },
  { name: "Vietnam", value: 18 },
  { name: "Thailand", value: 9 },
  { name: "Philippines", value: 5 },
];

interface DonutTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { fill: string } }>;
}

function DonutTooltip({ active, payload }: DonutTooltipProps) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl border border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-card))] px-3.5 py-2 shadow-xl">
      <div className="flex items-center gap-2 text-[12px]">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.payload.fill }}
        />
        <span className="font-medium text-[hsl(var(--v3-text-primary))]">
          {item.name}
        </span>
        <span className="ml-2 font-bold text-[hsl(var(--v3-text-primary))]">
          {item.value}%
        </span>
      </div>
    </div>
  );
}

interface DonutChartProps {
  data?: DonutDataItem[];
  title?: string;
  subtitle?: string;
  centerLabel?: string;
  centerValue?: string;
}

function getMonthName() {
  return new Date().toLocaleString("en-US", { month: "long" });
}

export function DonutChart({
  data = defaultData,
  title = "Entity Distribution",
  subtitle = "By jurisdiction",
  centerLabel,
  centerValue = "24",
}: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const displayCenterLabel = centerLabel ?? getMonthName();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="v3-card-static rounded-2xl p-6"
    >
      <div className="mb-4">
        <h3 className="text-[15px] font-semibold text-[hsl(var(--v3-text-primary))]">
          {title}
        </h3>
        <p className="mt-0.5 text-[12px] text-[hsl(var(--v3-text-tertiary))]">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative h-[240px] w-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={105}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
                animationDuration={800}
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[13px] text-[hsl(var(--v3-text-tertiary))]">
              {displayCenterLabel}
            </span>
            <span className="text-[28px] font-bold text-[hsl(var(--v3-text-primary))] leading-none mt-0.5">
              {centerValue}
            </span>
          </div>
        </div>

        <div className="w-full mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
          {data.map((item, i) => (
            <div key={item.name} className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="text-[12px] text-[hsl(var(--v3-text-secondary))] flex-1 truncate">
                {item.name}
              </span>
              <span className="text-[12px] font-semibold text-[hsl(var(--v3-text-primary))]">
                {total > 0 ? Math.round((item.value / total) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
