"use client";

import { useState } from 'react';
import { Calendar, Clock, CheckCircle2, Edit2, Trash2, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatDate, getStatusBadgeClass, getStatusBadgeVariant } from '@/lib/utils';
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

interface RecurringService {
  id: string;
  name: string;
  description: string;
  nextDueDate: string;
  frequency: 'Monthly' | 'Quarterly' | 'Bi-Annual' | 'Annual';
  status: string;
  type: string;
  assignedTo?: string;
}

interface RecurringServicesProps {
  services: RecurringService[];
  entityName?: string;
}

export default function RecurringServices({ services, entityName = "PT Emerhub Indonesia" }: RecurringServicesProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<RecurringService | null>(null);
  const [newDueDate, setNewDueDate] = useState("");
  const [newDescription, setNewDescription] = useState("");
  
  // Filter services based on the selected frequency tab
  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(service => 
        service.frequency.toLowerCase() === activeTab.toLowerCase()
      );

  const getServiceTypeTag = (type: string) => {
    switch (type.toLowerCase()) {
      case 'tax':
        return <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-none">tax</Badge>;
      case 'reporting':
        return <Badge className="bg-purple-50 text-purple-700 hover:bg-purple-50 border-none">reporting</Badge>;
      case 'compliance':
        return <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-none">compliance</Badge>;
      case 'license':
        return <Badge className="bg-amber-50 text-amber-700 hover:bg-amber-50 border-none">license</Badge>;
      default:
        return <Badge className="bg-gray-50 text-gray-700 hover:bg-gray-50 border-none">{type}</Badge>;
    }
  };

  // Format date as "MMM DD, YYYY"
  const formatDueDate = (dateString: string): string => {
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

  // Get remaining days until due date
  const getRemainingDays = (dateString: string): { days: number, label: string } => {
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { days: Math.abs(diffDays), label: 'days overdue' };
    } else if (diffDays === 0) {
      return { days: 0, label: 'due today' };
    } else if (diffDays === 1) {
      return { days: 1, label: 'day remaining' };
    } else {
      return { days: diffDays, label: 'days remaining' };
    }
  };

  const handleEditClick = (service: RecurringService) => {
    setSelectedService(service);
    setNewDueDate(service.nextDueDate);
    setNewDescription(service.description);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    // In a real application, this would update the service
    console.log(`Updating service ${selectedService?.id} with new due date: ${newDueDate}`);
    setIsDialogOpen(false);
  };

  const handleDelete = () => {
    // In a real application, this would delete the service
    console.log(`Deleting service ${selectedService?.id}`);
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Recurring Services</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage recurring compliance services for {entityName}
          </p>
        </div>
      </div>

      {/* Tab filters */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-4">
        <TabsList className="inline-flex h-10 items-center rounded-md bg-muted p-1 text-muted-foreground">
          <TabsTrigger value="all">All (10)</TabsTrigger>
          <TabsTrigger value="monthly">Monthly (5)</TabsTrigger>
          <TabsTrigger value="quarterly">Quarterly (3)</TabsTrigger>
          <TabsTrigger value="bi-annual">Bi-Annual (2)</TabsTrigger>
          <TabsTrigger value="annual">Annual (1)</TabsTrigger>
        </TabsList>
      </Tabs>
      
      {/* Services list */}
      <div className="space-y-3">
          {filteredServices.length === 0 ? (
            <div className="p-4 bg-white rounded-lg border shadow-sm text-center">
              <p className="text-muted-foreground">No recurring services found</p>
            </div>
          ) : (
            <>
              {filteredServices.map((service) => {
                const { days, label } = getRemainingDays(service.nextDueDate);
                return (
                  <Card key={service.id} className="bg-white border shadow-sm overflow-hidden hover:shadow-md transition-all duration-200 hover:scale-[1.01] cursor-pointer group">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="absolute top-3 right-3">
                          <Badge 
                            variant={getStatusBadgeVariant(service.status)}
                            className={`${getStatusBadgeClass(service.status)}`}
                          >
                            {service.status}
                          </Badge>
                        </div>

                        <div className="px-4 py-3">
                          <div className="flex flex-col space-y-1 mb-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold group-hover:text-primary transition-colors">{service.name}</h3>
                              {getServiceTypeTag(service.type)}
                            </div>
                            <p className="text-xs text-muted-foreground group-hover:text-gray-700 transition-colors">{service.description}</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium group-hover:text-gray-900 transition-colors">Next Due Date</span>
                                <span className="text-xs text-muted-foreground group-hover:text-gray-700 transition-colors">
                                  {formatDueDate(service.nextDueDate)}
                                  {service.status.toLowerCase() !== 'completed' && (
                                    <span className={`ml-1 text-xs ${service.status === 'overdue' ? 'text-red-500' : 'text-blue-500'}`}>
                                      ({days} {label})
                                    </span>
                                  )}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                              <div className="flex flex-col">
                                <span className="text-xs font-medium group-hover:text-gray-900 transition-colors">Frequency</span>
                                <span className="text-xs text-muted-foreground group-hover:text-gray-700 transition-colors">{service.frequency}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-end gap-2 px-3 py-2 bg-[#f8fafc] group-hover:bg-primary/5 transition-colors w-full border-t">
                          <Button variant="outline" size="sm" className="h-7 text-xs px-2 flex items-center gap-1 hover:bg-green-50 hover:text-green-700 hover:border-green-300 transition-colors">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Complete</span>
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-7 text-xs px-2 flex items-center gap-1 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                            onClick={() => handleEditClick(service)}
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
              <DialogTitle>Edit Service</DialogTitle>
              <DialogDescription>
                Update the next due date or delete this service.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="service-name" className="text-sm font-medium">Service Name</Label>
                <Input 
                  id="service-name" 
                  value={selectedService?.name || ""} 
                  disabled 
                  className="bg-muted/50" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="next-due-date" className="text-sm font-medium">Next Due Date</Label>
                <Input 
                  id="next-due-date" 
                  type="date" 
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                <Textarea 
                  id="description" 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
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
    </div>
  );
}