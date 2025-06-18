"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Building2,
  FileText,
  Shield,
  Calculator,
  Users,
  Globe,
  CheckCircle2,
  Clock,
  Star,
  MoreVertical,
  Settings,
  MessageCircle,
  Search,
  Filter,
  X
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

// Mock data for service catalog
const catalogServices = [
  {
    id: "SC001",
    name: "Company Registration",
    description: "Complete business registration and incorporation services",
    category: "Registration",
    type: "one-time",
    market: "Vietnam",
    duration: "2-4 weeks",
    popularity: "high",
    compatibility: "entity", // entity, account, or both
    features: [
      "Certificate of Incorporation",
      "Business License",
      "Tax Registration",
      "Bank Account Opening Support"
    ],
    icon: Building2
  },
  {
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
    icon: Calculator
  },
  {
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
    icon: Users
  },
  {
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
    icon: Users
  },
  {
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
    icon: FileText
  },
  {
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
    icon: Shield
  },
  {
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
    icon: CheckCircle2
  },
  {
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
    icon: Globe
  },
  {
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
    icon: Settings
  }
];

export default function ServiceCatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [marketFilter, setMarketFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedService, setSelectedService] = useState<any>(null);
  const itemsPerPage = 9;

  // Filter services based on search and filters
  const filteredServices = catalogServices.filter((service) => {
    // Search filter
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory = categoryFilter === "all" || service.category === categoryFilter;

    // Market filter
    const matchesMarket = marketFilter === "all" || service.market === marketFilter;

    // Type filter
    const matchesType = typeFilter === "all" || service.type === typeFilter;

    return matchesSearch && matchesCategory && matchesMarket && matchesType;
  });
  
  // Get unique categories and markets for filter dropdowns
  const categories = Array.from(new Set(catalogServices.map(service => service.category)));
  const markets = Array.from(new Set(catalogServices.map(service => service.market)));

  // Pagination calculations
  const totalItems = filteredServices.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedServices = filteredServices.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, marketFilter, typeFilter]);


  const getCompatibilityBadge = (compatibility: string) => {
    const compatibilityConfig = {
      "entity": { color: "bg-blue-100 text-blue-800 border-blue-300", label: "Entity Only", icon: Building2 },
      "account": { color: "bg-green-100 text-green-800 border-green-300", label: "Account Only", icon: Users },
      "both": { color: "bg-indigo-100 text-indigo-800 border-indigo-300", label: "Entity & Account", icon: Globe }
    };

    const config = compatibilityConfig[compatibility as keyof typeof compatibilityConfig] || compatibilityConfig["both"];
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`${config.color} border font-medium px-3 py-1`}>
        <Icon className="h-3 w-3 mr-1.5" />
        {config.label}
      </Badge>
    );
  };

  const COUNTRY_FLAGS: Record<string, string> = {
    "Vietnam": "🇻🇳",
    "Indonesia": "🇮🇩", 
    "Philippines": "🇵🇭",
    "Singapore": "🇸🇬",
    "Malaysia": "🇲🇾",
    "Thailand": "🇹🇭",
  };

  const handleContactSales = (service: any) => {
    // In a real application, this would open a contact form or initiate a sales process
    console.log(`Contact sales for service: ${service.name}`);
    // You could also open a modal, redirect to a contact page, or trigger an email
  };

  const openServiceModal = (service: any) => {
    setSelectedService(service);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Service Catalog (${catalogServices.length})`}
        description="Discover comprehensive business services across Southeast Asia markets"
      />

      {/* Filters */}
      <div className="space-y-4 mb-8">
        {/* Search Section */}
        <div className="w-full">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search services by name, category, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full"
            />
          </div>
        </div>
        
        {/* Filters Section */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Filter className="h-4 w-4" />
            <span>Filter by:</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 flex-1 max-w-4xl">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={marketFilter} onValueChange={setMarketFilter}>
              <SelectTrigger>
                <Globe className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Markets" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Markets</SelectItem>
                {markets.map((market) => (
                  <SelectItem key={market} value={market}>
                    <span className="flex items-center gap-2">
                      <span>{COUNTRY_FLAGS[market]}</span>
                      {market}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <Clock className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="one-time">One-Time</SelectItem>
                <SelectItem value="recurring">Recurring</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      {paginatedServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          {paginatedServices.map((service) => {
            return (
              <Card key={service.id} className="hover:shadow-md transition-all duration-200">
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-lg leading-tight">{service.name}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{service.category}</span>
                        <span>•</span>
                        <span>{service.duration}</span>
                      </div>
                    </div>
                    
                    {/* Description */}
                    <div className="text-sm text-muted-foreground">
                      <p className="line-clamp-1 mb-1">
                        {service.description}
                      </p>
                      <button
                        onClick={() => openServiceModal(service)}
                        className="text-primary hover:text-primary/80 text-xs font-medium"
                      >
                        View Details
                      </button>
                    </div>
                    
                    {/* Market */}
                    <div className="flex items-center gap-1 text-sm">
                      <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-muted-foreground">Market:</span>
                      <span className="flex items-center gap-1">
                        <span className="text-base">{COUNTRY_FLAGS[service.market]}</span>
                        <span>{service.market}</span>
                      </span>
                    </div>

                    {/* Compatibility */}
                    <div className="flex items-center gap-2">
                      {getCompatibilityBadge(service.compatibility)}</div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline"
                        onClick={() => handleContactSales(service)}
                        className="flex-1"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contact Sales
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No Services Found</h3>
            <p className="text-muted-foreground mb-4">
              No services match your current filters.
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery("");
              setCategoryFilter("all");
              setMarketFilter("all");
              setTypeFilter("all");
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 mt-6">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} services
          </p>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 2 && page <= currentPage + 2)
                ) {
                  return (
                    <PaginationItem key={page}>
                      <PaginationLink
                        onClick={() => setCurrentPage(page)}
                        isActive={currentPage === page}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  );
                } else if (
                  page === currentPage - 3 ||
                  page === currentPage + 3
                ) {
                  return (
                    <PaginationItem key={page}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  );
                }
                return null;
              })}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Service Details Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <DialogTitle className="text-xl font-semibold mb-2">
                      {selectedService.name}
                    </DialogTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm text-muted-foreground">{selectedService.category}</span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">{selectedService.duration}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Full Description */}
                <div>
                  <h3 className="font-medium mb-2">Service Description</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedService.description}
                  </p>
                </div>

                {/* Market Information */}
                <div>
                  <h3 className="font-medium mb-2">Available Market</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-base">{COUNTRY_FLAGS[selectedService.market]}</span>
                    <span className="text-sm">{selectedService.market}</span>
                  </div>
                </div>

                {/* Compatibility Information */}
                <div>
                  <h3 className="font-medium mb-2">Service Compatibility</h3>
                  <div className="flex items-center gap-2">
                    {getCompatibilityBadge(selectedService.compatibility)}
                    <span className="text-sm text-muted-foreground">
                      {selectedService.compatibility === 'entity' && 'This service is available for entities only'}
                      {selectedService.compatibility === 'account' && 'This service is available for accounts only'}
                      {selectedService.compatibility === 'both' && 'This service is available for both entities and accounts'}
                    </span>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h3 className="font-medium mb-3">Key Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedService.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button 
                    onClick={() => handleContactSales(selectedService)}
                    className="flex-1"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Sales
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setSelectedService(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}