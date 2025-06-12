import EntityDetailsClient from '@/components/entities/entity-details-client';

// Mock data for entities
const entities = [
  {
    id: '1',
    name: 'PT Emerhub Indonesia',
    country: 'Indonesia',
    countryCode: 'ID',
    type: 'PT (Limited Liability)',
    status: 'registered',
    expiryDate: '2025-02-14',
    registrationNumber: '9120384756',
    taxId: '81.209.374.9-111.000',
    registrationDate: '2018-02-14',
    registrationAddress: 'Jl. Sunset Road No. 28, Kuta, Bali',
    directors: ['John Smith', 'Sarah Johnson'],
    shareholders: [
      { name: 'Global Ventures Ltd', percentage: 70 },
      { name: 'Local Partner Inc', percentage: 30 },
    ],
    corporateStructure: {
      entity: {
        id: 1,
        name: 'PT Emerhub Indonesia',
        type: 'PT (Limited Liability Company)'
      },
      shareholders: [
        {
          id: 1,
          name: 'Global Ventures Ltd',
          type: 'Corporate',
          percentage: 70,
          nationality: 'Singapore',
          role: 'Major Shareholder'
        },
        {
          id: 2,
          name: 'Local Partner Inc',
          type: 'Corporate',
          percentage: 30,
          nationality: 'Indonesia',
          role: 'Local Partner'
        }
      ],
      directors: [
        {
          id: 1,
          name: 'John Smith',
          title: 'Chief Executive Officer',
          nationality: 'Australian',
          appointed: '2018-02-14'
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          title: 'Chief Financial Officer',
          nationality: 'Canadian',
          appointed: '2018-05-01'
        }
      ],
      commissioners: [
        {
          id: 1,
          name: 'Michael Wong',
          title: 'President Commissioner',
          nationality: 'Singaporean',
          appointed: '2018-02-14'
        }
      ]
    },
    complianceItems: [
      { 
        id: 'c1', 
        name: 'Annual Tax Report', 
        dueDate: '2025-03-31', 
        status: 'upcoming',
        priority: 'high',
        service: 'Tax Compliance',
        description: 'Complete and submit annual tax report to local tax authorities.'
      },
      { 
        id: 'c2', 
        name: 'Financial Statement Submission', 
        dueDate: '2025-04-30', 
        status: 'upcoming',
        priority: 'medium',
        service: 'Financial Reporting',
        description: 'Prepare and submit financial statements for the fiscal year.'
      },
      { 
        id: 'c3', 
        name: 'Business License Renewal', 
        dueDate: '2025-02-14', 
        status: 'upcoming',
        priority: 'high',
        service: 'License Management',
        description: 'Renew business license before expiration date.'
      },
      { 
        id: 'c4', 
        name: 'VAT Monthly Report - January', 
        dueDate: '2025-02-28', 
        status: 'in-progress',
        priority: 'medium',
        service: 'Tax Compliance',
        description: 'Complete and submit monthly VAT return.'
      },
    ],
    visasPermits: [
      {
        id: 'vp1',
        personName: 'John Smith',
        type: 'Visa',
        documentType: 'Business Visa',
        documentId: 'B12345678',
        status: 'archived',
        country: 'Indonesia',
        validFrom: '2023-01-15',
        validTo: '2023-07-15',
        entryType: 'Multiple Entry',
        notes: 'Business visa for meetings and negotiations'
      },
      {
        id: 'vp2',
        personName: 'Sarah Johnson',
        type: 'Visa',
        documentType: 'Social-Cultural Visa',
        documentId: 'SC87654321',
        status: 'registered',
        country: 'Indonesia',
        validFrom: '2023-12-01',
        validTo: '2024-11-30',
        entryType: 'Single Entry',
        notes: 'Extended stay for cultural exchange program'
      },
      {
        id: 'vp3',
        personName: 'David Lee',
        type: 'Work Permit',
        documentType: 'IMTA',
        documentId: 'IMTA2023-45678',
        status: 'registered',
        country: 'Indonesia',
        validFrom: '2024-01-10',
        validTo: '2025-01-09',
        entryType: 'N/A',
        notes: 'Foreign worker permit for technical advisor role'
      },
      {
        id: 'vp4',
        personName: 'Michael Wong',
        type: 'Work Permit',
        documentType: 'KITAS',
        documentId: 'K20230098765',
        status: 'upcoming-renewal',
        country: 'Indonesia',
        validFrom: '2023-06-01',
        validTo: '2024-06-01',
        entryType: 'N/A',
        notes: 'Temporary stay permit card, renewal needed in 30 days'
      }
    ],
    licenses: [
      {
        id: 'l1',
        name: 'Business License',
        licenseNumber: 'BL-12345678',
        issuingAuthority: 'Ministry of Trade',
        status: 'registered',
        industry: 'General Trading',
        scope: 'Import and export of consumer goods',
        validFrom: '2022-04-05',
        validTo: '2027-04-04',
        notes: 'Renewable every 5 years'
      },
      {
        id: 'l2',
        name: 'Import License',
        licenseNumber: 'IL-87654321',
        issuingAuthority: 'Ministry of Trade',
        status: 'registered',
        industry: 'General Trading',
        scope: 'Import of electronic consumer goods',
        validFrom: '2022-05-10',
        validTo: '2025-05-09',
        notes: 'Requires annual compliance review'
      },
      {
        id: 'l3',
        name: 'Tourism Business License',
        licenseNumber: 'TBL-20230001',
        issuingAuthority: 'Ministry of Tourism',
        status: 'registered',
        industry: 'Tourism',
        scope: 'Tour organization and management',
        validFrom: '2023-01-15',
        validTo: '2026-01-14',
        notes: 'Special compliance with tourism regulations required'
      },
      {
        id: 'l4',
        name: 'Advertising Permit',
        licenseNumber: 'AP-20220034',
        issuingAuthority: 'Local Government',
        status: 'archived',
        industry: 'Services',
        scope: 'Outdoor advertising and promotions',
        validFrom: '2022-03-01',
        validTo: '2024-02-29',
        notes: 'Renewal application in progress'
      }
    ],
    services: [
      {
        id: 'srv1',
        name: 'Company Registration',
        type: 'registration',
        status: 'completed',
        isRecurring: false,
        frequency: 'one-time',
        progress: 100,
        startDate: '2018-01-15',
        nextDueDate: '2018-02-14',
        description: 'Initial company registration and licensing',
        assignedTo: 'Sarah Chen'
      },
      {
        id: 'srv2',
        name: 'Work Permit Application - John Smith',
        type: 'compliance',
        status: 'in-progress',
        isRecurring: false,
        frequency: 'one-time',
        progress: 65,
        startDate: '2024-01-01',
        nextDueDate: '2024-03-30',
        description: 'Work permit and KITAS application',
        assignedTo: 'Michael Wong'
      }
    ],
    recurringServices: [
      {
        id: 'rs1',
        name: 'Monthly Tax Submission',
        description: 'Submit monthly tax report to the tax office',
        nextDueDate: '2025-02-15',
        lastCompletedDate: '2025-01-15',
        frequency: 'monthly',
        status: 'active',
        type: 'tax',
        assignedTo: 'Emerhub',
        isRecurring: true,
        startDate: '2018-03-01',
        previousIncomplete: true
      },
      {
        id: 'rs2',
        name: 'Quarterly Investment Report',
        description: 'Submit quarterly investment activity report to BKPM',
        nextDueDate: '2025-03-30',
        lastCompletedDate: '2024-12-30',
        frequency: 'quarterly',
        status: 'active',
        type: 'reporting',
        assignedTo: 'Emerhub',
        isRecurring: true,
        startDate: '2018-04-01'
      },
      {
        id: 'rs3',
        name: 'Annual Corporate Tax Return',
        description: 'Prepare and submit annual corporate tax return',
        nextDueDate: '2024-04-30',
        lastCompletedDate: '2023-04-28',
        frequency: 'annual',
        status: 'active',
        type: 'tax',
        assignedTo: 'Client',
        isRecurring: true,
        startDate: '2018-04-01'
      },
      {
        id: 'rs4',
        name: 'Annual Financial Statement',
        description: 'Prepare annual financial statement',
        nextDueDate: '2025-06-15',
        lastCompletedDate: '2024-06-10',
        frequency: 'annual',
        status: 'active',
        type: 'reporting',
        assignedTo: 'Emerhub',
        isRecurring: true,
        startDate: '2018-06-01'
      },
      {
        id: 'rs5',
        name: 'Bi-Annual Business License Review',
        description: 'Review business license compliance requirements',
        nextDueDate: '2025-01-20',
        lastCompletedDate: '2024-07-20',
        frequency: 'bi-annual',
        status: 'active',
        type: 'compliance',
        assignedTo: 'Emerhub',
        isRecurring: true,
        startDate: '2018-07-01',
        previousIncomplete: true
      }
    ],
    documents: [
      { 
        id: 'd1', 
        name: 'Certificate of Incorporation', 
        uploadDate: '2018-02-14', 
        type: 'Legal',
        category: 'Govt issued Documents',
        size: '2.4 MB'
      },
      { 
        id: 'd2', 
        name: 'Business License (SIUP)', 
        uploadDate: '2018-03-01', 
        type: 'License',
        category: 'Govt issued Documents',
        size: '1.8 MB'
      },
      { 
        id: 'd3', 
        name: 'Tax Registration Certificate (NPWP)', 
        uploadDate: '2018-02-20', 
        type: 'Tax',
        category: 'Govt issued Documents',
        size: '950 KB'
      },
      { 
        id: 'd4', 
        name: 'Company Deed', 
        uploadDate: '2018-02-15', 
        type: 'Legal',
        category: 'Govt issued Documents',
        size: '3.1 MB'
      },
      { 
        id: 'd5', 
        name: 'Board Resolution', 
        uploadDate: '2023-05-10', 
        type: 'Internal',
        category: 'Internal Documents',
        size: '1.2 MB'
      },
      { 
        id: 'd6', 
        name: 'Internal Policy Manual', 
        uploadDate: '2023-08-15', 
        type: 'Internal',
        category: 'Internal Documents',
        size: '5.7 MB'
      },
      { 
        id: 'd7', 
        name: 'Employment Contracts', 
        uploadDate: '2023-12-01', 
        type: 'Internal',
        category: 'Internal Documents',
        size: '3.4 MB'
      },
      { 
        id: 'd8', 
        name: 'Insurance Policy', 
        uploadDate: '2024-01-20', 
        type: 'Extra',
        category: 'Extra Documents',
        size: '2.1 MB'
      },
      { 
        id: 'd9', 
        name: 'Vendor Agreements', 
        uploadDate: '2024-03-05', 
        type: 'Extra',
        category: 'Extra Documents',
        size: '4.3 MB'
      },
      { 
        id: 'd10', 
        name: 'Audit Report', 
        uploadDate: '2024-04-12', 
        type: 'Extra',
        category: 'Extra Documents',
        size: '8.9 MB'
      },
    ],
    users: [
      { 
        id: 'u1', 
        name: 'John Smith', 
        email: 'john.smith@example.com', 
        role: 'Admin', 
        lastActive: '2024-05-15',
        isPrimary: true
      },
      { 
        id: 'u2', 
        name: 'Sarah Johnson', 
        email: 'sarah.johnson@example.com', 
        role: 'Editor', 
        lastActive: '2024-05-14',
        isPrimary: false
      },
      { 
        id: 'u3', 
        name: 'Mike Williams', 
        email: 'mike.williams@example.com', 
        role: 'Viewer', 
        lastActive: '2024-05-10',
        isPrimary: false
      },
    ]
  },
  {
    id: '2',
    name: 'Emerhub Vietnam LLC',
    country: 'Vietnam',
    countryCode: 'VN',
    type: 'PT (Limited Liability)',
    status: 'in-process',
    expiryDate: '2025-01-23',
    registrationNumber: 'VN7654321',
    taxId: 'VN8765432109',
    registrationDate: '2019-01-23',
    registrationAddress: '123 Nguyen Hue Boulevard, District 1, Ho Chi Minh City',
    directors: ['David Lee', 'Minh Nguyen'],
    shareholders: [
      { name: 'Asia Investment Group', percentage: 65 },
      { name: 'Vietnam Partners Co.', percentage: 35 },
    ],
    complianceItems: [
      { 
        id: 'c1', 
        name: 'Annual Tax Filing', 
        dueDate: '2025-01-30', 
        status: 'upcoming',
        priority: 'high',
        service: 'Tax Compliance',
        description: 'Complete and submit annual tax filing documentation.'
      },
      { 
        id: 'c2', 
        name: 'Business Registration Renewal', 
        dueDate: '2025-01-23', 
        status: 'upcoming',
        priority: 'high',
        service: 'License Management',
        description: 'Renew business registration before expiration date.'
      },
    ],
    visasPermits: [
      {
        id: 'vp1',
        personName: 'David Lee',
        type: 'Work Permit',
        documentType: 'Work Permit',
        documentId: 'WP202345678',
        status: 'registered',
        country: 'Vietnam',
        validFrom: '2023-08-15',
        validTo: '2024-08-14',
        entryType: 'N/A',
        notes: 'Foreign expert work permit'
      },
      {
        id: 'vp2',
        personName: 'James Wilson',
        type: 'Visa',
        documentType: 'Business Visa',
        documentId: 'VN87654321',
        status: 'upcoming-renewal',
        country: 'Vietnam',
        validFrom: '2024-01-01',
        validTo: '2024-06-30',
        entryType: 'Multiple Entry',
        notes: 'Business development activities'
      }
    ],
    licenses: [
      {
        id: 'l1',
        name: 'Enterprise Registration Certificate',
        licenseNumber: 'ERC-0123456789',
        issuingAuthority: 'Department of Planning and Investment',
        status: 'registered',
        industry: 'Consulting Services',
        scope: 'Management consulting and advisory services',
        validFrom: '2019-01-23',
        validTo: '2029-01-22',
        notes: 'Valid for 10 years'
      },
      {
        id: 'l2',
        name: 'Investment Registration Certificate',
        licenseNumber: 'IRC-9876543210',
        issuingAuthority: 'Ministry of Planning and Investment',
        status: 'registered',
        industry: 'Foreign Investment',
        scope: 'Foreign investment in service sector',
        validFrom: '2019-01-25',
        validTo: '2029-01-24',
        notes: 'Required for foreign-owned businesses'
      }
    ],
    recurringServices: [
      {
        id: 'rs1',
        name: 'Monthly Tax Submission',
        description: 'Submit monthly tax report to the tax office',
        nextDueDate: '2025-01-15',
        frequency: 'Monthly',
        status: 'upcoming',
        type: 'tax',
        assignedTo: 'Emerhub'
      },
      {
        id: 'rs2',
        name: 'Quarterly Compliance Report',
        description: 'Submit quarterly compliance report to authorities',
        nextDueDate: '2025-03-31',
        frequency: 'Quarterly',
        status: 'upcoming',
        type: 'reporting'
      }
    ],
    documents: [
      { 
        id: 'd1', 
        name: 'Business Registration Certificate', 
        uploadDate: '2019-01-23', 
        type: 'Legal',
        category: 'Govt issued Documents',
        size: '1.5 MB'
      },
      { 
        id: 'd2', 
        name: 'Investment Certificate', 
        uploadDate: '2019-01-25', 
        type: 'Legal',
        category: 'Govt issued Documents',
        size: '2.1 MB'
      },
      { 
        id: 'd3', 
        name: 'Internal Operations Manual', 
        uploadDate: '2023-06-10', 
        type: 'Internal',
        category: 'Internal Documents',
        size: '3.2 MB'
      },
      { 
        id: 'd4', 
        name: 'Lease Agreement', 
        uploadDate: '2023-09-15', 
        type: 'Extra',
        category: 'Extra Documents',
        size: '1.8 MB'
      },
    ],
    users: [
      { 
        id: 'u1', 
        name: 'David Lee', 
        email: 'david.lee@example.com', 
        role: 'Admin', 
        lastActive: '2024-05-14',
        isPrimary: true
      },
      { 
        id: 'u2', 
        name: 'Minh Nguyen', 
        email: 'minh.nguyen@example.com', 
        role: 'Editor', 
        lastActive: '2024-05-13',
        isPrimary: false
      },
    ]
  },
  {
    id: '3',
    name: 'Emerhub UAE Management Consultancies',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    type: 'PT (Limited Liability)',
    status: 'archived',
    expiryDate: '2024-03-10',
    registrationNumber: 'AE9876543',
    taxId: 'TAX1234567UAE',
    registrationDate: '2020-03-10',
    registrationAddress: 'Dubai Media City, Building 5, Office 302, Dubai',
    directors: ['Ahmed Al Mansoori', 'James Wilson'],
    shareholders: [
      { name: 'Middle East Ventures', percentage: 51 },
      { name: 'Global Consulting Group', percentage: 49 },
    ],
    complianceItems: [
      { 
        id: 'c1', 
        name: 'License Renewal', 
        dueDate: '2024-03-10', 
        status: 'overdue',
        priority: 'critical',
        service: 'License Management',
        description: 'Renew expired business license immediately.'
      },
      { 
        id: 'c2', 
        name: 'VAT Return Q1', 
        dueDate: '2024-04-28', 
        status: 'overdue',
        priority: 'high',
        service: 'Tax Compliance',
        description: 'Submit quarterly VAT return for Q1.'
      },
    ],
    visasPermits: [
      {
        id: 'vp1',
        personName: 'Ahmed Al Mansoori',
        type: 'Work Permit',
        documentType: 'Employment Visa',
        documentId: 'EV20230001234',
        status: 'registered',
        country: 'United Arab Emirates',
        validFrom: '2023-05-01',
        validTo: '2025-04-30',
        entryType: 'Multiple Entry',
        notes: 'UAE national employment visa'
      },
      {
        id: 'vp2',
        personName: 'James Wilson',
        type: 'Work Permit',
        documentType: 'Residence Permit',
        documentId: 'RP20230056789',
        status: 'registered',
        country: 'United Arab Emirates',
        validFrom: '2023-06-15',
        validTo: '2025-06-14',
        entryType: 'Multiple Entry',
        notes: 'Foreign expert residence permit'
      },
      {
        id: 'vp3',
        personName: 'Lisa Brown',
        type: 'Visa',
        documentType: 'Business Visa',
        documentId: 'BV20240012345',
        status: 'archived',
        country: 'United Arab Emirates',
        validFrom: '2023-11-01',
        validTo: '2024-01-31',
        entryType: 'Single Entry',
        notes: 'Business development consultant'
      }
    ],
    licenses: [
      {
        id: 'l1',
        name: 'Trade License',
        licenseNumber: 'DMCC-12345678',
        issuingAuthority: 'Dubai Multi Commodities Centre',
        status: 'archived',
        industry: 'Management Consultancy',
        scope: 'Providing management consulting services',
        validFrom: '2020-03-10',
        validTo: '2024-03-09',
        notes: 'Renewal process initiated'
      },
      {
        id: 'l2',
        name: 'Commercial License',
        licenseNumber: 'CL-98765432',
        issuingAuthority: 'Department of Economic Development',
        status: 'archived',
        industry: 'Business Services',
        scope: 'Business advisory and consultancy',
        validFrom: '2020-04-01',
        validTo: '2024-03-31',
        notes: 'Needs immediate renewal'
      }
    ],
    recurringServices: [
      {
        id: 'rs1',
        name: 'Monthly Tax Submission',
        description: 'Submit monthly tax report to the tax office',
        nextDueDate: '2024-05-15',
        frequency: 'Monthly',
        status: 'upcoming',
        type: 'tax',
        assignedTo: 'Client'
      },
      {
        id: 'rs2',
        name: 'Annual Trade License Renewal',
        description: 'Renew annual trade license with Dubai authorities',
        nextDueDate: '2024-03-10',
        frequency: 'Annual',
        status: 'overdue',
        type: 'license'
      }
    ],
    documents: [
      { 
        id: 'd1', 
        name: 'Trade License', 
        uploadDate: '2020-03-10', 
        type: 'License',
        category: 'Govt issued Documents',
        size: '1.2 MB'
      },
      { 
        id: 'd2', 
        name: 'Memorandum of Association', 
        uploadDate: '2020-03-12', 
        type: 'Legal',
        category: 'Govt issued Documents',
        size: '3.7 MB'
      },
      { 
        id: 'd3', 
        name: 'Staff Handbook', 
        uploadDate: '2023-04-20', 
        type: 'Internal',
        category: 'Internal Documents',
        size: '2.5 MB'
      },
      { 
        id: 'd4', 
        name: 'IT Support Contract', 
        uploadDate: '2023-11-08', 
        type: 'Extra',
        category: 'Extra Documents',
        size: '1.9 MB'
      },
    ],
    users: [
      { 
        id: 'u1', 
        name: 'Ahmed Al Mansoori', 
        email: 'ahmed.almansoori@example.com', 
        role: 'Admin', 
        lastActive: '2024-03-01',
        isPrimary: true
      },
      { 
        id: 'u2', 
        name: 'James Wilson', 
        email: 'james.wilson@example.com', 
        role: 'Editor', 
        lastActive: '2024-02-28',
        isPrimary: false
      },
    ]
  }
];

export function generateStaticParams() {
  return entities.map((entity) => ({
    id: entity.id,
  }));
}

export default function EntityDetailsPage({ params }: { params: { id: string } }) {
  // Find the entity based on the ID from URL
  const entity = entities.find(e => e.id === params.id);

  if (!entity) {
    return null;
  }

  return (
    <EntityDetailsClient entity={entity} />
  );
}