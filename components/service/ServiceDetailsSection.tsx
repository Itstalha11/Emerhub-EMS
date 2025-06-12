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
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { 
  Save, 
  Globe, 
  FileText, 
  Users, 
  Calendar, 
  Check, 
  CircleHelp, 
  ClockIcon, 
  ExternalLink,
  Info,
  Eye,
  EyeOff,
  Briefcase
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Schema for the service form
const serviceFormSchema = z.object({
  name: z.string().min(3, {
    message: "Service name must be at least 3 characters.",
  }),
  market: z.string().min(1, {
    message: "Please select a market.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  clientDescription: z.string().optional(),
  clientDirectoryVisible: z.boolean().default(true),
  isRecurring: z.boolean().default(false),
  frequency: z.string().optional(),
});

export type ServiceFormValues = z.infer<typeof serviceFormSchema>;

interface ServiceDetailsSectionProps {
  service: any;
  onSubmit: (data: ServiceFormValues) => void;
  onNext: () => void;
}

export function ServiceDetailsSection({ service, onSubmit }: ServiceDetailsSectionProps) {
  // Form for service details
  const form = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      name: service.name || "",
      market: service.market?.toLowerCase() || "",
      description: service.description || "",
      clientDescription: service.clientDescription || "",
      clientDirectoryVisible: service.clientDirectoryVisible !== false,
      isRecurring: service.isRecurring || false,
      frequency: service.frequency || "",
    },
  });

  const isRecurring = form.watch("isRecurring");
  const isVisible = form.watch("clientDirectoryVisible");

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
          </CardContent>
        </Card>

        {/* Service Schedule and Client Visibility Sections in the same row */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Service Schedule Section */}
          <Card>
            <CardHeader className="bg-card border-b pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-primary" />
                    Service Schedule
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Determine how frequently this service occurs
                  </CardDescription>
                </div>
                <Badge variant={isRecurring ? "default" : "outline"} className="font-medium px-3 py-1">
                  {isRecurring ? (
                    <>
                      <Calendar className="h-3.5 w-3.5 mr-2" /> 
                      Recurring Service
                    </>
                  ) : (
                    <>
                      <ClockIcon className="h-3.5 w-3.5 mr-2" /> 
                      One-time Service
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 pb-4">
              <div className="bg-muted/50 rounded-lg p-4 mb-6 border">
                <div className="flex items-start">
                  <Info className="h-5 w-5 text-muted-foreground mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">About Service Scheduling</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Configure whether this service is performed once or follows a recurring schedule. 
                      Recurring services will automatically create new instances based on the frequency you set.
                    </p>
                  </div>
                </div>
              </div>
              
              <FormField
                control={form.control}
                name="isRecurring"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between space-y-0 rounded-md p-4 border mb-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base font-medium">Recurring Service</FormLabel>
                      <FormDescription className="text-sm">
                        This service is performed on a regular schedule
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-primary"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {isRecurring && (
                <div className="bg-muted/30 rounded-lg p-5 border">
                  <FormField
                    control={form.control}
                    name="frequency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-medium">Frequency</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value || ""}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select frequency" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly (Every 3 months)</SelectItem>
                            <SelectItem value="biannually">Bi-annually (Twice a year)</SelectItem>
                            <SelectItem value="annually">Annually (Once a year)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription className="text-sm">
                          How often this service recurs for clients
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Client Visibility Section */}
          <Card>
            <CardHeader className="bg-card border-b pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-primary" />
                    Client Visibility
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Control how this service appears to clients
                  </CardDescription>
                </div>
                <Badge variant={isVisible ? "default" : "outline"} className="font-medium px-3 py-1">
                  {isVisible ? (
                    <>
                      <Eye className="h-3.5 w-3.5 mr-2" /> 
                      Visible to Clients
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 mr-2" /> 
                      Internal Only
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 pb-4">
              <FormField
                control={form.control}
                name="clientDirectoryVisible"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between space-y-0 rounded-md p-4 border mb-6">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base font-medium">Show in Client Directory</FormLabel>
                      <FormDescription className="text-sm">
                        Make this service visible in the client service directory
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-primary"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {isVisible && (
                <div className="bg-muted/30 rounded-lg p-5 border">
                  <FormField
                    control={form.control}
                    name="clientDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-medium flex items-center gap-2">
                          Client-Facing Description
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Write a client-friendly description that explains the service benefits and process..." 
                            {...field} 
                            rows={5}
                            className="resize-none bg-background"
                          />
                        </FormControl>
                        <FormDescription className="text-sm mt-2">
                          This description will be displayed to clients in the service directory.
                          Make it clear, professional, and highlight the key benefits.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
              
              <div className="flex items-center text-sm text-muted-foreground mt-4">
                <Info className="h-4 w-4 mr-2" />
                Client visibility settings control where this service appears in the client portal
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </Form>
  );
}