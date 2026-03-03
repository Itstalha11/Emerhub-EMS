"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "./animated-counter";
import { TrendingUp, Building2, Briefcase, FileText, ShieldCheck } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const COLORS = {
  services: "#2D96FF",
  entities: "#10B981",
  compliance: "#F59E0B",
  documents: "#334155",
};

const weekData = [
  { day: "Mon", services: 24, entities: 18, compliance: 12, documents: 8 },
  { day: "Tue", services: 32, entities: 22, compliance: 15, documents: 14 },
  { day: "Wed", services: 28, entities: 16, compliance: 18, documents: 10 },
  { day: "Thu", services: 36, entities: 28, compliance: 14, documents: 16 },
  { day: "Fri", services: 30, entities: 20, compliance: 22, documents: 12 },
  { day: "Sat", services: 18, entities: 12, compliance: 8, documents: 6 },
  { day: "Sun", services: 14, entities: 10, compliance: 6, documents: 4 },
];

const summaryStats = [
  { label: "Companies", value: 24, icon: Building2, color: COLORS.entities },
  { label: "Services", value: 8, icon: Briefcase, color: COLORS.services },
  { label: "Compliance", value: 12, icon: ShieldCheck, color: COLORS.compliance },
  { label: "Documents", value: 156, icon: FileText, color: COLORS.documents },
];

interface OverviewTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string; color: string }>;
  label?: string;
}

function OverviewTooltip({ active, payload, label }: OverviewTooltipProps) {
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
          <span className="text-[hsl(var(--v3-text-secondary))] capitalize">
            {entry.dataKey}
          </span>
          <span className="ml-auto font-semibold text-[hsl(var(--v3-text-primary))]">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TotalOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="v3-card-static rounded-2xl overflow-hidden"
    >
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-[17px] font-bold text-[hsl(var(--v3-text-primary))]">
            Business Overview
          </h3>
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="text-[12px] font-semibold">+12%</span>
          </div>
        </div>
        <p className="text-[12px] text-[hsl(var(--v3-text-tertiary))]">
          Weekly activity across all business operations
        </p>
      </div>

      <div className="px-6 pb-4">
        <div className="grid grid-cols-4 gap-3">
          {summaryStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.35 }}
                className="text-center"
              >
                <div
                  className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon className="h-4 w-4" style={{ color: stat.color }} />
                </div>
                <div className="text-[18px] font-bold text-[hsl(var(--v3-text-primary))] leading-none">
                  <AnimatedCounter target={stat.value} duration={600} />
                </div>
                <p className="text-[11px] text-[hsl(var(--v3-text-tertiary))] mt-1">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={weekData}
              margin={{ top: 4, right: 0, left: -20, bottom: 0 }}
              barGap={2}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--v3-card-border))"
                vertical={false}
              />
              <XAxis
                dataKey="day"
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
                content={<OverviewTooltip />}
                cursor={{ fill: "hsl(var(--v3-surface))", radius: 6 }}
              />
              <Bar
                dataKey="services"
                stackId="a"
                fill={COLORS.services}
                animationDuration={800}
              />
              <Bar
                dataKey="entities"
                stackId="a"
                fill={COLORS.entities}
                animationDuration={800}
                animationBegin={100}
              />
              <Bar
                dataKey="compliance"
                stackId="a"
                fill={COLORS.compliance}
                animationDuration={800}
                animationBegin={200}
              />
              <Bar
                dataKey="documents"
                stackId="a"
                fill={COLORS.documents}
                radius={[4, 4, 0, 0]}
                animationDuration={800}
                animationBegin={300}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border-t border-[hsl(var(--v3-card-border))] px-6 py-3">
        <div className="flex items-center gap-5 flex-wrap">
          {Object.entries(COLORS).map(([key, color]) => (
            <div
              key={key}
              className="flex items-center gap-2 text-[11px] text-[hsl(var(--v3-text-secondary))]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="capitalize">{key}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
