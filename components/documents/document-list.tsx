"use client";

import { FileText, Download, Eye, File, Calendar, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

interface Document {
  id: string;
  name: string;
  uploadDate: string;
  type: string;
  category: string;
  size: string;
  entityName: string;
  entityId: string;
  expiryDate?: string;
  status?: string;
}

interface DocumentListProps {
  documents: Document[];
  totalDocuments: number;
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
  if (lowerType.includes('financial')) return 'bg-amber-50 text-amber-700 border-amber-200';
  if (lowerType.includes('contract')) return 'bg-indigo-50 text-indigo-700 border-indigo-200';
  if (lowerType.includes('policy')) return 'bg-pink-50 text-pink-700 border-pink-200';
  if (lowerType.includes('audit')) return 'bg-cyan-50 text-cyan-700 border-cyan-200';
  return 'bg-gray-50 text-gray-700 border-gray-200';
};

// Get status badge styling
const getStatusBadge = (status?: string, expiryDate?: string) => {
  if (!status && !expiryDate) return null;
  
  let badgeText = 'Valid';
  let badgeClass = 'bg-green-50 text-green-700 border-green-200';
  
  if (status === 'expiring-soon') {
    badgeText = 'Expiring Soon';
    badgeClass = 'bg-yellow-50 text-yellow-700 border-yellow-200';
  } else if (status === 'expired') {
    badgeText = 'Expired';
    badgeClass = 'bg-red-50 text-red-700 border-red-200';
  }
  
  return (
    <Badge variant="outline" className={badgeClass}>
      {badgeText}
    </Badge>
  );
};

export function DocumentList({ documents, totalDocuments }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <div className="p-4 bg-muted/50 rounded-full w-fit mx-auto mb-4">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No documents found</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">
            Try adjusting your search or filters to find what you're looking for.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          Showing {documents.length} of {totalDocuments} documents
        </p>
      </div>

      <div className="grid gap-4">
        {documents.map((doc) => {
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
                      {doc.expiryDate && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Expires {formatDate(doc.expiryDate)}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Building2 className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{doc.entityName}</span>
                      {getStatusBadge(doc.status, doc.expiryDate)}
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
    </div>
  );
}

export default DocumentList;