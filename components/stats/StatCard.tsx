import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: number | string
  icon: LucideIcon
  description?: string
  trendIcon?: LucideIcon
  trendColor?: string
}

export function StatCard({ title, value, icon: Icon, description, trendIcon: TrendIcon, trendColor = "text-green-500" }: StatCardProps) {
  return (
    <Card className="hover:shadow-md transition-all duration-200 hover:scale-[1.02] cursor-pointer group">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center group-hover:text-gray-700 transition-colors">
          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors mr-3">
            <Icon className="h-4 w-4 text-primary group-hover:text-primary transition-colors" />
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center">
          <span className="text-2xl font-bold group-hover:text-primary transition-colors">{value}</span>
          {TrendIcon && <TrendIcon className={`h-5 w-5 ml-2 ${trendColor}`} />}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground mt-1 group-hover:text-gray-700 transition-colors">{description}</p>
        )}
      </CardContent>
    </Card>
  )
}