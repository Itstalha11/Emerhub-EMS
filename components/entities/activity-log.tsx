"use client";

import { ActivityLog } from '@/components/ui/activity-log';

// Mock data for entity activity logs
const entityActivityLogs = [
  {
    id: 'a1',
    type: 'document-verified',
    title: 'Document Verified',
    description: 'Certificate of Incorporation has been verified',
    timestamp: new Date('2024-05-15T10:30:00'),
    user: 'Admin User',
    icon: 'check',
    category: 'document'
  },
  {
    id: 'a2',
    type: 'document-uploaded',
    title: 'Document Uploaded',
    description: 'New Business License uploaded',
    timestamp: new Date('2024-05-12T15:45:00'),
    user: 'John Smith',
    icon: 'file',
    category: 'document'
  },
  {
    id: 'a3',
    type: 'compliance-alert',
    title: 'Compliance Alert',
    description: 'Tax filing deadline approaching in 21 days',
    timestamp: new Date('2024-05-10T09:15:00'),
    user: 'System',
    icon: 'alert',
    category: 'compliance'
  },
  {
    id: 'a5',
    type: 'entity-updated',
    title: 'Entity Updated',
    description: 'Registration address has been updated',
    timestamp: new Date('2024-04-28T11:00:00'),
    user: 'John Smith',
    icon: 'building',
    category: 'entity'
  },
  {
    id: 'a6',
    type: 'comment-added',
    title: 'Comment Added',
    description: 'New comment on tax filing process',
    timestamp: new Date('2024-04-25T16:30:00'),
    user: 'Sarah Johnson',
    icon: 'message',
    category: 'comment'
  },
  {
    id: 'a7',
    type: 'task-completed',
    title: 'Task Completed',
    description: 'Monthly tax submission marked as completed',
    timestamp: new Date('2024-04-20T13:45:00'),
    user: 'David Lee',
    icon: 'check',
    category: 'task'
  },
  {
    id: 'a8',
    type: 'document-updated',
    title: 'Document Updated',
    description: 'Business license details updated with new expiry date',
    timestamp: new Date('2024-04-18T10:15:00'),
    user: 'Sarah Johnson',
    icon: 'pen',
    category: 'document'
  },
  {
    id: 'a9',
    type: 'compliance-completed',
    title: 'Compliance Completed',
    description: 'Quarterly tax report submitted successfully',
    timestamp: new Date('2024-04-15T09:30:00'),
    user: 'John Smith',
    icon: 'check',
    category: 'compliance'
  },
  {
    id: 'a10',
    type: 'service-added',
    title: 'Service Added',
    description: 'New recurring service added: Monthly Accounting',
    timestamp: new Date('2024-04-10T14:20:00'),
    user: 'Admin User',
    icon: 'refresh',
    category: 'service'
  }
];

export default function EntityActivityLog() {
  return (
    <ActivityLog
    activities={entityActivityLogs}
    title="History Timeline"
    description="Latest changes and updates to this entity"
    contextType="project"
    showFilters={false}
  />
  );
}