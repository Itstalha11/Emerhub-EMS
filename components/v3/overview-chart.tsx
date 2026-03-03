"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  services: "#2D96FF",
  entities: "#10B981",
  compliance: "#F59E0B",
  documents: "#F43F5E",
};

const monthlyData = [
  { name: "Jul", services: 3, entities: 1, compliance: 2, documents: 4 },
  { name: "Aug", services: 5, entities: 2, compliance: 3, documents: 6 },
  { name: "Sep", services: 4, entities: 0, compliance: 1, documents: 3 },
  { name: "Oct", services: 7, entities: 3, compliance: 4, documents: 8 },
  { name: "Nov", services: 2, entities: 1, compliance: 2, documents: 5 },
  { name: "Dec", services: 6, entities: 2, compliance: 3, documents: 7 },
  { name: "Jan", services: 8, entities: 4, compliance: 5, documents: 9 },
  { name: "Feb", services: 5, entities: 1, compliance: 2, documents: 6 },
  { name: "Mar", services: 3, entities: 2, compliance: 1, documents: 4 },
];

const weeklyData = [
  { name: "Mon", services: 2, entities: 0, compliance: 1, documents: 3 },
  { name: "Tue", services: 1, entities: 1, compliance: 0, documents: 2 },
  { name: "Wed", services: 3, entities: 0, compliance: 2, documents: 4 },
  { name: "Thu", services: 2, entities: 1, compliance: 1, documents: 3 },
  { name: "Fri", services: 4, entities: 2, compliance: 3, documents: 5 },
  { name: "Sat", services: 0, entities: 0, compliance: 0, documents: 1 },
  { name: "Sun", services: 0, entities: 0, compliance: 0, documents: 0 },
];

const yearlyData = [
  { name: "2021", services: 18, entities: 6, compliance: 10, documents: 42 },
  { name: "2022", services: 32, entities: 12, compliance: 18, documents: 64 },
  { name: "2023", services: 45, entities: 18, compliance: 28, documents: 88 },
  { name: "2024", services: 52, entities: 22, compliance: 32, documents: 102 },
  { name: "2025", services: 48, entities: 24, compliance: 30, documents: 96 },
];

type Period = "Weekly" | "Monthly" | "Yearly";

const dataMap: Record<Period, typeof monthlyData> = {
  Weekly: weeklyData,
  Monthly: monthlyData,
  Yearly: yearlyData,
};

const LABEL_MAP: Record<string, string> = {
  services: "Services",
  entities: "Entities",
  compliance: "Compliance",
  documents: "Documents",
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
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
            {LABEL_MAP[entry.dataKey] || entry.dataKey}
          </span>
          <span className="ml-auto font-semibold text-[hsl(var(--v3-text-primary))]">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function OverviewChart() {
  const [period, setPeriod] = useState<Period>("Monthly");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="v3-card-static rounded-2xl p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-[hsl(var(--v3-text-primary))]">
            Activity Overview
          </h3>
          <p className="mt-0.5 text-[12px] text-[hsl(var(--v3-text-tertiary))]">
            Multi-category activity breakdown
          </p>
        </div>
        <div className="flex items-center rounded-lg border border-[hsl(var(--v3-card-border))] p-0.5">
          {(["Weekly", "Monthly", "Yearly"] as Period[]).map((p) => (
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

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={dataMap[period]}
            margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
            barGap={2}
            barCategoryGap="20%"
          >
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
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "hsl(var(--v3-surface))", radius: 6 }}
            />
            <Bar
              dataKey="services"
              fill={COLORS.services}
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
              animationDuration={800}
            />
            <Bar
              dataKey="entities"
              fill={COLORS.entities}
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
              animationDuration={800}
              animationBegin={100}
            />
            <Bar
              dataKey="compliance"
              fill={COLORS.compliance}
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
              animationDuration={800}
              animationBegin={200}
            />
            <Bar
              dataKey="documents"
              fill={COLORS.documents}
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
              animationDuration={800}
              animationBegin={300}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center gap-5 flex-wrap">
        {Object.entries(COLORS).map(([key, color]) => (
          <div
            key={key}
            className="flex items-center gap-2 text-[12px] text-[hsl(var(--v3-text-secondary))]"
          >
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: color }}
            />
            {LABEL_MAP[key]}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
