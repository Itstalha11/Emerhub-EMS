"use client";

import { useState } from 'react';
import { FileText, Upload, Download, Eye, File, Shield, Briefcase, Folder, X, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatDate, getStatusBadgeClass, getStatusBadgeVariant } from '@/lib/utils';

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
  onUpload?: () => void;
  entityType?: 'project' | 'entity'; // For context-specific styling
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
  onUpload,
  entityType = 'entity'
}: DocumentSectionProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    category: '',
    documentType: '',
    name: '',
    description: '',
    expiryDate: '',
    file: null as File | null
  });

  const govtDocumentTypes = [
    'Certificate of Incorporation',
    'Business License',
    'Tax Registration Certificate',
    'Trade License',
    'Commercial License',
    'Investment Certificate',
    'VAT Registration',
    'Work Permit',
    'Other Government Document'
  ];

  const handleUploadClick = () => {
    setShowUploadDialog(true);
  };

  const handleCloseDialog = () => {
    setShowUploadDialog(false);
    setUploadForm({
      category: '',
      documentType: '',
      name: '',
      description: '',
      expiryDate: '',
      file: null
    });
  };

  const handleFormChange = (field: string, value: string) => {
    setUploadForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setUploadForm(prev => ({
      ...prev,
      file
    }));
  };

  const handleSubmit = () => {
    console.log('Uploading document:', uploadForm);
    // In a real application, this would upload the file and create the document
    if (onUpload) {
      onUpload();
    }
    handleCloseDialog();
  };

  const isFormValid = () => {
    if (!uploadForm.category || !uploadForm.file) return false;
    
    if (uploadForm.category === 'Govt issued Documents') {
      return uploadForm.documentType && uploadForm.expiryDate;
    } else {
      return uploadForm.name && uploadForm.description && uploadForm.expiryDate;
    }
  };
  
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
            <p className="text-muted-foreground max-w-sm mx-auto mb-6">
              Upload documents to keep everything organized in one place.
            </p>
            <Button onClick={handleUploadClick}>
              <Upload className="mr-2 h-4 w-4" />
              Upload Document
            </Button>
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
        <Button onClick={handleUploadClick}>
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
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

      {/* Upload Document Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
            <DialogDescription>
              Add a new document to your entity records.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Document Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Document Category *</Label>
              <Select
                value={uploadForm.category}
                onValueChange={(value) => handleFormChange('category', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Govt issued Documents">Govt issued Documents</SelectItem>
                  <SelectItem value="Internal Documents">Internal Documents</SelectItem>
                  <SelectItem value="Extra Documents">Extra Documents</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Government Document Type */}
            {uploadForm.category === 'Govt issued Documents' && (
              <div className="space-y-2">
                <Label htmlFor="documentType">Document Type *</Label>
                <Select
                  value={uploadForm.documentType}
                  onValueChange={(value) => handleFormChange('documentType', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    {govtDocumentTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Name for Internal/Extra Documents */}
            {(uploadForm.category === 'Internal Documents' || uploadForm.category === 'Extra Documents') && (
              <div className="space-y-2">
                <Label htmlFor="name">Document Name *</Label>
                <Input
                  id="name"
                  value={uploadForm.name}
                  onChange={(e) => handleFormChange('name', e.target.value)}
                  placeholder="Enter document name"
                />
              </div>
            )}

            {/* Description for Internal/Extra Documents */}
            {(uploadForm.category === 'Internal Documents' || uploadForm.category === 'Extra Documents') && (
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={uploadForm.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  placeholder="Enter document description"
                  rows={3}
                />
              </div>
            )}

            {/* Expiry Date */}
            {uploadForm.category && (
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date *</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={uploadForm.expiryDate}
                  onChange={(e) => handleFormChange('expiryDate', e.target.value)}
                />
              </div>
            )}

            {/* File Upload */}
            <div className="space-y-2">
              <Label htmlFor="file-upload">Select File *</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  id="file-upload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    {uploadForm.file ? uploadForm.file.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PDF, JPG, PNG, DOC up to 10MB
                  </p>
                </label>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button 
              type="button" 
              onClick={handleSubmit}
              disabled={!isFormValid()}
            >
              Upload Document
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}