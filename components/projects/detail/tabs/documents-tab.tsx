"use client";

import { DocumentSection } from "@/components/ui/document-section";

interface DocumentsTabProps {
  project: any;
}

export function DocumentsTab({ project }: DocumentsTabProps) {
  const handleUpload = () => {
    // Handle document upload for projects
    console.log('Upload document for project', project.id);
  };

  return (
    <div className="space-y-6 mt-6">
      <DocumentSection
        documents={project.documents}
        title="Project Documents"
        description="All documents related to this project"
        onUpload={handleUpload}
        entityType="project"
      />
    </div>
  );
}