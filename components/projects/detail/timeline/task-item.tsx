'use client';

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Upload, X, Paperclip, ChevronDown, ChevronUp, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

// Type definitions
interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  file: File;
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


export function TaskItem({ task }: TaskItemProps) {
  const [requiredData, setRequiredData] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Mock completed task data
  const mockCompletedData = {
    requiredData: "Company Name Options:\n1. PT Tech Global Ventures Indonesia\n2. PT Global Tech Solutions\n3. PT Ventura Teknologi Global\n\nAll names have been verified for uniqueness in the Indonesian registry.",
    files: [
      { id: "1", name: "Company_Name_Verification.pdf", type: "PDF", size: "245 KB", url: "#" },
      { id: "2", name: "Name_Reservation_Form.pdf", type: "PDF", size: "189 KB", url: "#" },
      { id: "3", name: "Director_Approval_Letter.pdf", type: "PDF", size: "156 KB", url: "#" }
    ]
  };

  // Check if the task is in progress and assigned to Emerhub
  const showInputFields = task.inProgress && task.assignedTo === "Emerhub";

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


  return (
    <div className={cn(
      "bg-background rounded-md border transition-all duration-200 overflow-hidden",
      task.completed ? "border-green-200" : 
      task.inProgress ? "border-primary/20 shadow-sm" : "border-border",
      showInputFields && "shadow-md"
    )}>
      <div 
        className={cn(
          "p-3",
          task.completed && "cursor-pointer hover:bg-muted/50 transition-colors"
        )}
        onClick={() => task.completed && setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "h-2 w-2 rounded-full",
                  task.completed ? 'bg-green-500' : 
                  task.inProgress ? 'bg-primary' : 'bg-gray-300'
                )}></div>
                <h5 className="font-medium text-foreground">{task.title}</h5>
              </div>
              
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full",
                  task.completed ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400" : 
                  task.inProgress ? "bg-primary/10 text-primary" : 
                  "bg-muted text-muted-foreground"
                )}>
                  {task.completed ? "Completed" : task.inProgress ? "In Progress" : "Pending"}
                </span>
                {task.completed && (
                  <div className="text-muted-foreground">
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                )}
              </div>
            </div>
            
            {task.type === "application" && (
              <div className="ml-4 mt-1">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
                  <FileText className="h-3 w-3 mr-1" />
                  Application
                </Badge>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Expanded view for completed tasks */}
      {task.completed && isExpanded && (
        <div className="border-t border-border bg-muted/30 p-4 space-y-4">
          {/* Required Data */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Submitted Data
            </label>
            <div className="bg-muted/50 border border-muted rounded-md p-3">
              <pre className="whitespace-pre-wrap font-sans text-sm text-muted-foreground">{mockCompletedData.requiredData}</pre>
            </div>
          </div>
          
          {/* Uploaded Files */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Uploaded Documents ({mockCompletedData.files.length})
            </label>
            <div className="space-y-2">
              {mockCompletedData.files.map(file => (
                <div 
                  key={file.id} 
                  className="flex items-center justify-between p-3 bg-background border border-border rounded-md hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex-shrink-0">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.type} • {file.size}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground flex-shrink-0 ml-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(file.url, '_blank');
                    }}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input fields for Emerhub assigned in-progress tasks */}
      {showInputFields && !task.completed && (
        <div className="border-t border-border">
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
                      
              <div className="flex justify-end pt-2">
                <Button variant="outline" className="text-base hover:text-primary/90 hover:bg-muted">
                  Submit for Review
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}