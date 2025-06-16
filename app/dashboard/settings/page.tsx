"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  User,
  Camera,
  Users,
  Plus,
  MoreHorizontal,
  Crown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatDate } from '@/lib/utils';

// Mock data for corporate account
const corporateAccount = {
  id: 1,
  companyName: "ABC Corporation",
  email: "contact@abccorp.com",
  phone: "+1 (555) 123-4567",
  address: "123 Business Street, Suite 100\nNew York, NY 10001\nUnited States",
  website: "www.abccorp.com",
  joinDate: "2023-01-15"
};

// Mock users data
const mockUsers = [
  {
    id: "1",
    name: "John Anderson",
    email: "john.anderson@abccorp.com",
    role: "Admin",
    lastActive: "2024-01-15",
    isPrimary: true
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah.chen@abccorp.com",
    role: "Viewer",
    lastActive: "2024-01-14",
    isPrimary: false
  },
  {
    id: "3",
    name: "Michael Rodriguez",
    email: "michael.rodriguez@abccorp.com",
    role: "Viewer",
    lastActive: "2024-01-10",
    isPrimary: false
  }
];

// Mock available users for adding
const availableUsers = [
  { id: 'u1', name: 'John Smith', email: 'john.smith@company.com', role: '', lastActive: '' },
  { id: 'u2', name: 'Sarah Johnson', email: 'sarah.johnson@company.com', role: '', lastActive: '' },
  { id: 'u3', name: 'Michael Brown', email: 'michael.brown@company.com', role: '', lastActive: '' },
  { id: 'u4', name: 'Emma Wilson', email: 'emma.wilson@company.com', role: '', lastActive: '' },
];

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  lastActive: string;
  isPrimary?: boolean;
}


