"use client";

import { RefreshCw, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import { format } from "date-fns";

interface ServiceDetailHeaderProps {
  service: any;
}

export function ServiceDetailHeader({ service }: ServiceDetailHeaderProps) {

  return (
    <div className="space-y-6">
      {/* Service Title and Status */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold tracking-tight">{service.name}</h1>
              {service.isRecurring ? (
                <>
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Recurring
                  </Badge>
                  <Badge variant="outline">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    {service.recurringFrequency}
                  </Badge>
                </>
              ) : (
                <Badge variant="secondary" className="bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700">
                  <Clock className="h-3 w-3 mr-1" />
                  One-time
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground">{service.description}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Status Badge - Read Only */}
            <StatusBadge status={service.status} showIcon />
          </div>
        </div>
      </div>

    </div>
  );
}