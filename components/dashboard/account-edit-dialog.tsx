"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Check, MoreHorizontal, UserPlus2, X } from "lucide-react";

const accountFormSchema = z.object({
  name: z.string().min(2, {
    message: "Company name must be at least 2 characters.",
  }),
  status: z.string({
    required_error: "Please select a status.",
  }),
});

type AccountFormValues = z.infer<typeof accountFormSchema>;

// Invite user form schema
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
});

type InviteUserValues = z.infer<typeof inviteUserSchema>;

// Mock data - in a real app this would come from an API
const getAccountDetails = (id: string) => {
  return {
    id,
    name: "Global Ventures Ltd",
    status: "active",
    createdAt: "2024-04-01",
    primaryContact: {
      name: "John Doe",
      email: "john.doe@globalventures.com",
      phone: "+62 812 3456 7890",
    },
    userCount: 5,
    entityCount: 2,
    markets: ["Indonesia", "Vietnam"],
    address: "Jl. Sudirman No. 123, Jakarta, Indonesia",
  };
};

// Mock users data
const getAccountUsers = (accountId: string) => {
  return [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@globalventures.com",
      role: "Admin",
      lastActive: "2024-04-15T14:30:00Z",
      status: "active",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@globalventures.com",
      role: "Editor",
      lastActive: "2024-04-14T10:15:00Z",
      status: "active",
    },
    {
      id: "3",
      name: "Robert Johnson",
      email: "robert.johnson@globalventures.com",
      role: "Viewer",
      lastActive: "2024-04-10T09:45:00Z",
      status: "active",
    },
    {
      id: "4",
      name: "Sarah Williams",
      email: "sarah.williams@globalventures.com",
      role: "Editor",
      lastActive: "2024-04-13T16:20:00Z",
      status: "active",
    },
    {
      id: "5",
      name: "Michael Brown",
      email: "michael.brown@globalventures.com",
      role: "Viewer",
      lastActive: "2024-04-05T11:30:00Z",
      status: "invited",
    },
  ];
};

