"use client";

import { useState } from 'react';
import { Globe, Calendar, FileText, Edit2, Trash2, User, Briefcase, Download, Upload, Plus } from 'lucide-react';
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import UploadDialog from './upload-dialog';
import { getStatusBadgeClass, getStatusBadgeVariant } from '@/lib/utils';

interface VisaPermit {
  id: string;
  personName: string;
  type: 'Visa' | 'Work Permit';
  documentType: string;
  documentId: string;
  status: string;
  country: string;
  validFrom: string;
  validTo: string;
  entryType: string;
  notes?: string;
}

interface VisasPermitsProps {
  visasPermits: VisaPermit[];
  entityName?: string;
}

export default function VisasPermits({ visasPermits, entityName = "PT Emerhub Indonesia" }: VisasPermitsProps) {
  const [activeTab, setActiveTab] = useState('visas');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadType, setUploadType] = useState<'visa' | 'permit'>('visa');
  const [selectedItem, setSelectedItem] = useState<VisaPermit | null>(null);
  const [newValidTo, setNewValidTo] = useState("");
  const [newNotes, setNewNotes] = useState("");

  // Filter items based on selected tab
  const filteredItems = activeTab === 'all' 
    ? visasPermits 
    : visasPermits.filter(item => 
        item.type.toLowerCase() === (activeTab === 'visas' ? 'visa' : 'work permit')
      );

  // Format date as "MMM DD, YYYY"
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Invalid Date';
    }
    return date.toLocaleDateString('en-US', { 
      month: 'short',
      day: 'numeric', 
      year: 'numeric'
    });
  };

  const handleEditClick = (item: VisaPermit) => {
    setSelectedItem(item);
    setNewValidTo(item.validTo);
    setNewNotes(item.notes || "");
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    // In a real application, this would update the item
    console.log(`Updating ${selectedItem?.type} for ${selectedItem?.personName} with new expiry date: ${newValidTo}`);
    setIsDialogOpen(false);
  };

  const handleDelete = () => {
    // In a real application, this would delete the item
    console.log(`Deleting ${selectedItem?.type} for ${selectedItem?.personName}`);
    setIsDialogOpen(false);
  };

  const handleDownload = (item: VisaPermit) => {
    // In a real application, this would download the document
    console.log(`Downloading ${item.type} for ${item.personName}`);
  };

  const handleUploadSubmit = (formData: any) => {
    // In a real application, this would create a new visa/permit
    console.log("Submitting new visa/permit:", formData);
    setIsUploadDialogOpen(false);
  };

  return (
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Visas & Work Permits</CardTitle>
          <CardDescription>Manage visas and work permits for {entityName}</CardDescription>
        </div>
        <Button onClick={() => {
          setUploadType(activeTab === 'visas' ? 'visa' : 'permit');
          setIsUploadDialogOpen(true);
        }}>
          <Upload className="h-4 w-4 mr-2" />
          Upload {activeTab === 'visas' ? 'Visa' : 'Work Permit'}
        </Button>
      </CardHeader>
      <CardContent>
        {/* Tab filters */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-4">
          <TabsList className="inline-flex h-9 items-center rounded-lg bg-muted p-1 text-muted-foreground">
            <TabsTrigger value="visas">Visas</TabsTrigger>
            <TabsTrigger value="work-permits">Work Permits</TabsTrigger>
          </TabsList>
        </Tabs>
        
        {/* Visas/Permits list */}
        <div className="space-y-3">
          {filteredItems.length === 0 ? (
            <div className="p-4 bg-white rounded-lg border shadow-sm text-center">
              <p className="text-muted-foreground">No {activeTab === 'visas' ? 'visas' : 'work permits'} found</p>
            </div>
          ) : (
            <>
              {filteredItems.map((item) => (
                <Card key={item.id} className="bg-white border shadow-sm overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative">
                      <div className="absolute top-3 right-3">
                        <Badge 
                          variant={getStatusBadgeVariant(item.status)}
                          className={`${getStatusBadgeClass(item.status)}`}
                        >
                          {item.status}
                        </Badge>
                      </div>

                      <div className="px-4 py-3">
                        <div className="flex flex-col space-y-1 mb-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{item.personName}</h3>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {item.documentType} - {item.documentId}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-2">
                          <div className="flex items-center gap-1.5">
                            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="text-xs font-medium">Country</span>
                              <span className="text-xs text-muted-foreground">{item.country}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="text-xs font-medium">Validity</span>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(item.validFrom)} - {formatDate(item.validTo)}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="text-xs font-medium">Entry Type</span>
                              <span className="text-xs text-muted-foreground">{item.entryType}</span>
                            </div>
                          </div>
                        </div>
                        
                        {item.notes && (
                          <div className="mt-2">
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium">Notes: </span>
                              {item.notes}
                            </p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex justify-end gap-2 px-3 py-2 bg-[#f8fafc] w-full border-t">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-7 text-xs px-2 flex items-center gap-1"
                          onClick={() => handleDownload(item)}
                        >
                          <Download className="h-3 w-3" />
                          <span>Download</span>
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-7 text-xs px-2 flex items-center gap-1"
                          onClick={() => handleEditClick(item)}
                        >
                          <Edit2 className="h-3 w-3" />
                          <span>Edit</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </div>

        {/* Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit {selectedItem?.type}</DialogTitle>
              <DialogDescription>
                Update the validity date or delete this {selectedItem?.type.toLowerCase()}.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="person-name" className="text-sm font-medium">Person</Label>
                <Input 
                  id="person-name" 
                  value={selectedItem?.personName || ""} 
                  disabled 
                  className="bg-muted/50" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="document-id" className="text-sm font-medium">Document ID</Label>
                <Input 
                  id="document-id" 
                  value={`${selectedItem?.documentType} - ${selectedItem?.documentId}` || ""} 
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
          type={uploadType as 'visa' | 'permit'}
          isOpen={isUploadDialogOpen}
          onOpenChange={setIsUploadDialogOpen}
          onSubmit={handleUploadSubmit}
        />
      </CardContent>
    </Card>
  );
}