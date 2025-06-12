"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  Building2, 
  User, 
  Plus, 
  Trash2, 
  Users,
  FileText,
  MapPin,
  Hash,
  Calendar,
  AlertCircle,
  ChevronRight
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

// Enhanced validation schema with all required fields
const entityFormSchema = z.object({
  // Basic Information
  name: z.string().min(2, {
    message: "Entity name must be at least 2 characters.",
  }),
  country: z.string({
    required_error: "Please select a country.",
  }),
  type: z.string({
    required_error: "Please select an entity type.",
  }),
  registrationNumber: z.string().min(1, {
    message: "Registration number is required.",
  }),
  registrationDate: z.string({
    required_error: "Registration date is required.",
  }),
  incorporationDate: z.string({
    required_error: "Incorporation date is required.",
  }),
  status: z.string().default("in-process"),
  
  // Tax Information
  taxId: z.string().optional(),
  taxNumber: z.string().optional(),
  vatNumber: z.string().optional(),
  fiscalYearStart: z.string({
    required_error: "Please select fiscal year start month.",
  }),
  
  // Address Information
  registrationAddress: z.string().min(10, {
    message: "Registration address must be at least 10 characters.",
  }),
  
  // Contact Information
  email: z.string().email().optional(),
  phone: z.string().optional(),
  
  // Associated Account
  accountId: z.string().min(1, {
    message: "Please select an associated account.",
  }),
});

type EntityFormValues = z.infer<typeof entityFormSchema>;

const entityTypes = [
  { value: "pt", label: "PT (Limited Liability)" },
  { value: "llc", label: "LLC" },
  { value: "branch", label: "Branch Office" },
  { value: "representative", label: "Representative Office" },
  { value: "foundation", label: "Foundation" },
  { value: "partnership", label: "Partnership" },
  { value: "sole-proprietorship", label: "Sole Proprietorship" },
  { value: "pte-ltd", label: "PTE LTD" },
  { value: "sdn-bhd", label: "SDN BHD" },
];

