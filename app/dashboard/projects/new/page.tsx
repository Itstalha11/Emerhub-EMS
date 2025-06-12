"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Command,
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
import { 
  CalendarIcon, 
  Check, 
  ChevronsUpDown, 
  Plus, 
  Search, 
  X, 
  ArrowLeft, 
  HelpCircle, 
  Globe,
  Building2,
  Briefcase,
  Users,
  FileText,
  DollarSign,
  LinkIcon,
  ClipboardCheck,
  Calendar as CalendarIcon2,
  Info,
  CheckCircle2,
  Crown
} from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Type definitions
interface Contact {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPrimary: boolean;
}

interface Account {
  id: string;
  name: string;
  email: string;
  avatar: string;
  contacts: Contact[];
}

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
  account?: string;
  contacts?: string;
  agreementLink?: string;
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

// Mock data for accounts and their contacts
const mockAccounts: Account[] = [
  { 
    id: "acc1", 
    name: "Tech Global Ventures", 
    email: "info@techglobalventures.com", 
    avatar: "TGV",
    contacts: [
      { id: "client1", name: "John Smith", email: "john.smith@techglobalventures.com", avatar: "JS", isPrimary: true },
      { id: "client2", name: "Emily Wong", email: "emily.wong@techglobalventures.com", avatar: "EW", isPrimary: false }
    ]
  },
  { 
    id: "acc2", 
    name: "Innovation Partners Ltd", 
    email: "contact@innovationpartners.com", 
    avatar: "IPL",
    contacts: [
      { id: "client3", name: "Michael Chen", email: "michael.chen@innovationpartners.com", avatar: "MC", isPrimary: true },
      { id: "client4", name: "Sarah Johnson", email: "sarah.johnson@innovationpartners.com", avatar: "SJ", isPrimary: false }
    ]
  },
  { 
    id: "acc3", 
    name: "Global Enterprise Solutions", 
    email: "info@globalenterprise.com", 
    avatar: "GES",
    contacts: [
      { id: "client5", name: "Robert Kim", email: "robert.kim@globalenterprise.com", avatar: "RK", isPrimary: true },
      { id: "client6", name: "Jessica Lee", email: "jessica.lee@globalenterprise.com", avatar: "JL", isPrimary: false },
      { id: "client7", name: "David Park", email: "david.park@globalenterprise.com", avatar: "DP", isPrimary: false }
    ]
  },
];

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { MOCK_PROJECTS } from "@/components/projects/mock-data";

