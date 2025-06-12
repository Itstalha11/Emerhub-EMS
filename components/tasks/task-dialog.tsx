"use client";

import { useState } from 'react';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, Calendar, Clock, User, Building2, FolderOpen } from "lucide-react";
import { Task } from "@/components/tasks/mock-data";

interface TaskDialogProps {
  task: Task;
  trigger: React.ReactNode;
}

export function TaskDialog({ task, trigger }: TaskDialogProps) {
  // Pre-fill data if task is in reviewing state
  const getInitialData = () => {
    if (task.status === "reviewing-data") {
      // Sample pre-filled data based on task type
      switch (task.type) {
        case "filing":
          return "Annual Corporate Tax Return 2024\n\n- Gross Revenue: $2,450,000\n- Total Deductible Expenses: $1,890,000\n- Net Income: $560,000\n- Corporate Tax Due: $112,000\n\nSupporting Documents:\n- Audited Financial Statements\n- Bank Statements (Jan-Dec 2024)\n- Expense Receipts and Invoices\n- Employee Payroll Records";
        case "registration":
          return "Business License Application Details\n\n- Business Name: StartupX Digital Solutions Ltd\n- Business Type: Technology Services\n- Registered Address: 123 Innovation Drive, Tech Park\n- Business Activities: Software development, IT consulting\n- Expected Start Date: May 1, 2024\n- Number of Employees: 15\n\nRequired Documents Submitted:\n- Certificate of Incorporation\n- Lease Agreement\n- Director Identification\n- Business Plan";
        case "compliance":
          return "Quarterly Compliance Review Q1 2024\n\n- All statutory filings completed on time\n- Board resolutions properly documented\n- Share register updated\n- Annual return filed\n- Tax obligations current\n\nCompliance Status: All requirements met\nNext Review Date: July 15, 2024";
        default:
          return "Client has submitted the required documentation and information for review.\n\nSubmission includes:\n- Completed forms\n- Supporting documents\n- Verification materials\n\nPlease review all materials for accuracy and completeness before approval.";
      }
    }
    return "";
  };

  const [requiredData, setRequiredData] = useState(getInitialData());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="secondary" className="bg-muted text-muted-foreground hover:bg-muted/80">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "in-progress":
        return (
          <Badge variant="default" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:hover:bg-blue-900 dark:border-blue-800">
            <div className="h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></div>
            In Progress
          </Badge>
        );
      case "reviewing-data":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:hover:bg-amber-900 dark:border-amber-800">
            <div className="h-2 w-2 rounded-full bg-amber-500 mr-2"></div>
            Reviewing Data
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 hover:bg-green-100 border-green-200 dark:bg-green-950 dark:text-green-400 dark:hover:bg-green-900 dark:border-green-800">
            <Clock className="h-3 w-3 mr-1" />
            Completed
          </Badge>
        );
      case "overdue":
        return (
          <Badge variant="destructive" className="bg-red-50 text-red-700 hover:bg-red-100 border-red-200 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900 dark:border-red-800">
            <Clock className="h-3 w-3 mr-1" />
            Overdue
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const daysUntilDue = getDaysUntilDue(task.dueDate);
  const isOverdue = daysUntilDue < 0;
  const isDueSoon = daysUntilDue <= 3 && daysUntilDue >= 0;

  const handleSubmit = () => {
    // Handle form submission here
    console.log("Submitting task data:", {
      taskId: task.id,
      requiredData
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-4">
          <DialogTitle className="text-lg font-semibold">{task.name}</DialogTitle>
        </DialogHeader>

        {/* Task Details Section */}
        <div className="bg-muted rounded-lg p-4 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>Account</span>
              </div>
              <div className="font-medium text-base">{task.account}</div>
            </div>
            <div className="space-y-1 text-right">
              <div className="flex items-center gap-2 text-sm text-muted-foreground justify-end">
                <Calendar className="h-4 w-4" />
                <span>Due Date</span>
              </div>
              <div className="font-medium text-base">{formatDate(task.dueDate)}</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-2">
              {renderStatusBadge(task.status)}
            </div>
            <div className={`font-medium ${
              isOverdue ? 'text-red-600 dark:text-red-400' : 
              isDueSoon ? 'text-orange-600 dark:text-orange-400' : 
              'text-muted-foreground'
            }`}>
              {isOverdue ? 
                `${Math.abs(daysUntilDue)} days overdue` :
                daysUntilDue === 0 ? 'Due today' :
                daysUntilDue === 1 ? '1 day remaining' :
                `${daysUntilDue} days remaining`
              }
            </div>
          </div>
        </div>

        {/* Task Notes */}
        <div className="py-3">
          <h3 className="text-base font-medium mb-2">Task Notes</h3>
          <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
            {task.description || "No notes available for this task."}
          </div>
        </div>

        {/* Form Section */}
        <div className="py-4 space-y-6">
          {task.status === "reviewing-data" ? (
            /* Review Mode */
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4 dark:bg-amber-950 dark:border-amber-800">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 mb-2">
                  <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                  <span className="font-medium text-sm">Data submitted for review</span>
                </div>
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  Client has submitted data and documentation. Please review for accuracy and completeness.
                </p>
              </div>

              <div className="space-y-3">
                <Label htmlFor="required-data" className="text-base font-medium">Submitted Data</Label>
                <Textarea 
                  id="required-data"
                  className="min-h-[120px] bg-muted"
                  value={requiredData}
                  onChange={(e) => setRequiredData(e.target.value)}
                  readOnly
                />
              </div>
              
              <div className="space-y-3">
                <Label className="text-base font-medium">Submitted Files</Label>
                <div className="border rounded-lg p-4 bg-muted">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <span>Financial_Statements_2024.pdf</span>
                      <span className="text-muted-foreground">(2.4 MB)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <span>Tax_Return_Forms.xlsx</span>
                      <span className="text-muted-foreground">(1.8 MB)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <span>Supporting_Documents.zip</span>
                      <span className="text-muted-foreground">(5.2 MB)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-950">
                  Reject
                </Button>
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                  Approve
                </Button>
              </div>
            </>
          ) : (
            /* Submit Mode */
            <>
              <div className="space-y-3">
                <Label htmlFor="required-data" className="text-base font-medium">Required Data</Label>
                <Textarea 
                  id="required-data"
                  placeholder="Enter required information, compliance details, or task completion notes..." 
                  className="min-h-[120px]"
                  value={requiredData}
                  onChange={(e) => setRequiredData(e.target.value)}
                />
              </div>
              
              <div className="space-y-3">
                <Label htmlFor="file-upload" className="text-base font-medium">Required Files</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                    className="hidden"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm font-medium">Click to upload or drag and drop files</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, DOCX, XLSX, Images (max. 10MB per file)</p>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  Cancel
                </Button>
                <Button onClick={handleSubmit}>
                  Submit Data
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
} 