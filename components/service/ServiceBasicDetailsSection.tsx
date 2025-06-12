"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Globe, 
  FileText, 
  Briefcase,
  Tag,
  Building
} from "lucide-react";

// Schema for the basic service form
const serviceBasicFormSchema = z.object({
  name: z.string().min(3, {
    message: "Service name must be at least 3 characters.",
  }),
  market: z.string().min(1, {
    message: "Please select a market.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  category: z.string().min(1, {
    message: "Please select a category.",
  }),
  companyType: z.string().optional(),
});

export type ServiceBasicFormValues = z.infer<typeof serviceBasicFormSchema>;

interface ServiceBasicDetailsSectionProps {
  service: any;
  onSubmit: (data: ServiceBasicFormValues) => void;
}

export function ServiceBasicDetailsSection({ service, onSubmit }: ServiceBasicDetailsSectionProps) {
  // Form for basic service details
  const form = useForm<ServiceBasicFormValues>({
    resolver: zodResolver(serviceBasicFormSchema),
    defaultValues: {
      name: service.name || "",
      market: service.market?.toLowerCase() || "",
      description: service.description || "",
      category: service.category || "",
      companyType: service.companyType || "",
    },
  });

  return (
    <Form {...form}>
      <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
        {/* General Service Information Section */}
        <Card>
          <CardHeader className="bg-card border-b pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2 text-primary" />
                  General Information
                </CardTitle>
                <CardDescription className="mt-1">
                  Basic details about this service
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 pb-4">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium">
                        Service Name
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Company Incorporation" {...field} />
                      </FormControl>
                      <FormDescription className="text-xs">
                        The name of the service as it will appear internally and to clients.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="market"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        Market
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a market" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="vietnam">Vietnam</SelectItem>
                          <SelectItem value="indonesia">Indonesia</SelectItem>
                          <SelectItem value="philippines">Philippines</SelectItem>
                          <SelectItem value="all">All Markets</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription className="text-xs">
                        The market where this service is available.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        Category
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="company-registration">Company Registration</SelectItem>
                          <SelectItem value="compliance">Compliance</SelectItem>
                          <SelectItem value="tax">Tax</SelectItem>
                          <SelectItem value="accounting">Accounting</SelectItem>
                          <SelectItem value="legal">Legal</SelectItem>
                          <SelectItem value="license">License</SelectItem>
                          <SelectItem value="consulting">Consulting</SelectItem>
                          <SelectItem value="visa">Visa & Immigration</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription className="text-xs">
                        The category this service belongs to.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="h-full flex flex-col">
                      <FormLabel className="text-base font-medium flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        Internal Description
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe the service and what it includes..." 
                          {...field} 
                          rows={5}
                          className="resize-none flex-grow w-full"
                        />
                      </FormControl>
                      <FormDescription className="text-xs mt-1.5">
                        A detailed description of the service for internal staff use.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Company Type field - only shown when category is company-registration */}
            {form.watch("category") === "company-registration" && (
              <div className="grid md:grid-cols-2 gap-8 mt-6 pt-6 border-t">
                <FormField
                  control={form.control}
                  name="companyType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-medium flex items-center gap-2">
                        <Building className="h-4 w-4 text-muted-foreground" />
                        Company Type
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select company type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="limited-liability">Limited Liability Company (LLC)</SelectItem>
                          <SelectItem value="joint-stock">Joint Stock Company (JSC)</SelectItem>
                          <SelectItem value="representative-office">Representative Office</SelectItem>
                          <SelectItem value="branch-office">Branch Office</SelectItem>
                          <SelectItem value="partnership">Partnership</SelectItem>
                          <SelectItem value="sole-proprietorship">Sole Proprietorship</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription className="text-xs">
                        The type of company for registration services.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}