import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, MapPin, Phone, Mail, Globe, Users } from "lucide-react";

interface EntityDetailsProps {
  project: any;
}

export function EntityDetails({ project }: EntityDetailsProps) {
  // Sample entity data
  const entityData = {
    name: project.entity,
    type: "Limited Liability Company (LLC)",
    regNumber: "123456-78910",
    taxId: "11.222.333.4-555.666",
    address: "Jalan Sudirman No. 123, Jakarta 12190, Indonesia",
    phone: "+62 21 1234 5678",
    email: "contact@" + project.entity.toLowerCase().replace(/\s+/g, '') + ".com",
    website: "www." + project.entity.toLowerCase().replace(/\s+/g, '') + ".com",
    directors: [
      { name: "John Smith", position: "Director" },
      { name: "Sarah Johnson", position: "Commissioner" }
    ]
  };
  
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Entity Details</h2>
      
      <Card className="border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-primary/10 p-3 rounded-md">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{entityData.name}</h3>
              <p className="text-gray-500">{entityData.type}</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Registration Number</h4>
                <p className="text-gray-900">{entityData.regNumber}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Tax ID</h4>
                <p className="text-gray-900">{entityData.taxId}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Address</h4>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                  <p className="text-gray-900">{entityData.address}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Contact Information</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <p className="text-gray-900">{entityData.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <p className="text-gray-900">{entityData.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-gray-400" />
                    <p className="text-gray-900">{entityData.website}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Directors & Commissioners</h4>
                <div className="flex items-start gap-2">
                  <Users className="h-4 w-4 text-gray-400 mt-1" />
                  <div>
                    {entityData.directors.map((person, index) => (
                      <p key={index} className="text-gray-900">
                        {person.name} <span className="text-gray-500">({person.position})</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}