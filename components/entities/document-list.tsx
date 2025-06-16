"use client";

import { DocumentSection } from '@/components/ui/document-section';

interface Document {
  id: string;
  name: string;
  uploadDate: string;
  type: string;
  size: string;
}

interface DocumentListProps {
  documents: Document[];
}

export default function DocumentList({ documents }: DocumentListProps) {
  return (
    <DocumentSection
      documents={documents}
      title="Entity Documents"
      description="All official documents related to this entity"
      entityType="entity"
    />
  );
}