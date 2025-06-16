export interface Service {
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
  activities: ServiceActivity[];
  todos: ServiceTodo[];
  documents: ServiceDocument[];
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

// Legacy Project type - kept for backward compatibility
export type Project = Service;

export interface ServiceActivity {
  id: number;
  action: string;
  timestamp: Date;
  user: string;
}

// Legacy type alias
export type ProjectActivity = ServiceActivity;

export interface ServiceTodo {
  id: number;
  title: string;
  completed: boolean;
}

// Legacy type alias
export type ProjectTodo = ServiceTodo;

export interface ServiceDocument {
  id: number;
  name: string;
  type: string;
  size: string;
  uploadDate: Date;
}

// Legacy type alias
export type ProjectDocument = ServiceDocument;

export interface ServiceStep {
  id: string;
  title: string;
  status: "not_started" | "in_progress" | "completed";
  order: number;
  tasks: ServiceTask[];
}

// Legacy type alias
export type ProjectStep = ServiceStep;

export interface ServiceTask {
  id: string;
  title: string;
  description?: string;
  assignedTo: string;
  dueDate?: Date;
  completedDate?: Date;
  status: "not_started" | "in_progress" | "completed";
}

// Legacy type alias
export type ProjectTask = ServiceTask;