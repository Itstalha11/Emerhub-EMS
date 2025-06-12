"use client";

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  FileText, 
  ListFilter, 
  Search, 
  Tag, 
  Globe, 
  BarChart2, 
  ChevronRight, 
  RefreshCw, 
  Check, 
  Layers, 
  ChevronDown, 
  ChevronUp 
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface Service {
  id: string
  name: string
  market: string
  category: string
  steps: number
  tasks: number
}

interface ServicesTableProps {
  services: Service[]
}

export function ServicesTable({ services }: ServicesTableProps) {
  const [categoryFilter, setCategoryFilter] = useState("")
  const [marketFilter, setMarketFilter] = useState("")
  const [visibleItemCount, setVisibleItemCount] = useState(5)
  const [searchQuery, setSearchQuery] = useState("")
  
  // Get unique values for filters
  const categories = Array.from(new Set(services.map(service => service.category)))
  const markets = Array.from(new Set(services.map(service => service.market)))
  
  // Apply filters and search
  const filteredServices = services.filter(service => {
    // Apply category filter
    if (categoryFilter && service.category !== categoryFilter) return false
    
    // Apply market filter
    if (marketFilter && service.market !== marketFilter) return false
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        service.name.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query) ||
        service.market.toLowerCase().includes(query)
      )
    }
    
    return true
  })
  
  // Get visible services based on current count
  const visibleServices = filteredServices.slice(0, visibleItemCount)
  
  // Clear all filters
  const clearFilters = () => {
    setCategoryFilter("")
    setMarketFilter("")
    setSearchQuery("")
  }

  // Handle category filter change
  const handleCategoryChange = (value: string) => {
    setCategoryFilter(value === "all-categories" ? "" : value)
  }

  // Handle market filter change
  const handleMarketChange = (value: string) => {
    setMarketFilter(value === "all-markets" ? "" : value)
  }
  
  // Handle load more button click
  const handleLoadMore = () => {
    setVisibleItemCount(prevCount => 
      // If we're showing all items already, reset to initial count
      prevCount >= filteredServices.length ? 5 : filteredServices.length
    )
  }
  
  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    // Reset visible count when searching
    if (e.target.value) {
      setVisibleItemCount(filteredServices.length)
    } else {
      setVisibleItemCount(5)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileText className="h-5 w-5 mr-2 text-primary" />
          Services ({services.length})
        </CardTitle>
        <CardDescription className="flex items-center">
          <ListFilter className="h-4 w-4 mr-1" />
          All service templates with filters
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="text-sm font-medium mb-1 block flex items-center">
              <Search className="h-3.5 w-3.5 mr-1.5" />
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search services..." 
                className="pl-9" 
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block flex items-center">
              <Tag className="h-3.5 w-3.5 mr-1.5" />
              Category
            </label>
            <Select 
              value={categoryFilter || "all-categories"} 
              onValueChange={handleCategoryChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-categories">All categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block flex items-center">
              <Globe className="h-3.5 w-3.5 mr-1.5" />
              Market
            </label>
            <Select 
              value={marketFilter || "all-markets"} 
              onValueChange={handleMarketChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="All markets" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-markets">All markets</SelectItem>
                {markets.map(market => (
                  <SelectItem key={market} value={market}>{market}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {(categoryFilter || marketFilter || searchQuery) && (
          <div className="flex justify-between mb-4">
            <p className="text-sm text-muted-foreground flex items-center">
              <Check className="h-4 w-4 mr-1.5" />
              Showing {filteredServices.length} of {services.length} services
            </p>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Clear Filters
            </Button>
          </div>
        )}
        
        <div className="border rounded-md">
          <div className="grid grid-cols-5 gap-4 p-4 font-medium border-b bg-muted/50">
            <div className="col-span-2 flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              Service Name
            </div>
            <div className="flex items-center">
              <Globe className="h-4 w-4 mr-2" />
              Market
            </div>
            <div className="flex items-center">
              <Tag className="h-4 w-4 mr-2" />
              Category
            </div>
            <div className="text-right">Actions</div>
          </div>
          
          {visibleServices.length > 0 ? (
            <>
              {visibleServices.map(service => (
                <div key={service.id} className="grid grid-cols-5 gap-4 p-4 border-b last:border-0 items-center hover:bg-muted/50">
                  <div className="col-span-2">
                    <div className="font-medium">{service.name}</div>
                    <div className="text-sm text-muted-foreground flex items-center">
                      <BarChart2 className="h-3.5 w-3.5 mr-1.5" />
                      {service.steps} steps / {service.tasks} tasks
                    </div>
                  </div>
                  <div>{service.market}</div>
                  <div>{service.category}</div>
                  <div className="flex justify-end">
                    <Link href={`/dashboard/services/${service.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
              
              {/* Load More Button */}
              {filteredServices.length > 5 && !searchQuery && (
                <div className="p-4 flex justify-center border-t">
                  <Button 
                    variant="outline" 
                    onClick={handleLoadMore}
                    className="flex items-center gap-2"
                  >
                    {visibleItemCount < filteredServices.length ? (
                      <>
                        <Layers className="h-4 w-4" />
                        Load All Services ({filteredServices.length - visibleItemCount} more)
                        <ChevronDown className="h-4 w-4 ml-1" />
                      </>
                    ) : (
                      <>
                        <Layers className="h-4 w-4" />
                        Show Less
                        <ChevronUp className="h-4 w-4 ml-1" />
                      </>
                    )}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No services match your filter criteria</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}