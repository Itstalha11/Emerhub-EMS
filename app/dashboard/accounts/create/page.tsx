import { AccountCreateForm } from '@/components/dashboard/account-create-form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function CreateAccountPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Create Account</h2>
        <p className="text-muted-foreground">
          Set up a new corporate account for client onboarding
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>
            Enter the details for the new corporate account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AccountCreateForm />
        </CardContent>
      </Card>
    </div>
  )
}