"use client";

import { ActivityLog } from "@/components/ui/activity-log";

interface ActivityTabProps {
  project: any;
}

export function ActivityTab({ project }: ActivityTabProps) {
  return (
    <div className="space-y-6 mt-6">
      <ActivityLog
        activities={project.activities || []}
        title="Activity Timeline"
        description="Latest changes and updates to this project"
        contextType="project"
        showFilters={false}
      />
    </div>
  );
}