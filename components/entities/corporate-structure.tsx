"use client"

import { useState } from "react"
import { Building, ChevronDown, ChevronRight, User, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface Person {
  id: number
  name: string
  title?: string
  type?: string
  percentage?: number
  role?: string
  nationality: string
  appointed?: string
}

interface CorporateStructureProps {
  data: {
    entity: {
      id: number
      name: string
      type: string
    }
    shareholders: Person[]
    directors: Person[]
    commissioners: Person[]
  }
}

export function CorporateStructure({ data }: CorporateStructureProps) {
  const [openSections, setOpenSections] = useState({
    shareholders: true,
    directors: true,
    commissioners: true,
  })

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
  }

  const getAvatarColor = (type: string) => {
    if (type === "Corporate") {
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    }
    return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
  }

  return (
    <div className="space-y-6">
      {/* Entity */}
      <div className="flex justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex items-center gap-4 p-4">
            <Avatar className="h-12 w-12 border-2 border-primary">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {getInitials(data.entity.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-medium">{data.entity.name}</h3>
              <p className="text-sm text-muted-foreground">{data.entity.type}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Connecting line */}
      <div className="flex justify-center">
        <div className="h-8 w-px bg-border"></div>
      </div>

      {/* Shareholders */}
      <Collapsible open={openSections.shareholders} onOpenChange={() => toggleSection("shareholders")}>
        <div className="flex items-center gap-2">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
              {openSections.shareholders ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </CollapsibleTrigger>
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Users className="h-5 w-5" /> Shareholders
          </h3>
        </div>

        <CollapsibleContent className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {data.shareholders.map((shareholder) => (
              <Card key={shareholder.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className={getAvatarColor(shareholder.type || "Individual")}>
                        {shareholder.type === "Corporate" ? (
                          <Building className="h-5 w-5" />
                        ) : (
                          getInitials(shareholder.name)
                        )}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{shareholder.name}</h4>
                        <span className="text-sm font-medium">{shareholder.percentage}%</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{shareholder.type}</p>
                      <div className="mt-2">
                        <Progress value={shareholder.percentage} className="h-1.5" />
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                        <span>{shareholder.nationality}</span>
                        {shareholder.role && <span>{shareholder.role}</span>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Directors */}
      <Collapsible open={openSections.directors} onOpenChange={() => toggleSection("directors")}>
        <div className="flex items-center gap-2">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
              {openSections.directors ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </CollapsibleTrigger>
          <h3 className="text-lg font-medium flex items-center gap-2">
            <User className="h-5 w-5" /> Directors
          </h3>
        </div>

        <CollapsibleContent className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {data.directors.map((director) => (
              <Card key={director.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                        {getInitials(director.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">{director.name}</h4>
                      <p className="text-sm text-muted-foreground">{director.title}</p>
                      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                        <span>{director.nationality}</span>
                        <span>Appointed: {new Date(director.appointed || "").toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Commissioners */}
      <Collapsible open={openSections.commissioners} onOpenChange={() => toggleSection("commissioners")}>
        <div className="flex items-center gap-2">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
              {openSections.commissioners ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </CollapsibleTrigger>
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Users className="h-5 w-5" /> Commissioners
          </h3>
        </div>

        <CollapsibleContent className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {data.commissioners.map((commissioner) => (
              <Card key={commissioner.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                        {getInitials(commissioner.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">{commissioner.name}</h4>
                      <p className="text-sm text-muted-foreground">{commissioner.title}</p>
                      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                        <span>{commissioner.nationality}</span>
                        <span>Appointed: {new Date(commissioner.appointed || "").toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}