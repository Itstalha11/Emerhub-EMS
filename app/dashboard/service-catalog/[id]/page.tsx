"use client";

import { useParams, useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2,
  FileText,
  Shield,
  Calculator,
  Users,
  Globe,
  CheckCircle2,
  Clock,
  MessageCircle,
  ArrowLeft,
  Calendar,
  DollarSign,
  Settings
} from "lucide-react";

// Mock data - in real app, this would be fetched based on ID
const catalogServices: Record<string, any> = {
  "SC001": {
    id: "SC001",
    name: "Company Registration",
    description: "Complete business registration and incorporation services",
    category: "Registration",
    type: "one-time",
    market: "Vietnam",
    duration: "2-4 weeks",
    popularity: "high",
    compatibility: "entity",
    features: [
      "Certificate of Incorporation",
      "Business License",
      "Tax Registration",
      "Bank Account Opening Support"
    ],
    icon: Building2,
    fullDescription: "Our comprehensive company registration service provides end-to-end support for establishing your business entity in Vietnam. We handle all paperwork, government filings, and regulatory requirements to ensure smooth and compliant business setup.",
    requirements: [
      "Valid passport copies of all shareholders",
      "Proof of registered address",
      "Initial capital deposit proof",
      "Business plan outline"
    ],
    process: [
      { step: 1, title: "Initial Consultation", description: "Discuss business structure and requirements" },
      { step: 2, title: "Document Preparation", description: "Prepare all necessary registration documents" },
      { step: 3, title: "Government Filing", description: "Submit applications to relevant authorities" },
      { step: 4, title: "License Issuance", description: "Receive business license and certificates" }
    ],
    pricing: {
      base: "$2,500",
      additional: [
        { item: "Express Processing", price: "$500" },
        { item: "Additional Business Lines", price: "$200/each" }
      ]
    }
  },
  "SC002": { 
    id: "SC002",
    name: "Tax Compliance Management",
    description: "Ongoing tax filing, reporting, and compliance management services",
    category: "Tax & Accounting",
    type: "recurring",
    market: "Indonesia",
    duration: "Monthly/Quarterly",
    popularity: "high",
    compatibility: "both",
    features: [
      "Monthly Tax Filing",
      "Quarterly Reports",
      "VAT Management",
      "Audit Support"
    ],
    icon: Calculator,
    fullDescription: "Stay compliant with Indonesian tax regulations through our comprehensive tax management service. We handle all aspects of tax filing, reporting, and compliance to ensure your business meets all regulatory requirements while optimizing tax efficiency.",
    requirements: [
      "Company registration documents",
      "Financial statements",
      "Transaction records",
      "Employee payroll data"
    ],
    process: [
      { step: 1, title: "Account Setup", description: "Configure tax accounts and reporting systems" },
      { step: 2, title: "Monthly Processing", description: "Process and file monthly tax returns" },
      { step: 3, title: "Quarterly Review", description: "Comprehensive quarterly tax review and optimization" },
      { step: 4, title: "Annual Filing", description: "Prepare and submit annual tax returns" }
    ],
    pricing: {
      base: "$800/month",
      additional: [
        { item: "Audit Support", price: "$1,500" },
        { item: "Tax Planning Consultation", price: "$500/session" }
      ]
    }
  },
  "SC003": {
    id: "SC003",
    name: "Work Permit & Visa Services", 
    description: "Employment visa and work permit applications for foreign employees",
    category: "Immigration",
    type: "one-time",
    market: "Philippines",
    duration: "3-6 weeks",
    popularity: "medium",
    compatibility: "entity",
    features: [
      "Work Permit Application",
      "Visa Processing",
      "Document Preparation",
      "Government Liaison"
    ],
    icon: Users,
    fullDescription: "Navigate the complex immigration requirements of the Philippines with our expert visa and work permit services. We manage the entire application process from document preparation to government liaison, ensuring timely approval for your foreign employees.",
    requirements: [
      "Employee passport and photos",
      "Employment contract",
      "Company registration documents",
      "Educational certificates"
    ],
    process: [
      { step: 1, title: "Document Collection", description: "Gather all required documents from employee and employer" },
      { step: 2, title: "Application Preparation", description: "Prepare and review all application forms" },
      { step: 3, title: "Submission", description: "Submit applications to immigration authorities" },
      { step: 4, title: "Approval & Collection", description: "Monitor approval and collect permits" }
    ],
    pricing: {
      base: "$1,200/person",
      additional: [
        { item: "Express Processing", price: "$400" },
        { item: "Family Visa Addition", price: "$600/person" }
      ]
    }
  },
  "SC004": {
    id: "SC004",
    name: "Payroll Management",
    description: "Complete payroll processing and employee benefits administration",
    category: "HR & Payroll",
    type: "recurring", 
    market: "Singapore",
    duration: "Monthly",
    popularity: "medium",
    compatibility: "entity",
    features: [
      "Monthly Payroll Processing",
      "Social Insurance Management",
      "Employee Benefits",
      "Compliance Reporting"
    ],
    icon: Users,
    fullDescription: "Streamline your HR operations with our comprehensive payroll management service. We handle everything from salary calculations and CPF contributions to leave management and statutory reporting, ensuring accurate and timely payroll processing every month.",
    requirements: [
      "Employee contracts and details",
      "Salary structure information",
      "Bank account details",
      "CPF submission numbers"
    ],
    process: [
      { step: 1, title: "System Setup", description: "Configure payroll system with employee data" },
      { step: 2, title: "Monthly Processing", description: "Calculate salaries, deductions, and benefits" },
      { step: 3, title: "Disbursement", description: "Process salary payments and statutory contributions" },
      { step: 4, title: "Reporting", description: "Generate payslips and compliance reports" }
    ],
    pricing: {
      base: "$50/employee/month",
      additional: [
        { item: "Minimum charge (up to 5 employees)", price: "$250/month" },
        { item: "Year-end tax filing", price: "$100/employee" }
      ]
    }
  },
  "SC005": {
    id: "SC005",
    name: "Legal Document Review",
    description: "Professional review and preparation of legal documents and contracts",
    category: "Legal",
    type: "one-time",
    market: "Malaysia",
    duration: "1-2 weeks",
    popularity: "medium",
    compatibility: "both",
    features: [
      "Contract Review",
      "Legal Opinion",
      "Document Drafting",
      "Compliance Check"
    ],
    icon: FileText,
    fullDescription: "Protect your business interests with our professional legal document review service. Our experienced legal team reviews, drafts, and optimizes your contracts and legal documents to ensure compliance with Malaysian law while safeguarding your business objectives.",
    requirements: [
      "Draft documents for review",
      "Business context and objectives",
      "Relevant existing agreements",
      "Specific concerns or requirements"
    ],
    process: [
      { step: 1, title: "Document Submission", description: "Submit documents and requirements for review" },
      { step: 2, title: "Legal Analysis", description: "Comprehensive legal review and risk assessment" },
      { step: 3, title: "Recommendations", description: "Provide detailed recommendations and revisions" },
      { step: 4, title: "Finalization", description: "Finalize documents with incorporated changes" }
    ],
    pricing: {
      base: "$500-2,000",
      additional: [
        { item: "Rush service (48 hours)", price: "50% surcharge" },
        { item: "Complex negotiations support", price: "$300/hour" }
      ]
    }
  },
  "SC006": {
    id: "SC006",
    name: "Compliance Audit & Review",
    description: "Comprehensive compliance audit and risk assessment services",
    category: "Compliance",
    type: "one-time",
    market: "Thailand",
    duration: "2-3 weeks", 
    popularity: "low",
    compatibility: "both",
    features: [
      "Compliance Assessment",
      "Risk Analysis",
      "Remediation Plan",
      "Ongoing Monitoring"
    ],
    icon: Shield,
    fullDescription: "Ensure your business meets all regulatory requirements with our thorough compliance audit service. We assess your current compliance status, identify gaps and risks, and provide actionable remediation plans to maintain regulatory compliance in Thailand.",
    requirements: [
      "Company registration documents",
      "Current policies and procedures",
      "Financial records",
      "Operational documentation"
    ],
    process: [
      { step: 1, title: "Initial Assessment", description: "Review current compliance status and documentation" },
      { step: 2, title: "Gap Analysis", description: "Identify compliance gaps and risk areas" },
      { step: 3, title: "Report Generation", description: "Prepare detailed compliance report with findings" },
      { step: 4, title: "Remediation Planning", description: "Develop action plan for compliance improvement" }
    ],
    pricing: {
      base: "$3,500",
      additional: [
        { item: "Quarterly follow-up audits", price: "$1,000/audit" },
        { item: "Implementation support", price: "$2,000" }
      ]
    }
  },
  "SC007": {
    id: "SC007",
    name: "Business License Renewal",
    description: "Annual business license and permit renewal services",
    category: "Licensing",
    type: "recurring",
    market: "Vietnam",
    duration: "Annually",
    popularity: "high",
    compatibility: "entity",
    features: [
      "License Monitoring",
      "Renewal Processing",
      "Government Filing",
      "Compliance Updates"
    ],
    icon: CheckCircle2,
    fullDescription: "Never miss a license renewal deadline with our comprehensive license management service. We track all your business licenses and permits, handle renewal applications, and ensure continuous compliance with Vietnamese regulations.",
    requirements: [
      "Current business licenses",
      "Company registration details",
      "Financial statements",
      "Tax clearance certificates"
    ],
    process: [
      { step: 1, title: "License Tracking", description: "Monitor all licenses and renewal deadlines" },
      { step: 2, title: "Document Preparation", description: "Prepare renewal applications and supporting documents" },
      { step: 3, title: "Submission", description: "Submit renewal applications to authorities" },
      { step: 4, title: "Follow-up", description: "Track approval and collect renewed licenses" }
    ],
    pricing: {
      base: "$1,500/year",
      additional: [
        { item: "Additional licenses", price: "$300/license" },
        { item: "Emergency renewal", price: "$500" }
      ]
    }
  },
  "SC008": {
    id: "SC008",
    name: "Market Entry Consulting",
    description: "Strategic consulting for business expansion and market entry",
    category: "Consulting",
    type: "one-time",
    market: "Indonesia",
    duration: "4-8 weeks",
    popularity: "medium",
    compatibility: "account",
    features: [
      "Market Analysis",
      "Regulatory Assessment", 
      "Entry Strategy",
      "Implementation Support"
    ],
    icon: Globe,
    fullDescription: "Successfully enter the Indonesian market with our comprehensive market entry consulting service. We provide in-depth market analysis, regulatory guidance, and strategic planning to ensure your business expansion is well-informed and properly executed.",
    requirements: [
      "Business plan and objectives",
      "Financial projections",
      "Product/service information",
      "Target market data"
    ],
    process: [
      { step: 1, title: "Market Research", description: "Conduct comprehensive market and competitor analysis" },
      { step: 2, title: "Regulatory Review", description: "Assess regulatory requirements and compliance needs" },
      { step: 3, title: "Strategy Development", description: "Develop tailored market entry strategy" },
      { step: 4, title: "Implementation Roadmap", description: "Create detailed implementation plan with timelines" }
    ],
    pricing: {
      base: "$8,000-15,000",
      additional: [
        { item: "Ongoing advisory (6 months)", price: "$2,000/month" },
        { item: "Partner search services", price: "$5,000" }
      ]
    }
  },
  "SC009": {
    id: "SC009",
    name: "Comprehensive Digital Transformation Services",
    description: "Our comprehensive digital transformation service helps businesses modernize their operations through cutting-edge technology solutions. We provide end-to-end consulting, implementation, and ongoing support for digital initiatives including cloud migration, process automation, data analytics, cybersecurity enhancement, and employee training. Our expert team works closely with your organization to develop a customized roadmap that aligns with your business goals and ensures seamless integration with existing systems while maximizing ROI and operational efficiency.",
    category: "Technology",
    type: "one-time",
    market: "Singapore",
    duration: "12-16 weeks",
    popularity: "high",
    compatibility: "account",
    features: [
      "Digital Strategy Development",
      "Cloud Migration Services",
      "Process Automation",
      "Data Analytics Implementation",
      "Cybersecurity Assessment",
      "Employee Training Programs"
    ],
    icon: Settings,
    fullDescription: "Transform your business with our end-to-end digital transformation service. We assess your current technology landscape, develop a comprehensive digital strategy, and implement cutting-edge solutions that drive efficiency, innovation, and competitive advantage in the Singapore market.",
    requirements: [
      "Current IT infrastructure documentation",
      "Business process workflows",
      "Strategic objectives",
      "Budget parameters",
      "Timeline expectations"
    ],
    process: [
      { step: 1, title: "Digital Maturity Assessment", description: "Evaluate current digital capabilities and identify gaps" },
      { step: 2, title: "Strategy Development", description: "Create comprehensive digital transformation roadmap" },
      { step: 3, title: "Solution Implementation", description: "Deploy selected technologies and solutions" },
      { step: 4, title: "Change Management", description: "Train staff and ensure adoption" },
      { step: 5, title: "Optimization", description: "Monitor, measure, and optimize solutions" }
    ],
    pricing: {
      base: "$50,000-150,000",
      additional: [
        { item: "Extended support (12 months)", price: "$5,000/month" },
        { item: "Additional training sessions", price: "$2,000/session" },
        { item: "Custom integration development", price: "Quote based on scope" }
      ]
    }
  }
};

