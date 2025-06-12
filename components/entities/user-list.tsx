"use client";

import { useState } from 'react';
import { Users, Plus, MoreHorizontal, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatDate } from '@/lib/utils';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  lastActive: string;
  isPrimary?: boolean;
}

interface UserListProps {
  users: User[];
  entityId: string;
}

export default function UserList({ users, entityId }: UserListProps) {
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

  const handleMakePrimary = (userId: string) => {
    console.log('Making user primary client:', userId, 'for entity:', entityId);
    // In a real application, this would make an API call to update the primary client
  };

  // Mock existing users database (in real app, this would be an API call)
  const mockUsers = [
    { id: 'u1', name: 'John Smith', email: 'john.smith@company.com', role: '', lastActive: '' },
    { id: 'u2', name: 'Sarah Johnson', email: 'sarah.johnson@company.com', role: '', lastActive: '' },
    { id: 'u3', name: 'Michael Brown', email: 'michael.brown@company.com', role: '', lastActive: '' },
    { id: 'u4', name: 'Emma Wilson', email: 'emma.wilson@company.com', role: '', lastActive: '' },
  ];

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (value.length > 2) {
      // Filter existing users that aren't already added to this entity
      const existingUserIds = users.map(u => u.id);
      const results = mockUsers.filter(user => 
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
      // Add existing user with selected role
      console.log('Adding existing user:', selectedUser, 'with role:', newUser.role, 'to entity:', entityId);
    } else if (isCreatingNew) {
      // Create and add new user
      console.log('Creating and adding new user:', newUser, 'to entity:', entityId);
    }
    
    // Reset form and close dialog
    resetForm();
  };

  const handleEditPermissions = (user: User) => {
    setEditingUser(user);
    setNewUser({ name: user.name, email: user.email, role: user.role });
    setShowEditPermissions(true);
  };

  const handleUpdatePermissions = () => {
    if (editingUser) {
      console.log('Updating permissions for user:', editingUser.id, 'new role:', newUser.role);
      // Here you would typically make an API call to update the user's role
    }
    resetEditForm();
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
    <div className="space-y-6">
      <div className="flex flex-row items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Entity Users
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Users with access to this entity
          </p>
        </div>
        <Button onClick={() => setShowAddUser(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>
      
      <div className="grid gap-4">
        {users.map((user) => (
          <Card key={user.id} className="hover:shadow-md transition-all duration-200 hover:scale-[1.01] cursor-pointer group">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Users className="h-5 w-5 text-primary group-hover:text-primary transition-colors" />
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
                          Make Primary Client
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-destructive">Remove Access</DropdownMenuItem>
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
              <p className="text-muted-foreground">No users have access to this entity yet</p>
              <p className="text-sm text-muted-foreground mt-1">Click "Add User" to grant someone access</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add User Dialog */}
      <Dialog open={showAddUser} onOpenChange={(open) => open ? setShowAddUser(true) : resetForm()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add User to Entity</DialogTitle>
            <DialogDescription>
              Search for an existing user or create a new account to grant access to this entity.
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
                          <Users className="h-4 w-4 text-primary" />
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
                    <Users className="h-4 w-4 text-primary" />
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
                      <SelectItem value="Editor">Editor</SelectItem>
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
                      <SelectItem value="Editor">Editor</SelectItem>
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
              Update the role and permissions for this user's access to the entity.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {editingUser && (
              <>
                {/* User Info */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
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
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Role Descriptions */}
                <div className="space-y-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                  <p className="font-medium">Role Permissions:</p>
                  <ul className="space-y-1 text-xs">
                    <li><strong>Admin:</strong> Full access to manage entity and users</li>
                    <li><strong>Editor:</strong> Can edit entity information and documents</li>
                    <li><strong>Viewer:</strong> Read-only access to entity information</li>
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