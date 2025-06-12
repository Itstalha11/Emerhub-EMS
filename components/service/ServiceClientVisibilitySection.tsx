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
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Info,
  Eye,
  EyeOff
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Schema for the client visibility form
const serviceClientVisibilityFormSchema = z.object({
  clientDirectoryVisible: z.boolean().default(true),
  clientDescription: z.string().optional(),
});

export type ServiceClientVisibilityFormValues = z.infer<typeof serviceClientVisibilityFormSchema>;

interface ServiceClientVisibilitySectionProps {
  service: any;
  onSubmit: (data: ServiceClientVisibilityFormValues) => void;
}

export function ServiceClientVisibilitySection({ service, onSubmit }: ServiceClientVisibilitySectionProps) {
  // Form for client visibility
  const form = useForm<ServiceClientVisibilityFormValues>({
    resolver: zodResolver(serviceClientVisibilityFormSchema),
    defaultValues: {
      clientDirectoryVisible: service.clientDirectoryVisible !== false,
      clientDescription: service.clientDescription || "",
    },
  });

  const isVisible = form.watch("clientDirectoryVisible");

  return (
    <Form {...form}>
      <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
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
      </form>
    </Form>
  );
}