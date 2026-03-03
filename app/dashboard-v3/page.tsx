"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SemanticBadge } from "@/components/v2/semantic-badge";
import { AnimatedCounter } from "@/components/v3/animated-counter";
import { ThemeSwitch } from "@/components/v3/theme-switch";
import { OverviewChart } from "@/components/v3/overview-chart";
import { MiniCalendar } from "@/components/v3/mini-calendar";
import { TotalOverview } from "@/components/v3/total-overview";
import { DonutChart } from "@/components/v3/donut-chart";
import { AreaTrend } from "@/components/v3/area-trend";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";
import {
  Building2,
  FileText,
  Bell,
  Briefcase,
  CircleHelp,
  ChevronsUpDown,
  Check,
  TrendingUp,
  TrendingDown,
  Calendar,
  ChevronRight,
  Clock,
  ArrowRight,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const corporateAccounts = [
  { id: "1", name: "ABC Corporation", initials: "ABC" },
  { id: "2", name: "TechStart Inc", initials: "TSI" },
  { id: "3", name: "Global Solutions Ltd", initials: "GSL" },
];

const ACCENT = "#2D96FF";

const metricCards = [
  {
    title: "Companies",
    value: 24,
    target: "Target: 30",
    icon: Building2,
    change: "+3",
    trend: "up" as const,
    sparkline: [
      { v: 12 }, { v: 15 }, { v: 14 }, { v: 18 },
      { v: 20 }, { v: 19 }, { v: 22 }, { v: 24 },
    ],
  },
  {
    title: "Documents",
    value: 156,
    target: "This month: 12 new",
    icon: FileText,
    change: "+12",
    trend: "up" as const,
    sparkline: [
      { v: 120 }, { v: 125 }, { v: 130 }, { v: 138 },
      { v: 142 }, { v: 148 }, { v: 150 }, { v: 156 },
    ],
  },
  {
    title: "Active Services",
    value: 8,
    target: "2 in progress",
    icon: Briefcase,
    change: "+1",
    trend: "up" as const,
    sparkline: [
      { v: 5 }, { v: 6 }, { v: 5 }, { v: 7 },
      { v: 6 }, { v: 8 }, { v: 7 }, { v: 8 },
    ],
  },
];

const activeServices = [
  {
    id: 1,
    serviceName: "Business Registration",
    entityName: "PT Emerhub Indonesia",
    progress: 60,
    currentStep: "Under Government Review",
    stepsCompleted: 3,
    totalSteps: 5,
    estimatedCompletion: "2-3 weeks",
    lastUpdated: "2 days ago",
    updatedBy: "Sarah Johnson",
    color: "#2D96FF",
  },
  {
    id: 2,
    serviceName: "Work Permit / KITAS",
    entityName: "Tech Solutions Ltd",
    progress: 40,
    currentStep: "Submitted to Authority",
    stepsCompleted: 2,
    totalSteps: 5,
    estimatedCompletion: "4-6 weeks",
    lastUpdated: "1 day ago",
    updatedBy: "Michael Park",
    color: "#10B981",
  },
  {
    id: 3,
    serviceName: "Company Incorporation",
    entityName: "Digital Corp PTE",
    progress: 85,
    currentStep: "Final Approval",
    stepsCompleted: 4,
    totalSteps: 5,
    estimatedCompletion: "1 week",
    lastUpdated: "3 hours ago",
    updatedBy: "David Chen",
    color: "#F59E0B",
  },
];

const recentActivities = [
  {
    id: 1,
    description: "PT Emerhub Indonesia company account created",
    actor: "Sarah Johnson",
    time: "2 hours ago",
    badge: "new" as const,
  },
  {
    id: 2,
    description: "Company Incorporation for Vietnam was updated",
    actor: "Michael Chen",
    time: "4 hours ago",
    badge: "updated" as const,
  },
  {
    id: 3,
    description: "Business registration completed for Tech Corp",
    actor: "David Park",
    time: "2 days ago",
    badge: "completed" as const,
  },
];

const issueItems = [
  "Annual Compliance Review",
  "License Renewal Due",
  "Tax Filing Deadline",
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getFormattedDate(): string {
  return new Date().toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  };
}

function MiniAreaChart({ data, color }: { data: { v: number }[]; color: string }) {
  return (
    <div className="h-[36px] w-[80px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
          <defs>
            <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#grad-${color.replace("#", "")})`}
            dot={false}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function DashboardV3Page() {
  const [selectedAccount, setSelectedAccount] = useState(corporateAccounts[0]);
  const [period, setPeriod] = useState<"24H" | "Weekly" | "Monthly">("Weekly");

  return (
    <div className="flex flex-col">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-card))]/80 backdrop-blur-md px-6 py-3">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="-ml-1 text-[hsl(var(--v3-text-tertiary))] hover:text-[hsl(var(--v3-text-primary))]" />
          <div className="h-4 w-px bg-[hsl(var(--v3-card-border))]" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors hover:bg-[hsl(var(--v3-surface))]">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0F172A] dark:bg-[#2D96FF]">
                  <span className="text-[10px] font-bold text-white">
                    {selectedAccount.initials.charAt(0)}
                  </span>
                </div>
                <span className="font-medium text-[hsl(var(--v3-text-primary))]">
                  {selectedAccount.name}
                </span>
                <ChevronsUpDown className="h-3.5 w-3.5 text-[hsl(var(--v3-text-tertiary))]" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-60">
              {corporateAccounts.map((account) => (
                <DropdownMenuItem
                  key={account.id}
                  onClick={() => setSelectedAccount(account)}
                  className="flex items-center gap-2.5 px-3 py-2"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-muted">
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {account.initials.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm">{account.name}</span>
                  {selectedAccount.id === account.id && (
                    <Check className="ml-auto h-4 w-4 text-muted-foreground" />
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-sm text-muted-foreground">
                Manage accounts
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 mr-2">
            <div className="flex items-center gap-1.5 rounded-lg border border-[hsl(var(--v3-card-border))] px-3 py-1.5">
              <Calendar className="h-3.5 w-3.5 text-[hsl(var(--v3-text-tertiary))]" />
              <span className="text-[12px] font-medium text-[hsl(var(--v3-text-secondary))]">
                {getFormattedDate()}
              </span>
            </div>
            <div className="flex items-center rounded-lg border border-[hsl(var(--v3-card-border))] p-0.5">
              {(["24H", "Weekly", "Monthly"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-all duration-200 ${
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
          <ThemeSwitch />
          <div className="h-4 w-px bg-[hsl(var(--v3-card-border))] mx-1" />
          <button className="relative rounded-lg p-2 text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))] hover:text-[hsl(var(--v3-text-primary))]">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
          </button>
          <button className="rounded-lg p-2 text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))] hover:text-[hsl(var(--v3-text-primary))]">
            <CircleHelp className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div className="px-8 py-8 max-w-[1400px] mx-auto w-full">
        {/* Greeting */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <h1 className="text-[28px] font-bold text-[hsl(var(--v3-text-primary))] tracking-tight">
            {getGreeting()}, John
          </h1>
          <p className="text-[14px] text-[hsl(var(--v3-text-tertiary))] mt-1">
            You have {activeServices.length} active services in progress
          </p>
        </motion.div>

        {/* ===== ACTIVE SERVICES - Hero Section ===== */}
        <motion.div {...fadeUp(0.08)} className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2D96FF]/10">
                <Briefcase className="h-4 w-4 text-[#2D96FF]" />
              </div>
              <div>
                <h2 className="text-[16px] font-semibold text-[hsl(var(--v3-text-primary))]">
                  Active Services
                </h2>
                <p className="text-[12px] text-[hsl(var(--v3-text-tertiary))]">
                  Track your ongoing business services
                </p>
              </div>
            </div>
            <Link
              href="/dashboard/projects"
              className="flex items-center gap-1.5 rounded-lg border border-[hsl(var(--v3-card-border))] px-3.5 py-2 text-[12px] font-medium text-[hsl(var(--v3-text-secondary))] transition-colors hover:border-[#2D96FF]/30 hover:text-[#2D96FF]"
            >
              View all services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeServices.map((service, idx) => (
              <motion.div
                key={service.id}
                {...fadeUp(0.12 + idx * 0.06)}
                whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className="v3-card-static rounded-2xl overflow-hidden cursor-default relative group"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ backgroundColor: service.color }}
                />

                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-semibold text-[hsl(var(--v3-text-primary))] mb-0.5">
                        {service.serviceName}
                      </h3>
                      <p className="text-[12px] text-[hsl(var(--v3-text-tertiary))]">
                        {service.entityName}
                      </p>
                    </div>
                    <span
                      className="text-[20px] font-bold leading-none"
                      style={{ color: service.color }}
                    >
                      {service.progress}%
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="h-2 rounded-full bg-[hsl(var(--v3-surface))] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${service.progress}%` }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 + idx * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: service.color }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      {Array.from({ length: service.totalSteps }).map((_, stepIdx) => (
                        <div
                          key={stepIdx}
                          className="h-1 flex-1 rounded-full transition-colors"
                          style={{
                            backgroundColor:
                              stepIdx < service.stepsCompleted
                                ? service.color
                                : stepIdx === service.stepsCompleted
                                  ? `${service.color}55`
                                  : "hsl(var(--v3-surface))",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[hsl(var(--v3-surface))] px-3.5 py-2.5 mb-3">
                    <p className="text-[12px] font-medium text-[hsl(var(--v3-text-secondary))]">
                      Step {service.stepsCompleted} of {service.totalSteps} &mdash; {service.currentStep}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px] text-[hsl(var(--v3-text-tertiary))]">
                      <Clock className="h-3 w-3" />
                      <span>Est. {service.estimatedCompletion}</span>
                    </div>
                    <span className="text-[11px] text-[hsl(var(--v3-text-tertiary))]">
                      Updated {service.lastUpdated}
                    </span>
                  </div>
                </div>

                <div className="border-t border-[hsl(var(--v3-card-border))] px-5 py-3 flex items-center justify-between">
                  <span className="text-[11px] text-[hsl(var(--v3-text-tertiary))]">
                    By {service.updatedBy}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-3 text-[11px] text-[#2D96FF] hover:text-[#2D96FF] hover:bg-[#2D96FF]/10 rounded-lg"
                  >
                    View Details
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ===== 3-Column Layout: Metrics + Charts + Sidebar ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Column - 5/12: Overview + Trends */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div {...fadeUp(0.3)}>
              <TotalOverview />
            </motion.div>

            <motion.div {...fadeUp(0.4)}>
              <AreaTrend />
            </motion.div>
          </div>

          {/* Center Column - 4/12: Metrics + Donut */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div {...fadeUp(0.35)}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2D96FF]/10">
                    <TrendingUp className="h-3.5 w-3.5 text-[#2D96FF]" />
                  </div>
                  <h2 className="text-[15px] font-semibold text-[hsl(var(--v3-text-primary))]">
                    Business Metrics
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {metricCards.map((metric, idx) => {
                  const Icon = metric.icon;
                  return (
                    <motion.div
                      key={metric.title}
                      {...fadeUp(0.38 + idx * 0.06)}
                      className="v3-card-static rounded-2xl p-4 cursor-default"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-[hsl(var(--v3-text-tertiary))]" />
                          <span className="text-[13px] font-medium text-[hsl(var(--v3-text-primary))]">
                            {metric.title}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2 text-[11px] text-[hsl(var(--v3-text-tertiary))] hover:text-[hsl(var(--v3-text-primary))] rounded-md"
                        >
                          Detail
                        </Button>
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-[11px] text-[hsl(var(--v3-text-tertiary))] mb-1">
                            {metric.target}
                          </p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[28px] font-bold text-[hsl(var(--v3-text-primary))] leading-none">
                              <AnimatedCounter
                                target={metric.value}
                                duration={700}
                              />
                            </span>
                            <span
                              className={`flex items-center gap-0.5 text-[11px] font-semibold ${
                                metric.trend === "up"
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-red-600 dark:text-red-400"
                              }`}
                            >
                              {metric.trend === "up" ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <MiniAreaChart data={metric.sparkline} color={ACCENT} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.55)}>
              <DonutChart />
            </motion.div>
          </div>

          {/* Right Column - 3/12: Calendar + Issues */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div {...fadeUp(0.35)}>
              <MiniCalendar deadlineDays={[3, 15, 20, 22]} />
            </motion.div>

            <motion.div {...fadeUp(0.5)}>
              <div className="v3-card-static rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-500" />
                    <h3 className="text-[14px] font-semibold text-[hsl(var(--v3-text-primary))]">
                      Action Required
                    </h3>
                  </div>
                  <button className="rounded-lg p-1.5 text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))]">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {issueItems.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-lg border border-[hsl(var(--v3-card-border))] bg-[hsl(var(--v3-surface))] px-3 py-1.5 text-[12px] text-[hsl(var(--v3-text-secondary))] transition-colors hover:border-[#2D96FF]/30 hover:text-[hsl(var(--v3-text-primary))]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ===== Bottom Row: Overview Chart + Recent Activity ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <motion.div {...fadeUp(0.6)} className="lg:col-span-7">
            <OverviewChart />
          </motion.div>

          <motion.div {...fadeUp(0.65)} className="lg:col-span-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[15px] font-semibold text-[hsl(var(--v3-text-primary))]">
                Recent Activity
              </h2>
              <Link
                href="/dashboard/tasks"
                className="text-[12px] font-medium text-[#2D96FF] hover:text-[#2D96FF]/80 transition-colors flex items-center gap-1"
              >
                View all
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="v3-card-static rounded-2xl overflow-hidden divide-y divide-[hsl(var(--v3-card-border))]">
              {recentActivities.map((activity) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 * activity.id }}
                  className="flex items-start gap-3 px-5 py-4 transition-colors hover:bg-[hsl(var(--v3-card-hover))]"
                >
                  <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-[hsl(var(--v3-surface))] shrink-0">
                    <span className="text-[10px] font-bold text-[hsl(var(--v3-text-tertiary))]">
                      {activity.actor
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-[hsl(var(--v3-text-primary))] leading-snug">
                      {activity.description}
                    </p>
                    <p className="text-[11px] text-[hsl(var(--v3-text-tertiary))] mt-1">
                      {activity.actor} &middot; {activity.time}
                    </p>
                  </div>
                  <SemanticBadge
                    status={activity.badge}
                    className="shrink-0 text-[10px] px-2 py-0.5"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
