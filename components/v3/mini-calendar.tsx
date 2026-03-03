"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CalendarClock, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

interface MiniCalendarProps {
  deadlineDays?: number[];
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

const teamContacts = [
  {
    name: "Sarah Johnson",
    initials: "SJ",
    role: "Account Manager",
    online: true,
  },
  {
    name: "Michael Park",
    initials: "MP",
    role: "Compliance Advisor",
    online: false,
  },
];

export function MiniCalendar({ deadlineDays = [15, 20, 22] }: MiniCalendarProps) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const isCurrentMonth =
    viewMonth === today.getMonth() && viewYear === today.getFullYear();

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  }

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="v3-card-static rounded-2xl"
    >
      <div className="p-5 pb-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-[#2D96FF]" />
            <h3 className="text-[14px] font-semibold text-[hsl(var(--v3-text-primary))]">
              Schedule
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="rounded-md p-1 text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))] hover:text-[hsl(var(--v3-text-primary))]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-[12px] font-medium text-[hsl(var(--v3-text-secondary))] min-w-[100px] text-center">
              {MONTH_NAMES[viewMonth].slice(0, 3)} {viewYear}
            </span>
            <button
              onClick={nextMonth}
              className="rounded-md p-1 text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))] hover:text-[hsl(var(--v3-text-primary))]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0.5">
          {DAY_LABELS.map((d, i) => (
            <div
              key={i}
              className="flex h-8 items-center justify-center text-[11px] font-medium text-[hsl(var(--v3-text-tertiary))]"
            >
              {d}
            </div>
          ))}

          {cells.map((day, i) => {
            if (day === null) {
              return <div key={`empty-${i}`} className="h-8" />;
            }

            const isToday = isCurrentMonth && day === today.getDate();
            const isDeadline = isCurrentMonth && deadlineDays.includes(day);

            return (
              <div
                key={day}
                className={`relative flex h-8 items-center justify-center rounded-lg text-[12px] font-medium transition-colors ${
                  isToday
                    ? "bg-[#2D96FF] text-white shadow-sm shadow-[#2D96FF]/20"
                    : isDeadline
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 dark:bg-amber-500/15"
                      : "text-[hsl(var(--v3-text-primary))] hover:bg-[hsl(var(--v3-surface))]"
                }`}
              >
                {day}
                {isDeadline && !isToday && (
                  <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-amber-500" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[hsl(var(--v3-card-border))] px-5 py-4 space-y-3">
        {teamContacts.map((contact) => (
          <div
            key={contact.name}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-[#2D96FF]/10 text-[#2D96FF] text-[11px] font-semibold">
                  {contact.initials}
                </AvatarFallback>
              </Avatar>
              {contact.online && (
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[hsl(var(--v3-card))] bg-emerald-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-[hsl(var(--v3-text-primary))] truncate">
                {contact.name}
              </p>
              <p className="text-[11px] text-[hsl(var(--v3-text-tertiary))] truncate">
                {contact.role}
              </p>
            </div>
            <button className="rounded-lg p-1.5 text-[hsl(var(--v3-text-tertiary))] transition-colors hover:bg-[hsl(var(--v3-surface))]">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {deadlineDays.length > 0 && isCurrentMonth && (
        <div className="border-t border-[hsl(var(--v3-card-border))] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10">
              <CalendarClock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="text-[13px] font-semibold text-[hsl(var(--v3-text-primary))]">
                {deadlineDays.length} upcoming deadline{deadlineDays.length !== 1 ? "s" : ""}
              </p>
              <p className="text-[11px] text-[hsl(var(--v3-text-tertiary))]">
                Next due on {MONTH_NAMES[viewMonth].slice(0, 3)} {Math.min(...deadlineDays)}
              </p>
            </div>
            <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 rounded-full px-2.5 py-1">
              {deadlineDays.length} pending
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
