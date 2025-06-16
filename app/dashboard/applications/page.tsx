"use client";

import { useState, useEffect } from 'react';
import { ApplicationFilters } from '@/components/applications/application-filters'
import ApplicationList from '@/components/applications/application-list'
import { PageHeader } from '@/components/ui/page-header'
import { Button } from '@/components/ui/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { Plus } from 'lucide-react'
import Link from 'next/link'

// Mock data for applications
const mockApplications = [
  {
    id: '1',
    title: 'Business License Application',
    type: 'License',
    entity: 'PT Emerhub Indonesia',
    country: 'Indonesia',
    countryCode: 'ID',
    status: 'in-review',
    submittedDate: '2024-01-10',
    expectedCompletion: '2024-02-15',
    assignedTo: {
      name: 'Sarah Chen',
      email: 'sarah.chen@emerhub.com'
    },
    description: 'Application for primary business license renewal'
  },
  {
    id: '2',
    title: 'Work Permit Application',
    type: 'Immigration',
    entity: 'Emerhub Vietnam LLC',
    country: 'Vietnam',
    countryCode: 'VN',
    status: 'pending',
    submittedDate: '2024-01-08',
    expectedCompletion: '2024-03-01',
    assignedTo: {
      name: 'Michael Rodriguez',
      email: 'michael.rodriguez@emerhub.com'
    },
    description: 'Work permit application for foreign employee'
  },
  {
    id: '3',
    title: 'Tax Registration Update',
    type: 'Tax',
    entity: 'PT Emerhub Indonesia',
    country: 'Indonesia',
    countryCode: 'ID',
    status: 'approved',
    submittedDate: '2024-01-05',
    expectedCompletion: '2024-01-20',
    assignedTo: {
      name: 'John Anderson',
      email: 'john.anderson@emerhub.com'
    },
    description: 'Update tax registration information'
  },
  {
    id: '4',
    title: 'Environmental Compliance Certificate',
    type: 'Compliance',
    entity: 'Emerhub UAE Management Consultancies',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    status: 'rejected',
    submittedDate: '2024-01-12',
    expectedCompletion: '2024-02-28',
    assignedTo: {
      name: 'Emma Wilson',
      email: 'emma.wilson@emerhub.com'
    },
    description: 'Application for environmental compliance certificate'
  },
  {
    id: '5',
    title: 'Import License Renewal',
    type: 'License',
    entity: 'Emerhub Vietnam LLC',
    country: 'Vietnam',
    countryCode: 'VN',
    status: 'in-progress',
    submittedDate: '2024-01-15',
    expectedCompletion: '2024-03-15',
    assignedTo: {
      name: 'Sarah Chen',
      email: 'sarah.chen@emerhub.com'
    },
    description: 'Renewal of import license for trading activities'
  },
  {
    id: '6',
    title: 'Corporate Bank Account Opening',
    type: 'Banking',
    entity: 'PT Emerhub Indonesia',
    country: 'Indonesia',
    countryCode: 'ID',
    status: 'pending',
    submittedDate: '2024-01-18',
    expectedCompletion: '2024-02-10',
    assignedTo: {
      name: 'Michael Rodriguez',
      email: 'michael.rodriguez@emerhub.com'
    },
    description: 'Application to open corporate bank account'
  }
];

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter applications based on search and filters
  const filteredApplications = mockApplications.filter((application) => {
    // Search filter
    const matchesSearch = application.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      application.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      application.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      application.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Type filter
    const matchesType = typeFilter === "all" || application.type === typeFilter;

    // Status filter
    const matchesStatus = statusFilter === "all" || application.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination calculations
  const totalItems = filteredApplications.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedApplications = filteredApplications.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, typeFilter, statusFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Applications (${mockApplications.length})`}
        description="Track and manage regulatory applications and submissions"
        action={
          <Link href="/dashboard/applications/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Application
            </Button>
          </Link>
        }
      />

      <ApplicationFilters 
        searchTerm={searchQuery}
        setSearchTerm={setSearchQuery}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <ApplicationList 
        applications={paginatedApplications}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 mt-6">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} applications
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
  )
}