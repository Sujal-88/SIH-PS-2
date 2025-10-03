import { Home, Users, Calendar, User, RefreshCw, CheckCircle, AlertCircle, Plus } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { useUser } from "../UserContext";

interface ASHADashboardProps {
  onNavigate: (screen: string) => void;
}

export function ASHADashboard({ onNavigate }: ASHADashboardProps) {
  const { user } = useUser();
  const displayName = user?.name || "Sunita";
  const displayNameHindi = user?.nameHindi || "सुनीता";
  const syncStatus = "synced"; // "synced" | "pending"
  
  return (
    <div className="relative min-h-screen w-full pb-20 bg-background">
      
      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto">
        {/* Header */}
        <div className="bg-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl">Namaste, {displayName}</h1>
              <p className="text-white/80 mt-1">नमस्ते, {displayNameHindi}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
              <User className="w-8 h-8" />
            </div>
          </div>
          
          {/* Sync Status */}
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl">
            {syncStatus === "synced" ? (
              <>
                <CheckCircle className="w-5 h-5 text-[#FFB74D]" />
                <span className="text-sm">All data synced</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-[#FF9E80]" />
                <span className="text-sm">3 records pending sync</span>
              </>
            )}
            <RefreshCw className="w-4 h-4 ml-auto" />
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="px-6 py-6">
          <div className="grid grid-cols-3 gap-3">
            <Card className="shadow-md">
              <CardContent className="p-4 text-center">
                <div className="text-3xl text-[#F57C00] mb-1">8</div>
                <div className="text-xs text-muted-foreground">Today's Visits</div>
                <div className="text-xs text-muted-foreground">आज की विज़िट</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-md">
              <CardContent className="p-4 text-center">
                <div className="text-3xl text-[#FFB74D] mb-1">5</div>
                <div className="text-xs text-muted-foreground">Vaccinations</div>
                <div className="text-xs text-muted-foreground">टीकाकरण</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-md">
              <CardContent className="p-4 text-center">
                <div className="text-3xl text-[#FF9E80] mb-1">12</div>
                <div className="text-xs text-muted-foreground">ANC Check-ups</div>
                <div className="text-xs text-muted-foreground">एएनसी</div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="px-6 space-y-4">
          <Button
            onClick={() => onNavigate("patients")}
            className="w-full h-20 bg-card hover:bg-muted text-foreground border-2 border-border rounded-2xl shadow-md flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-4">
              <div className="bg-[#F57C00] p-3 rounded-xl">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg">View My Patients</div>
                <div className="text-sm text-muted-foreground">मेरे मरीज़ देखें</div>
              </div>
            </div>
            <div className="text-2xl text-muted-foreground">›</div>
          </Button>
          
          <Button
            onClick={() => onNavigate("register-patient")}
            className="w-full h-20 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-2xl shadow-md flex items-center justify-between px-6"
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <Plus className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-lg">Register New Patient</div>
                <div className="text-sm text-white/80">नया मरीज़ पंजीकृत करें</div>
              </div>
            </div>
            <div className="text-2xl">›</div>
          </Button>
        </div>
        
        {/* Today's Schedule */}
        <div className="px-6 py-6">
          <h2 className="text-xl mb-4">Today's Schedule</h2>
          <Card className="shadow-md">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b">
                <div className="bg-[#FFB74D]/10 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-[#FFB74D]" />
                </div>
                <div className="flex-1">
                  <p>Antenatal Check-up</p>
                  <p className="text-sm text-muted-foreground">Rekha Devi • 10:00 AM</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-[#FF9E80]/10 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-[#FF9E80]" />
                </div>
                <div className="flex-1">
                  <p>Vaccination</p>
                  <p className="text-sm text-muted-foreground">Baby Raj • 2:00 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-20">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button className="flex flex-col items-center gap-1 text-[#F57C00]">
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
