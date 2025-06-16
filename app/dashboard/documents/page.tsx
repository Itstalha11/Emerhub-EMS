"use client";

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/ui/page-header';
import { DocumentFilters } from '@/components/documents/document-filters';
import { DocumentList } from '@/components/documents/document-list';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

// Mock data for documents
const mockDocuments = [
  // Government Documents
  {
    id: 'd1',
    name: 'Certificate of Incorporation',
    uploadDate: '2024-03-14',
    type: 'Legal Document',
    category: 'Government',
    size: '2.4 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    expiryDate: '2025-03-14',
    status: 'valid'
  },
  {
    id: 'd2',
    name: 'Business License (SIUP)',
    uploadDate: '2024-03-01',
    type: 'License',
    category: 'Government',
    size: '1.8 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    expiryDate: '2025-03-01',
    status: 'valid'
  },
  {
    id: 'd3',
    name: 'Tax Registration Certificate',
    uploadDate: '2024-02-20',
    type: 'Tax Document',
    category: 'Government',
    size: '950 KB',
    entityName: 'Tech Solutions Ltd',
    entityId: '2',
    expiryDate: '2025-02-20',
    status: 'valid'
  },
  {
    id: 'd4',
    name: 'Trade License',
    uploadDate: '2024-01-10',
    type: 'License',
    category: 'Government',
    size: '1.2 MB',
    entityName: 'Emerhub Vietnam LLC',
    entityId: '3',
    expiryDate: '2024-06-10',
    status: 'expiring-soon'
  },
  // Internal Documents
  {
    id: 'd5',
    name: 'Board Resolution - Q1 2024',
    uploadDate: '2024-03-10',
    type: 'Internal Document',
    category: 'Internal',
    size: '1.2 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    status: 'valid'
  },
  {
    id: 'd6',
    name: 'Internal Policy Manual',
    uploadDate: '2024-02-15',
    type: 'Policy Document',
    category: 'Internal',
    size: '5.7 MB',
    entityName: 'Tech Solutions Ltd',
    entityId: '2',
    status: 'valid'
  },
  {
    id: 'd7',
    name: 'Employment Contracts',
    uploadDate: '2024-01-20',
    type: 'HR Document',
    category: 'Internal',
    size: '3.4 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    status: 'valid'
  },
  {
    id: 'd8',
    name: 'Company Bylaws',
    uploadDate: '2024-01-05',
    type: 'Legal Document',
    category: 'Internal',
    size: '2.8 MB',
    entityName: 'Emerhub Vietnam LLC',
    entityId: '3',
    status: 'valid'
  },
  // Financial Documents
  {
    id: 'd9',
    name: 'Annual Financial Statement 2023',
    uploadDate: '2024-03-01',
    type: 'Financial Report',
    category: 'Financial',
    size: '4.5 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    status: 'valid'
  },
  {
    id: 'd10',
    name: 'Audit Report 2023',
    uploadDate: '2024-02-28',
    type: 'Audit Document',
    category: 'Financial',
    size: '8.9 MB',
    entityName: 'Tech Solutions Ltd',
    entityId: '2',
    status: 'valid'
  },
  {
    id: 'd11',
    name: 'Tax Return 2023',
    uploadDate: '2024-03-15',
    type: 'Tax Document',
    category: 'Financial',
    size: '3.2 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    status: 'valid'
  },
  // Other Documents
  {
    id: 'd12',
    name: 'Insurance Policy',
    uploadDate: '2024-01-20',
    type: 'Insurance',
    category: 'Other',
    size: '2.1 MB',
    entityName: 'Tech Solutions Ltd',
    entityId: '2',
    expiryDate: '2025-01-20',
    status: 'valid'
  },
  {
    id: 'd13',
    name: 'Vendor Agreement - ABC Corp',
    uploadDate: '2024-03-05',
    type: 'Contract',
    category: 'Other',
    size: '1.5 MB',
    entityName: 'PT Emerhub Indonesia',
    entityId: '1',
    expiryDate: '2025-03-05',
    status: 'valid'
  },
  {
    id: 'd14',
    name: 'Office Lease Agreement',
    uploadDate: '2023-12-01',
    type: 'Contract',
    category: 'Other',
    size: '2.3 MB',
    entityName: 'Emerhub Vietnam LLC',
    entityId: '3',
    expiryDate: '2024-12-01',
    status: 'valid'
  }
];

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [entityFilter, setEntityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Filter documents based on search and filters
  const filteredDocuments = mockDocuments.filter((document) => {
    // Search filter
    const matchesSearch = document.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      document.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      document.entityName.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory = categoryFilter === "all" || document.category === categoryFilter;

    // Entity filter
    const matchesEntity = entityFilter === "all" || document.entityName === entityFilter;

    // Type filter
    const matchesType = typeFilter === "all" || document.type === typeFilter;

    // Status filter
    const matchesStatus = statusFilter === "all" || document.status === statusFilter;

    return matchesSearch && matchesCategory && matchesEntity && matchesType && matchesStatus;
  });

  // Get unique values for filters
  const entities = Array.from(new Set(mockDocuments.map(doc => doc.entityName)));
  const documentTypes = Array.from(new Set(mockDocuments.map(doc => doc.type)));

  // Pagination calculations
  const totalItems = filteredDocuments.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedDocuments = filteredDocuments.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, entityFilter, typeFilter, statusFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Documents (${mockDocuments.length})`}
        description="Manage all your entity documents in one place"
      />

      <DocumentFilters 
        searchTerm={searchQuery}
        setSearchTerm={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        entityFilter={entityFilter}
        setEntityFilter={setEntityFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        entities={entities}
        documentTypes={documentTypes}
      />

      <DocumentList 
        documents={paginatedDocuments}
        totalDocuments={filteredDocuments.length}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} documents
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