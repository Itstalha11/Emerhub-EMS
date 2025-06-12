'use client';

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, FileText, User, UserPlus, Check, ChevronsUpDown, Upload, X, Paperclip, Eye, Download, CheckCircle2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Type definitions
interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  file: File;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  type: "generic" | "application";
  assignedTo: "Emerhub" | "Client";
  duration: number;
  completed: boolean;
  inProgress?: boolean;
  hasClientSubmission?: boolean;
  clientSubmission?: {
    id: string;
    submittedAt: Date;
    clientName: string;
    clientAvatar: string;
    requiredData: string;
    files: {
      id: string;
      name: string;
      type: string;
      size: string;
      url: string;
    }[];
  };
}

interface TaskItemProps {
  task: Task;
}

// Sample team members
const TEAM_MEMBERS: TeamMember[] = [
  { id: "user1", name: "Sarah Johnson", role: "Project Manager", avatar: "SJ" },
  { id: "user2", name: "Michael Chen", role: "Legal Specialist", avatar: "MC" },
  { id: "user3", name: "Robert Kim", role: "Tax Consultant", avatar: "RK" },
  { id: "user4", name: "Emily Wong", role: "Document Specialist", avatar: "EW" },
  { id: "user5", name: "David Garcia", role: "Compliance Officer", avatar: "DG" },
];

