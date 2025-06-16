"use client";

import { useState } from 'react';
import { FileText, Download, Eye, File } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

interface Document {
  id: string;
  name: string;
  uploadDate: string;
  type: string;
  category?: string; // Document category for filtering
  status?: string; // Optional status field
  size: string; // File size is now required
}

interface DocumentSectionProps {
  documents: Document[];
  title?: string;
  description?: string;
  entityType?: 'project' | 'entity' | 'service'; // For context-specific styling
}

// Get the appropriate file icon based on document type
const getFileIcon = (type: string) => {
  const lowerType = type.toLowerCase();
  if (lowerType.includes('license')) return FileText;
  if (lowerType.includes('legal')) return FileText;
  if (lowerType.includes('tax')) return FileText;
  if (lowerType.includes('pdf')) return FileText;
  if (lowerType.includes('doc')) return FileText;
  return File;
};

// Get file type color styling
const getFileTypeColor = (type: string) => {
  const lowerType = type.toLowerCase();
  if (lowerType.includes('legal')) return 'bg-blue-50 text-blue-700 border-blue-200';
  if (lowerType.includes('license')) return 'bg-green-50 text-green-700 border-green-200';
  if (lowerType.includes('tax')) return 'bg-purple-50 text-purple-700 border-purple-200';
  if (lowerType.includes('pdf')) return 'bg-red-50 text-red-700 border-red-200';
  if (lowerType.includes('doc')) return 'bg-blue-50 text-blue-700 border-blue-200';
  if (lowerType.includes('xls')) return 'bg-green-50 text-green-700 border-green-200';
  return 'bg-gray-50 text-gray-700 border-gray-200';
};

export function DocumentSection({ 
  documents, 
  title = "Documents", 
  description,
  entityType = 'entity'
}: DocumentSectionProps) {
  const [activeTab, setActiveTab] = useState('all');


  
  // Filter documents by category
  const govtDocs = documents.filter(doc => doc.category === 'Govt issued Documents');
  const internalDocs = documents.filter(doc => doc.category === 'Internal Documents');
  const extraDocs = documents.filter(doc => doc.category === 'Extra Documents');
  
  const getFilteredDocuments = (filter: string) => {
    switch (filter) {
      case 'govt': return govtDocs;
      case 'internal': return internalDocs;
      case 'extra': return extraDocs;
      default: return documents;
    }
  };

  const renderDocumentGrid = (docs: Document[]) => {
    if (docs.length === 0) {
      return (
        <Card>
          <CardContent className="text-center py-12">
            <div className="p-4 bg-muted/50 rounded-full w-fit mx-auto mb-4">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">No documents in this category</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              No documents available in this category.
            </p>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="grid gap-4">
        {docs.map((doc) => {
          const FileIcon = getFileIcon(doc.type);
          return (
            <Card key={doc.id} className="hover:shadow-md transition-all duration-200 hover:scale-[1.02] cursor-pointer group">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                    <FileIcon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate group-hover:text-primary transition-colors">{doc.name}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <Badge variant="outline" className={getFileTypeColor(doc.type)}>
                        {doc.type}
                      </Badge>
                      <span>{doc.size}</span>
                      <span>•</span>
                      <span>{formatDate(doc.uploadDate)}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">Preview</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Download</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  const defaultDescription = description || `${documents.length} document${documents.length !== 1 ? 's' : ''} uploaded`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {defaultDescription}
          </p>
        </div>
      </div>
      
      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("all")}
        >
          All ({documents.length})
        </Button>
        <Button
          variant={activeTab === "govt" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("govt")}
        >
          Govt issued ({govtDocs.length})
        </Button>
        <Button
          variant={activeTab === "internal" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("internal")}
        >
          Internal ({internalDocs.length})
        </Button>
        <Button
          variant={activeTab === "extra" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("extra")}
        >
          Extra ({extraDocs.length})
        </Button>
      </div>

      {/* Document Grid */}
      <div className="mt-6">
        {renderDocumentGrid(getFilteredDocuments(activeTab))}
      </div>

    </div>
  );
}