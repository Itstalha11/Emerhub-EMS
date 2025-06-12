"use client";

import { useState } from 'react';
import { 
  Building2, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  MapPin, 
  Mail, 
  Phone,
  ExternalLink,
  TrendingUp,
  Globe,
  User,
  FileText,
  Upload,
  Edit,
  Activity,
  Save,
  X
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { formatDate, getStatusBadgeVariant, getStatusBadgeClass } from '@/lib/utils';

// Type definitions
interface ComplianceItem {
  id: string;
  name: string;
  status: string;
  dueDate: string;
  service: string;
  priority: string;
}

interface Shareholder {
  name: string;
  percentage: number;
}

interface EntityData {
  id: string;
  name: string;
  status: string;
  registrationNumber: string;
  taxId: string;
  type: string;
  registrationDate: string;
  country: string;
  registrationAddress: string;
  complianceItems?: ComplianceItem[];
  shareholders?: Shareholder[];
  [key: string]: any;
}

interface EntityOverviewProps {
  entity: EntityData;
}

export function EntityOverview({ entity }: EntityOverviewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedEntity, setEditedEntity] = useState(entity);
  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [editedCompanyDetails, setEditedCompanyDetails] = useState({
    registrationAddress: entity.registrationAddress || '',
    email: 'contact@ptemerhubindonesia.com',
    phone: '+62 812 3456 7890'
  });
  const [isEditingTeams, setIsEditingTeams] = useState(false);
  const [editedTeams, setEditedTeams] = useState({
    clientOwner: { name: 'John Smith', email: 'john.smith@client.com', role: 'Client Owner' },
    projectOwner: { name: 'Sarah Johnson', email: 'sarah.johnson@emerhub.com', role: 'Project Owner' }
  });
  const [clientOwnerOpen, setClientOwnerOpen] = useState(false);
  const [projectOwnerOpen, setProjectOwnerOpen] = useState(false);

  // Mock users database for team member search
  const mockUsers = [
    { id: 'u1', name: 'John Smith', email: 'john.smith@client.com', company: 'Client' },
    { id: 'u2', name: 'Emily Wong', email: 'emily.wong@client.com', company: 'Client' },
    { id: 'u3', name: 'Sarah Johnson', email: 'sarah.johnson@emerhub.com', company: 'Emerhub' },
    { id: 'u4', name: 'Michael Chen', email: 'michael.chen@emerhub.com', company: 'Emerhub' },
    { id: 'u5', name: 'David Park', email: 'david.park@emerhub.com', company: 'Emerhub' },
    { id: 'u6', name: 'Lisa Brown', email: 'lisa.brown@client.com', company: 'Client' },
  ];

  // Get upcoming compliance items (next 3)
  const upcomingCompliance = entity.complianceItems
    ?.filter((item: ComplianceItem) => item.status === 'upcoming')
    ?.slice(0, 3) || [];
  
  // Get ownership breakdown
  const totalOwnership = entity.shareholders?.reduce((sum: number, shareholder: Shareholder) => sum + shareholder.percentage, 0) || 0;

  const handleEdit = () => {
    setIsEditing(true);
    setEditedEntity({ ...entity });
  };

  const handleSave = () => {
    console.log('Saving entity data:', editedEntity);
    // In a real application, this would make an API call to update the entity
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedEntity({ ...entity });
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedEntity((prev: EntityData) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleEditCompany = () => {
    setIsEditingCompany(true);
  };

  const handleSaveCompany = () => {
    console.log('Saving company details:', editedCompanyDetails);
    // In a real application, this would make an API call to update the company details
    setIsEditingCompany(false);
  };

  const handleCancelCompany = () => {
    setEditedCompanyDetails({
      registrationAddress: entity.registrationAddress || '',
      email: 'contact@ptemerhubindonesia.com',
      phone: '+62 812 3456 7890'
    });
    setIsEditingCompany(false);
  };

  const handleCompanyInputChange = (field: string, value: string) => {
    setEditedCompanyDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleEditTeams = () => {
    setIsEditingTeams(true);
  };

  const handleSaveTeams = () => {
    console.log('Saving team details:', editedTeams);
    // In a real application, this would make an API call to update the team details
    setIsEditingTeams(false);
  };

  const handleCancelTeams = () => {
    setEditedTeams({
      clientOwner: { name: 'John Smith', email: 'john.smith@client.com', role: 'Client Owner' },
      projectOwner: { name: 'Sarah Johnson', email: 'sarah.johnson@emerhub.com', role: 'Project Owner' }
    });
    setIsEditingTeams(false);
    setClientOwnerOpen(false);
    setProjectOwnerOpen(false);
  };

  const handleSelectUser = (user: any, role: 'clientOwner' | 'projectOwner') => {
    setEditedTeams(prev => ({
      ...prev,
      [role]: {
        name: user.name,
        email: user.email,
        role: role === 'clientOwner' ? 'Client Owner' : 'Project Owner'
      }
    }));
    
    if (role === 'clientOwner') {
      setClientOwnerOpen(false);
    } else {
      setProjectOwnerOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Entity Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Entity Information
                </CardTitle>
                {!isEditing ? (
                  <Button variant="ghost" size="sm" className="flex gap-2 items-center" onClick={handleEdit}>
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="flex gap-2 items-center" onClick={handleCancel}>
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                    <Button variant="default" size="sm" className="flex gap-2 items-center" onClick={handleSave}>
                      <Save className="h-4 w-4" />
                      Save
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Registration Number</p>
                  {isEditing ? (
                    <Input
                      value={editedEntity.registrationNumber}
                      onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                      className="font-medium"
                    />
                  ) : (
                    <p className="font-medium">{entity.registrationNumber}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tax ID</p>
                  {isEditing ? (
                    <Input
                      value={editedEntity.taxId}
                      onChange={(e) => handleInputChange('taxId', e.target.value)}
                      className="font-medium"
                    />
                  ) : (
                    <p className="font-medium">{entity.taxId}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Entity Type</p>
                  {isEditing ? (
                    <Select
                      value={editedEntity.type}
                      onValueChange={(value) => handleInputChange('type', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PT (Limited Liability)">PT (Limited Liability)</SelectItem>
                        <SelectItem value="LLC">LLC</SelectItem>
                        <SelectItem value="Corporation">Corporation</SelectItem>
                        <SelectItem value="Partnership">Partnership</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="font-medium">{entity.type}</p>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Incorporation Date</p>
                  {isEditing ? (
                    <Input
                      type="date"
                      value={editedEntity.registrationDate}
                      onChange={(e) => handleInputChange('registrationDate', e.target.value)}
                      className="font-medium"
                    />
                  ) : (
                    <p className="font-medium">{formatDate(entity.registrationDate)}</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jurisdiction</p>
                  {isEditing ? (
                    <Select
                      value={editedEntity.country}
                      onValueChange={(value) => handleInputChange('country', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Indonesia">Indonesia</SelectItem>
                        <SelectItem value="Vietnam">Vietnam</SelectItem>
                        <SelectItem value="Singapore">Singapore</SelectItem>
                        <SelectItem value="Malaysia">Malaysia</SelectItem>
                        <SelectItem value="Philippines">Philippines</SelectItem>
                        <SelectItem value="United Arab Emirates">United Arab Emirates</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{entity.country}</span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {isEditing ? (
                    <Select
                      value={editedEntity.status}
                      onValueChange={(value) => handleInputChange('status', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="registered">Registered</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Badge 
                      variant={getStatusBadgeVariant(entity.status)}
                      className={`${getStatusBadgeClass(entity.status)}`}
                    >
                      {entity.status}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ownership Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Ownership Structure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {entity.shareholders?.map((shareholder: Shareholder, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{shareholder.name}</p>
                        <p className="text-xs text-muted-foreground">Shareholder</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{shareholder.percentage}%</p>
                    </div>
                  </div>
                ))}
                {totalOwnership < 100 && (
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="text-sm">Unallocated</span>
                    <span className="font-medium">{100 - totalOwnership}%</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>


          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Upcoming Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingCompliance.length > 0 ? (
                <div className="space-y-3">
                  {upcomingCompliance.map((item: ComplianceItem, index: number) => (
                    <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0">
                      <div className="mt-0.5">
                        <AlertTriangle className="h-4 w-4 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(item.dueDate)}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {item.service}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <ExternalLink className="h-3 w-3 mr-2" />
                    View All Tasks
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm text-muted-foreground">No upcoming tasks</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Contact Details - Sticky */}
          <div className="sticky top-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Contact Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Company Details */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-muted-foreground">Company Details</h4>
                    {!isEditingCompany ? (
                      <Button variant="ghost" size="sm" className="flex gap-1 items-center h-6 px-2" onClick={handleEditCompany}>
                        <Edit className="h-3 w-3" />
                        <span className="text-xs">Edit</span>
                      </Button>
                    ) : (
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="flex gap-1 items-center h-6 px-2" onClick={handleCancelCompany}>
                          <X className="h-3 w-3" />
                          <span className="text-xs">Cancel</span>
                        </Button>
                        <Button variant="default" size="sm" className="flex gap-1 items-center h-6 px-2" onClick={handleSaveCompany}>
                          <Save className="h-3 w-3" />
                          <span className="text-xs">Save</span>
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Registered Address</p>
                        {isEditingCompany ? (
                          <Textarea
                            value={editedCompanyDetails.registrationAddress}
                            onChange={(e) => handleCompanyInputChange('registrationAddress', e.target.value)}
                            className="text-sm mt-1"
                            rows={2}
                          />
                        ) : (
                          <p className="text-sm text-muted-foreground">{entity.registrationAddress}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Email</p>
                        {isEditingCompany ? (
                          <Input
                            type="email"
                            value={editedCompanyDetails.email}
                            onChange={(e) => handleCompanyInputChange('email', e.target.value)}
                            className="text-sm mt-1"
                          />
                        ) : (
                          <p className="text-sm text-muted-foreground">contact@ptemerhubindonesia.com</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Phone</p>
                        {isEditingCompany ? (
                          <Input
                            type="tel"
                            value={editedCompanyDetails.phone}
                            onChange={(e) => handleCompanyInputChange('phone', e.target.value)}
                            className="text-sm mt-1"
                          />
                        ) : (
                          <p className="text-sm text-muted-foreground">+62 812 3456 7890</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Teams */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-muted-foreground">Teams</h4>
                    {!isEditingTeams ? (
                      <Button variant="ghost" size="sm" className="flex gap-1 items-center h-6 px-2" onClick={handleEditTeams}>
                        <Edit className="h-3 w-3" />
                        <span className="text-xs">Edit</span>
                      </Button>
                    ) : (
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="flex gap-1 items-center h-6 px-2" onClick={handleCancelTeams}>
                          <X className="h-3 w-3" />
                          <span className="text-xs">Cancel</span>
                        </Button>
                        <Button variant="default" size="sm" className="flex gap-1 items-center h-6 px-2" onClick={handleSaveTeams}>
                          <Save className="h-3 w-3" />
                          <span className="text-xs">Save</span>
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    {/* Client Owner */}
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        {isEditingTeams ? (
                          <Popover open={clientOwnerOpen} onOpenChange={setClientOwnerOpen}>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={clientOwnerOpen}
                                className="w-full justify-between text-left"
                              >
                                <div>
                                  <p className="text-sm font-medium">{editedTeams.clientOwner.name}</p>
                                  <p className="text-xs text-muted-foreground">{editedTeams.clientOwner.email}</p>
                                </div>
                                <Edit className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[300px] p-0">
                              <Command>
                                <CommandInput placeholder="Search users..." className="h-9" />
                                <CommandList>
                                  <CommandEmpty>No users found.</CommandEmpty>
                                  <CommandGroup>
                                    {mockUsers.map((user) => (
                                      <CommandItem
                                        key={user.id}
                                        value={user.name}
                                        onSelect={() => handleSelectUser(user, 'clientOwner')}
                                      >
                                        <div className="flex items-center gap-2 w-full">
                                          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                            <User className="h-4 w-4 text-blue-600" />
                                          </div>
                                          <div className="flex-1">
                                            <p className="text-sm font-medium">{user.name}</p>
                                            <p className="text-xs text-muted-foreground">{user.email}</p>
                                            <p className="text-xs text-muted-foreground">{user.company}</p>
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
                          <div>
                            <p className="text-sm font-medium">John Smith</p>
                            <p className="text-xs text-muted-foreground">Client Owner</p>
                            <p className="text-xs text-muted-foreground">john.smith@client.com</p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Project Owner */}
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                        <User className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        {isEditingTeams ? (
                          <Popover open={projectOwnerOpen} onOpenChange={setProjectOwnerOpen}>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={projectOwnerOpen}
                                className="w-full justify-between text-left"
                              >
                                <div>
                                  <p className="text-sm font-medium">{editedTeams.projectOwner.name}</p>
                                  <p className="text-xs text-muted-foreground">{editedTeams.projectOwner.email}</p>
                                </div>
                                <Edit className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[300px] p-0">
                              <Command>
                                <CommandInput placeholder="Search users..." className="h-9" />
                                <CommandList>
                                  <CommandEmpty>No users found.</CommandEmpty>
                                  <CommandGroup>
                                    {mockUsers.map((user) => (
                                      <CommandItem
                                        key={user.id}
                                        value={user.name}
                                        onSelect={() => handleSelectUser(user, 'projectOwner')}
                                      >
                                        <div className="flex items-center gap-2 w-full">
                                          <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                                            <User className="h-4 w-4 text-green-600" />
                                          </div>
                                          <div className="flex-1">
                                            <p className="text-sm font-medium">{user.name}</p>
                                            <p className="text-xs text-muted-foreground">{user.email}</p>
                                            <p className="text-xs text-muted-foreground">{user.company}</p>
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
                          <div>
                            <p className="text-sm font-medium">Sarah Johnson</p>
                            <p className="text-xs text-muted-foreground">Project Owner</p>
                            <p className="text-xs text-muted-foreground">sarah.johnson@emerhub.com</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary Contact */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Primary Contact</h4>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <User className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Mike Williams</p>
                      <p className="text-xs text-muted-foreground">Primary Contact</p>
                      <p className="text-xs text-muted-foreground">mike.williams@emerhub.com</p>
                      <p className="text-xs text-muted-foreground">+62 812 3456 7891</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}