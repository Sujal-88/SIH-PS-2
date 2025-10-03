import { Home, FileText, Activity, User, Heart, MessageCircle, TrendingUp, Calendar } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { useUser } from "../UserContext";

interface PatientDashboardProps {
  onNavigate: (screen: string) => void;
}

export function PatientDashboard({ onNavigate }: PatientDashboardProps) {
  const { user } = useUser();
  const displayName = user?.name || "Amit";
  const displayNameHindi = user?.nameHindi || "अमित";
  
  return (
    <div className="relative min-h-screen w-full pb-20 bg-background">
      
      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl">Hello, {displayName}</h1>
              <p className="text-white/80 mt-1">नमस्ते, {displayNameHindi}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
              <User className="w-8 h-8" />
            </div>
          </div>
          
          {/* Government Scheme Banner */}
          <div className="bg-[#FF9E80] text-black px-4 py-3 rounded-xl">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <div>
                <p className="text-sm">Ayushman Bharat Scheme</p>
                <p className="text-xs">Free health coverage up to ₹5 lakh</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* My Vitals Snapshot */}
        <div className="px-6 py-6">
          <h2 className="text-xl mb-4">My Vitals Snapshot</h2>
          <Card className="shadow-md">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <p className="text-xs text-muted-foreground">Blood Pressure</p>
                  </div>
                  <p className="text-2xl">120/80</p>
                  <p className="text-xs text-muted-foreground">Normal</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <p className="text-xs text-muted-foreground">Sugar Level</p>
                  </div>
                  <p className="text-2xl">95</p>
                  <p className="text-xs text-muted-foreground">Normal</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <p className="text-xs text-muted-foreground">Heart Rate</p>
                  </div>
                  <p className="text-2xl">72</p>
                  <p className="text-xs text-muted-foreground">Normal</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <p className="text-xs text-muted-foreground">Weight</p>
                  </div>
                  <p className="text-2xl">68</p>
                  <p className="text-xs text-muted-foreground">kg</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t text-sm text-muted-foreground">
                Last updated: Oct 1, 2025
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Upcoming Reminders */}
        <div className="px-6 mb-6">
          <h2 className="text-xl mb-4">Upcoming Reminders</h2>
          <div className="space-y-3">
            <Card className="shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#FFB74D]/10 p-2 rounded-lg">
                    <Calendar className="w-5 h-5 text-[#FFB74D]" />
                  </div>
                  <div className="flex-1">
                    <p>Health Check-up</p>
                    <p className="text-sm text-muted-foreground">Oct 15, 2025 • 10:00 AM</p>
                  </div>
                  <Badge className="bg-[#FFB74D] hover:bg-[#FF9800] text-black">Upcoming</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#FF9E80]/10 p-2 rounded-lg">
                    <Heart className="w-5 h-5 text-[#FF9E80]" />
                  </div>
                  <div className="flex-1">
                    <p>Medication Reminder</p>
                    <p className="text-sm text-muted-foreground">Take BP medicine • 8:00 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="px-6 space-y-4">
          <Button
            onClick={() => onNavigate("health-records")}
            className="w-full h-20 bg-card hover:bg-muted text-foreground border-2 border-border rounded-2xl shadow-md flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-4">
              <div className="bg-[#FFB74D] p-3 rounded-xl">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg">View My Records</div>
                <div className="text-sm text-muted-foreground">मेरे रिकॉर्ड देखें</div>
              </div>
            </div>
            <div className="text-2xl text-muted-foreground">›</div>
          </Button>
          
          <Button
            onClick={() => onNavigate("health-track")}
            className="w-full h-20 bg-card hover:bg-muted text-foreground border-2 border-border rounded-2xl shadow-md flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-4">
              <div className="bg-[#F57C00] p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg">Track My Health</div>
                <div className="text-sm text-muted-foreground">स्वास्थ्य ट्रैक करें</div>
              </div>
            </div>
            <div className="text-2xl text-muted-foreground">›</div>
          </Button>
        </div>
      </div>
      
      {/* FAB - Health Chatbot */}
      <button className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white rounded-full shadow-lg flex items-center justify-center z-10">
        <MessageCircle className="w-6 h-6" />
      </button>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-20">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button className="flex flex-col items-center gap-1 text-[#F57C00]">
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button 
            onClick={() => onNavigate("health-records")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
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
