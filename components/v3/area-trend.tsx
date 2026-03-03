"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const monthlyData = [
  { name: "Jul", started: 8, completed: 5 },
  { name: "Aug", started: 12, completed: 9 },
  { name: "Sep", started: 10, completed: 11 },
  { name: "Oct", started: 15, completed: 12 },
  { name: "Nov", started: 9, completed: 10 },
  { name: "Dec", started: 14, completed: 8 },
  { name: "Jan", started: 18, completed: 14 },
  { name: "Feb", started: 16, completed: 15 },
  { name: "Mar", started: 11, completed: 9 },
];

const weeklyData = [
  { name: "Mon", started: 3, completed: 2 },
  { name: "Tue", started: 5, completed: 4 },
  { name: "Wed", started: 4, completed: 3 },
  { name: "Thu", started: 6, completed: 5 },
  { name: "Fri", started: 4, completed: 6 },
  { name: "Sat", started: 1, completed: 2 },
  { name: "Sun", started: 0, completed: 1 },
];

type Period = "Weekly" | "Monthly";

const dataMap: Record<Period, typeof monthlyData> = {
  Weekly: weeklyData,
  Monthly: monthlyData,
};

interface TrendTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}

function TrendTooltip({ active, payload, label }: TrendTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-card))] px-3.5 py-2.5 shadow-xl">
      <p className="mb-1.5 text-[12px] font-semibold text-[hsl(var(--v3-text-primary))]">
        {label}
      </p>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          className="flex items-center gap-2 py-0.5 text-[11px]"
        >
          <span
            className="h-2 w-2 rounded-full shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-[hsl(var(--v3-text-secondary))]">
            {entry.dataKey === "started" ? "Started" : "Completed"}
          </span>
          <span className="ml-auto font-semibold text-[hsl(var(--v3-text-primary))]">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function AreaTrend() {
  const [period, setPeriod] = useState<Period>("Monthly");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="v3-card-static rounded-2xl p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-[hsl(var(--v3-text-primary))]">
            Service Trends
          </h3>
          <p className="mt-0.5 text-[12px] text-[hsl(var(--v3-text-tertiary))]">
            Started vs completed services
          </p>
        </div>
        <div className="flex items-center rounded-lg border border-[hsl(var(--v3-card-border))] p-0.5">
          {(["Weekly", "Monthly"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                period === p
                  ? "bg-[#2D96FF] text-white shadow-sm"
                  : "text-[hsl(var(--v3-text-secondary))] hover:text-[hsl(var(--v3-text-primary))]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={dataMap[period]}
            margin={{ top: 4, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="gradStarted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2D96FF" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#2D96FF" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--v3-card-border))"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "hsl(var(--v3-text-tertiary))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "hsl(var(--v3-text-tertiary))" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<TrendTooltip />} />
            <Area
              type="monotone"
              dataKey="started"
              stroke="#2D96FF"
              strokeWidth={2}
              fill="url(#gradStarted)"
              animationDuration={800}
              dot={false}
              activeDot={{ r: 4, stroke: "#2D96FF", strokeWidth: 2, fill: "hsl(var(--v3-card))" }}
            />
            <Area
              type="monotone"
              dataKey="completed"
              stroke="#10B981"
              strokeWidth={2}
              fill="url(#gradCompleted)"
              animationDuration={800}
              animationBegin={200}
              dot={false}
              activeDot={{ r: 4, stroke: "#10B981", strokeWidth: 2, fill: "hsl(var(--v3-card))" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center gap-5">
        <div className="flex items-center gap-2 text-[12px] text-[hsl(var(--v3-text-secondary))]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2D96FF]" />
          Started
        </div>
        <div className="flex items-center gap-2 text-[12px] text-[hsl(var(--v3-text-secondary))]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
          Completed
        </div>
      </div>
    </motion.div>
  );
}
