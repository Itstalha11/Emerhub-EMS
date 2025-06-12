import { format } from "date-fns";
import { CheckSquare, Square, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "../status-badge";

// Type definitions
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface Project {
  id: string;
  name: string;
  status: string;
  isRecurring: boolean;
  recurringFrequency?: string;
  entity: string;
  market: string;
  startDate: Date;
  endDate: Date;
  assignedTo: string;
  assignedAvatar: string;
  todos: Todo[];
}

interface DetailsTabProps {
  project: Project;
}

export function DetailsTab({ project }: DetailsTabProps) {
  return (
    <div className="space-y-6 mt-6">
      {/* Checklist */}
      <Card className="border-gray-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Tasks Checklist</CardTitle>
            <Button variant="outline" size="sm" className="h-8 text-xs border-gray-200">
              <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
              Mark all complete
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {project.todos.map((todo: Todo) => (
              <div key={todo.id} className="flex items-start gap-3">
                {todo.completed ? (
                  <CheckSquare className="h-5 w-5 text-primary mt-0.5" />
                ) : (
                  <Square className="h-5 w-5 text-gray-400 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className={`font-medium ${todo.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                    {todo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Project Information */}
      <Card className="border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Project Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Project ID</h4>
                <p className="text-gray-900">{project.id}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Project Name</h4>
                <p className="text-gray-900">{project.name}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Status</h4>
                <StatusBadge status={project.status} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Type</h4>
                <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-100 font-medium">
                  {project.isRecurring ? project.recurringFrequency : "One-time"}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Entity</h4>
                <p className="text-gray-900">{project.entity}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Market</h4>
                <p className="text-gray-900">{project.market}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Start Date</h4>
                <p className="text-gray-900">{format(project.startDate, "MMMM d, yyyy")}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">End Date</h4>
                <p className="text-gray-900">{format(project.endDate, "MMMM d, yyyy")}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Assigned Team Member */}
      <Card className="border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Assigned Team Member</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={project.assignedAvatar} alt={project.assignedTo} />
              <AvatarFallback>{project.assignedTo.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-gray-900">{project.assignedTo}</p>
              <p className="text-sm text-gray-500">Project Manager</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}