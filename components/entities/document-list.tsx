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
  const handleUpload = () => {
    // Handle document upload for entities
    console.log('Upload document for entity');
  };

  return (
    <DocumentSection
      documents={documents}
      title="Entity Documents"
      description="All official documents related to this entity"
      onUpload={handleUpload}
      entityType="entity"
    />
  );
}