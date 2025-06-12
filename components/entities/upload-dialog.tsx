"use client";

import { useState } from 'react';
import { Upload, FileText, ShieldCheck } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const countries = [
  { code: 'ID', name: 'Indonesia' },
  { code: 'SG', name: 'Singapore' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'TH', name: 'Thailand' },
  { code: 'PH', name: 'Philippines' },
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  { code: 'CN', name: 'China' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'IN', name: 'India' },
];

// Unified form data interface
interface UploadFormData {
  // Common fields
  name: string;
  documentNumber: string;
  validFrom: string;
  validTo: string;
  notes: string;
  
  // License-specific fields
  issuingAuthority?: string;
  industry?: string;
  scope?: string;
  
  // Visa/Permit-specific fields
  personName?: string;
  documentType?: string;
  country?: string;
  entryType?: string;
}

interface UploadDialogProps {
  type: 'license' | 'visa' | 'permit' | 'document';
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (formData: UploadFormData, file?: File) => void;
  entityId?: string;
}

export default function UploadDialog({ 
  type, 
  isOpen, 
  onOpenChange, 
  onSubmit,
  entityId
}: UploadDialogProps) {
  const [formData, setFormData] = useState<UploadFormData>({
    name: "",
    documentNumber: "",
    validFrom: "",
    validTo: "",
    notes: ""
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const getDialogConfig = () => {
    switch (type) {
      case 'license':
        return {
          title: 'Add Business License',
          description: 'Upload a new business license for this entity',
          icon: ShieldCheck,
          nameLabel: 'License Name',
          numberLabel: 'License Number'
        };
      case 'visa':
        return {
          title: 'Add Visa',
          description: 'Upload a new visa document',
          icon: FileText,
          nameLabel: 'Visa Type',
          numberLabel: 'Visa Number'
        };
      case 'permit':
        return {
          title: 'Add Work Permit',
          description: 'Upload a new work permit document',
          icon: FileText,
          nameLabel: 'Permit Type',
          numberLabel: 'Permit Number'
        };
      default:
        return {
          title: 'Upload Document',
          description: 'Upload a new document',
          icon: FileText,
          nameLabel: 'Document Name',
          numberLabel: 'Document Number'
        };
    }
  };

  const config = getDialogConfig();

  const handleInputChange = (field: keyof UploadFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = async () => {
    setIsUploading(true);
    try {
      await onSubmit(formData, selectedFile || undefined);
      // Reset form
      setFormData({
        name: "",
        documentNumber: "",
        validFrom: "",
        validTo: "",
        notes: ""
      });
      setSelectedFile(null);
      onOpenChange(false);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const renderTypeSpecificFields = () => {
    switch (type) {
      case 'license':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="issuing-authority">Issuing Authority</Label>
              <Input
                id="issuing-authority"
                placeholder="e.g., Ministry of Trade"
                value={formData.issuingAuthority || ''}
                onChange={(e) => handleInputChange('issuingAuthority', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  placeholder="e.g., General Trading"
                  value={formData.industry || ''}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="scope">Scope</Label>
                <Input
                  id="scope"
                  placeholder="e.g., Import/Export"
                  value={formData.scope || ''}
                  onChange={(e) => handleInputChange('scope', e.target.value)}
                />
              </div>
            </div>
          </>
        );
      
      case 'visa':
      case 'permit':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="person-name">Person Name</Label>
              <Input
                id="person-name"
                placeholder="Full name of the person"
                value={formData.personName || ''}
                onChange={(e) => handleInputChange('personName', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="document-type">Document Type</Label>
                <Select value={formData.documentType || ''} onValueChange={(value) => handleInputChange('documentType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {type === 'visa' ? (
                      <>
                        <SelectItem value="business-visa">Business Visa</SelectItem>
                        <SelectItem value="tourist-visa">Tourist Visa</SelectItem>
                        <SelectItem value="social-cultural-visa">Social-Cultural Visa</SelectItem>
                        <SelectItem value="transit-visa">Transit Visa</SelectItem>
                      </>
                    ) : (
                      <>
                        <SelectItem value="work-permit">Work Permit</SelectItem>
                        <SelectItem value="imta">IMTA</SelectItem>
                        <SelectItem value="kitas">KITAS</SelectItem>
                        <SelectItem value="kitap">KITAP</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select value={formData.country || ''} onValueChange={(value) => handleInputChange('country', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.code} value={country.name}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {type === 'visa' && (
              <div className="space-y-2">
                <Label htmlFor="entry-type">Entry Type</Label>
                <Select value={formData.entryType || ''} onValueChange={(value) => handleInputChange('entryType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select entry type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single-entry">Single Entry</SelectItem>
                    <SelectItem value="multiple-entry">Multiple Entry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <config.icon className="h-5 w-5" />
            {config.title}
          </DialogTitle>
          <DialogDescription>{config.description}</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Basic Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{config.nameLabel}</Label>
              <Input
                id="name"
                placeholder={`Enter ${config.nameLabel.toLowerCase()}`}
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="document-number">{config.numberLabel}</Label>
              <Input
                id="document-number"
                placeholder={`Enter ${config.numberLabel.toLowerCase()}`}
                value={formData.documentNumber}
                onChange={(e) => handleInputChange('documentNumber', e.target.value)}
                required
              />
            </div>
          </div>

          {/* Type-specific fields */}
          {renderTypeSpecificFields()}

          {/* Validity Period */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="valid-from">Valid From</Label>
              <Input
                id="valid-from"
                type="date"
                value={formData.validFrom}
                onChange={(e) => handleInputChange('validFrom', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="valid-to">Valid To</Label>
              <Input
                id="valid-to"
                type="date"
                value={formData.validTo}
                onChange={(e) => handleInputChange('validTo', e.target.value)}
                required
              />
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label htmlFor="file-upload">Upload Document</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                id="file-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">
                  {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, JPG, PNG, DOC up to 10MB
                </p>
              </label>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional notes or comments..."
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isUploading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!formData.name || !formData.documentNumber || isUploading}
          >
            {isUploading ? 'Uploading...' : 'Upload'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}