"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, X, ChevronRight } from "lucide-react";

interface UrgentTask {
  id: number;
  title: string;
  entity: string;
  dueDate: string;
  daysUntilDue: number;
}

interface ActionRequiredBannerProps {
  tasks: UrgentTask[];
}

function getDueLabel(days: number) {
  if (days < 0) return `Overdue by ${Math.abs(days)}d`;
  if (days === 0) return "Due today";
  return `Due in ${days}d`;
}

function getDueStyle(days: number) {
  if (days <= 0) return "bg-red-50 text-red-600";
  if (days <= 3) return "bg-amber-50 text-amber-600";
  return "bg-gray-100 text-gray-500";
}

function getDotColor(days: number) {
  if (days <= 0) return "bg-red-500";
  if (days <= 3) return "bg-amber-500";
  return "bg-gray-300";
}

export function ActionRequiredBanner({ tasks }: ActionRequiredBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || tasks.length === 0) return null;

  const mostUrgent = Math.min(...tasks.map((t) => t.daysUntilDue));
  const accentColor =
    mostUrgent <= 0
      ? "border-l-red-500"
      : mostUrgent <= 3
        ? "border-l-amber-500"
        : "border-l-gray-300";

  return (
    <div
      className={`relative rounded-lg border border-gray-200 bg-white border-l-[3px] ${accentColor} shadow-sm`}
    >
      <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-50">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
          </div>
          <h3 className="text-[13px] font-semibold text-gray-900 tracking-tight">
            {tasks.length} {tasks.length === 1 ? "item requires" : "items require"}{" "}
            your attention
          </h3>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="p-1 rounded-md text-gray-300 hover:text-gray-500 hover:bg-gray-50 transition-colors"
          aria-label="Dismiss"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="px-4 pb-2">
        <div className="divide-y divide-gray-100">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 py-2 group"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full shrink-0 ${getDotColor(task.daysUntilDue)}`}
              />
              <span className="text-[13px] font-medium text-gray-800 truncate">
                {task.title}
              </span>
              <span className="text-[12px] text-gray-400 truncate shrink-0">
                {task.entity}
              </span>
              <span
                className={`ml-auto text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 ${getDueStyle(task.daysUntilDue)}`}
              >
                {getDueLabel(task.daysUntilDue)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 pb-3">
        <Link
          href="/dashboard/tasks"
          className="inline-flex items-center gap-1 text-[12px] font-medium text-gray-400 hover:text-gray-600 transition-colors"
        >
          View all action items
          <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
