"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const inviteUserSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  role: z.string({
    required_error: "Please select a role.",
  }),
  accessLevel: z.string({
    required_error: "Please select an access level.",
  }),
  sendWelcomeEmail: z.boolean().default(true),
  entityAccess: z.array(z.string()).optional(),
});

type InviteUserValues = z.infer<typeof inviteUserSchema>;

// Mock data - in a real app this would come from an API
const getAccountEntities = (accountId: string) => {
  return [
    {
      id: "1",
      name: "Global Ventures Indonesia PT",
      market: "Indonesia",
    },
    {
      id: "2",
      name: "Global Ventures Vietnam LLC",
      market: "Vietnam",
    },
  ];
};

export function InviteUserForm({ accountId }: { accountId: string }) {
  const router = useRouter();
  const entities = getAccountEntities(accountId);
  
  const form = useForm<InviteUserValues>({
    resolver: zodResolver(inviteUserSchema),
    defaultValues: {
      email: "",
      name: "",
      role: "",
      accessLevel: "account",
      sendWelcomeEmail: true,
      entityAccess: [],
    },
  });

  const watchAccessLevel = form.watch("accessLevel");

  function onSubmit(data: InviteUserValues) {
    // In a real app, this would call an API to invite the user
    console.log(data);
    
    toast({
      title: "Invitation sent",
      description: `An invitation has been sent to ${data.email}.`,
    });
    
    // Redirect back to the account page
    setTimeout(() => {
      router.push(`/dashboard/accounts/${accountId}`);
    }, 1000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite User</CardTitle>
        <CardDescription>
          Send an invitation to a new user for this account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter email address" {...field} />
                    </FormControl>
                    <FormDescription>
                      An invitation will be sent to this email
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="editor">Editor</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Determines what actions they can perform
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="accessLevel"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Access Level</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="account" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Entire Account
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="entity" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Specific Entities Only
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {watchAccessLevel === "entity" && (
              <FormField
                control={form.control}
                name="entityAccess"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Entity Access</FormLabel>
                      <FormDescription>
                        Select the entities this user can access
                      </FormDescription>
                    </div>
                    <div className="space-y-2">
                      {entities.map((entity) => (
                        <FormField
                          key={entity.id}
                          control={form.control}
                          name="entityAccess"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={entity.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(entity.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value || [], entity.id])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== entity.id
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {entity.name}
                                  <span className="ml-2 text-muted-foreground text-xs">
                                    ({entity.market})
                                  </span>
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            
            <FormField
              control={form.control}
              name="sendWelcomeEmail"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      Send welcome email
                    </FormLabel>
                    <FormDescription>
                      An email will be sent with instructions on how to set up their account
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />
            
            <div className="flex justify-end gap-4">
              <Link href={`/dashboard/accounts/${accountId}`}>
                <Button variant="outline">Cancel</Button>
              </Link>
              <Button type="submit">Send Invitation</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}