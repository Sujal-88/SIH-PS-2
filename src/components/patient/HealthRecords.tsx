import { ArrowLeft, Home, Syringe, FileText, Activity, User } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface HealthRecordsProps {
  onNavigate: (screen: string) => void;
}

const visitHistory = [
  { date: "Oct 1, 2025", type: "Regular Check-up", asha: "Sunita Devi", notes: "All vitals normal" },
  { date: "Sep 15, 2025", type: "Follow-up", asha: "Sunita Devi", notes: "BP slightly elevated, advised medication" },
  { date: "Aug 20, 2025", type: "Health Camp", asha: "Sunita Devi", notes: "General health screening completed" },
];

const vaccinations = [
  { name: "Influenza Vaccine", date: "Sep 10, 2025", location: "Rampur PHC", status: "Completed" },
  { name: "Tetanus Booster", date: "Jul 5, 2025", location: "Rampur PHC", status: "Completed" },
  { name: "COVID-19 Booster", date: "Jun 15, 2025", location: "District Hospital", status: "Completed" },
];

export function HealthRecords({ onNavigate }: HealthRecordsProps) {
  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => onNavigate("patient-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">My Health Records</h1>
            <p className="text-white/80 mt-1">मेरे स्वास्थ्य रिकॉर्ड</p>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="px-6 py-6 max-w-md mx-auto">
        <Tabs defaultValue="visits" className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-6">
            <TabsTrigger value="visits">
              <FileText className="w-4 h-4 mr-1" />
              Visits
            </TabsTrigger>
            <TabsTrigger value="vaccinations">
              <Syringe className="w-4 h-4 mr-1" />
              Vaccines
            </TabsTrigger>
            <TabsTrigger value="reports">
              <Activity className="w-4 h-4 mr-1" />
              Reports
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="visits" className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Visit Timeline</h3>
              <p className="text-sm text-muted-foreground">{visitHistory.length} visits</p>
            </div>
            
            {visitHistory.map((visit, index) => (
              <Card key={index} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3>{visit.type}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{visit.date}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {visit.date}
                    </Badge>
                  </div>
                  
                  <div className="mt-3 space-y-1 text-sm">
                    <p className="text-muted-foreground">👩‍⚕️ ASHA Worker: {visit.asha}</p>
                    <p className="text-muted-foreground">📝 {visit.notes}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="vaccinations" className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Vaccination Chart</h3>
              <p className="text-sm text-muted-foreground">{vaccinations.length} vaccines</p>
            </div>
            
            {vaccinations.map((vax, index) => (
              <Card key={index} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          <Syringe className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3>{vax.name}</h3>
                          <p className="text-sm text-muted-foreground">{vax.date}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground ml-12">📍 {vax.location}</p>
                    </div>
                    
                    <Badge className="bg-primary hover:bg-primary/90 text-white">
                      {vax.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="reports">
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg mb-2">No Reports Available</h3>
              <p className="text-sm text-muted-foreground">
                Medical reports and test results will appear here
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-20">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button 
            onClick={() => onNavigate("patient-dashboard")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <FileText className="w-6 h-6" />
            <span className="text-xs">Records</span>
          </button>
          <button 
            onClick={() => onNavigate("health-track")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Activity className="w-6 h-6" />
            <span className="text-xs">Track</span>
          </button>
          <button 
            onClick={() => onNavigate("patient-profile")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
