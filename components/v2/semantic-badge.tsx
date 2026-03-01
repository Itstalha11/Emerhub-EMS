import { cn } from "@/lib/utils";

type BadgeStatus =
  | "active"
  | "approved"
  | "completed"
  | "pending"
  | "under-review"
  | "due-soon"
  | "urgent"
  | "overdue"
  | "alert"
  | "new"
  | "updated"
  | "info"
  | "archived"
  | "draft";

const badgeConfig: Record<BadgeStatus, { bg: string; text: string; label: string }> = {
  active:       { bg: "bg-[#DCFCE7]", text: "text-[#16A34A]", label: "Active" },
  approved:     { bg: "bg-[#DCFCE7]", text: "text-[#16A34A]", label: "Approved" },
  completed:    { bg: "bg-[#DCFCE7]", text: "text-[#16A34A]", label: "Completed" },
  pending:      { bg: "bg-[#FEF3C7]", text: "text-[#B45309]", label: "Pending" },
  "under-review": { bg: "bg-[#FEF3C7]", text: "text-[#B45309]", label: "Under Review" },
  "due-soon":   { bg: "bg-[#FEF3C7]", text: "text-[#B45309]", label: "Due Soon" },
  urgent:       { bg: "bg-[#FEE2E2]", text: "text-[#DC2626]", label: "Urgent" },
  overdue:      { bg: "bg-[#FEE2E2]", text: "text-[#DC2626]", label: "Overdue" },
  alert:        { bg: "bg-[#FEE2E2]", text: "text-[#DC2626]", label: "Alert" },
  new:          { bg: "bg-[#2D96FF]/10", text: "text-[#2D96FF]", label: "New" },
  updated:      { bg: "bg-[#2D96FF]/10", text: "text-[#2D96FF]", label: "Updated" },
  info:         { bg: "bg-[#2D96FF]/10", text: "text-[#2D96FF]", label: "Info" },
  archived:     { bg: "bg-[#F1F5F9]", text: "text-[#64748B]", label: "Archived" },
  draft:        { bg: "bg-[#F1F5F9]", text: "text-[#64748B]", label: "Draft" },
};

interface SemanticBadgeProps {
  status: BadgeStatus;
  label?: string;
  className?: string;
}

export function SemanticBadge({ status, label, className }: SemanticBadgeProps) {
  const config = badgeConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[13px] font-medium leading-5",
        config.bg,
        config.text,
        className
      )}
    >
      {label || config.label}
    </span>
  );
}

export type { BadgeStatus };
