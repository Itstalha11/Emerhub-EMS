"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Calendar, 
  ClockIcon, 
  Info
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Schema for the service schedule form
const serviceScheduleFormSchema = z.object({
  isRecurring: z.boolean().default(false),
  frequency: z.string().optional(),
});

export type ServiceScheduleFormValues = z.infer<typeof serviceScheduleFormSchema>;

interface ServiceScheduleSectionProps {
  service: any;
  onSubmit: (data: ServiceScheduleFormValues) => void;
}

export function ServiceScheduleSection({ service, onSubmit }: ServiceScheduleSectionProps) {
  // Form for service schedule
  const form = useForm<ServiceScheduleFormValues>({
    resolver: zodResolver(serviceScheduleFormSchema),
    defaultValues: {
      isRecurring: service.isRecurring || false,
      frequency: service.frequency || "",
    },
  });

  const isRecurring = form.watch("isRecurring");

  return (
    <Form {...form}>
      <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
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
      </form>
    </Form>
  );
}