"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SemanticBadge } from "@/components/v2/semantic-badge";
import { ActionRequiredBanner } from "@/components/v2/action-required-banner";
import { ServiceProgressTracker } from "@/components/v2/service-progress-tracker";
import { EmerhubTeamWidget } from "@/components/v2/emerhub-team-widget";
import {
  Building2,
  FileText,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Bell,
  Briefcase,
  ListTodo,
  CircleHelp,
  BookOpen,
  ChevronsUpDown,
  Check,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

// --- Mock data ---

const corporateAccounts = [
  { id: "1", name: "ABC Corporation", initials: "ABC" },
  { id: "2", name: "TechStart Inc", initials: "TSI" },
  { id: "3", name: "Global Solutions Ltd", initials: "GSL" },
];

const urgentTasks = [
  { id: 1, title: "Review Annual Compliance", entity: "PT Emerhub Indonesia", dueDate: "2024-03-15", daysUntilDue: 3 },
  { id: 3, title: "Submit Quarterly Report", entity: "Digital Corp PTE", dueDate: "2024-03-20", daysUntilDue: 5 },
  { id: 4, title: "Update Business License", entity: "StartupCo Pte Ltd", dueDate: "2024-03-22", daysUntilDue: 7 },
];

const quickLinks = [
  {
    title: "My Companies",
    description: "View and manage your registered entities across jurisdictions.",
    icon: Building2,
    href: "/dashboard/entities",
  },
  {
    title: "Action Items",
    description: "Review pending tasks and compliance deadlines.",
    icon: ListTodo,
    href: "/dashboard/tasks",
    badge: "3 pending",
  },
  {
    title: "Documents",
    description: "Access certificates, licenses, and legal documents.",
    icon: FileText,
    href: "/dashboard/documents",
  },
  {
    title: "Active Services",
    description: "Track the progress of your ongoing service requests.",
    icon: Briefcase,
    href: "/dashboard/projects",
    badge: "2 in progress",
  },
];

const activeServices = [
  {
    id: 1,
    serviceName: "Business Registration",
    entityName: "PT Emerhub Indonesia",
    currentStep: 3,
    totalSteps: 5,
    currentStepName: "Under Government Review",
    steps: [
      { label: "Documents Received", status: "completed" as const },
      { label: "Application Submitted", status: "completed" as const },
      { label: "Under Government Review", status: "current" as const },
      { label: "Approved", status: "upcoming" as const },
      { label: "Certificate Issued", status: "upcoming" as const },
    ],
    estimatedCompletion: "2-3 weeks",
    lastUpdated: "2 days ago",
    updatedBy: "Sarah Johnson",
    updatedByRole: "Account Manager",
  },
  {
    id: 2,
    serviceName: "Work Permit / KITAS",
    entityName: "Tech Solutions Ltd",
    currentStep: 2,
    totalSteps: 5,
    currentStepName: "Submitted to Authority",
    steps: [
      { label: "Application Prepared", status: "completed" as const },
      { label: "Submitted to Authority", status: "current" as const },
      { label: "Under Review", status: "upcoming" as const },
      { label: "Approved", status: "upcoming" as const },
      { label: "Document Issued", status: "upcoming" as const },
    ],
    estimatedCompletion: "4-6 weeks",
    lastUpdated: "1 day ago",
    updatedBy: "Michael Park",
    updatedByRole: "Compliance Advisor",
  },
];

const actionTasks = [
  { id: 1, title: "Review Annual Compliance", entity: "PT Emerhub Indonesia", dueDate: "Mar 15", daysUntilDue: 3, priority: "urgent" as const },
  { id: 3, title: "Submit Quarterly Report", entity: "Digital Corp PTE", dueDate: "Mar 20", daysUntilDue: 5, priority: "due-soon" as const },
  { id: 4, title: "Update Business License", entity: "StartupCo Pte Ltd", dueDate: "Mar 22", daysUntilDue: 7, priority: "normal" as const },
];

const recentActivities = {
  today: [
    { id: 1, description: "PT Emerhub Indonesia company account created", actor: "Sarah Johnson, Account Manager", time: "2 hours ago", badge: "new" as const },
    { id: 2, description: "Company Incorporation service for Vietnam was updated", actor: "Michael Chen, Project Coordinator", time: "4 hours ago", badge: "updated" as const },
  ],
  thisWeek: [
    { id: 3, description: "Business registration completed for Tech Corp", actor: "David Park, Project Manager", time: "2 days ago", badge: "completed" as const },
    { id: 4, description: "PT Digital Solutions registered in Indonesia", actor: "Emily Wong, Registration Specialist", time: "3 days ago", badge: "new" as const },
    { id: 5, description: "Annual compliance filing due for 3 companies this week", actor: "Emerhub Compliance Team", time: "5 days ago", badge: "alert" as const },
  ],
};

const teamMembers = [
  { name: "Sarah Johnson", initials: "SJ", role: "Account Manager" },
  { name: "Michael Park", initials: "MP", role: "Compliance Advisor" },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardV2Page() {
  const [selectedAccount, setSelectedAccount] = useState(corporateAccounts[0]);

  return (
    <div className="flex flex-col">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-3">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="-ml-1 text-gray-400 hover:text-gray-600" />
          <div className="h-4 w-px bg-gray-200" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-gray-50 transition-colors">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-[#0F172A]">
                  <span className="text-[10px] font-bold text-white">
                    {selectedAccount.initials.charAt(0)}
                  </span>
                </div>
                <span className="font-medium text-gray-700">
                  {selectedAccount.name}
                </span>
                <ChevronsUpDown className="h-3.5 w-3.5 text-gray-400" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-60">
              {corporateAccounts.map((account) => (
                <DropdownMenuItem
                  key={account.id}
                  onClick={() => setSelectedAccount(account)}
                  className="flex items-center gap-2.5 px-3 py-2"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded bg-gray-100">
                    <span className="text-[10px] font-semibold text-gray-600">
                      {account.initials.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm">{account.name}</span>
                  {selectedAccount.id === account.id && (
                    <Check className="ml-auto h-4 w-4 text-gray-500" />
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-sm text-gray-500">
                Manage accounts
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-1">
          <button className="relative rounded-md p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
          </button>
          <button className="rounded-md p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
            <CircleHelp className="h-[18px] w-[18px]" />
          </button>
          <button className="rounded-md p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
            <BookOpen className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div className="px-8 py-8 max-w-[1200px] mx-auto w-full">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            {getGreeting()}, John
          </h1>
          <p className="text-[15px] text-gray-500 mt-1">
            Here&apos;s the latest on your business services with Emerhub.
          </p>
        </div>

        {/* Quick Link Cards - Firecrawl-style feature row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.title}
                href={link.href}
                className="group relative rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-gray-300 hover:shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 text-gray-400 group-hover:bg-gray-100 transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[14px] font-medium text-gray-900">
                    {link.title}
                  </h3>
                  {link.badge && (
                    <span className="inline-flex items-center rounded-full bg-[#2D96FF]/10 px-2 py-0.5 text-[11px] font-medium text-[#2D96FF]">
                      {link.badge}
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-gray-500 mt-1.5 leading-relaxed">
                  {link.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Action Required Banner */}
        <div className="mb-8">
          <ActionRequiredBanner tasks={urgentTasks} />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Main column */}
          <div className="lg:col-span-3 space-y-10">
            {/* Service Progress */}
            <ServiceProgressTracker services={activeServices} />

            {/* Action Items */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[17px] font-semibold text-gray-900">
                  Action Items
                </h2>
                <Link
                  href="/dashboard/tasks"
                  className="text-[13px] font-medium text-gray-500 hover:text-gray-700 transition-colors"
                >
                  View all &rarr;
                </Link>
              </div>
              <div className="rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
                {actionTasks.map((task) => {
                  const isUrgent = task.priority === "urgent";
                  const isDueSoon = task.priority === "due-soon";
                  return (
                    <div
                      key={task.id}
                      className="flex items-center justify-between gap-4 px-5 py-4 bg-white hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div
                          className={`h-2 w-2 rounded-full shrink-0 ${
                            isUrgent
                              ? "bg-red-500"
                              : isDueSoon
                                ? "bg-amber-400"
                                : "bg-gray-300"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-[14px] font-medium text-gray-900 truncate">
                            {task.title}
                          </p>
                          <p className="text-[12px] text-gray-500 truncate">
                            {task.entity}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`text-[12px] font-medium ${
                            isUrgent
                              ? "text-red-600"
                              : isDueSoon
                                ? "text-amber-600"
                                : "text-gray-400"
                          }`}
                        >
                          Due in {task.daysUntilDue}d
                        </span>
                        {(isUrgent || isDueSoon) && (
                          <SemanticBadge
                            status={isUrgent ? "urgent" : "due-soon"}
                          />
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-[12px] text-gray-500 hover:text-gray-900"
                        >
                          Review
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[17px] font-semibold text-gray-900">
                  Recent Activity
                </h2>
              </div>
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                {/* Today */}
                <div className="px-5 pt-4 pb-1.5">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    Today
                  </span>
                </div>
                {recentActivities.today.map((activity, idx) => (
                  <div
                    key={activity.id}
                    className={`px-5 py-3.5 flex items-start justify-between gap-4 ${
                      idx < recentActivities.today.length - 1
                        ? "border-b border-gray-50"
                        : ""
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] text-gray-800">
                        {activity.description}
                      </p>
                      <p className="text-[12px] text-gray-400 mt-1">
                        {activity.actor} &middot; {activity.time}
                      </p>
                    </div>
                    <SemanticBadge status={activity.badge} className="shrink-0 text-[11px]" />
                  </div>
                ))}

                {/* This Week */}
                <div className="px-5 pt-4 pb-1.5 border-t border-gray-100">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                    This Week
                  </span>
                </div>
                {recentActivities.thisWeek.map((activity, idx) => (
                  <div
                    key={activity.id}
                    className={`px-5 py-3.5 flex items-start justify-between gap-4 ${
                      idx < recentActivities.thisWeek.length - 1
                        ? "border-b border-gray-50"
                        : ""
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] text-gray-800">
                        {activity.description}
                      </p>
                      <p className="text-[12px] text-gray-400 mt-1">
                        {activity.actor} &middot; {activity.time}
                      </p>
                    </div>
                    <SemanticBadge status={activity.badge} className="shrink-0 text-[11px]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Summary */}
            <div className="rounded-xl border border-gray-200 p-5">
              <h3 className="text-[14px] font-semibold text-gray-900 mb-4">
                Overview
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[28px] font-bold text-gray-900 leading-none">
                    24
                  </p>
                  <p className="text-[12px] text-gray-500 mt-1">Companies</p>
                </div>
                <div>
                  <p className="text-[28px] font-bold text-gray-900 leading-none">
                    18
                  </p>
                  <p className="text-[12px] text-gray-500 mt-1">Action items</p>
                  <p className="text-[11px] text-red-500 font-medium mt-0.5">
                    3 require your action
                  </p>
                </div>
                <div>
                  <p className="text-[28px] font-bold text-gray-900 leading-none">
                    156
                  </p>
                  <p className="text-[12px] text-gray-500 mt-1">Documents</p>
                </div>
                <div>
                  <p className="text-[28px] font-bold text-gray-900 leading-none">
                    8
                  </p>
                  <p className="text-[12px] text-gray-500 mt-1">Active services</p>
                  <p className="text-[11px] text-amber-600 font-medium mt-0.5">
                    2 in progress
                  </p>
                </div>
              </div>
            </div>

            {/* Team Widget */}
            <EmerhubTeamWidget members={teamMembers} />

            {/* Recent Documents */}
            <div className="rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[14px] font-semibold text-gray-900">
                  Recent Documents
                </h3>
                <Link
                  href="/dashboard/documents"
                  className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Certificate of Incorporation", entity: "PT Emerhub Indonesia", status: "approved" as const },
                  { name: "Tax Registration Certificate", entity: "Tech Solutions Ltd", status: "under-review" as const },
                  { name: "Business License", entity: "Digital Corp PTE", status: "approved" as const },
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50">
                      <FileText className="h-3.5 w-3.5 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-gray-700 truncate group-hover:text-gray-900 transition-colors">
                        {doc.name}
                      </p>
                      <p className="text-[11px] text-gray-400 truncate">
                        {doc.entity}
                      </p>
                    </div>
                    <SemanticBadge status={doc.status} className="text-[10px] px-2 py-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
