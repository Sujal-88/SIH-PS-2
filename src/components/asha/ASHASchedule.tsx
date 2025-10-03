import { ArrowLeft, Home, Users, Calendar, User, Plus, Clock, MapPin, CheckCircle } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { useState } from "react";

interface ASHAScheduleProps {
  onNavigate: (screen: string) => void;
}

const todaySchedule = [
  { 
    id: "1", 
    time: "10:00 AM", 
    patient: "Rekha Devi", 
    type: "Antenatal Check-up",
    village: "Rampur",
    status: "pending"
  },
  { 
    id: "2", 
    time: "11:30 AM", 
    patient: "Geeta Sharma", 
    type: "Vaccination",
    village: "Shivpur",
    status: "pending"
  },
  { 
    id: "3", 
    time: "2:00 PM", 
    patient: "Baby Raj", 
    type: "Vaccination",
    village: "Rampur",
    status: "completed"
  },
  { 
    id: "4", 
    time: "3:30 PM", 
    patient: "Sita Singh", 
    type: "Home Visit",
    village: "Shivpur",
    status: "pending"
  },
];

const upcomingSchedule = [
  { 
    id: "5", 
    date: "Oct 2, 2025",
    time: "9:00 AM", 
    patient: "Amit Kumar", 
    type: "Follow-up",
    village: "Rampur"
  },
  { 
    id: "6", 
    date: "Oct 3, 2025",
    time: "10:00 AM", 
    patient: "Rajesh Yadav", 
    type: "Health Check-up",
    village: "Rampur"
  },
  { 
    id: "7", 
    date: "Oct 3, 2025",
    time: "2:00 PM", 
    patient: "Rekha Devi", 
    type: "Antenatal Check-up",
    village: "Rampur"
  },
];

export function ASHASchedule({ onNavigate }: ASHAScheduleProps) {
  const [selectedTab, setSelectedTab] = useState("today");

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => onNavigate("asha-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">My Schedule</h1>
            <p className="text-white/80 mt-1">मेरा शेड्यूल</p>
          </div>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-primary mb-1">{todaySchedule.filter(s => s.status === "pending").length}</div>
              <div className="text-xs text-muted-foreground">Pending Today</div>
              <div className="text-xs text-muted-foreground">आज बाकी</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-primary mb-1">{todaySchedule.filter(s => s.status === "completed").length}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
              <div className="text-xs text-muted-foreground">पूर्ण</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-6">
            <TabsTrigger value="today">
              <Clock className="w-4 h-4 mr-1" />
              Today
            </TabsTrigger>
            <TabsTrigger value="upcoming">
              <Calendar className="w-4 h-4 mr-1" />
              Upcoming
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="today" className="space-y-3">
            {todaySchedule.map((appointment) => (
              <Card key={appointment.id} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-3 rounded-xl">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg">{appointment.patient}</h3>
                          <p className="text-sm text-muted-foreground">{appointment.type}</p>
                        </div>
                        {appointment.status === "completed" ? (
                          <Badge className="bg-primary text-white hover:bg-primary/90">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Done
                          </Badge>
                        ) : (
                          <Badge variant="outline">
                            {appointment.time}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {appointment.village}
                        </span>
                        {appointment.status === "pending" && (
                          <span className="text-primary">
                            {appointment.time}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="upcoming" className="space-y-3">
            {upcomingSchedule.map((appointment) => (
              <Card key={appointment.id} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-secondary/10 p-3 rounded-xl">
                      <Calendar className="w-5 h-5 text-secondary" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg">{appointment.patient}</h3>
                          <p className="text-sm text-muted-foreground">{appointment.type}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {appointment.date}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {appointment.village}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {appointment.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* FAB - Add Appointment */}
      <button
        className="fixed bottom-24 right-6 w-16 h-16 bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg flex items-center justify-center z-10"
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
          <button 
            onClick={() => onNavigate("patients")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs">Patients</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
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
