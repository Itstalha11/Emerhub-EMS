"use client";

import { DocumentSection } from "@/components/ui/document-section";

interface ProjectFilesProps {
  project: any;
}

export function ProjectFiles({ project }: ProjectFilesProps) {
  const handleUpload = () => {
    // Handle file upload for projects
    console.log('Upload file for project', project.id);
  };

  return (
    <DocumentSection
      documents={project.documents}
      title="Project Files"
      description={`${project.documents.length} file${project.documents.length !== 1 ? 's' : ''} uploaded`}
      onUpload={handleUpload}
      entityType="project"
    />
  );
}