"use client";

import { useState, useEffect } from "react";
import { ServiceFilters } from "@/components/projects/service-filters";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  Plus, 
  Calendar as CalendarIconLucide, 
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  MoreVertical,
  RefreshCw,
  AlertTriangle,
  Settings,
  ChevronRight
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MOCK_SERVICES } from "@/components/projects/mock-data";
import { Service } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [marketFilter, setMarketFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Compact layout
  const router = useRouter();

  // Filter services based on search and filters
  const filteredServices = MOCK_SERVICES.filter((service) => {
    // Search filter
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.entity.toLowerCase().includes(searchQuery.toLowerCase());

    // Status filter
    const matchesStatus = statusFilter === "all" || service.status === statusFilter;

    // Market filter
    const matchesMarket = marketFilter === "all" || service.market === marketFilter;

    // Type filter (recurring or one-time)
    const matchesType = typeFilter === "all" || 
      (typeFilter === "recurring" && service.isRecurring) || 
      (typeFilter === "one-time" && !service.isRecurring);

    return matchesSearch && matchesStatus && matchesMarket && matchesType;
  });
  
  // Get unique markets for filter dropdown
  const markets = Array.from(new Set(MOCK_SERVICES.map(service => service.market)));

  // Helper functions for display
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: "bg-emerald-100 text-emerald-800 border-emerald-300", icon: CheckCircle2 },
      "in-progress": { color: "bg-blue-100 text-blue-800 border-blue-300", icon: Clock },
      pending: { color: "bg-amber-100 text-amber-800 border-amber-300", icon: Clock },
      completed: { color: "bg-gray-100 text-gray-800 border-gray-300", icon: CheckCircle2 },
      delayed: { color: "bg-red-100 text-red-800 border-red-300", icon: AlertTriangle }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`${config.color} border font-medium px-3 py-1`}>
        <Icon className="h-3 w-3 mr-1.5" />
        {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
      </Badge>
    );
  };

  const getFrequencyBadge = (isRecurring?: boolean, frequency?: string) => {
    if (!isRecurring) {
      return (
        <Badge variant="secondary" className="bg-slate-100 text-slate-700 border-slate-200 font-medium px-3 py-1">
          One-Time
        </Badge>
      );
    }

    const frequencyConfig = {
      "Monthly": { label: "Monthly", color: "bg-purple-100 text-purple-800 border-purple-300" },
      "Quarterly": { label: "Quarterly", color: "bg-blue-100 text-blue-800 border-blue-300" },
      "Bi-Annual": { label: "Bi-Annual", color: "bg-indigo-100 text-indigo-800 border-indigo-300" },
      "Annually": { label: "Annual", color: "bg-green-100 text-green-800 border-green-300" }
    };

    const config = frequencyConfig[frequency as keyof typeof frequencyConfig] || { label: "Recurring", color: "bg-gray-100 text-gray-800 border-gray-300" };

    return (
      <Badge variant="outline" className={`${config.color} font-medium px-3 py-1`}>
        <RefreshCw className="h-3 w-3 mr-1.5" />
        {config.label}
      </Badge>
    );
  };

  const formatDate = (dateString: string | Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(dateString));
  };

  const getDaysUntilDue = (dateString?: string | Date) => {
    if (!dateString) return null;
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const COUNTRY_FLAGS: Record<string, string> = {
    "Vietnam": "🇻🇳",
    "Indonesia": "🇮🇩",
    "Philippines": "🇵🇭",
    "Singapore": "🇸🇬",
    "Malaysia": "🇲🇾",
    "Thailand": "🇹🇭",
  };

  // Pagination calculations
  const totalItems = filteredServices.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedServices = filteredServices.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, marketFilter, typeFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Services (${MOCK_SERVICES.length})`}
        description="Manage your services and track their progress"
        action={false}
      />

      <ServiceFilters 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        marketFilter={marketFilter}
        setMarketFilter={setMarketFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        markets={markets}
      />

      {/* Services Grid */}
      {paginatedServices.length > 0 ? (
        <div className="grid grid-cols-1 gap-3">
          {paginatedServices.map((service) => {
            const daysUntilDue = getDaysUntilDue(service.endDate);
            
            return (
              <Card key={service.id} className="hover:shadow-md transition-all duration-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    {/* Left Section - Main Info */}
                    <div className="flex-1 min-w-0">
                      <div className="mb-2">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-lg leading-tight truncate">{service.name}</h3>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {getStatusBadge(service.status)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 text-sm text-muted-foreground">
                            <span className="text-base">{COUNTRY_FLAGS[service.market] || "🌍"}</span>
                            {service.market}
                          </span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-sm text-muted-foreground truncate">{service.entity}</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2 truncate">
                        {service.serviceTemplate}
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <CalendarIconLucide className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{service.isRecurring ? "Next:" : "Due:"} {formatDate(service.endDate)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-semibold text-primary">
                              {service.assignedTo.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <span className="text-muted-foreground">{service.assignedTo}</span>
                        </div>
                      </div>
                      
                      {/* Pending Task Indicator */}
                      {service.currentPendingTask && service.currentPendingTask.assignedTo === "Client" && (
                        <div className="mt-3 flex items-center gap-2">
                          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                            <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></div>
                            <span className="text-xs font-medium uppercase tracking-wide">Pending Task:</span>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-auto py-1 px-2 text-xs text-amber-700 hover:text-amber-800 hover:bg-amber-50 dark:text-amber-400 dark:hover:text-amber-300 dark:hover:bg-amber-950"
                            onClick={() => router.push(`/dashboard/projects/${service.id}?tab=timeline`)}
                          >
                            {service.currentPendingTask.title}
                            <ChevronRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Right Section - Progress/Status, Actions */}
                    <div className="flex items-center gap-4 flex-shrink-0">
                      {/* Progress or Status Info */}
                      {!service.isRecurring ? (
                        <div className="flex flex-col items-end gap-1 min-w-[200px]">
                          <div className="flex items-center justify-end mb-1">
                            {getFrequencyBadge(service.isRecurring, service.recurringFrequency)}
                          </div>
                          <div className="flex items-center gap-3 w-full">
                            <Progress value={service.progress} className="flex-1 h-2" />
                            <span className="text-sm font-medium text-primary min-w-[35px] text-right">{service.progress}%</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {service.completedSteps}/{service.totalSteps} steps
                          </span>
                        </div>
                      ) : (
                        <div className="text-right min-w-[120px]">
                          <div className="flex items-center justify-end mb-1">
                            {getFrequencyBadge(service.isRecurring, service.recurringFrequency)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Recurring Service
                          </div>
                        </div>
                      )}
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => router.push(`/dashboard/projects/${service.id}`)}>
                            <FileText className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setMarketFilter("all");
                setTypeFilter("all");
              }}>
                Clear Filters
              </Button>
              <Link href="/dashboard/projects/new">
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Service
                </Button>
              </Link>
            </div>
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
    </div>
  );
}