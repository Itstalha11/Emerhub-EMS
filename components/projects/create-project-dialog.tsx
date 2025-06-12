"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Check, ChevronsUpDown, Plus, Search, X } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// Type definitions
interface FormData {
  country: string;
  office: string;
  service: string;
  hubspotDealId: string;
  companyName: string;
  dealValue: string;
  googleDriveLink: string;
  projectName: string;
  agreementLink: string;
  agreementSigned: boolean;
  deadline: Date | undefined;
}

interface FormErrors {
  country?: string;
  office?: string;
  service?: string;
  companyName?: string;
  dealValue?: string;
  agreementLink?: string;
  clients?: string;
}

interface Client {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

const countries = [
  { value: "vietnam", label: "Vietnam" },
  { value: "indonesia", label: "Indonesia" },
  { value: "philippines", label: "Philippines" },
  { value: "singapore", label: "Singapore" },
  { value: "malaysia", label: "Malaysia" },
];

const offices = [
  { value: "ho-chi-minh", label: "Ho Chi Minh" },
  { value: "jakarta", label: "Jakarta" },
  { value: "manila", label: "Manila" },
  { value: "singapore", label: "Singapore" },
  { value: "kuala-lumpur", label: "Kuala Lumpur" },
];

const services = [
  { value: "company-incorporation", label: "Company Incorporation" },
  { value: "tax-compliance", label: "Tax Compliance" },
  { value: "business-licensing", label: "Business Licensing" },
  { value: "work-permits", label: "Work Permits & Visas" },
  { value: "payroll-processing", label: "Payroll Processing" },
];

const mockClients: Client[] = [
  { id: "client1", name: "John Smith", email: "john.smith@example.com", avatar: "JS" },
  { id: "client2", name: "Emily Wong", email: "emily.wong@techcompany.com", avatar: "EW" },
  { id: "client3", name: "Michael Chen", email: "michael.chen@globalinc.com", avatar: "MC" },
  { id: "client4", name: "Sarah Johnson", email: "sarah.johnson@innovate.org", avatar: "SJ" },
  { id: "client5", name: "Robert Kim", email: "robert.kim@enterprise.net", avatar: "RK" },
];

export function CreateProjectDialog() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    country: "",
    office: "",
    service: "",
    hubspotDealId: "",
    companyName: "",
    dealValue: "",
    googleDriveLink: "",
    projectName: "",
    agreementLink: "",
    agreementSigned: false,
    deadline: undefined,
  });
  
  const [selectedClients, setSelectedClients] = useState<Client[]>([]);
  const [clientSearchOpen, setClientSearchOpen] = useState(false);
  const [clientSearchQuery, setClientSearchQuery] = useState("");
  
  // Validation states
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear error for this field
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleClientSelect = (client: Client) => {
    if (!selectedClients.some(c => c.id === client.id)) {
      setSelectedClients([...selectedClients, client]);
    }
    setClientSearchOpen(false);
    setClientSearchQuery("");
  };

  const removeClient = (clientId: string) => {
    setSelectedClients(selectedClients.filter(client => client.id !== clientId));
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    // Required fields validation
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.office) newErrors.office = "Office is required";
    if (!formData.service) newErrors.service = "Service is required";
    if (!formData.companyName) newErrors.companyName = "Company name is required";
    if (!formData.dealValue) newErrors.dealValue = "Deal value is required";
    if (!formData.agreementLink) newErrors.agreementLink = "Agreement link is required";
    if (selectedClients.length === 0) newErrors.clients = "At least one client is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    if (validateForm()) {
      // Generate project name if not provided
      if (!formData.projectName) {
        const projectName = `${formData.service.split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ')} - ${formData.companyName}`;
        
        setFormData(prev => ({
          ...prev,
          projectName,
        }));
      }
      
      // TODO: Handle project creation
      console.log("Creating project:", {
        ...formData,
        clients: selectedClients,
      });
      
      // Reset form and close dialog
      setFormData({
        country: "",
        office: "",
        service: "",
        hubspotDealId: "",
        companyName: "",
        dealValue: "",
        googleDriveLink: "",
        projectName: "",
        agreementLink: "",
        agreementSigned: false,
        deadline: undefined,
      });
      setSelectedClients([]);
      setSubmitted(false);
      setOpen(false);
    }
  };

  // Filter clients based on search query
  const filteredClients = mockClients.filter(client => 
    client.name.toLowerCase().includes(clientSearchQuery.toLowerCase()) || 
    client.email.toLowerCase().includes(clientSearchQuery.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-1" />
          Create Project
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Add New Project</DialogTitle>
          <DialogDescription className="mt-2">
            Let's get started by filling in the information below to create your new project.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Country */}
            <div className="space-y-2">
              <Label htmlFor="country" className="flex items-center gap-1">
                Country
                <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.country}
                onValueChange={(value) => handleInputChange("country", value)}
              >
                <SelectTrigger 
                  id="country"
                  className={cn(
                    submitted && errors.country ? "border-red-500 ring-red-500/20" : ""
                  )}
                >
                  <SelectValue placeholder="Choose an option..." />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.value} value={country.value}>
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {submitted && errors.country && (
                <p className="text-red-500 text-xs mt-1">{errors.country}</p>
              )}
            </div>
            
            {/* Office */}
            <div className="space-y-2">
              <Label htmlFor="office" className="flex items-center gap-1">
                Office
                <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.office}
                onValueChange={(value) => handleInputChange("office", value)}
              >
                <SelectTrigger 
                  id="office"
                  className={cn(
                    submitted && errors.office ? "border-red-500 ring-red-500/20" : ""
                  )}
                >
                  <SelectValue placeholder="Choose an option..." />
                </SelectTrigger>
                <SelectContent>
                  {offices.map((office) => (
                    <SelectItem key={office.value} value={office.value}>
                      {office.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {submitted && errors.office && (
                <p className="text-red-500 text-xs mt-1">{errors.office}</p>
              )}
            </div>
            
            {/* Service */}
            <div className="space-y-2">
              <Label htmlFor="service" className="flex items-center gap-1">
                Service
                <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.service}
                onValueChange={(value) => handleInputChange("service", value)}
              >
                <SelectTrigger 
                  id="service"
                  className={cn(
                    submitted && errors.service ? "border-red-500 ring-red-500/20" : ""
                  )}
                >
                  <SelectValue placeholder="Choose an option..." />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.value} value={service.value}>
                      {service.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {submitted && errors.service && (
                <p className="text-red-500 text-xs mt-1">{errors.service}</p>
              )}
            </div>
            
            {/* Hubspot Deal ID */}
            <div className="space-y-2">
              <Label htmlFor="hubspotDealId">Hubspot Deal ID</Label>
              <Input
                id="hubspotDealId"
                value={formData.hubspotDealId}
                onChange={(e) => handleInputChange("hubspotDealId", e.target.value)}
                placeholder="Enter Hubspot Deal ID"
              />
            </div>
            
            {/* Company Name */}
            <div className="space-y-2">
              <Label htmlFor="companyName" className="flex items-center gap-1">
                Company Name
                <span className="text-red-500">*</span>
              </Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                placeholder="Enter company name"
                className={cn(
                  submitted && errors.companyName ? "border-red-500 ring-red-500/20" : ""
                )}
              />
              {submitted && errors.companyName && (
                <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>
              )}
            </div>
            
            {/* Deal Value */}
            <div className="space-y-2">
              <Label htmlFor="dealValue" className="flex items-center gap-1">
                Deal Value
                <span className="text-red-500">*</span>
              </Label>
              <Input
                id="dealValue"
                value={formData.dealValue}
                onChange={(e) => handleInputChange("dealValue", e.target.value)}
                placeholder="Enter deal value"
                className={cn(
                  submitted && errors.dealValue ? "border-red-500 ring-red-500/20" : ""
                )}
              />
              {submitted && errors.dealValue && (
                <p className="text-red-500 text-xs mt-1">{errors.dealValue}</p>
              )}
            </div>
            
            {/* Google Drive Link */}
            <div className="space-y-2">
              <Label htmlFor="googleDriveLink">Google Drive Link</Label>
              <Input
                id="googleDriveLink"
                value={formData.googleDriveLink}
                onChange={(e) => handleInputChange("googleDriveLink", e.target.value)}
                placeholder="Enter Google Drive link"
              />
            </div>
          </div>
          
          {/* Add Clients */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Add Clients
              <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <div className="mb-2">
                {selectedClients.map(client => (
                  <div key={client.id} className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 px-2 py-1 rounded-full text-sm mr-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src="" alt={client.name} />
                        <AvatarFallback className="text-xs bg-blue-500 text-white">{client.avatar}</AvatarFallback>
                      </Avatar>
                      <span>{client.name}</span>
                    </div>
                    <Button 
                      type="button"
                      variant="ghost" 
                      size="sm" 
                      className="h-5 w-5 p-0 rounded-full hover:bg-blue-100" 
                      onClick={() => removeClient(client.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
              
              <Popover open={clientSearchOpen} onOpenChange={setClientSearchOpen}>
                <PopoverTrigger asChild>
                  <Button 
                    variant="outline" 
                    role="combobox"
                    type="button"
                    className={cn(
                      "w-full justify-between", 
                      submitted && errors.clients ? "border-red-500 ring-red-500/20" : ""
                    )}
                  >
                    <div className="flex items-center gap-1 text-gray-500">
                      <Search className="h-4 w-4" />
                      Search by Name or Email
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                  <Command>
                    <CommandInput 
                      placeholder="Search clients..." 
                      value={clientSearchQuery}
                      onValueChange={setClientSearchQuery}
                    />
                    <CommandList>
                      <CommandEmpty>No clients found.</CommandEmpty>
                      <CommandGroup heading="Clients">
                        {filteredClients.map((client) => (
                          <CommandItem
                            key={client.id}
                            value={client.id}
                            onSelect={() => handleClientSelect(client)}
                          >
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src="" alt={client.name} />
                                <AvatarFallback className="text-xs">{client.avatar}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-medium">{client.name}</p>
                                <p className="text-xs text-gray-500">{client.email}</p>
                              </div>
                            </div>
                            <Check
                              className={cn(
                                "ml-auto h-4 w-4",
                                selectedClients.some(c => c.id === client.id) ? "opacity-100" : "opacity-0"
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                    <CommandSeparator />
                    <CommandList>
                      <CommandGroup>
                        <CommandItem onSelect={() => console.log("Add new client")} className="py-2">
                          <Plus className="mr-2 h-4 w-4" />
                          <span>Add New</span>
                        </CommandItem>
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              
              {submitted && errors.clients && (
                <p className="text-red-500 text-xs mt-1">{errors.clients}</p>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Project Name */}
            <div className="space-y-2">
              <Label htmlFor="projectName">
                Project Name
                <span className="text-xs text-gray-500 ml-1">(Auto-generated if left blank)</span>
              </Label>
              <Input
                id="projectName"
                value={formData.projectName}
                onChange={(e) => handleInputChange("projectName", e.target.value)}
                placeholder="Generated automatically from service and company"
              />
            </div>
            
            {/* Agreement Link */}
            <div className="space-y-2">
              <Label htmlFor="agreementLink" className="flex items-center gap-1">
                Agreement Link
                <span className="text-red-500">*</span>
              </Label>
              <Input
                id="agreementLink"
                value={formData.agreementLink}
                onChange={(e) => handleInputChange("agreementLink", e.target.value)}
                placeholder="Enter agreement link"
                className={cn(
                  submitted && errors.agreementLink ? "border-red-500 ring-red-500/20" : ""
                )}
              />
              {submitted && errors.agreementLink && (
                <p className="text-red-500 text-xs mt-1">{errors.agreementLink}</p>
              )}
            </div>
            
            {/* Agreement Signed */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="agreementSigned"
                checked={formData.agreementSigned}
                onChange={(e) => handleInputChange("agreementSigned", e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="agreementSigned" className="cursor-pointer">
                Agreement Signed
              </Label>
            </div>
            
            {/* Deadline */}
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal border-gray-200",
                      !formData.deadline && "text-gray-500"
                    )}
                    type="button"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.deadline ? (
                      format(formData.deadline, "PPP")
                    ) : (
                      <span>Select deadline</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.deadline}
                    onSelect={(date) => handleInputChange("deadline", date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Project</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}