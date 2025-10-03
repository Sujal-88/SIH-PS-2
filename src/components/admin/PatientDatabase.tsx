import { 
  ArrowLeft, 
  Home, 
  Users, 
  Settings, 
  Database, 
  Search, 
  Filter,
  Download,
  AlertCircle,
  MapPin,
  Phone,
  Calendar
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { useState } from "react";

interface PatientDatabaseProps {
  onNavigate: (screen: string) => void;
}

const mockPatients = [
  {
    id: "1",
    name: "Rekha Devi",
    age: 28,
    gender: "F",
    village: "Rampur",
    mobile: "+91 98765 43210",
    ashaWorker: "Sunita Devi",
    highRisk: true,
    lastVisit: "Oct 1, 2025",
    condition: "Pregnancy - 7 months"
  },
  {
    id: "2",
    name: "Amit Kumar",
    age: 45,
    gender: "M",
    village: "Rampur",
    mobile: "+91 98765 43211",
    ashaWorker: "Sunita Devi",
    highRisk: false,
    lastVisit: "Sep 25, 2025",
    condition: "Diabetes"
  },
  {
    id: "3",
    name: "Sita Singh",
    age: 32,
    gender: "F",
    village: "Shivpur",
    mobile: "+91 98765 43212",
    ashaWorker: "Sunita Devi",
    highRisk: true,
    lastVisit: "Sep 28, 2025",
    condition: "Hypertension"
  },
  {
    id: "4",
    name: "Rajesh Yadav",
    age: 55,
    gender: "M",
    village: "Rampur",
    mobile: "+91 98765 43213",
    ashaWorker: "Sunita Devi",
    highRisk: false,
    lastVisit: "Sep 26, 2025",
    condition: "Regular Check-up"
  },
  {
    id: "5",
    name: "Geeta Sharma",
    age: 24,
    gender: "F",
    village: "Nayagaon",
    mobile: "+91 98765 43214",
    ashaWorker: "Priya Sharma",
    highRisk: true,
    lastVisit: "Sep 30, 2025",
    condition: "Pregnancy - 5 months"
  },
  {
    id: "6",
    name: "Mohan Lal",
    age: 62,
    gender: "M",
    village: "Bharatpur",
    mobile: "+91 98765 43215",
    ashaWorker: "Meena Kumari",
    highRisk: false,
    lastVisit: "Sep 22, 2025",
    condition: "Cardiac Issue"
  },
];

export function PatientDatabase({ onNavigate }: PatientDatabaseProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");

  const filteredPatients = mockPatients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.ashaWorker.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedTab === "all") return matchesSearch;
    if (selectedTab === "high-risk") return matchesSearch && patient.highRisk;
    return matchesSearch;
  });

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate("phc-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Patient Database</h1>
            <p className="text-white/80 mt-1">रोगी डेटाबेस</p>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name, village, or ASHA worker..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-input-background border-0 rounded-xl text-foreground"
          />
        </div>
      </div>

      <div className="px-6 py-6 max-w-6xl mx-auto">
        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-primary mb-1">{mockPatients.length}</div>
              <div className="text-xs text-muted-foreground">Total Patients</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-destructive mb-1">
                {mockPatients.filter(p => p.highRisk).length}
              </div>
              <div className="text-xs text-muted-foreground">High Risk</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-secondary mb-1">
                {mockPatients.filter(p => p.condition.includes("Pregnancy")).length}
              </div>
              <div className="text-xs text-muted-foreground">Pregnancies</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-accent mb-1">
                {mockPatients.filter(p => p.condition.includes("Diabetes") || p.condition.includes("Hypertension")).length}
              </div>
              <div className="text-xs text-muted-foreground">Chronic Cases</div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-between mb-4">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <div className="flex items-center justify-between">
              <TabsList>
                <TabsTrigger value="all">
                  All Patients ({mockPatients.length})
                </TabsTrigger>
                <TabsTrigger value="high-risk">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  High Risk ({mockPatients.filter(p => p.highRisk).length})
                </TabsTrigger>
              </TabsList>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </Tabs>
        </div>

        {/* Patient List */}
        <div className="space-y-3">
          {filteredPatients.map((patient) => (
            <Card key={patient.id} className="shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg">{patient.name}</h3>
                        <span className="text-sm text-muted-foreground">
                          {patient.age} yrs • {patient.gender === "F" ? "Female" : "Male"}
                        </span>
                        {patient.highRisk && (
                          <Badge className="bg-destructive text-white hover:bg-destructive/90">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            High Risk
                          </Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-3 gap-x-6 gap-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {patient.village}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {patient.mobile}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          ASHA: {patient.ashaWorker}
                        </div>
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          {patient.condition}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Last Visit: {patient.lastVisit}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-2xl text-muted-foreground">›</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <Database className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl mb-2">No patients found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-around py-3">
          <button 
            onClick={() => onNavigate("phc-dashboard")}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Dashboard</span>
          </button>
          <button 
            onClick={() => onNavigate("asha-management")}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs">ASHA</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <Database className="w-6 h-6" />
            <span className="text-xs">Patients</span>
          </button>
          <button 
            onClick={() => onNavigate("phc-settings")}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
