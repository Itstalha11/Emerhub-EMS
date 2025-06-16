"use client";

import { DocumentSection } from "@/components/ui/document-section";

interface ServiceFilesProps {
  service: any;
}

export function ServiceFiles({ service }: ServiceFilesProps) {
  return (
    <DocumentSection
      documents={service.documents || []}
      title="Service Files"
      description={`${(service.documents || []).length} file${(service.documents || []).length !== 1 ? 's' : ''} uploaded`}
      entityType="service"
    />
  );
}