export default function SettingsPage() {
  const router = useRouter();
  
  // Corporate account form state
  const [companyName, setCompanyName] = useState(corporateAccount.companyName);
  const [email, setEmail] = useState(corporateAccount.email);
  const [phone, setPhone] = useState(corporateAccount.phone);
  const [address, setAddress] = useState(corporateAccount.address);
  const [website, setWebsite] = useState(corporateAccount.website);

  // User management state
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showEditPermissions, setShowEditPermissions] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: ''
  });

  // User management functions
  const handleMakePrimary = (userId: string) => {
    console.log('Making user primary:', userId);
    setUsers(users.map(user => ({
      ...user,
      isPrimary: user.id === userId
    })));
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (value.length > 2) {
      const existingUserIds = users.map(u => u.id);
      const results = availableUsers.filter(user => 
        !existingUserIds.includes(user.id) &&
        (user.name.toLowerCase().includes(value.toLowerCase()) || 
         user.email.toLowerCase().includes(value.toLowerCase()))
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    setSearchTerm(user.name);
    setSearchResults([]);
  };

  const handleCreateNew = () => {
    setIsCreatingNew(true);
    setNewUser({ name: '', email: searchTerm, role: '' });
  };

  const handleAddUser = () => {
    if (selectedUser) {
      const userToAdd = {
        ...selectedUser,
        role: newUser.role,
        lastActive: new Date().toISOString(),
        isPrimary: false
      };
      setUsers([...users, userToAdd]);
      console.log('Adding existing user:', userToAdd);
    } else if (isCreatingNew) {
      const userToAdd = {
        id: `new-${Date.now()}`,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        lastActive: new Date().toISOString(),
        isPrimary: false
      };
      setUsers([...users, userToAdd]);
      console.log('Creating and adding new user:', userToAdd);
    }
    resetForm();
  };

  const handleEditPermissions = (user: User) => {
    setEditingUser(user);
    setNewUser({ name: user.name, email: user.email, role: user.role });
    setShowEditPermissions(true);
  };

  const handleUpdatePermissions = () => {
    if (editingUser) {
      setUsers(users.map(user => 
        user.id === editingUser.id 
          ? { ...user, role: newUser.role }
          : user
      ));
      console.log('Updating permissions for user:', editingUser.id, 'new role:', newUser.role);
    }
    resetEditForm();
  };

  const handleRemoveUser = (userId: string) => {
    setUsers(users.filter(user => user.id !== userId));
    console.log('Removing user:', userId);
  };

  const resetForm = () => {
    setSearchTerm('');
    setSearchResults([]);
    setSelectedUser(null);
    setIsCreatingNew(false);
    setNewUser({ name: '', email: '', role: '' });
    setShowAddUser(false);
  };

  const resetEditForm = () => {
    setEditingUser(null);
    setNewUser({ name: '', email: '', role: '' });
    setShowEditPermissions(false);
  };


  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      {/* Account Details Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Corporate Account Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company Logo */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="h-24 w-24 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
                <span className="text-2xl font-semibold text-gray-600 dark:text-gray-300">
                  {companyName.split(' ').map(word => word[0]).join('').substring(0, 2)}
                </span>
              </div>
              <Button
                size="icon"
                variant="secondary"
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-lg"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <h3 className="font-semibold">{companyName}</h3>
              <p className="text-sm text-muted-foreground">Corporate Account</p>
            </div>
          </div>

          {/* Company Name */}
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* Website */}
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="www.example.com"
            />
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address">Business Address</Label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {/* Additional Info */}
          <div className="pt-4 border-t space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Account Created</span>
              <span>{new Date(corporateAccount.joinDate).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Management Section */}
      <Card>
        <CardHeader>
          <div className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Management
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Users with access to this corporate account
              </p>
            </div>
            <Button onClick={() => setShowAddUser(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {users.map((user) => (
              <Card key={user.id} className="hover:shadow-md transition-all duration-200 hover:scale-[1.01] cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <User className="h-5 w-5 text-primary group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-900 group-hover:text-primary transition-colors">{user.name}</p>
                          {user.isPrimary && (
                            <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200 group-hover:bg-blue-100 group-hover:border-blue-300 transition-colors">
                              <Crown className="h-3 w-3 mr-1" />
                              Primary
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">{user.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">{user.role}</p>
                        <p className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">Last active {formatDate(user.lastActive)}</p>
                      </div>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="opacity-70 group-hover:opacity-100 hover:bg-primary/10 hover:text-primary transition-all">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditPermissions(user)}>
                            Edit Permissions
                          </DropdownMenuItem>
                          {!user.isPrimary && (
                            <DropdownMenuItem onClick={() => handleMakePrimary(user.id)}>
                              <Crown className="h-4 w-4 mr-2" />
                              Make Primary User
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => handleRemoveUser(user.id)}
                          >
                            Remove Access
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {users.length === 0 && (
              <Card>
                <CardContent className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No users have access to this account yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Click "Add User" to grant someone access</p>
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-2 mt-8">
        <Button variant="outline">
          Cancel
        </Button>
        <Button>
          Save Changes
        </Button>
      </div>

      {/* Add User Dialog */}
      <Dialog open={showAddUser} onOpenChange={(open) => open ? setShowAddUser(true) : resetForm()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add User to Account</DialogTitle>
            <DialogDescription>
              Search for an existing user or create a new account to grant access to this corporate account.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {!isCreatingNew && !selectedUser && (
              <>
                {/* Search Input */}
                <div className="space-y-2">
                  <Label htmlFor="search">Search for user</Label>
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Enter name or email..."
                    className="w-full"
                  />
                </div>

                {/* Search Results */}
                {searchResults.length > 0 && (
                  <div className="border rounded-lg max-h-48 overflow-y-auto">
                    {searchResults.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                        onClick={() => handleSelectUser(user)}
                      >
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* No results found */}
                {searchTerm.length > 2 && searchResults.length === 0 && (
                  <div className="text-center py-4 border rounded-lg bg-gray-50">
                    <p className="text-sm text-gray-600 mb-2">No existing user found</p>
                    <Button variant="outline" size="sm" onClick={handleCreateNew}>
                      Create new user with "{searchTerm}"
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* Selected User - Role Selection */}
            {selectedUser && !isCreatingNew && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{selectedUser.name}</p>
                    <p className="text-xs text-gray-500">{selectedUser.email}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role">Select Role</Label>
                  <Select value={newUser.role} onValueChange={(value) => setNewUser(prev => ({ ...prev, role: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Create New User Form */}
            {isCreatingNew && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newName">Full Name</Label>
                  <Input
                    id="newName"
                    value={newUser.name}
                    onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter full name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newEmail">Email</Label>
                  <Input
                    id="newEmail"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter email address"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newRole">Role</Label>
                  <Select value={newUser.role} onValueChange={(value) => setNewUser(prev => ({ ...prev, role: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={resetForm}>
              Cancel
            </Button>
            {(selectedUser || isCreatingNew) && (
              <Button 
                type="button" 
                onClick={handleAddUser}
                disabled={
                  (selectedUser && !newUser.role) || 
                  (isCreatingNew && (!newUser.name || !newUser.email || !newUser.role))
                }
              >
                {isCreatingNew ? 'Create & Add User' : 'Add User'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Permissions Dialog */}
      <Dialog open={showEditPermissions} onOpenChange={(open) => open ? setShowEditPermissions(true) : resetEditForm()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User Permissions</DialogTitle>
            <DialogDescription>
              Update the role and permissions for this user's access to the account.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {editingUser && (
              <>
                {/* User Info */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{editingUser.name}</p>
                    <p className="text-sm text-gray-500">{editingUser.email}</p>
                  </div>
                </div>

                {/* Current Role */}
                <div className="space-y-2">
                  <Label>Current Role: <span className="font-medium">{editingUser.role}</span></Label>
                </div>

                {/* New Role Selection */}
                <div className="space-y-2">
                  <Label htmlFor="editRole">Update Role</Label>
                  <Select value={newUser.role} onValueChange={(value) => setNewUser(prev => ({ ...prev, role: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select new role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Role Descriptions */}
                <div className="space-y-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                  <p className="font-medium">Role Permissions:</p>
                  <ul className="space-y-1 text-xs">
                    <li><strong>Admin:</strong> Full access to manage account and users</li>
                    <li><strong>Viewer:</strong> Read-only access to account information</li>
                  </ul>
                </div>
              </>
            )}
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={resetEditForm}>
              Cancel
            </Button>
            <Button 
              type="button" 
              onClick={handleUpdatePermissions}
              disabled={!newUser.role || newUser.role === editingUser?.role}
            >
              Update Permissions
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}