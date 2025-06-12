import { AccountDetail } from '@/components/dashboard/account-detail'
import { AccountUsers } from '@/components/dashboard/account-users'
import { AccountEntities } from '@/components/dashboard/account-entities'
import { AccountServices } from '@/components/dashboard/account-services'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface AccountPageProps {
  params: {
    id: string
  }
}

export default function AccountPage({ params }: AccountPageProps) {
  return (
    <div className="space-y-8">
      <AccountDetail id={params.id} />
      
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="entities">Entities</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
        </TabsList>
        
        <TabsContent value="users" className="space-y-4">
          <AccountUsers accountId={params.id} />
        </TabsContent>
        
        <TabsContent value="entities" className="space-y-4">
          <AccountEntities accountId={params.id} />
        </TabsContent>
        
        <TabsContent value="services" className="space-y-4">
          <AccountServices accountId={params.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}