const COUNTRY_FLAGS: Record<string, string> = {
  "Vietnam": "🇻🇳",
  "Indonesia": "🇮🇩", 
  "Philippines": "🇵🇭",
  "Singapore": "🇸🇬",
  "Malaysia": "🇲🇾",
  "Thailand": "🇹🇭",
};

export default function ServiceCatalogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const serviceId = params.id as string;
  const service = catalogServices[serviceId];

  if (!service) {
    return (
      <div className="space-y-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
          <p className="text-muted-foreground mb-6">The service you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/dashboard/service-catalog')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Service Catalog
          </Button>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  const handleContactSales = () => {
    // In a real application, this would open a contact form or initiate a sales process
    console.log(`Contact sales for service: ${service.name}`);
  };

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        onClick={() => router.push('/dashboard/service-catalog')}
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Service Catalog
      </Button>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{service.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>{service.category}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  <span>{COUNTRY_FLAGS[service.market]} {service.market}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{service.duration}</span>
                </div>
                <span>•</span>
                <Badge variant={service.type === 'recurring' ? 'secondary' : 'outline'} className="text-sm">
                  {service.type === 'recurring' ? 'Recurring' : 'One-Time'}
                </Badge>
              </div>
            </div>
          </div>
          <Button onClick={handleContactSales} size="lg">
            <MessageCircle className="h-4 w-4 mr-2" />
            Contact Sales
          </Button>
        </div>
      </div>

      {/* Service Overview - Full Width */}
      <Card>
        <CardHeader>
          <CardTitle>Service Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground leading-relaxed text-lg">
            {service.fullDescription}
          </p>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Why Choose Our Service</h3>
            <p className="text-muted-foreground leading-relaxed">
              Our experienced team brings deep expertise in {service.market.toLowerCase()} business regulations and market dynamics. 
              We understand the unique challenges businesses face when navigating complex regulatory environments and provide 
              tailored solutions that ensure compliance while optimizing operational efficiency.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">What's Included</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Comprehensive initial consultation and requirement analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Professional document preparation and review</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Direct submission to relevant government authorities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Real-time progress tracking and status updates</span>
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Dedicated project manager assigned to your case</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Follow-up support and issue resolution</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Compliance guidance and regulatory updates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Post-completion documentation and certificates</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Our Commitment</h3>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="text-muted-foreground leading-relaxed">
                <strong>Quality Assurance:</strong> We maintain strong relationships with local authorities and regulatory bodies, 
                ensuring smooth processing and timely resolution of any issues that may arise. Our team stays up-to-date with 
                the latest regulatory changes and requirements, providing you with current and accurate guidance at every step.
              </p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="text-muted-foreground leading-relaxed">
                <strong>Transparency:</strong> You'll receive regular updates on your application status, clear communication 
                about any additional requirements, and detailed explanations of each step in the process. We believe in keeping 
                our clients informed and involved throughout the entire service delivery.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Service Delivery Timeline</h3>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Estimated Duration:</strong> {service.duration}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The timeline may vary depending on government processing times, document completeness, and any additional 
              requirements that may arise during the application process. We will provide you with realistic timelines 
              and keep you updated on any potential delays or expedited processing opportunities.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}