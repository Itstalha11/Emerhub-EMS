"use client";

import { useState } from "react";
import { format } from "date-fns";
import { User, Building2, Globe, ExternalLink, Users, Edit, Save, X, Crown, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

interface Contact {
  id: string;
  name: string;
  email: string;
  isPrimary: boolean;
  avatar: string;
}

interface ProjectSidebarProps {
  project: any;
}

export function ProjectSidebar({ project }: ProjectSidebarProps) {
  // Mock account and contacts data - defined first
  const mockAccount = {
    id: "acc1",
    name: "Tech Global Ventures",
    email: "info@techglobalventures.com"
  };
  
  const mockContacts: Contact[] = [
    { id: "contact1", name: "John Smith", email: "john@techglobalventures.com", isPrimary: true, avatar: "JS" },
    { id: "contact2", name: "Emily Wong", email: "emily@techglobalventures.com", isPrimary: false, avatar: "EW" }
  ];

  // State definitions
  const [isEditingTeam, setIsEditingTeam] = useState(false);
  const [projectOwnerOpen, setProjectOwnerOpen] = useState(false);
  const [clientOwnerOpen, setClientOwnerOpen] = useState(false);
  const [editedTeam, setEditedTeam] = useState({
    projectOwner: { id: "u1", name: project.assignedTo || "Jane Doe", email: "jane@emerhub.com" },
    clientOwner: { id: "u2", name: "Robert Chen", email: "robert@example.com" }
  });
  const [isEditingContacts, setIsEditingContacts] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>(mockContacts);
  const [contactSearchOpen, setContactSearchOpen] = useState(false);
  
  // Mock users for team selection
  const mockUsers = [
    { id: "u1", name: "Jane Doe", email: "jane@emerhub.com", company: "Emerhub", avatar: "JD" },
    { id: "u2", name: "Robert Chen", email: "robert@example.com", company: "Client Co", avatar: "RC" },
    { id: "u3", name: "Sarah Johnson", email: "sarah@emerhub.com", company: "Emerhub", avatar: "SJ" },
    { id: "u4", name: "Michael Park", email: "michael@emerhub.com", company: "Emerhub", avatar: "MP" },
    { id: "u5", name: "Emily Davis", email: "emily@clientco.com", company: "Client Co", avatar: "ED" },
    { id: "u6", name: "David Wilson", email: "david@clientco.com", company: "Client Co", avatar: "DW" },
  ];
  

  // Team editing handlers
  const handleEditTeam = () => {
    setIsEditingTeam(true);
  };

  const handleSaveTeam = () => {
    // In a real app, this would save to backend
    setIsEditingTeam(false);
  };

  const handleCancelTeam = () => {
    // Reset to original values
    setEditedTeam({
      projectOwner: { id: "u1", name: project.assignedTo || "Jane Doe", email: "jane@emerhub.com" },
      clientOwner: { id: "u2", name: "Robert Chen", email: "robert@example.com" }
    });
    setIsEditingTeam(false);
  };

  const handleSelectUser = (user: any, role: 'projectOwner' | 'clientOwner') => {
    setEditedTeam(prev => ({
      ...prev,
      [role]: user
    }));
    if (role === 'projectOwner') {
      setProjectOwnerOpen(false);
    } else {
      setClientOwnerOpen(false);
    }
  };

  // Contact editing handlers
  const handleEditContacts = () => {
    setIsEditingContacts(true);
  };

  const handleSaveContacts = () => {
    // In a real app, this would save to backend
    setIsEditingContacts(false);
  };

  const handleCancelContacts = () => {
    // Reset to original values
    setSelectedContacts(mockContacts);
    setIsEditingContacts(false);
  };

  const handleContactSelect = (contact: Contact) => {
    if (!selectedContacts.some(c => c.id === contact.id)) {
      setSelectedContacts([...selectedContacts, contact]);
    }
    setContactSearchOpen(false);
  };

  const removeContact = (contactId: string) => {
    // Prevent removing the last contact or primary contact if it's the only one
    if (selectedContacts.length > 1) {
      setSelectedContacts(selectedContacts.filter(contact => contact.id !== contactId));
    }
  };

  // Get available contacts for selection
  const availableContacts = mockContacts.filter(
    contact => !selectedContacts.some(c => c.id === contact.id)
  );
  
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6">
          {/* Account Section */}
          <div className="space-y-4 pb-6 border-b">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>Account</span>
            </div>
            <div className="pl-6">
              <p className="font-semibold">{mockAccount.name}</p>
              <p className="text-sm text-muted-foreground">{mockAccount.email}</p>
            </div>
          </div>
          
          {/* Contacts Section */}
          <div className="space-y-4 py-6 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>Contacts ({selectedContacts.length})</span>
              </div>
              {!isEditingContacts ? (
                <Button variant="ghost" size="sm" className="flex gap-1 items-center h-7 px-2" onClick={handleEditContacts}>
                  <Edit className="h-3 w-3" />
                  <span className="text-xs">Edit</span>
                </Button>
              ) : (
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="flex gap-1 items-center h-7 px-2" onClick={handleCancelContacts}>
                    <X className="h-3 w-3" />
                    <span className="text-xs">Cancel</span>
                  </Button>
                  <Button variant="default" size="sm" className="flex gap-1 items-center h-7 px-2" onClick={handleSaveContacts}>
                    <Save className="h-3 w-3" />
                    <span className="text-xs">Save</span>
                  </Button>
                </div>
              )}
            </div>
            <div className="space-y-3 pl-6">
              {isEditingContacts ? (
                <>
                  {/* Selected Contacts with Remove Option */}
                  {selectedContacts.map(contact => (
                    <div key={contact.id} className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" alt={contact.name} />
                        <AvatarFallback className="text-xs bg-primary text-primary-foreground">{contact.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium truncate">{contact.name}</p>
                          {contact.isPrimary && (
                            <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                              <Crown className="h-3 w-3 mr-1" />
                              Primary
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{contact.email}</p>
                      </div>
                      {/* Only allow removing non-primary contact if there are multiple contacts */}
                      {selectedContacts.length > 1 && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 w-6 p-0 rounded-full hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400" 
                          onClick={() => removeContact(contact.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  
                  {/* Add Contact Button */}
                  {availableContacts.length > 0 && (
                    <Popover open={contactSearchOpen} onOpenChange={setContactSearchOpen}>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="w-full justify-start h-9 mt-2"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add additional contacts
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[300px] p-0">
                        <Command>
                          <CommandList>
                            <CommandGroup heading={`Available contacts from ${mockAccount.name}`}>
                              {availableContacts.map((contact) => (
                                <CommandItem
                                  key={contact.id}
                                  value={contact.id}
                                  onSelect={() => handleContactSelect(contact)}
                                >
                                  <div className="flex items-center gap-2 w-full">
                                    <Avatar className="h-6 w-6">
                                      <AvatarImage src="" alt={contact.name} />
                                      <AvatarFallback className="text-xs">{contact.avatar}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{contact.name}</p>
                                      <p className="text-xs text-muted-foreground">{contact.email}</p>
                                    </div>
                                  </div>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  )}
                </>
              ) : (
                /* View Mode */
                selectedContacts.map(contact => (
                  <div key={contact.id} className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="" alt={contact.name} />
                      <AvatarFallback className="text-xs bg-primary text-primary-foreground">{contact.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium truncate">{contact.name}</p>
                        {contact.isPrimary && (
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800">
                            <Crown className="h-3 w-3 mr-1" />
                            Primary
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{contact.email}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* Project Details */}
          <div className="space-y-4 py-6 border-b">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Globe className="h-4 w-4" />
              <span>Project Details</span>
            </div>
            <div className="space-y-3 pl-6">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Entity</p>
                <p className="text-sm font-medium">{project.entity}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Market</p>
                <p className="text-sm font-medium">{project.market}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Service</p>
                <p className="text-sm font-medium">{project.serviceTemplate}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Start Date</p>
                <p className="text-sm font-medium">{format(project.startDate, "MMM d, yyyy")}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">End Date</p>
                <p className="text-sm font-medium">{format(project.endDate, "MMM d, yyyy")}</p>
              </div>
            </div>
          </div>
          
          {/* Team */}
          <div className="space-y-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Team</span>
              </div>
              {!isEditingTeam ? (
                <Button variant="ghost" size="sm" className="flex gap-1 items-center h-7 px-2" onClick={handleEditTeam}>
                  <Edit className="h-3 w-3" />
                  <span className="text-xs">Edit</span>
                </Button>
              ) : (
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="flex gap-1 items-center h-7 px-2" onClick={handleCancelTeam}>
                    <X className="h-3 w-3" />
                    <span className="text-xs">Cancel</span>
                  </Button>
                  <Button variant="default" size="sm" className="flex gap-1 items-center h-7 px-2" onClick={handleSaveTeam}>
                    <Save className="h-3 w-3" />
                    <span className="text-xs">Save</span>
                  </Button>
                </div>
              )}
            </div>
            <div className="space-y-3 pl-6">
              {/* Project Owner */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Project Owner</p>
                {isEditingTeam ? (
                  <Popover open={projectOwnerOpen} onOpenChange={setProjectOwnerOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={projectOwnerOpen}
                        className="w-full justify-between text-left h-auto py-2"
                      >
                        <div>
                          <p className="text-sm font-medium">{editedTeam.projectOwner.name}</p>
                          <p className="text-xs text-muted-foreground">{editedTeam.projectOwner.email}</p>
                        </div>
                        <Edit className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[280px] p-0">
                      <Command>
                        <CommandInput placeholder="Search team members..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No team members found.</CommandEmpty>
                          <CommandGroup>
                            {mockUsers.filter(u => u.company === "Emerhub").map((user) => (
                              <CommandItem
                                key={user.id}
                                value={user.name}
                                onSelect={() => handleSelectUser(user, 'projectOwner')}
                              >
                                <div className="flex items-center gap-2 w-full">
                                  <Avatar className="h-8 w-8">
                                    <AvatarFallback className="text-xs">{user.avatar}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <p className="text-sm font-medium">{user.name}</p>
                                    <p className="text-xs text-muted-foreground">{user.email}</p>
                                  </div>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                ) : (
                  <>
                    <p className="text-sm font-medium">{editedTeam.projectOwner.name}</p>
                    <p className="text-xs text-muted-foreground">{editedTeam.projectOwner.email}</p>
                  </>
                )}
              </div>
              
              {/* Client Owner */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Client Owner</p>
                {isEditingTeam ? (
                  <Popover open={clientOwnerOpen} onOpenChange={setClientOwnerOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={clientOwnerOpen}
                        className="w-full justify-between text-left h-auto py-2"
                      >
                        <div>
                          <p className="text-sm font-medium">{editedTeam.clientOwner.name}</p>
                          <p className="text-xs text-muted-foreground">{editedTeam.clientOwner.email}</p>
                        </div>
                        <Edit className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[280px] p-0">
                      <Command>
                        <CommandInput placeholder="Search client contacts..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No client contacts found.</CommandEmpty>
                          <CommandGroup>
                            {mockUsers.filter(u => u.company === "Client Co").map((user) => (
                              <CommandItem
                                key={user.id}
                                value={user.name}
                                onSelect={() => handleSelectUser(user, 'clientOwner')}
                              >
                                <div className="flex items-center gap-2 w-full">
                                  <Avatar className="h-8 w-8">
                                    <AvatarFallback className="text-xs">{user.avatar}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <p className="text-sm font-medium">{user.name}</p>
                                    <p className="text-xs text-muted-foreground">{user.email}</p>
                                  </div>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                ) : (
                  <>
                    <p className="text-sm font-medium">{editedTeam.clientOwner.name}</p>
                    <p className="text-xs text-muted-foreground">{editedTeam.clientOwner.email}</p>
                  </>
                )}
              </div>
            </div>
          </div>
          
        </CardContent>
      </Card>
      
      {/* Action Buttons Card */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Building2 className="mr-2 h-4 w-4" />
            View Entity Details
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <ExternalLink className="mr-2 h-4 w-4" />
            View in HubSpot
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}