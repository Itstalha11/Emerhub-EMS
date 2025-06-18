// Service status options
export const SERVICE_STATUS = {
  PENDING: "pending" as const,
  IN_PROGRESS: "in-progress" as const,
  COMPLETED: "completed" as const,
  DELAYED: "delayed" as const,
};

// Mock data for services
export const MOCK_SERVICES = [
  {
    id: "PRJ001",
    name: "Company Incorporation in Vietnam",
    status: SERVICE_STATUS.IN_PROGRESS,
    entity: "TechVentures LLC",
    market: "Vietnam",
    startDate: new Date("2025-01-15"),
    endDate: new Date("2025-03-15"),
    progress: 65,
    isRecurring: false,
    serviceTemplate: "Company Registration",
    assignedTo: "Sarah Johnson",
    assignedAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=4&w=256&h=256&q=60",
    totalSteps: 8,
    completedSteps: 5,
    description: "Complete company incorporation process including business registration certificate, tax registration, and company seal.",
    currentPendingTask: {
      title: "Submit company name reservation",
      assignedTo: "Client" as const
    },
    activities: [
      { id: 1, action: "Document review completed", timestamp: new Date("2025-01-18"), user: "Sarah Johnson" },
      { id: 2, action: "Application submitted", timestamp: new Date("2025-01-22"), user: "Sarah Johnson" },
      { id: 3, action: "Initial approval received", timestamp: new Date("2025-02-05"), user: "Michael Chen" },
      { id: 4, action: "Company seal created", timestamp: new Date("2025-02-10"), user: "Sarah Johnson" },
    ],
    todos: [
      { id: 1, title: "Submit business registration application", completed: true },
      { id: 2, title: "Obtain business registration certificate", completed: true },
      { id: 3, title: "Complete tax registration", completed: true },
      { id: 4, title: "Create company seal", completed: true },
      { id: 5, title: "Open corporate bank account", completed: true },
      { id: 6, title: "Register employees with social insurance", completed: false },
      { id: 7, title: "Apply for business licenses and permits", completed: false },
      { id: 8, title: "Complete post-incorporation compliance", completed: false }
    ],
    documents: [
      { id: 1, name: "Business Registration Application", type: "PDF", size: "2.4 MB", uploadDate: new Date("2025-01-17") },
      { id: 2, name: "Articles of Association", type: "DOCX", size: "1.8 MB", uploadDate: new Date("2025-01-17") },
      { id: 3, name: "Business Registration Certificate", type: "PDF", size: "1.2 MB", uploadDate: new Date("2025-01-30") },
      { id: 4, name: "Tax Registration Certificate", type: "PDF", size: "0.9 MB", uploadDate: new Date("2025-02-05") },
    ]
  },
  {
    id: "PRJ002",
    name: "Monthly Payroll Processing",
    status: SERVICE_STATUS.PENDING,
    entity: "Global Solutions Inc.",
    market: "Indonesia",
    startDate: new Date("2025-02-01"),
    endDate: new Date("2025-02-05"),
    progress: 0,
    isRecurring: true,
    recurringFrequency: "Monthly",
    serviceTemplate: "Payroll Services",
    assignedTo: "Michael Chen",
    assignedAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=4&w=256&h=256&q=60",
    totalSteps: 4,
    completedSteps: 0,
    description: "Process monthly payroll for 25 employees including tax calculations and social insurance contributions.",
    currentPendingTask: {
      title: "Submit employee attendance records",
      assignedTo: "Client" as const
    },
    activities: [],
    todos: [
      { id: 1, title: "Collect attendance data", completed: false },
      { id: 2, title: "Calculate salaries and deductions", completed: false },
      { id: 3, title: "Process payments", completed: false },
      { id: 4, title: "File tax reports", completed: false }
    ],
    documents: [
      { id: 1, name: "Payroll Template", type: "XLSX", size: "0.5 MB", uploadDate: new Date("2025-01-15") },
    ]
  },
  {
    id: "PRJ003",
    name: "Annual Tax Compliance",
    status: SERVICE_STATUS.COMPLETED,
    entity: "TechVentures LLC",
    market: "Vietnam",
    startDate: new Date("2024-12-01"),
    endDate: new Date("2025-01-15"),
    progress: 100,
    isRecurring: true,
    recurringFrequency: "Annually",
    serviceTemplate: "Tax Compliance",
    assignedTo: "Sarah Johnson",
    assignedAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=4&w=256&h=256&q=60",
    totalSteps: 6,
    completedSteps: 6,
    description: "Complete annual tax filings including corporate income tax, VAT reconciliation, and audited financial statements.",
    activities: [
      { id: 1, action: "Financial statements prepared", timestamp: new Date("2024-12-10"), user: "Sarah Johnson" },
      { id: 2, action: "External audit completed", timestamp: new Date("2024-12-20"), user: "Michael Chen" },
      { id: 3, action: "Tax calculations finalized", timestamp: new Date("2025-01-05"), user: "Sarah Johnson" },
      { id: 4, action: "Tax returns filed", timestamp: new Date("2025-01-12"), user: "Sarah Johnson" },
    ],
    todos: [
      { id: 1, title: "Prepare financial statements", completed: true },
      { id: 2, title: "Complete external audit", completed: true },
      { id: 3, title: "Finalize tax calculations", completed: true },
      { id: 4, title: "Prepare tax returns", completed: true },
      { id: 5, title: "Submit tax filings", completed: true },
      { id: 6, title: "Pay tax liabilities", completed: true }
    ],
    documents: [
      { id: 1, name: "Audited Financial Statements", type: "PDF", size: "5.2 MB", uploadDate: new Date("2024-12-22") },
      { id: 2, name: "Corporate Income Tax Return", type: "PDF", size: "1.8 MB", uploadDate: new Date("2025-01-10") },
      { id: 3, name: "VAT Reconciliation", type: "PDF", size: "2.1 MB", uploadDate: new Date("2025-01-10") },
      { id: 4, name: "Tax Payment Receipt", type: "PDF", size: "0.7 MB", uploadDate: new Date("2025-01-14") },
    ]
  },
  {
    id: "PRJ004",
    name: "Business License Renewal",
    status: SERVICE_STATUS.DELAYED,
    entity: "DataDrive Technologies",
    market: "Philippines",
    startDate: new Date("2025-01-10"),
    endDate: new Date("2025-02-10"),
    progress: 35,
    isRecurring: false,
    serviceTemplate: "Business Licensing",
    assignedTo: "Robert Kim",
    assignedAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=4&w=256&h=256&q=60",
    totalSteps: 5,
    completedSteps: 2,
    description: "Renew business license and permits with local authorities for the upcoming fiscal year.",
    activities: [
      { id: 1, action: "Application forms collected", timestamp: new Date("2025-01-15"), user: "Robert Kim" },
      { id: 2, action: "Documentation prepared", timestamp: new Date("2025-01-20"), user: "Robert Kim" },
      { id: 3, action: "Application delayed due to missing certifications", timestamp: new Date("2025-01-28"), user: "Michael Chen" },
    ],
    todos: [
      { id: 1, title: "Collect application forms", completed: true },
      { id: 2, title: "Prepare required documentation", completed: true },
      { id: 3, title: "Obtain fire safety certification", completed: false },
      { id: 4, title: "Submit renewal application", completed: false },
      { id: 5, title: "Pay renewal fees", completed: false }
    ],
    documents: [
      { id: 1, name: "Current Business License", type: "PDF", size: "1.1 MB", uploadDate: new Date("2025-01-12") },
      { id: 2, name: "Renewal Application Form", type: "PDF", size: "0.8 MB", uploadDate: new Date("2025-01-15") },
    ]
  },
  {
    id: "PRJ005",
    name: "Employee Work Permit",
    status: SERVICE_STATUS.IN_PROGRESS,
    entity: "Global Solutions Inc.",
    market: "Indonesia",
    startDate: new Date("2025-01-20"),
    endDate: new Date("2025-03-01"),
    progress: 50,
    isRecurring: false,
    serviceTemplate: "Work Permits & Visas",
    assignedTo: "Michael Chen",
    assignedAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=4&w=256&h=256&q=60",
    totalSteps: 7,
    completedSteps: 3,
    description: "Obtain work permit and visa for foreign employee relocating to Jakarta office.",
    activities: [
      { id: 1, action: "Initial assessment completed", timestamp: new Date("2025-01-22"), user: "Michael Chen" },
      { id: 2, action: "Application prepared", timestamp: new Date("2025-01-25"), user: "Michael Chen" },
      { id: 3, action: "Application submitted", timestamp: new Date("2025-01-28"), user: "Michael Chen" },
    ],
    todos: [
      { id: 1, title: "Complete initial assessment", completed: true },
      { id: 2, title: "Prepare work permit application", completed: true },
      { id: 3, title: "Submit application to authorities", completed: true },
      { id: 4, title: "Attend biometric appointment", completed: false },
      { id: 5, title: "Collect work permit", completed: false },
      { id: 6, title: "Apply for residence permit", completed: false },
      { id: 7, title: "Complete registration with authorities", completed: false }
    ],
    documents: [
      { id: 1, name: "Employee Passport Copy", type: "PDF", size: "1.5 MB", uploadDate: new Date("2025-01-21") },
      { id: 2, name: "Employment Contract", type: "PDF", size: "0.9 MB", uploadDate: new Date("2025-01-21") },
      { id: 3, name: "Work Permit Application", type: "PDF", size: "2.2 MB", uploadDate: new Date("2025-01-25") },
      { id: 4, name: "Application Receipt", type: "PDF", size: "0.4 MB", uploadDate: new Date("2025-01-28") },
    ]
  },
  {
    id: "PRJ006",
    name: "Quarterly VAT Filing",
    status: SERVICE_STATUS.PENDING,
    entity: "TechVentures LLC",
    market: "Vietnam",
    startDate: new Date("2025-02-15"),
    endDate: new Date("2025-02-28"),
    progress: 0,
    isRecurring: true,
    recurringFrequency: "Quarterly",
    serviceTemplate: "Tax Compliance",
    assignedTo: "Sarah Johnson",
    assignedAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=4&w=256&h=256&q=60",
    totalSteps: 4,
    completedSteps: 0,
    description: "Prepare and file quarterly VAT returns for Q1 2025.",
    activities: [],
    todos: [
      { id: 1, title: "Compile quarterly transactions", completed: false },
      { id: 2, title: "Calculate VAT liability", completed: false },
      { id: 3, title: "Prepare VAT return", completed: false },
      { id: 4, title: "Submit and pay VAT", completed: false }
    ],
    documents: []
  },
];