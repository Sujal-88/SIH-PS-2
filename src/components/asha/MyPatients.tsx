import { ArrowLeft, Search, Filter, Plus, AlertCircle, Home, Users, Calendar, User } from "lucide-react";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { useState } from "react";

interface MyPatientsProps {
  onNavigate: (screen: string, patientId?: string) => void;
}

const mockPatients = [
  { id: "1", name: "Rekha Devi", age: 28, gender: "F", village: "Rampur", highRisk: true, lastVisit: "2 days ago" },
  { id: "2", name: "Amit Kumar", age: 45, gender: "M", village: "Rampur", highRisk: false, lastVisit: "1 week ago" },
  { id: "3", name: "Sita Singh", age: 32, gender: "F", village: "Shivpur", highRisk: true, lastVisit: "3 days ago" },
  { id: "4", name: "Rajesh Yadav", age: 55, gender: "M", village: "Rampur", highRisk: false, lastVisit: "5 days ago" },
  { id: "5", name: "Geeta Sharma", age: 24, gender: "F", village: "Shivpur", highRisk: false, lastVisit: "1 day ago" },
];

export function MyPatients({ onNavigate }: MyPatientsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.village.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate("asha-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">My Patients</h1>
            <p className="text-white/80 mt-1">मेरे मरीज़</p>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name or village..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-input-background border-0 rounded-xl"
          />
        </div>
      </div>
      
      {/* Filter Bar */}
      <div className="px-6 py-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{filteredPatients.length} patients found</p>
        <button className="flex items-center gap-2 text-sm text-[#FFB74D]">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>
      
      {/* Patient List */}
      <div className="px-6 space-y-3 max-w-md mx-auto">
        {filteredPatients.map((patient) => (
          <Card
            key={patient.id}
            className="shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onNavigate("patient-details", patient.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg">{patient.name}</h3>
                    {patient.highRisk && (
                      <Badge className="bg-red-500 hover:bg-red-600">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        High Risk
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>{patient.age} years • {patient.gender === "F" ? "Female" : "Male"}</p>
                    <p>📍 {patient.village}</p>
                    <p className="text-xs">Last visit: {patient.lastVisit}</p>
                  </div>
                </div>
                
                <div className="text-2xl text-muted-foreground">›</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* FAB */}
      <button
        onClick={() => onNavigate("register-patient")}
        className="fixed bottom-24 right-6 w-16 h-16 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-full shadow-lg flex items-center justify-center z-10"
      >
        <Plus className="w-6 h-6" />
      </button>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-20">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button 
            onClick={() => onNavigate("asha-dashboard")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[#F57C00]">
            <Users className="w-6 h-6" />
            <span className="text-xs">Patients</span>
          </button>
          <button 
            onClick={() => onNavigate("asha-schedule")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Calendar className="w-6 h-6" />
            <span className="text-xs">Schedule</span>
          </button>
          <button 
            onClick={() => onNavigate("asha-profile")}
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