export function AccountEditDialog({
  accountId,
  open,
  onOpenChange,
}: {
  accountId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const account = getAccountDetails(accountId);
  const [users, setUsers] = useState(getAccountUsers(accountId));
  const [activeTab, setActiveTab] = useState("details");
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);

  const accountForm = useForm<AccountFormValues>({
    resolver: zodResolver(accountFormSchema),
    defaultValues: {
      name: account.name,
      status: account.status,
    },
  });

  const inviteUserForm = useForm<InviteUserValues>({
    resolver: zodResolver(inviteUserSchema),
    defaultValues: {
      email: "",
      name: "",
      role: "Viewer",
    },
  });

  const changeRoleForm = useForm({
    defaultValues: {
      role: "Viewer",
    },
  });

  function onSubmitAccount(data: AccountFormValues) {
    // In a real app, this would call an API to update the account
    console.log(data);
    
    toast({
      title: "Account updated successfully",
      description: `${data.name} has been updated.`,
    });
  }

  function onSubmitInviteUser(data: InviteUserValues) {
    // In a real app, this would call an API to invite the user
    console.log(data);
    
    // Add the new user to the list
    const newUser = {
      id: `new-${Math.random().toString(36).substr(2, 9)}`,
      name: data.name,
      email: data.email,
      role: data.role,
      lastActive: new Date().toISOString(),
      status: "invited",
    };
    
    setUsers([...users, newUser]);
    
    toast({
      title: "User invited successfully",
      description: `An invitation has been sent to ${data.email}.`,
    });
    
    // Reset form and hide it
    inviteUserForm.reset();
    setShowAddUserForm(false);
  }

  function handleChangeRole(userId: string, newRole: string) {
    // Update the user's role
    const updatedUsers = users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    );
    
    setUsers(updatedUsers);
    
    toast({
      title: "Role updated",
      description: `User role has been updated to ${newRole}.`,
    });
    
    setEditingUserId(null);
  }

  function handleDeleteUser(userId: string) {
    // Remove the user from the list
    const updatedUsers = users.filter(user => user.id !== userId);
    setUsers(updatedUsers);
    
    toast({
      title: "User removed",
      description: "User has been removed from this account.",
    });
    
    setUserToDelete(null);
  }

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }

  function formatLastActive(dateString: string) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Today";
    } else if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Account</DialogTitle>
          <DialogDescription>
            Update account details and manage users
          </DialogDescription>
        </DialogHeader>
        
        <Tabs 
          defaultValue="details" 
          value={activeTab} 
          onValueChange={setActiveTab}
          className="mt-2"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Account Details</TabsTrigger>
            <TabsTrigger value="users">Manage Users</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="mt-4">
            <Form {...accountForm}>
              <form onSubmit={accountForm.handleSubmit(onSubmitAccount)} className="space-y-6">
                <FormField
                  control={accountForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={accountForm.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Archived accounts are hidden but not deleted
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <DialogFooter>
                  <Button type="submit">Save Changes</Button>
                </DialogFooter>
              </form>
            </Form>
          </TabsContent>
          
          <TabsContent value="users" className="mt-4">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Account Users</h3>
                {!showAddUserForm && (
                  <Button 
                    size="sm" 
                    className="flex items-center gap-1"
                    onClick={() => setShowAddUserForm(true)}
                  >
                    <UserPlus2 className="h-4 w-4" />
                    Add User
                  </Button>
                )}
              </div>
              
              {showAddUserForm && (
                <Card className="border shadow-sm">
                  <CardHeader className="py-3">
                    <CardTitle className="text-base">Invite New User</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <Form {...inviteUserForm}>
                      <form onSubmit={inviteUserForm.handleSubmit(onSubmitInviteUser)} className="space-y-4">
                        <div className="grid gap-4 grid-cols-2">
                          <FormField
                            control={inviteUserForm.control}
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
                          
                          <FormField
                            control={inviteUserForm.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter email address" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <FormField
                          control={inviteUserForm.control}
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
                                  <SelectItem value="Admin">Admin</SelectItem>
                                  <SelectItem value="Editor">Editor</SelectItem>
                                  <SelectItem value="Viewer">Viewer</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <div className="flex justify-end space-x-2 pt-2">
                          <Button 
                            variant="outline" 
                            type="button"
                            onClick={() => setShowAddUserForm(false)}
                          >
                            Cancel
                          </Button>
                          <Button type="submit">Send Invitation</Button>
                        </div>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              )}
              
              <div className="max-h-[320px] overflow-y-auto space-y-3 pr-1">
                {users.map((user) => (
                  <Card key={user.id} className="border shadow-sm">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/150?u=${user.id}`} alt={user.name} />
                          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center">
                            <p className="text-sm font-medium truncate mr-2">{user.name}</p>
                            {user.status === "invited" && (
                              <Badge variant="outline">Invited</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                          <div className="flex items-center mt-1">
                            {editingUserId === user.id ? (
                              <div className="flex items-center gap-2">
                                <Select 
                                  defaultValue={user.role}
                                  onValueChange={(value) => handleChangeRole(user.id, value)}
                                >
                                  <SelectTrigger className="h-7 w-24">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Admin">Admin</SelectItem>
                                    <SelectItem value="Editor">Editor</SelectItem>
                                    <SelectItem value="Viewer">Viewer</SelectItem>
                                  </SelectContent>
                                </Select>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-6 w-6" 
                                  onClick={() => setEditingUserId(null)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ) : (
                              <Badge variant="secondary" className="mr-2">
                                {user.role}
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {user.status === "active" 
                                ? `Last active: ${formatLastActive(user.lastActive)}`
                                : "Awaiting acceptance"
                              }
                            </span>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setEditingUserId(user.id)}>
                              Change Role
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {user.status === "invited" ? (
                              <DropdownMenuItem 
                                onClick={() => {
                                  toast({
                                    title: "Invitation resent",
                                    description: `An invitation has been resent to ${user.email}.`,
                                  });
                                }}
                              >
                                Resend Invitation
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem 
                                className="text-destructive"
                                onClick={() => setUserToDelete(user.id)}
                              >
                                Remove User
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
      
      {/* Confirmation dialog for deleting users */}
      <AlertDialog open={!!userToDelete} onOpenChange={(open) => !open && setUserToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this user from the account? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => userToDelete && handleDeleteUser(userToDelete)}
            >
              Remove User
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}