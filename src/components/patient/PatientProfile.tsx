import { useState } from "react";
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart,
  Shield,
  Bell,
  Globe,
  LogOut,
  ChevronRight,
  Edit,
  Droplet,
  AlertTriangle,
  Users,
  FileText,
  Home,
  Activity,
  Moon,
  Sun
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { useTheme } from "../ThemeProvider";
import { useUser } from "../UserContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

interface PatientProfileProps {
  onNavigate: (screen: string) => void;
}

export function PatientProfile({ onNavigate }: PatientProfileProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();
  
  // Personal info state
  const [personalInfo, setPersonalInfo] = useState({
    fullName: user?.name || "Amit Kumar",
    dob: "15 March 1990",
    mobile: user?.mobile || "+91 98765 43210",
    address: "Village Rampur, Block Sadar, District Patna, Bihar 800001",
  });

  // Medical info state
  const [medicalInfo, setMedicalInfo] = useState({
    bloodGroup: "O+ Positive",
    allergies: "Penicillin, Peanuts",
    conditions: "Hypertension",
  });

  // Emergency contact state
  const [emergencyContact, setEmergencyContact] = useState({
    name: "Sunita Kumar (Wife)",
    phone: "+91 98765 43211",
  });

  // Dialog states
  const [editPersonalDialog, setEditPersonalDialog] = useState(false);
  const [editMedicalDialog, setEditMedicalDialog] = useState(false);
  const [editEmergencyDialog, setEditEmergencyDialog] = useState(false);

  // Temp states for editing
  const [tempPersonal, setTempPersonal] = useState(personalInfo);
  const [tempMedical, setTempMedical] = useState(medicalInfo);
  const [tempEmergency, setTempEmergency] = useState(emergencyContact);

  const handleSavePersonal = () => {
    setPersonalInfo(tempPersonal);
    setEditPersonalDialog(false);
  };

  const handleSaveMedical = () => {
    setMedicalInfo(tempMedical);
    setEditMedicalDialog(false);
  };

  const handleSaveEmergency = () => {
    setEmergencyContact(tempEmergency);
    setEditEmergencyDialog(false);
  };
  
  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate("patient-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl">My Profile</h1>
            <p className="text-white/80 mt-1">मेरी प्रोफ़ाइल</p>
          </div>
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <User className="w-10 h-10" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-1">{personalInfo.fullName}</h2>
            <p className="text-white/80 text-sm">Patient ID: {user?.id || "PT-2024-001"}</p>
            <Badge className="mt-2 bg-white/20 hover:bg-white/30 text-white border-0">
              Verified
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-6 space-y-4">
        {/* Personal Information */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Personal Information</h3>
              <button 
                className="text-primary"
                onClick={() => {
                  setTempPersonal(personalInfo);
                  setEditPersonalDialog(true);
                }}
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p>{personalInfo.fullName}</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p>{personalInfo.dob}</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Mobile Number</p>
                  <p>{personalInfo.mobile}</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p>{personalInfo.address}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Information */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Medical Information</h3>
              <button 
                className="text-primary"
                onClick={() => {
                  setTempMedical(medicalInfo);
                  setEditMedicalDialog(true);
                }}
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <Droplet className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Blood Group</p>
                  <p>{medicalInfo.bloodGroup}</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Known Allergies</p>
                  <p>{medicalInfo.allergies}</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Chronic Conditions</p>
                  <p>{medicalInfo.conditions}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Emergency Contact</h3>
              <button 
                className="text-primary"
                onClick={() => {
                  setTempEmergency(emergencyContact);
                  setEditEmergencyDialog(true);
                }}
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-accent/20 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Contact Name</p>
                  <p>{emergencyContact.name}</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-accent/20 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Contact Number</p>
                  <p>{emergencyContact.phone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Government Schemes */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Government Schemes</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">Ayushman Bharat</p>
                  <p className="text-xs text-muted-foreground">Card No: 1234 5678 9012</p>
                  <Badge className="mt-2 bg-primary text-white hover:bg-primary/90">
                    Active
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="w-5 h-5 text-primary" />
                  ) : (
                    <Sun className="w-5 h-5 text-primary" />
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

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-primary" />
                  <div>
                    <p>Notifications</p>
                    <p className="text-sm text-muted-foreground">सूचनाएं</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-primary" />
                  <div>
                    <p>Health Reminders</p>
                    <p className="text-sm text-muted-foreground">स्वास्थ्य अनुस्मारक</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <button className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <p>Language</p>
                    <p className="text-sm text-muted-foreground">English / हिंदी</p>
                  </div>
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
          <p>SIH 2025 Edition</p>
        </div>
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
          <button className="flex flex-col items-center gap-1 text-primary">
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>

      {/* Edit Personal Info Dialog */}
      <Dialog open={editPersonalDialog} onOpenChange={setEditPersonalDialog}>
        <DialogContent className="max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Personal Information</DialogTitle>
            <DialogDescription>
              Update your personal details
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={tempPersonal.fullName}
                onChange={(e) => setTempPersonal({ ...tempPersonal, fullName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input
                id="dob"
                value={tempPersonal.dob}
                onChange={(e) => setTempPersonal({ ...tempPersonal, dob: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input
                id="mobile"
                value={tempPersonal.mobile}
                onChange={(e) => setTempPersonal({ ...tempPersonal, mobile: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={tempPersonal.address}
                onChange={(e) => setTempPersonal({ ...tempPersonal, address: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditPersonalDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSavePersonal} className="bg-primary hover:bg-primary/90">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Medical Info Dialog */}
      <Dialog open={editMedicalDialog} onOpenChange={setEditMedicalDialog}>
        <DialogContent className="max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Medical Information</DialogTitle>
            <DialogDescription>
              Update your medical details
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="bloodGroup">Blood Group</Label>
              <Input
                id="bloodGroup"
                value={tempMedical.bloodGroup}
                onChange={(e) => setTempMedical({ ...tempMedical, bloodGroup: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Textarea
                id="allergies"
                value={tempMedical.allergies}
                onChange={(e) => setTempMedical({ ...tempMedical, allergies: e.target.value })}
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="conditions">Chronic Conditions</Label>
              <Textarea
                id="conditions"
                value={tempMedical.conditions}
                onChange={(e) => setTempMedical({ ...tempMedical, conditions: e.target.value })}
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditMedicalDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveMedical} className="bg-primary hover:bg-primary/90">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Emergency Contact Dialog */}
      <Dialog open={editEmergencyDialog} onOpenChange={setEditEmergencyDialog}>
        <DialogContent className="max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Emergency Contact</DialogTitle>
            <DialogDescription>
              Update your emergency contact information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyName">Contact Name</Label>
              <Input
                id="emergencyName"
                value={tempEmergency.name}
                onChange={(e) => setTempEmergency({ ...tempEmergency, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyPhone">Contact Number</Label>
              <Input
                id="emergencyPhone"
                value={tempEmergency.phone}
                onChange={(e) => setTempEmergency({ ...tempEmergency, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditEmergencyDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEmergency} className="bg-primary hover:bg-primary/90">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
