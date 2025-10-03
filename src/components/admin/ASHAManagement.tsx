import { 
  ArrowLeft, 
  Home, 
  Users, 
  Settings, 
  Database, 
  Search, 
  Plus, 
  Phone, 
  MapPin, 
  Award,
  TrendingUp,
  Edit,
  MoreVertical
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useState } from "react";

interface ASHAManagementProps {
  onNavigate: (screen: string) => void;
}

const mockASHAWorkers = [
  {
    id: "1",
    name: "Sunita Devi",
    mobile: "+91 98765 43210",
    area: "Rampur, Shivpur",
    patients: 85,
    visitsThisMonth: 142,
    status: "active",
    joinDate: "Jan 2020"
  },
  {
    id: "2",
    name: "Priya Sharma",
    mobile: "+91 98765 43211",
    area: "Nayagaon, Gopalpur",
    patients: 72,
    visitsThisMonth: 128,
    status: "active",
    joinDate: "Mar 2021"
  },
  {
    id: "3",
    name: "Meena Kumari",
    mobile: "+91 98765 43212",
    area: "Bharatpur",
    patients: 68,
    visitsThisMonth: 98,
    status: "active",
    joinDate: "Jul 2019"
  },
  {
    id: "4",
    name: "Radha Devi",
    mobile: "+91 98765 43213",
    area: "Kasturba Nagar",
    patients: 91,
    visitsThisMonth: 156,
    status: "active",
    joinDate: "Feb 2022"
  },
  {
    id: "5",
    name: "Kamla Bai",
    mobile: "+91 98765 43214",
    area: "Ramgarh",
    patients: 45,
    visitsThisMonth: 76,
    status: "inactive",
    joinDate: "May 2018"
  },
];

export function ASHAManagement({ onNavigate }: ASHAManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredWorkers = mockASHAWorkers.filter(worker =>
    worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    worker.area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate("phc-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">ASHA Management</h1>
            <p className="text-white/80 mt-1">आशा कार्यकर्ता प्रबंधन</p>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name or area..."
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
              <div className="text-3xl text-primary mb-1">{mockASHAWorkers.length}</div>
              <div className="text-xs text-muted-foreground">Total ASHA</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-secondary mb-1">
                {mockASHAWorkers.filter(w => w.status === "active").length}
              </div>
              <div className="text-xs text-muted-foreground">Active</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-accent mb-1">
                {mockASHAWorkers.reduce((sum, w) => sum + w.patients, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Patients</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-chart-1 mb-1">
                {mockASHAWorkers.reduce((sum, w) => sum + w.visitsThisMonth, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Visits/Month</div>
            </CardContent>
          </Card>
        </div>

        {/* ASHA Workers List */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">ASHA Workers ({filteredWorkers.length})</h2>
          <Button className="bg-primary hover:bg-primary/90 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add New ASHA
          </Button>
        </div>

        <div className="space-y-3">
          {filteredWorkers.map((worker) => (
            <Card key={worker.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg">{worker.name}</h3>
                        <Badge 
                          className={worker.status === "active" 
                            ? "bg-primary text-white hover:bg-primary/90" 
                            : "bg-muted text-muted-foreground"
                          }
                        >
                          {worker.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {worker.mobile}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          {worker.patients} Patients
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {worker.area}
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          {worker.visitsThisMonth} Visits this month
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          Since {worker.joinDate}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-muted rounded-lg">
                      <Edit className="w-5 h-5 text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded-lg">
                      <MoreVertical className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
          <button className="flex flex-col items-center gap-1 text-primary">
            <Users className="w-6 h-6" />
            <span className="text-xs">ASHA</span>
          </button>
          <button 
            onClick={() => onNavigate("patient-database")}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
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
