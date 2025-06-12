"use client";

import { useState } from 'react'
import { AccountsList } from '@/components/dashboard/accounts-list'
import { AccountsFilter } from '@/components/dashboard/accounts-filter'
import { AccountCreateDialog } from '@/components/dashboard/account-create-dialog'
import { PageHeader } from '@/components/ui/page-header'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function AccountsPage() {
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Accounts"
        description="Manage corporate accounts and their users"
        action={
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Account
          </Button>
        }
      />

      <AccountsFilter />
      <AccountsList />
      
      <AccountCreateDialog 
        open={showCreateDialog} 
        onOpenChange={setShowCreateDialog} 
      />
    </div>
  )
}