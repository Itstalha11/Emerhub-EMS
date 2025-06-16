"use client";

import { useState, useEffect } from 'react';
import { EntityFilters } from '@/components/entities/entity-filters'
import EntityList from '@/components/entities/entity-list'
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

// Mock data for entities
const mockEntities = [
  {
    id: '1',
    name: 'PT Emerhub Indonesia',
    country: 'Indonesia',
    countryCode: 'ID',
    office: 'Jakarta',
    type: 'PT (Limited Liability)',
    status: 'registered',
    registrationNumber: '9120384756',
    taxId: '81.209.374.9-111.000',
    clientOwner: {
      name: 'John Anderson',
      email: 'john.anderson@techcorp.com'
    }
  },
  {
    id: '2',
    name: 'Emerhub Vietnam LLC',
    country: 'Vietnam',
    countryCode: 'VN',
    office: 'Ho Chi Minh City',
    type: 'Limited Liability Company',
    status: 'in-process',
    registrationNumber: 'VN7654321',
    taxId: 'VN8765432109',
    clientOwner: {
      name: 'Sarah Chen',
      email: 'sarah.chen@innovate.vn'
    }
  },
  {
    id: '3',
    name: 'Emerhub UAE Management Consultancies',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    office: 'Dubai',
    type: 'Limited Liability Company',
    status: 'archived',
    registrationNumber: 'AE9876543',
    taxId: 'TAX1234567UAE',
    clientOwner: {
      name: 'Ahmed Al-Rashid',
      email: 'ahmed.rashid@globalventures.ae'
    }
  }
];

export default function EntitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter entities based on search and filters
  const filteredEntities = mockEntities.filter((entity) => {
    // Exclude archived entities
    if (entity.status === 'archived') return false;

    // Search filter
    const matchesSearch = entity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entity.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entity.country.toLowerCase().includes(searchQuery.toLowerCase());

    // Country filter
    const matchesCountry = countryFilter === "all" || entity.country === countryFilter;

    // Type filter
    const matchesType = typeFilter === "all" || entity.type === typeFilter;

    // Status filter
    const matchesStatus = statusFilter === "all" || entity.status === statusFilter;

    return matchesSearch && matchesCountry && matchesType && matchesStatus;
  });
  
  // Get unique countries for filter dropdown
  const countries = Array.from(new Set(mockEntities.map(entity => entity.country)));

  // Pagination calculations
  const totalItems = filteredEntities.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedEntities = filteredEntities.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, countryFilter, typeFilter, statusFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Entities (${mockEntities.length})`}
        description="Manage legal entities and their compliance requirements"
      />

      <EntityFilters 
        searchTerm={searchQuery}
        setSearchTerm={setSearchQuery}
        countryFilter={countryFilter}
        setCountryFilter={setCountryFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <EntityList 
        entities={paginatedEntities} 
        variant="client-view" 
        showColumns={['office', 'clientOwner']}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 mt-6">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} entities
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