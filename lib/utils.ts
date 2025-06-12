import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Get country flag emoji
export const getCountryFlag = (countryCode: string): string => {
  if (!countryCode || countryCode.length !== 2) {
    return '🏳️'; // Default flag for invalid input
  }
  
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

// Format date
export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Invalid Date';
    }
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric'
    });
  } catch (error) {
    return 'Invalid Date';
  }
};

// Get status badge class
export const getStatusBadgeClass = (status: string): string => {
  const normalizedStatus = status?.toLowerCase() || '';
  
  switch (normalizedStatus) {
    case 'active':
      return 'bg-green-100 text-green-800 hover:bg-green-100';
    case 'inactive':
      return '';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
    case 'expired':
      return 'bg-red-100 text-red-800 hover:bg-red-100';
    case 'verified':
      return 'bg-green-100 text-green-800 hover:bg-green-100';
    case 'in-progress':
      return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
    case 'overdue':
      return 'bg-red-100 text-red-800 hover:bg-red-100';
    case 'upcoming':
      return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
    default:
      return '';
  }
};

// Get priority badge class
export const getPriorityBadgeClass = (priority: string): string => {
  const normalizedPriority = priority?.toLowerCase() || '';
  
  switch (normalizedPriority) {
    case 'critical':
      return 'bg-red-100 text-red-800 hover:bg-red-100';
    case 'high':
      return 'bg-orange-100 text-orange-800 hover:bg-orange-100';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
    case 'low':
      return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
    default:
      return '';
  }
};

// Get status badge variant
export const getStatusBadgeVariant = (status: string): 'default' | 'destructive' | 'outline' | 'secondary' => {
  const normalizedStatus = status?.toLowerCase() || '';
  
  switch (normalizedStatus) {
    case 'expired':
    case 'overdue':
      return 'destructive';
    case 'inactive':
      return 'secondary';
    case 'active':
    case 'verified':
    case 'in-progress':
    case 'upcoming':
    case 'pending':
      return 'default';
    default:
      return 'outline';
  }
};

// Get priority badge variant
export const getPriorityBadgeVariant = (priority: string): 'default' | 'destructive' | 'outline' | 'secondary' => {
  const normalizedPriority = priority?.toLowerCase() || '';
  
  switch (normalizedPriority) {
    case 'critical':
      return 'destructive';
    case 'high':
    case 'medium':
    case 'low':
      return 'default';
    default:
      return 'secondary';
  }
};

// Get status badge component props
export const getStatusBadge = (status: string) => {
  return {
    variant: getStatusBadgeVariant(status),
    className: getStatusBadgeClass(status)
  };
};