const countries = [
  { code: "ID", name: "Indonesia", flag: "🇮🇩" },
  { code: "VN", name: "Vietnam", flag: "🇻🇳" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪" },
  { code: "SG", name: "Singapore", flag: "🇸🇬" },
  { code: "PH", name: "Philippines", flag: "🇵🇭" },
  { code: "MY", name: "Malaysia", flag: "🇲🇾" },
  { code: "TH", name: "Thailand", flag: "🇹🇭" },
];

const statusOptions = [
  { value: "in-process", label: "In Process", color: "bg-blue-50 text-blue-700" },
  { value: "registered", label: "Registered", color: "bg-green-50 text-green-700" },
  { value: "archived", label: "Archived", color: "bg-gray-50 text-gray-700" },
];

const monthOptions = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

export default function CreateEntityPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);

  const form = useForm<EntityFormValues>({
    resolver: zodResolver(entityFormSchema),
    defaultValues: {
      name: "",
      country: "",
      type: "",
      registrationNumber: "",
      registrationDate: new Date().toISOString().split('T')[0],
      incorporationDate: new Date().toISOString().split('T')[0],
      status: "in-process",
      taxId: "",
      taxNumber: "",
      vatNumber: "",
      fiscalYearStart: "01",
      registrationAddress: "",
      email: "",
      phone: "",
      accountId: "",
    },
  });

  const steps = [
    { id: 1, name: "Basic Information", icon: Building2 },
    { id: 2, name: "Tax Information", icon: FileText },
    { id: 3, name: "Contact Details", icon: User },
    { id: 4, name: "Review", icon: AlertCircle },
  ];

  function onSubmit(data: EntityFormValues) {
    console.log("Entity data:", data);

    toast({
      title: "Entity created successfully",
      description: `${data.name} has been created and is pending verification.`,
    });

    router.push("/dashboard/entities");
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="container max-w-5xl mx-auto py-8 space-y-8">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          onClick={() => router.push("/dashboard/entities")}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Entities
        </Button>
      </div>

      <PageHeader
        title="Create New Entity"
        description="Register a new legal entity for compliance management"
      />

      {/* Progress Steps */}
      <div>
        <nav aria-label="Progress">
          <ol className="flex items-center justify-between">
            {steps.map((step) => {
              const StepIcon = step.icon;
              return (
                <li key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
                      currentStep >= step.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-gray-300 bg-white text-gray-500"
                    )}
                  >
                    <StepIcon className="h-5 w-5" />
                  </div>
                  <span className={cn(
                    "ml-3 text-sm font-medium",
                    currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {step.name}
                  </span>
                  {step.id < 4 && (
                    <ChevronRight className="ml-4 h-5 w-5 text-gray-400" />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Basic Entity Information
                  </CardTitle>
                  <CardDescription>
                    Provide the fundamental details about the legal entity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Entity Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., PT Emerhub Indonesia" {...field} />
                          </FormControl>
                          <FormDescription>
                            Legal name as registered with authorities
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select country" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {countries.map((country) => (
                                <SelectItem key={country.code} value={country.code}>
                                  <span className="flex items-center gap-2">
                                    <span>{country.flag}</span>
                                    {country.name}
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Entity Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select entity type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {entityTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="registrationNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Registration Number</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input className="pl-10" placeholder="e.g., 0123456789" {...field} />
                            </div>
                          </FormControl>
                          <FormDescription>
                            Official registration number
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Initial Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {statusOptions.map((status) => (
                                <SelectItem key={status.value} value={status.value}>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="secondary" className={cn("px-2 py-0.5", status.color)}>
                                      {status.label}
                                    </Badge>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="incorporationDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Incorporation Date</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input className="pl-10" type="date" {...field} />
                            </div>
                          </FormControl>
                          <FormDescription>
                            Date entity was incorporated
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="registrationDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Registration Date</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input className="pl-10" type="date" {...field} />
                            </div>
                          </FormControl>
                          <FormDescription>
                            Date of official registration
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator />

                  <FormField
                    control={form.control}
                    name="registrationAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Registration Address</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Textarea 
                              placeholder="Enter the complete registration address"
                              className="min-h-[100px] pl-10"
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormDescription>
                          Official registered address as per legal documents
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </>
            )}

            {/* Step 2: Tax Information */}
            {currentStep === 2 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Tax Information
                  </CardTitle>
                  <CardDescription>
                    Provide tax-related details for the entity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="taxId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tax ID (NPWP)</FormLabel>
                          <FormControl>
                            <Input placeholder="XX.XXX.XXX.X-XXX.XXX" {...field} />
                          </FormControl>
                          <FormDescription>
                            Nomor Pokok Wajib Pajak
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="taxNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tax Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter tax number" {...field} />
                          </FormControl>
                          <FormDescription>
                            General tax identification number
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="vatNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>VAT Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter VAT number" {...field} />
                          </FormControl>
                          <FormDescription>
                            Value Added Tax registration number
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fiscalYearStart"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fiscal Year Start</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select month" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {monthOptions.map((month) => (
                                <SelectItem key={month.value} value={month.value}>
                                  {month.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Beginning of fiscal year for tax purposes
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </>
            )}

            {/* Step 3: Contact Details */}
            {currentStep === 3 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                  <CardDescription>
                    Provide contact details for the entity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="contact@company.com" {...field} />
                          </FormControl>
                          <FormDescription>
                            Primary email for entity correspondence
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+62 812 3456 7890" {...field} />
                          </FormControl>
                          <FormDescription>
                            Include country code
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator />

                  <FormField
                    control={form.control}
                    name="accountId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Associated Account</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select an account to link this entity" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="acc-001">Tech Innovators Pte Ltd</SelectItem>
                            <SelectItem value="acc-002">Global Ventures LLC</SelectItem>
                            <SelectItem value="acc-003">Digital Solutions Inc</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Select the client account this entity belongs to
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Review Entity Information
                  </CardTitle>
                  <CardDescription>
                    Please review all information before creating the entity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Basic Information Review */}
                  <div>
                    <h3 className="font-medium mb-3">Basic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Entity Name:</span>
                        <p className="font-medium">{form.watch("name") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Type:</span>
                        <p className="font-medium">
                          {entityTypes.find(t => t.value === form.watch("type"))?.label || "Not selected"}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Country:</span>
                        <p className="font-medium">
                          {countries.find(c => c.code === form.watch("country"))?.name || "Not selected"}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Registration Number:</span>
                        <p className="font-medium">{form.watch("registrationNumber") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Incorporation Date:</span>
                        <p className="font-medium">{form.watch("incorporationDate") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Registration Date:</span>
                        <p className="font-medium">{form.watch("registrationDate") || "Not provided"}</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Tax Information Review */}
                  <div>
                    <h3 className="font-medium mb-3">Tax Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Tax ID (NPWP):</span>
                        <p className="font-medium">{form.watch("taxId") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tax Number:</span>
                        <p className="font-medium">{form.watch("taxNumber") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">VAT Number:</span>
                        <p className="font-medium">{form.watch("vatNumber") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Fiscal Year Start:</span>
                        <p className="font-medium">
                          {monthOptions.find(m => m.value === form.watch("fiscalYearStart"))?.label || "Not selected"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Contact Information Review */}
                  <div>
                    <h3 className="font-medium mb-3">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Email:</span>
                        <p className="font-medium">{form.watch("email") || "Not provided"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Phone:</span>
                        <p className="font-medium">{form.watch("phone") || "Not provided"}</p>
                      </div>
                    </div>
                  </div>

                </CardContent>
              </>
            )}

            {/* Navigation Buttons */}
            <CardContent>
              <div className="flex justify-between pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={currentStep === 1 ? () => router.push("/dashboard/entities") : prevStep}
                >
                  {currentStep === 1 ? "Cancel" : "Previous"}
                </Button>
                
                {currentStep < 4 ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit">
                    Create Entity
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
}