export function TaskItem({ task }: TaskItemProps) {
  const [assignedUser, setAssignedUser] = useState<TeamMember | null>(null);
  const [open, setOpen] = useState(false);
  const [requiredData, setRequiredData] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [sendEmailNotification, setSendEmailNotification] = useState(true);
  const [activeTab, setActiveTab] = useState("submit");

  // Check if the task is in progress and assigned to Emerhub
  const showInputFields = task.inProgress && task.assignedTo === "Emerhub";
  // Check if the task has client submissions to review
  const showReviewTab = task.hasClientSubmission && !task.completed;

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    
    const newFiles = Array.from(e.target.files).map((file: File) => ({
      id: Math.random().toString(36).substring(7),
      name: file.name,
      type: file.type,
      size: formatFileSize(file.size),
      file: file
    }));
    
    setUploadedFiles([...uploadedFiles, ...newFiles]);
  };

  // Handle file drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).map((file: File) => ({
        id: Math.random().toString(36).substring(7),
        name: file.name,
        type: file.type,
        size: formatFileSize(file.size),
        file: file
      }));
      
      setUploadedFiles([...uploadedFiles, ...newFiles]);
    }
  };

  // Handle drag events
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Remove file
  const removeFile = (id: string) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== id));
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  // Handle checkbox change
  const handleEmailNotificationChange = (checked: boolean | "indeterminate") => {
    if (typeof checked === "boolean") {
      setSendEmailNotification(checked);
    }
  };

  return (
    <div className={cn(
      "bg-background rounded-md border transition-all duration-200 overflow-hidden",
      task.completed ? "border-green-200" : 
      task.inProgress ? "border-primary/20 shadow-sm" : "border-border",
      showInputFields && "shadow-md"
    )}>
      <div className="p-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div className={cn(
                "h-2 w-2 rounded-full",
                task.completed ? 'bg-green-500' : 
                task.inProgress ? 'bg-primary' : 'bg-gray-300'
              )}></div>
              <h5 className="font-medium text-foreground">{task.title}</h5>
              
              <Badge variant="outline" className={cn(
                "ml-2 text-xs",
                task.type === "generic" 
                  ? "bg-muted text-muted-foreground border-muted" 
                  : "bg-primary/10 text-primary border-primary/20"
              )}>
                {task.type === "generic" ? "Generic" : "Application"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1 ml-4">{task.description}</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-3 text-xs text-muted-foreground gap-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              <span>Assigned to: <span className={cn(
                "font-medium",
                task.assignedTo === "Emerhub" ? "text-primary" : "text-foreground"
              )}>{task.assignedTo}</span></span>
            </div>
            
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>Duration: {task.duration} day{task.duration !== 1 ? 's' : ''}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between sm:justify-end gap-3 mt-2 sm:mt-0">
            <span className={cn(
              "text-xs font-medium px-2 py-0.5 rounded-full",
              task.completed ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400" : 
              task.inProgress ? "bg-primary/10 text-primary" : 
              "bg-muted text-muted-foreground"
            )}>
              {task.completed ? "Completed" : task.inProgress ? "In Progress" : "Pending"}
            </span>
            
            {/* User assignment combobox - only for in-progress tasks */}
            {task.inProgress && !assignedUser && (
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="h-7 px-2 text-xs w-[140px] justify-between">
                    <div className="flex items-center">
                      <UserPlus className="h-3.5 w-3.5 mr-1" />
                      <span>Assign User</span>
                    </div>
                    <ChevronsUpDown className="h-3 w-3 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[240px] p-0">
                  <Command>
                    <CommandInput placeholder="Search team member..." className="h-9" />
                    <CommandList>
                      <CommandEmpty>No team member found.</CommandEmpty>
                      <CommandGroup>
                        {TEAM_MEMBERS.map((member) => (
                          <CommandItem
                            key={member.id}
                            value={member.name}
                            onSelect={() => {
                              setAssignedUser(member);
                              setOpen(false);
                            }}
                            className="py-2"
                          >
                            <div className="flex items-center w-full">
                              <div className="bg-primary/10 h-6 w-6 rounded-full flex items-center justify-center text-xs text-primary font-medium mr-2">
                                {member.avatar}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium">{member.name}</p>
                                <p className="text-xs text-muted-foreground">{member.role}</p>
                              </div>
                              <Check
                                className={cn(
                                  "h-4 w-4",
                                  assignedUser === member.id ? "opacity-100" : "opacity-0"
                                )}
                              />
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            )}
            
            {/* Show regular button for tasks that are not in progress */}
            {!task.inProgress && !task.completed && !assignedUser && (
              <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                <UserPlus className="h-3.5 w-3.5 mr-1" />
                Assign User
              </Button>
            )}
          </div>
        </div>
        
        {/* Show assigned user if one is selected */}
        {assignedUser && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 h-6 w-6 rounded-full flex items-center justify-center text-xs text-primary font-medium">
                  {assignedUser.avatar}
                </div>
                <div>
                  <div className="text-xs font-medium">{assignedUser.name}</div>
                  <div className="text-xs text-muted-foreground">{assignedUser.role}</div>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-6 w-6 p-0" 
                onClick={() => setAssignedUser(null)}
              >
                <X className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Tab switcher - Only show when the task has a client submission or is in progress for Emerhub */}
      {(showReviewTab || (showInputFields && !task.completed)) && (
        <div className="border-t border-border">
          <div className="p-1 bg-muted/30">
            <Tabs
              defaultValue={showReviewTab ? "review" : "submit"}
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <div className="flex justify-center">
                <TabsList className="grid grid-cols-2 bg-muted h-8">
                  <TabsTrigger 
                    value="submit" 
                    className={cn(
                      "text-xs h-7",
                      activeTab === "submit" ? "bg-background shadow-sm" : ""
                    )}
                  >
                    <Upload className="h-3 w-3 mr-1" />
                    Submit Data
                  </TabsTrigger>
                  <TabsTrigger 
                    value="review" 
                    className={cn(
                      "text-xs h-7",
                      activeTab === "review" ? "bg-background shadow-sm" : "",
                      !showReviewTab && "opacity-50 cursor-not-allowed"
                    )}
                    disabled={!showReviewTab}
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    Review Data
                    {showReviewTab && <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-amber-500"></span>}
                  </TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="submit" className="pt-2">
                {/* Task input fields for Emerhub assigned in-progress tasks - merged into a single panel */}
                {showInputFields && (
                  <div className="bg-muted/30">
                    <div className="p-4 space-y-4">
                      {/* Required Data */}
                      <div>
                        <label htmlFor={`required-data-${task.id}`} className="block text-sm font-medium text-foreground mb-1">
                          Required Data
                        </label>
                        <Textarea
                          id={`required-data-${task.id}`}
                          value={requiredData}
                          onChange={(e) => setRequiredData(e.target.value)}
                          placeholder="Enter required information..."
                          className="resize-none min-h-[80px]"
                        />
                      </div>
                      
                      {/* File Upload Section */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          Required Files
                        </label>
                        <div 
                          className={cn(
                            "border-2 border-dashed rounded-md p-4 transition-colors",
                            isDragging ? "border-primary bg-primary/5" : "border-border",
                          )}
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                        >
                          <Input
                            id={`required-files-${task.id}`}
                            type="file"
                            className="hidden"
                            multiple
                            onChange={handleFileUpload}
                          />
                          <label 
                            htmlFor={`required-files-${task.id}`}
                            className="cursor-pointer flex flex-col items-center justify-center gap-2"
                          >
                            <Upload className="h-6 w-6 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground text-center">
                              {isDragging ? "Drop files here" : "Click to upload or drag and drop files"}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              PDF, DOCX, XLSX (max. 10MB per file)
                            </span>
                          </label>
                        </div>
                        
                        {/* File list */}
                        {uploadedFiles.length > 0 && (
                          <div className="mt-4 space-y-2">
                            <h4 className="text-sm font-medium text-foreground">Uploaded Files</h4>
                            <div className="space-y-2">
                              {uploadedFiles.map(file => (
                                <div key={file.id} className="flex items-center justify-between p-2 bg-card border border-border rounded-md">
                                  <div className="flex items-center gap-2">
                                    <Paperclip className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                                      <p className="text-xs text-muted-foreground">{file.size}</p>
                                    </div>
                                  </div>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-6 w-6 p-0"
                                    onClick={() => removeFile(file.id)}
                                  >
                                    <X className="h-3.5 w-3.5 text-muted-foreground" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Email Notification Option */}
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id={`email-notification-${task.id}`} 
                          checked={sendEmailNotification}
                          onCheckedChange={handleEmailNotificationChange}
                        />
                        <Label 
                          htmlFor={`email-notification-${task.id}`}
                          className="text-sm text-foreground font-medium"
                        >
                          Send email notification to stakeholders
                        </Label>
                      </div>
                      
                      <div className="flex justify-end pt-2">
                        <Button variant="outline" className="text-base hover:text-primary/90 hover:bg-muted">
                          Submit Data
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="review" className="mt-0">
                {showReviewTab && task.clientSubmission && (
                  <div className="p-4 bg-amber-50/30 dark:bg-amber-950/20 border-t border-amber-100 dark:border-amber-900">
                    {/* Client Data Display */}
                    <div className="space-y-4">
                      <h5 className="text-sm font-medium text-amber-800 dark:text-amber-400">
                        Client Submitted Information
                      </h5>
                      
                      {/* Required Data */}
                      <div>
                        <label className="block text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                          Required Data
                        </label>
                        <div className="bg-background border border-amber-200 dark:border-amber-800 rounded-md p-3">
                          <pre className="whitespace-pre-wrap font-sans text-sm text-foreground">{task.clientSubmission.requiredData}</pre>
                        </div>
                      </div>
                      
                      {/* Files */}
                      {task.clientSubmission.files && task.clientSubmission.files.length > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                            Submitted Files ({task.clientSubmission.files.length})
                          </label>
                          <div className="space-y-2">
                            {task.clientSubmission.files.map(file => (
                              <div 
                                key={file.id} 
                                className="flex items-center justify-between p-3 bg-background border border-amber-200 dark:border-amber-800 rounded-md hover:bg-amber-50/50 dark:hover:bg-amber-950/20 transition-colors">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="flex-shrink-0">
                                    <FileText className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                                    <p className="text-xs text-muted-foreground">{file.type} • {file.size}</p>
                                  </div>
                                </div>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0 text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 flex-shrink-0 ml-2"
                                  onClick={() => window.open(file.url, '_blank')}>
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Accept Submission Button */}
                      <div className="flex justify-end pt-4 border-t border-amber-200 dark:border-amber-800">
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-950">
                            Request Changes
                          </Button>
                          <Button 
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white">
                            <CheckCircle2 className="h-4 w-4 mr-2" />
                            Accept Submission
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      )}
    </div>
  );
}