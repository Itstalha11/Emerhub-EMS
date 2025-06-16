"use client";

import { DocumentSection } from "@/components/ui/document-section";

interface DocumentsTabProps {
  project: any;
}

export function DocumentsTab({ project }: DocumentsTabProps) {
  return (
    <div className="space-y-6 mt-6">
      <DocumentSection
        documents={project.documents}
        title="Service Documents"
        description="All documents related to this service"
        entityType="service"
      />
    </div>
  );
}