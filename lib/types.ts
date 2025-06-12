export interface Service {
  id: string;
  name: string;
  market: string;
  description: string;
  category?: string;
  companyType?: string;
  isRecurring: boolean;
  frequency?: string;
  steps: Step[];
}

export interface Step {
  id: string;
  title: string;
  description?: string;
  instructions?: string;
  order: number;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  stepId: string;
  assignedTo?: string;
  duration?: number;
  emailTemplate?: string;
}

export interface Account {
  id: string;
  name: string;
  users: User[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

export interface Entity {
  id: string;
  name: string;
  market: string;
  companyType: string;
  accountId: string;
}

export interface Project {
  id: string;
  name: string;
  status: "pending" | "in-progress" | "completed" | "delayed";
  entity: string;
  market: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  isRecurring: boolean;
  recurringFrequency?: string;
  serviceTemplate: string;
  assignedTo: string;
  assignedAvatar: string;
  totalSteps: number;
  completedSteps: number;
  description: string;
  activities: ProjectActivity[];
  todos: ProjectTodo[];
  documents: ProjectDocument[];
}

export interface ProjectActivity {
  id: number;
  action: string;
  timestamp: Date;
  user: string;
}

export interface ProjectTodo {
  id: number;
  title: string;
  completed: boolean;
}

export interface ProjectDocument {
  id: number;
  name: string;
  type: string;
  size: string;
  uploadDate: Date;
}

export interface ProjectStep {
  id: string;
  title: string;
  status: "not_started" | "in_progress" | "completed";
  order: number;
  tasks: ProjectTask[];
}

export interface ProjectTask {
  id: string;
  title: string;
  description?: string;
  assignedTo: string;
  dueDate?: Date;
  completedDate?: Date;
  status: "not_started" | "in_progress" | "completed";
}