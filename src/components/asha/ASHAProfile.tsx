import { 
  ArrowLeft, 
  Home, 
  Users, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Award,
  Shield,
  Bell,
  Globe,
  LogOut,
  ChevronRight,
  Edit,
  Target,
  TrendingUp,
  Moon,
  Sun
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { useTheme } from "../ThemeProvider";

interface ASHAProfileProps {
  onNavigate: (screen: string) => void;
}

export function ASHAProfile({ onNavigate }: ASHAProfileProps) {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => onNavigate("asha-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">My Profile</h1>
            <p className="text-white/80 mt-1">मेरी प्रोफ़ाइल</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto space-y-4">
        {/* Profile Photo & Basic Info */}
        <Card className="shadow-md">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl">Sunita Devi</h2>
                    <p className="text-sm text-muted-foreground mt-1">सुनीता देवी</p>
                    <Badge className="mt-2 bg-primary text-white hover:bg-primary/90">
                      ASHA Worker
                    </Badge>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <Edit className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Performance This Month</h3>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-2xl text-primary">142</div>
                <div className="text-xs text-muted-foreground mt-1">Visits</div>
              </div>
              <div>
                <div className="text-2xl text-secondary">85</div>
                <div className="text-xs text-muted-foreground mt-1">Patients</div>
              </div>
              <div>
                <div className="text-2xl text-accent">38</div>
                <div className="text-xs text-muted-foreground mt-1">Vaccines</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Contact Information</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Mobile Number</p>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p>sunita.asha@health.gov.in</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Area Coverage</p>
                  <p>Rampur, Shivpur, Nayagaon</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Work Details */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Work Details</h3>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">ASHA ID</p>
                  <p>ASHA/UP/RMP/2020/1547</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">PHC Center</p>
                  <p>Rampur Primary Health Center</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Joined Date</p>
                  <p>January 15, 2020</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Settings</h3>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Sun className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <p>Dark Mode</p>
                    <p className="text-sm text-muted-foreground">
                      {theme === "dark" ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={theme === "dark"} 
                  onCheckedChange={toggleTheme}
                />
              </div>
              
              <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <span>Notifications</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
              
              <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-muted-foreground" />
                  <span>Language / भाषा</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={() => onNavigate("role-login")}
          className="w-full h-14 bg-card hover:bg-muted text-destructive border-2 border-destructive rounded-xl"
          variant="outline"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout / लॉग आउट
        </Button>

        {/* App Version */}
        <div className="text-center text-sm text-muted-foreground py-4">
          <p>SwasthSeva v1.0.0</p>
          <p>ASHA Worker Edition</p>
        </div>
      </div>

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
          <button 
            onClick={() => onNavigate("asha-schedule")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Calendar className="w-6 h-6" />
            <span className="text-xs">Schedule</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
