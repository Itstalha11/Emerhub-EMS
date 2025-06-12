"use client";

import { useState } from 'react';
import { Globe, Calendar, FileText, Edit2, Trash2, Building2, Download, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
import UploadDialog from './upload-dialog';
import { getStatusBadgeClass, getStatusBadgeVariant, formatDate } from '@/lib/utils';

interface License {
  id: string;
  name: string;
  licenseNumber: string;
  issuingAuthority: string;
  status: string;
  industry: string;
  scope: string;
  validFrom: string;
  validTo: string;
  notes?: string;
}

interface LicensesProps {
  licenses: License[];
  entityName?: string;
}

export default function Licenses({ licenses, entityName = "PT Emerhub Indonesia" }: LicensesProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedLicense, setSelectedLicense] = useState<License | null>(null);
  const [newValidTo, setNewValidTo] = useState("");
  const [newNotes, setNewNotes] = useState("");

  // Filter licenses based on selected tab
  const filteredLicenses = activeTab === 'all' 
    ? licenses 
    : licenses.filter(license => license.status.toLowerCase() === activeTab.toLowerCase());

  // Get remaining days until expiry
  const getRemainingDays = (dateString: string): { days: number, label: string } => {
    const today = new Date();
    const expiryDate = new Date(dateString);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { days: Math.abs(diffDays), label: 'days expired' };
    } else if (diffDays === 0) {
      return { days: 0, label: 'expires today' };
    } else if (diffDays === 1) {
      return { days: 1, label: 'day remaining' };
    } else {
      return { days: diffDays, label: 'days remaining' };
    }
  };

  const handleEditClick = (license: License) => {
    setSelectedLicense(license);
    setNewValidTo(license.validTo);
    setNewNotes(license.notes || "");
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    // In a real application, this would update the license
    console.log(`Updating license ${selectedLicense?.id} with new expiry date: ${newValidTo}`);
    setIsDialogOpen(false);
  };

  const handleDelete = () => {
    // In a real application, this would delete the license
    console.log(`Deleting license ${selectedLicense?.id}`);
    setIsDialogOpen(false);
  };

  const handleDownload = (license: License) => {
    // In a real application, this would download the document
    console.log(`Downloading license ${license.id}`);
  };

  const handleUploadSubmit = (formData: any) => {
    // In a real application, this would create a new license
    console.log("Submitting new license:", formData);
    setIsUploadDialogOpen(false);
  };

  return (
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Licenses</CardTitle>
          <CardDescription>Manage business and operating licenses for {entityName}</CardDescription>
        </div>
        <Button onClick={() => setIsUploadDialogOpen(true)}>
          <Upload className="h-4 w-4 mr-2" />
          Add License
        </Button>
      </CardHeader>
      <CardContent>
        {/* Tab filters */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-4">
          <TabsList className="inline-flex h-9 items-center rounded-lg bg-muted p-1 text-muted-foreground">
            <TabsTrigger value="all">All Licenses</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>
        </Tabs>
        
        {/* Licenses list */}
        <div className="space-y-3">
          {filteredLicenses.length === 0 ? (
            <div className="p-4 bg-white rounded-lg border shadow-sm text-center">
              <p className="text-muted-foreground">No licenses found</p>
            </div>
          ) : (
            <>
              {filteredLicenses.map((license) => {
                const { days, label } = getRemainingDays(license.validTo);
                return (
                  <Card key={license.id} className="bg-white border shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="absolute top-3 right-3">
                          <Badge 
                            variant={getStatusBadgeVariant(license.status)}
                            className={`${getStatusBadgeClass(license.status)}`}
                          >
                            {license.status}
                          </Badge>
                        </div>

                        <div className="px-4 py-3">
                          <div className="flex flex-col space-y-1 mb-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{license.name}</h3>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {license.licenseNumber} • {license.issuingAuthority}
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium">Validity</span>
                                <span className="text-xs text-muted-foreground">
                                  {formatDate(license.validFrom)} - {formatDate(license.validTo)}
                                  {license.status.toLowerCase() === 'active' && (
                                    <span className="ml-1 text-xs text-blue-500">
                                      ({days} {label})
                                    </span>
                                  )}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium">Industry</span>
                                <span className="text-xs text-muted-foreground">{license.industry}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium">Scope</span>
                                <span className="text-xs text-muted-foreground">{license.scope}</span>
                              </div>
                            </div>
                          </div>
                          
                          {license.notes && (
                            <div className="mt-2">
                              <p className="text-xs text-muted-foreground">
                                <span className="font-medium">Notes: </span>
                                {license.notes}
                              </p>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex justify-end gap-2 px-3 py-2 bg-[#f8fafc] w-full border-t">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs px-2 flex items-center gap-1"
                            onClick={() => handleDownload(license)}
                          >
                            <Download className="h-3 w-3" />
                            <span>Download</span>
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs px-2 flex items-center gap-1"
                            onClick={() => handleEditClick(license)}
                          >
                            <Edit2 className="h-3 w-3" />
                            <span>Edit</span>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </>
          )}
        </div>

        {/* Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit License</DialogTitle>
              <DialogDescription>
                Update the validity date or delete this license.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="license-name" className="text-sm font-medium">License Name</Label>
                <Input 
                  id="license-name" 
                  value={selectedLicense?.name || ""} 
                  disabled 
                  className="bg-muted/50" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="license-number" className="text-sm font-medium">License Number</Label>
                <Input 
                  id="license-number" 
                  value={selectedLicense?.licenseNumber || ""} 
                  disabled 
                  className="bg-muted/50" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="valid-to" className="text-sm font-medium">Valid Until</Label>
                <Input 
                  id="valid-to" 
                  type="date" 
                  value={newValidTo}
                  onChange={(e) => setNewValidTo(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes" className="text-sm font-medium">Notes</Label>
                <Textarea 
                  id="notes" 
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Add any special notes or requirements..."
                />
              </div>
            </div>
            
            <DialogFooter className="flex justify-between items-center sm:justify-between">
              <Button 
                variant="destructive" 
                onClick={handleDelete}
                size="sm"
                className="flex items-center gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave}>Save Changes</Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Upload Dialog Component */}
        <UploadDialog
          type="license"
          isOpen={isUploadDialogOpen}
          onOpenChange={setIsUploadDialogOpen}
          onSubmit={handleUploadSubmit}
        />
      </CardContent>
    </Card>
  );
}