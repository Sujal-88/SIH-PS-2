import { 
  ArrowLeft, 
  Home, 
  Users, 
  Settings, 
  Database, 
  Bell,
  Globe,
  Moon,
  Sun,
  LogOut,
  ChevronRight,
  Shield,
  Info,
  HelpCircle
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { useTheme } from "../ThemeProvider";

interface PHCSettingsProps {
  onNavigate: (screen: string) => void;
}

export function PHCSettings({ onNavigate }: PHCSettingsProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("phc-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Settings</h1>
            <p className="text-white/80 mt-1">सेटिंग्स</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 max-w-2xl mx-auto space-y-4">
        {/* PHC Information */}
        <Card className="shadow-md">
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl mb-1">Rampur PHC</h2>
                <p className="text-sm text-muted-foreground">Primary Health Center</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Administrator: Dr. Rajesh Kumar
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Appearance</h3>
            
            <div className="space-y-3">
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
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Notifications</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p>Push Notifications</p>
                    <p className="text-sm text-muted-foreground">
                      Get alerts for important updates
                    </p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p>High Risk Alerts</p>
                    <p className="text-sm text-muted-foreground">
                      Immediate alerts for high-risk patients
                    </p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p>Daily Reports</p>
                    <p className="text-sm text-muted-foreground">
                      Receive daily summary reports
                    </p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Language */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Language</h3>
            
            <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p>App Language</p>
                  <p className="text-sm text-muted-foreground">English / हिंदी</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </CardContent>
        </Card>

        {/* Support & Info */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Support & Information</h3>
            
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-muted-foreground" />
                  <span>Help & Support</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>

              <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-muted-foreground" />
                  <span>About SwasthSeva</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>

              <button className="w-full flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <span>Privacy Policy</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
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
          <p>PHC Admin Edition</p>
          <p className="mt-2">SIH 2025</p>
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
          <button 
            onClick={() => onNavigate("asha-management")}
            className="flex flex-col items-center gap-1 text-muted-foreground"
          >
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
          <button className="flex flex-col items-center gap-1 text-primary">
            <Settings className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