export default function NewProjectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editProjectId = searchParams.get('edit');
  const isEditMode = !!editProjectId;
  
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
  
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([]);
  const [accountSearchOpen, setAccountSearchOpen] = useState(false);
  const [contactSearchOpen, setContactSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Validation states
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Load project data if in edit mode
  useEffect(() => {
    if (isEditMode && editProjectId) {
      const project = MOCK_PROJECTS.find(p => p.id === editProjectId);
      if (project) {
        // Map project data to form data
        setFormData({
          country: project.market?.toLowerCase() || "",
          office: "", // This would need to be derived from project data
          service: project.serviceTemplate?.toLowerCase().replace(/ /g, '-') || "",
          hubspotDealId: "", // Not in mock data
          companyName: project.entity || "",
          dealValue: "", // Not in mock data
          googleDriveLink: "", // Not in mock data
          projectName: project.name || "",
          agreementLink: "", // Not in mock data
          agreementSigned: false,
          deadline: project.endDate || undefined,
        });

        // Set the selected account (mock for now)
        const account = mockAccounts.find(acc => acc.contacts.some(c => c.name === project.assignedTo));
        if (account) {
          setSelectedAccount(account);
          const primaryContact = account.contacts.find(c => c.isPrimary) || account.contacts[0];
          if (primaryContact) {
            setSelectedContacts([primaryContact]);
          }
        }
      }
    }
  }, [isEditMode, editProjectId]);

  const handleInputChange = (field: keyof FormData, value: string | boolean | Date | undefined) => {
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

  const handleAccountSelect = (account: Account) => {
    setSelectedAccount(account);
    
    // Add primary contact automatically
    const primaryContact: Contact = account.contacts.find((contact: Contact) => contact.isPrimary) || account.contacts[0];
    if (primaryContact) {
      setSelectedContacts([primaryContact]);
    } else if (account.contacts.length > 0) {
      setSelectedContacts([account.contacts[0]]);
    }
    
    setAccountSearchOpen(false);
    setSearchQuery("");
    
    // Clear account error
    if (errors.account) {
      setErrors((prev) => ({ ...prev, account: undefined }));
    }
  };

  const handleContactSelect = (contact: Contact) => {
    if (!selectedContacts.some(c => c.id === contact.id)) {
      setSelectedContacts([...selectedContacts, contact]);
    }
    setContactSearchOpen(false);
  };

  const removeContact = (contactId: string) => {
    setSelectedContacts(selectedContacts.filter(contact => contact.id !== contactId));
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
    if (!selectedAccount) newErrors.account = "Account is required";
    if (selectedContacts.length === 0) newErrors.contacts = "At least one contact is required";
    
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
        account: selectedAccount,
        contacts: selectedContacts,
      });
      
      // Redirect back to projects page
      router.push('/dashboard/projects');
    }
  };

  // Filter accounts based on search query
  const filteredAccounts = mockAccounts.filter(account => 
    account.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    account.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    account.contacts.some(contact => 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  // Get available contacts for the selected account
  const availableContacts = selectedAccount?.contacts.filter(
    contact => !selectedContacts.some(c => c.id === contact.id)
  ) || [];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      <div>
        <Link 
          href="/dashboard/projects" 
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to projects
        </Link>
        
        <h2 className="text-3xl font-bold tracking-tight">{isEditMode ? 'Edit Project' : 'Create New Project'}</h2>
        <p className="text-muted-foreground max-w-3xl">
          {isEditMode 
            ? 'Update the project information below. All required fields are marked with an asterisk (*).'
            : 'Complete the form below to create a new project in the Emerhub Entity Management System. All required fields are marked with an asterisk (*).'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        {/* Main form section */}
        <div className="lg:col-span-2 w-full min-w-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            {isEditMode && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <Info className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-amber-900">Edit Mode</p>
                    <p className="text-amber-700 mt-1">
                      Country, Service Type, and Account cannot be changed after project creation. 
                      You can update contacts and other project details.
                    </p>
                  </div>
                </div>
              </div>
            )}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Location Information</CardTitle>
                    <CardDescription>
                      Specify the market and office location for this project
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-w-0">
                  {/* Country */}
                  <div className="space-y-2">
                    <Label htmlFor="country" className="flex items-center gap-1">
                      Country
                      <span className="text-destructive">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Select the country where this project will be executed</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>
                    <Select
                      value={formData.country}
                      onValueChange={(value) => handleInputChange("country", value)}
                      disabled={isEditMode}
                    >
                      <SelectTrigger 
                        id="country"
                        className={cn(
                          submitted && errors.country && "border-destructive",
                          isEditMode && "opacity-60 cursor-not-allowed"
                        )}
                      >
                        <SelectValue placeholder="Select country..." />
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
                      <p className="text-destructive text-sm">{errors.country}</p>
                    )}
                  </div>
                  
                  {/* Office */}
                  <div className="space-y-2">
                    <Label htmlFor="office" className="flex items-center gap-1">
                      Office
                      <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.office}
                      onValueChange={(value) => handleInputChange("office", value)}
                    >
                      <SelectTrigger 
                        id="office"
                        className={cn(
                          submitted && errors.office && "border-destructive"
                        )}
                      >
                        <SelectValue placeholder="Select office..." />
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
                      <p className="text-destructive text-sm">{errors.office}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Project Details</CardTitle>
                    <CardDescription>
                      Enter the main information about this project
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 gap-6 w-full min-w-0">
                  {/* Service */}
                  <div className="space-y-2">
                    <Label htmlFor="service" className="flex items-center gap-1">
                      Service Type
                      <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => handleInputChange("service", value)}
                      disabled={isEditMode}
                    >
                      <SelectTrigger 
                        id="service"
                        className={cn(
                          submitted && errors.service && "border-destructive",
                          isEditMode && "opacity-60 cursor-not-allowed"
                        )}
                      >
                        <SelectValue placeholder="Select service..." />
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
                      <p className="text-destructive text-sm">{errors.service}</p>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-w-0">
                    {/* Company Name */}
                    <div className="space-y-2">
                      <Label htmlFor="companyName" className="flex items-center gap-1">
                        Company Name
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange("companyName", e.target.value)}
                        placeholder="Enter company name"
                        className={cn(
                          submitted && errors.companyName && "border-destructive"
                        )}
                      />
                      {submitted && errors.companyName && (
                        <p className="text-destructive text-sm">{errors.companyName}</p>
                      )}
                    </div>
                    
                    {/* Hubspot Deal ID */}
                    <div className="space-y-2">
                      <Label htmlFor="hubspotDealId">
                        Hubspot Deal ID
                      </Label>
                      <Input
                        id="hubspotDealId"
                        value={formData.hubspotDealId}
                        onChange={(e) => handleInputChange("hubspotDealId", e.target.value)}
                        placeholder="Enter Hubspot Deal ID"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-w-0">
                    {/* Deal Value */}
                    <div className="space-y-2">
                      <Label htmlFor="dealValue" className="flex items-center gap-1">
                        Deal Value
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="dealValue"
                        value={formData.dealValue}
                        onChange={(e) => handleInputChange("dealValue", e.target.value)}
                        placeholder="Enter deal value"
                        className={cn(
                          submitted && errors.dealValue && "border-destructive"
                        )}
                      />
                      {submitted && errors.dealValue && (
                        <p className="text-destructive text-sm">{errors.dealValue}</p>
                      )}
                    </div>
                    
                    {/* Project Name */}
                    <div className="space-y-2">
                      <Label htmlFor="projectName" className="flex items-center gap-1">
                        Project Name
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>If left blank, we'll generate a name automatically from the service type and company name</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </Label>
                      <Input
                        id="projectName"
                        value={formData.projectName}
                        onChange={(e) => handleInputChange("projectName", e.target.value)}
                        placeholder="Leave blank for auto-generation"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Account Information</CardTitle>
                    <CardDescription>
                      Select account which will be associated with this project
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                {/* Select Account */}
                <div className="space-y-4 mb-6">
                  <Label className="flex items-center gap-1">
                    Select Account
                    <span className="text-destructive">*</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>An account is required for each project</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  
                  {selectedAccount && (
                    <div className={cn(
                      "inline-flex items-center gap-2 bg-blue-50 text-blue-800 px-3 py-2 rounded-md text-sm border border-blue-100 mb-3",
                      isEditMode && "opacity-60"
                    )}>
                      <Avatar className="h-6 w-6">
                        <AvatarImage src="" alt={selectedAccount.name} />
                        <AvatarFallback className="text-xs bg-blue-500 text-white">{selectedAccount.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{selectedAccount.name}</p>
                        <p className="text-xs text-blue-600">{selectedAccount.email}</p>
                      </div>
                      {!isEditMode && (
                        <Button 
                          type="button"
                          variant="ghost" 
                          size="sm" 
                          className="h-6 w-6 p-0 ml-1 rounded-full hover:bg-blue-100" 
                          onClick={() => {
                            setSelectedAccount(null);
                            setSelectedContacts([]);
                          }}
                        >
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  )}
                  
                  {!selectedAccount && !isEditMode && (
                    <Popover open={accountSearchOpen} onOpenChange={setAccountSearchOpen}>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="outline" 
                          role="combobox"
                          type="button"
                          className={cn(
                            "w-full justify-between h-10 max-w-full", 
                            submitted && errors.account && "border-destructive"
                          )}
                        >
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Search className="h-4 w-4" />
                            Search for Accounts, Contact People, by name or email
                          </div>
                          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[400px] p-0">
                        <Command>
                          <CommandInput 
                            placeholder="Search accounts or contacts..." 
                            value={searchQuery}
                            onValueChange={setSearchQuery}
                          />
                          <CommandList>
                            <CommandEmpty>No accounts or contacts found.</CommandEmpty>
                            <CommandGroup heading="Accounts">
                              {filteredAccounts.map((account: Account) => {
                                const primaryContact: Contact = account.contacts.find((contact: Contact) => contact.isPrimary) || account.contacts[0];
                                return (
                                  <CommandItem
                                    key={account.id}
                                    value={account.id}
                                    onSelect={() => handleAccountSelect(account)}
                                    className="py-2"
                                  >
                                    <div className="flex items-start gap-2 w-full">
                                      <Avatar className="h-8 w-8 mt-0.5">
                                        <AvatarImage src="" alt={account.name} />
                                        <AvatarFallback className="text-xs bg-blue-100 text-blue-800 font-medium">{account.avatar}</AvatarFallback>
                                      </Avatar>
                                      <div className="flex-1">
                                        <p className="text-sm font-medium">{account.name}</p>
                                        <p className="text-xs text-gray-700">{primaryContact.name}</p>
                                        <p className="text-xs text-gray-500">{primaryContact.email}</p>
                                      </div>
                                      <Check
                                        className={cn(
                                          "ml-auto h-4 w-4",
                                          selectedAccount === account.id ? "opacity-100" : "opacity-0"
                                        )}
                                      />
                                    </div>
                                  </CommandItem>
                                );
                              })}
                            </CommandGroup>
                          </CommandList>
                          <CommandSeparator />
                          <CommandList>
                            <CommandGroup>
                              <CommandItem onSelect={() => console.log("Add new account")} className="py-2">
                                <Plus className="mr-2 h-4 w-4" />
                                <span>Add New Account</span>
                              </CommandItem>
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  )}
                  
                  {submitted && errors.account && (
                    <p className="text-destructive text-sm">{errors.account}</p>
                  )}
                </div>
                
                {/* Select Contacts */}
                {selectedAccount && (
                  <div className="space-y-4">
                    <Label className="flex items-center gap-1">
                      Assign Contacts
                      <span className="text-destructive">*</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Primary contact is added by default. You can add additional contacts from the same account.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>
                    
                    {selectedContacts.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {selectedContacts.map(contact => (
                          <div 
                            key={contact.id} 
                            className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 px-3 py-1.5 rounded-full text-sm border border-blue-100"
                          >
                            <Avatar className="h-5 w-5">
                              <AvatarImage src="" alt={contact.name} />
                              <AvatarFallback className="text-xs bg-blue-500 text-white">{contact.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <span className="font-medium">{contact.name}</span>
                              {contact.isPrimary && (
                                <Badge variant="outline" className="ml-1 text-xs bg-blue-50 text-blue-700 border-blue-200">
                                  <Crown className="h-3 w-3 mr-1" />
                                  Primary
                                </Badge>
                              )}
                            </div>
                            {/* Only allow removing non-primary contact if there are multiple contacts */}
                            {(selectedContacts.length > 1 || !contact.isPrimary) && (
                              <Button 
                                type="button"
                                variant="ghost" 
                                size="sm" 
                                className="h-5 w-5 p-0 ml-1 rounded-full hover:bg-blue-100" 
                                onClick={() => removeContact(contact.id)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {availableContacts.length > 0 && (
                      <Popover open={contactSearchOpen} onOpenChange={setContactSearchOpen}>
                        <PopoverTrigger asChild>
                          <Button 
                            variant="outline" 
                            role="combobox"
                            type="button"
                            className="w-full justify-start h-10"
                          >
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Plus className="h-4 w-4" />
                              Add additional contacts
                            </div>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[400px] p-0">
                          <Command>
                            <CommandList>
                              <CommandGroup heading={`Available contacts from ${selectedAccount.name}`}>
                                {availableContacts.map((contact) => (
                                  <CommandItem
                                    key={contact.id}
                                    value={contact.id}
                                    onSelect={() => handleContactSelect(contact)}
                                  >
                                    <div className="flex items-center gap-2">
                                      <Avatar className="h-6 w-6">
                                        <AvatarImage src="" alt={contact.name} />
                                        <AvatarFallback className="text-xs">{contact.avatar}</AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <p className="text-sm font-medium">{contact.name}</p>
                                        <p className="text-xs text-gray-500">{contact.email}</p>
                                      </div>
                                    </div>
                                    <Check
                                      className={cn(
                                        "ml-auto h-4 w-4",
                                        selectedContacts.some(c => c.id === contact.id) ? "opacity-100" : "opacity-0"
                                      )}
                                    />
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    )}
                    
                    {submitted && errors.contacts && (
                      <p className="text-destructive text-sm">{errors.contacts}</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <ClipboardCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Agreement Details</CardTitle>
                    <CardDescription>
                      Provide information about the service agreement
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-w-0">
                  {/* Agreement Link */}
                  <div className="space-y-2">
                    <Label htmlFor="agreementLink" className="flex items-center gap-1">
                      Agreement Link
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="agreementLink"
                      value={formData.agreementLink}
                      onChange={(e) => handleInputChange("agreementLink", e.target.value)}
                      placeholder="Paste agreement URL"
                      className={cn(
                        submitted && errors.agreementLink && "border-destructive"
                      )}
                    />
                    {submitted && errors.agreementLink && (
                      <p className="text-destructive text-sm">{errors.agreementLink}</p>
                    )}
                  </div>
                  
                  {/* Google Drive Link */}
                  <div className="space-y-2">
                    <Label htmlFor="googleDriveLink">
                      Google Drive Link
                    </Label>
                    <Input
                      id="googleDriveLink"
                      value={formData.googleDriveLink}
                      onChange={(e) => handleInputChange("googleDriveLink", e.target.value)}
                      placeholder="Paste Google Drive folder URL"
                    />
                  </div>
                  
                  {/* Deadline */}
                  <div className="space-y-2">
                    <Label htmlFor="deadline">
                      Deadline
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.deadline && "text-muted-foreground"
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
                  
                  {/* Agreement Signed */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="agreementSigned"
                        checked={formData.agreementSigned}
                        onCheckedChange={(checked) => handleInputChange("agreementSigned", checked)}
                      />
                      <Label htmlFor="agreementSigned" className="cursor-pointer font-normal">
                        Agreement Signed
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-3">
                <Button 
                  variant="outline" 
                  type="button" 
                  onClick={() => router.push('/dashboard/projects')}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  {isEditMode ? 'Update Project' : 'Create Project'}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </div>
        
        {/* Sidebar with help information */}
        <div className="hidden lg:block w-full min-w-0">
          <div className="space-y-6 sticky top-0">
            <Card>
              <CardHeader>
                <CardTitle>{isEditMode ? 'Edit Project Guide' : 'New Project Guide'}</CardTitle>
                <CardDescription>
                  {isEditMode ? 'Update your project effectively' : 'How to create an effective project'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Creating a well-structured project helps ensure smooth service delivery and client satisfaction.
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Key Information Needed:</h4>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">Basic project details (service, location)</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">Client information and contacts</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">Agreement details and deadlines</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground">
                    Once created, your project will be available to team members and progress can be tracked through the timeline.
                  </p>
                </div>
              </CardContent>
            </Card>
            
          <Card>
              <CardHeader>
                <CardTitle>Project Preview</CardTitle>
                <CardDescription>
                  How your project will appear
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg bg-card">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      <h3 className="font-medium">
                        {formData.projectName || 
                         (formData.service && formData.companyName ? 
                            `${formData.service.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} - ${formData.companyName}` : 
                            'Project Name')}
                      </h3>
                    </div>
                    
                    <div className="text-sm space-y-2 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        <span>{formData.country ? countries.find(c => c.value === formData.country)?.label || formData.country : 'Country'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        <span>{formData.companyName || 'Company Name'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{selectedAccount ? selectedAccount.name : 'No account selected'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted p-3 rounded-lg text-sm">
                    <p className="text-muted-foreground">This is a preview of how your project will appear. Complete all required fields to create your project.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}