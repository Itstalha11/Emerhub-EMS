export interface Task {
  id: string;
  name: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "overdue" | "reviewing-data";
  priority: "low" | "medium" | "high" | "critical";
  serviceCategory: "company-registration" | "tax-compliance" | "work-permits" | "payroll-services" | "business-licensing" | "legal-documentation" | "audit-services" | "trademark-ip";
  project: string;
  assignedTo: string;
  dueDate: string;
  createdDate: string;
  completedDate?: string;
  estimatedHours: number;
  actualHours?: number;
  tags: string[];
  attachments?: number;
}

export const MOCK_TASKS: Task[] = [
  {
    id: "TSK-001",
    name: "Annual Tax Filing - PT Emerhub Indonesia",
    description: "Prepare and submit annual corporate tax return for PT Emerhub Indonesia for fiscal year 2023",
    status: "overdue",
    priority: "critical",
    serviceCategory: "tax-compliance",
    project: "Indonesia Tax Compliance 2023",
    assignedTo: "Sarah Chen",
    dueDate: "2026-12-15",
    createdDate: "2024-02-15",
    estimatedHours: 8,
    actualHours: 6,
    tags: ["tax", "annual", "urgent"],
    attachments: 3
  },
  {
    id: "TSK-002", 
    name: "Work Permit Renewal - Tech Solutions Ltd",
    description: "Process work permit renewal application for 5 foreign employees at Tech Solutions Ltd",
    status: "in-progress",
    priority: "high",
    serviceCategory: "work-permits",
    project: "Employee Permit Management",
    assignedTo: "Michael Chen",
    dueDate: "2026-12-20",
    createdDate: "2024-02-20",
    estimatedHours: 12,
    actualHours: 8,
    tags: ["work permit", "renewal", "employees"],
    attachments: 8
  },
  {
    id: "TSK-003",
    name: "Quarterly Compliance Review - Digital Corp PTE",
    description: "Conduct quarterly compliance review including document verification and regulatory updates",
    status: "pending",
    priority: "high",
    serviceCategory: "audit-services",
    project: "Q1 2024 Compliance Review",
    assignedTo: "Emily Wong",
    dueDate: "2026-12-25",
    createdDate: "2024-03-01",
    estimatedHours: 6,
    tags: ["compliance", "quarterly", "review"],
    attachments: 2
  },
  {
    id: "TSK-004",
    name: "Business License Renewal - InnovateTech Inc",
    description: "Renew business operating license for InnovateTech Inc before expiration",
    status: "pending",
    priority: "medium",
    serviceCategory: "business-licensing",
    project: "License Renewal 2024",
    assignedTo: "David Park",
    dueDate: "2026-01-05",
    createdDate: "2024-03-05",
    estimatedHours: 4,
    tags: ["license", "renewal", "business"],
    attachments: 1
  },
  {
    id: "TSK-005",
    name: "Document Authentication - Global Ventures Ltd",
    description: "Authenticate corporate documents for legal proceedings at Global Ventures Ltd",
    status: "in-progress", 
    priority: "medium",
    serviceCategory: "legal-documentation",
    project: "Legal Documentation Project",
    assignedTo: "Lisa Brown",
    dueDate: "2026-01-30",
    createdDate: "2024-03-10",
    estimatedHours: 3,
    actualHours: 2,
    tags: ["authentication", "documents", "legal"],
    attachments: 5
  },
  {
    id: "TSK-006",
    name: "VAT Registration - StartupCo Pte Ltd",
    description: "Register new entity for VAT obligations and setup quarterly filing schedule",
    status: "completed",
    priority: "medium",
    serviceCategory: "tax-compliance",
    project: "Singapore Entity Setup",
    assignedTo: "John Smith",
    dueDate: "2026-03-10",
    createdDate: "2024-02-25",
    completedDate: "2024-03-08",
    estimatedHours: 5,
    actualHours: 4,
    tags: ["VAT", "registration", "new entity"],
    attachments: 4
  },
  {
    id: "TSK-007",
    name: "Monthly Payroll Review - TechnoSoft Solutions",
    description: "Review and approve monthly payroll submissions and tax calculations",
    status: "pending",
    priority: "low",
    serviceCategory: "payroll-services",
    project: "Payroll Management 2024",
    assignedTo: "Anna Johnson",
    dueDate: "2025-02-01",
    createdDate: "2024-03-12",
    estimatedHours: 2,
    tags: ["payroll", "monthly", "review"],
    attachments: 1
  },
  {
    id: "TSK-008",
    name: "Corporate Structure Update - MegaCorp International",
    description: "Update corporate structure documentation following recent board changes",
    status: "overdue",
    priority: "high",
    serviceCategory: "legal-documentation",
    project: "Corporate Restructuring 2024",
    assignedTo: "Sarah Chen",
    dueDate: "2024-03-12",
    createdDate: "2024-02-28",
    estimatedHours: 6,
    actualHours: 3,
    tags: ["corporate structure", "board changes", "update"],
    attachments: 7
  },
  {
    id: "TSK-009",
    name: "Environmental Permit Application - GreenTech Ltd",
    description: "Submit environmental impact assessment and permit application for new facility",
    status: "in-progress",
    priority: "medium",
    serviceCategory: "work-permits",
    project: "Facility Expansion Project",
    assignedTo: "Michael Chen",
    dueDate: "2025-02-15",
    createdDate: "2024-03-01",
    estimatedHours: 10,
    actualHours: 5,
    tags: ["environmental", "permit", "facility"],
    attachments: 12
  },
  {
    id: "TSK-010",
    name: "Financial Audit Preparation - FinanceFirst Corp",
    description: "Prepare documentation and coordinate with auditors for annual financial audit",
    status: "pending",
    priority: "high",
    serviceCategory: "audit-services",
    project: "Annual Audit 2024",
    assignedTo: "Emily Wong",
    dueDate: "2026-03-20",
    createdDate: "2024-03-15",
    estimatedHours: 15,
    tags: ["audit", "financial", "annual"],
    attachments: 6
  },
  {
    id: "TSK-011",
    name: "Trademark Registration - BrandNew Inc",
    description: "File trademark registration application for new company logo and brand name",
    status: "completed",
    priority: "low",
    serviceCategory: "trademark-ip",
    project: "Brand Protection Initiative",
    assignedTo: "David Park",
    dueDate: "2024-03-05",
    createdDate: "2024-02-15",
    completedDate: "2024-03-03",
    estimatedHours: 4,
    actualHours: 3,
    tags: ["trademark", "registration", "branding"],
    attachments: 3
  },
  {
    id: "TSK-012",
    name: "Insurance Policy Review - SafeGuard Enterprises",
    description: "Annual review of corporate insurance policies and coverage adequacy",
    status: "pending",
    priority: "low",
    serviceCategory: "audit-services",
    project: "Risk Management Review",
    assignedTo: "Lisa Brown",
    dueDate: "2026-04-30",
    createdDate: "2024-03-20",
    estimatedHours: 3,
    tags: ["insurance", "policy", "annual review"],
    attachments: 2
  },
  {
    id: "TSK-013",
    name: "Annual Tax Filing - Digital Solutions Inc",
    description: "Submit annual corporate tax returns with supporting documentation",
    status: "reviewing-data",
    priority: "high",
    serviceCategory: "tax-compliance",
    project: "Annual Tax Compliance 2024",
    assignedTo: "Michael Chen",
    dueDate: "2024-04-15",
    createdDate: "2024-03-01",
    estimatedHours: 8,
    actualHours: 6,
    tags: ["tax filing", "annual", "compliance"],
    attachments: 10
  },
  {
    id: "TSK-014",
    name: "Business License Application - StartupX Ltd",
    description: "Process business license application for new subsidiary",
    status: "reviewing-data",
    priority: "medium",
    serviceCategory: "business-licensing",
    project: "Subsidiary Registration",
    assignedTo: "Sarah Chen",
    dueDate: "2024-04-20",
    createdDate: "2024-03-15",
    estimatedHours: 5,
    actualHours: 4,
    tags: ["business license", "registration", "subsidiary"],
    attachments: 7
  }
];