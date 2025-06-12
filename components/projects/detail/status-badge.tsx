import { Badge } from "@/components/ui/badge";
import { Clock, Play, CheckCircle, AlertTriangle } from "lucide-react";

// Project status options
const PROJECT_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  DELAYED: "delayed",
};

interface StatusBadgeProps {
  status: string;
  showIcon?: boolean;
}

export function StatusBadge({ status, showIcon = false }: StatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case PROJECT_STATUS.PENDING:
        return {
          variant: "secondary" as const,
          className: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 dark:bg-primary/20 dark:text-primary dark:border-primary/30 dark:hover:bg-primary/25",
          icon: Clock,
          label: "Pending"
        };
      case PROJECT_STATUS.IN_PROGRESS:
        return {
          variant: "default" as const,
          className: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 dark:bg-primary/20 dark:text-primary dark:border-primary/30 dark:hover:bg-primary/25",
          icon: Play,
          label: "In Progress"
        };
      case PROJECT_STATUS.COMPLETED:
        return {
          variant: "outline" as const,
          className: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900",
          icon: CheckCircle,
          label: "Completed"
        };
      case PROJECT_STATUS.DELAYED:
        return {
          variant: "destructive" as const,
          className: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900",
          icon: AlertTriangle,
          label: "Delayed"
        };
      default:
        return {
          variant: "outline" as const,
          className: "",
          icon: Clock,
          label: status
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={config.className}>
      {showIcon && <Icon className="h-3 w-3 mr-1" />}
      {config.label}
    </Badge>
  );
}