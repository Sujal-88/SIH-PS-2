import { ArrowLeft, Phone, MapPin, Plus, Activity, FileText, Syringe, User } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface PatientDetailsProps {
  patientId: string;
  onNavigate: (screen: string) => void;
}

const mockPatientData = {
  id: "1",
  name: "Rekha Devi",
  age: 28,
  gender: "Female",
  mobile: "+91 98765 43210",
  village: "Rampur",
  address: "Near Primary School, Rampur",
  guardian: "Suresh Kumar (Husband)",
  photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
  highRisk: true,
  vitals: [
    { date: "Oct 1, 2025", bp: "120/80", sugar: "95", hr: "72", weight: "58" },
    { date: "Sep 25, 2025", bp: "125/82", sugar: "98", hr: "75", weight: "58" },
    { date: "Sep 20, 2025", bp: "118/78", sugar: "92", hr: "70", weight: "57" },
  ],
  visits: [
    { date: "Oct 1, 2025", type: "ANC Check-up", notes: "All vitals normal. Next visit in 2 weeks." },
    { date: "Sep 25, 2025", type: "Follow-up", notes: "BP slightly elevated. Advised rest." },
  ],
  vaccinations: [
    { name: "Tetanus Toxoid", date: "Sep 15, 2025", status: "Completed" },
    { name: "Influenza", date: "Aug 10, 2025", status: "Completed" },
  ],
};

export function PatientDetails({ patientId, onNavigate }: PatientDetailsProps) {
  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-[#F57C00] text-white px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate("patients")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl">Patient Details</h1>
        </div>
      </div>
      
      {/* Patient Info Card */}
      <div className="px-6 -mt-4 mb-4 max-w-md mx-auto">
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                <User className="w-10 h-10 text-gray-400" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-xl mb-1">{mockPatientData.name}</h2>
                    {mockPatientData.highRisk && (
                      <Badge className="bg-red-500 hover:bg-red-600 mb-2">High Risk</Badge>
                    )}
                  </div>
                </div>
                
                <div className="space-y-1 text-sm">
                  <p className="text-muted-foreground">{mockPatientData.age} years • {mockPatientData.gender}</p>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{mockPatientData.mobile}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{mockPatientData.village}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Action Button */}
      <div className="px-6 mb-4 max-w-md mx-auto">
        <Button
          onClick={() => onNavigate("add-visit")}
          className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Visit Record
        </Button>
      </div>
      
      {/* Tabs */}
      <div className="px-6 max-w-md mx-auto">
        <Tabs defaultValue="vitals" className="w-full">
          <TabsList className="w-full grid grid-cols-4 mb-4">
            <TabsTrigger value="vitals" className="text-xs">
              <Activity className="w-4 h-4 mr-1" />
              Vitals
            </TabsTrigger>
            <TabsTrigger value="visits" className="text-xs">
              <FileText className="w-4 h-4 mr-1" />
              Visits
            </TabsTrigger>
            <TabsTrigger value="vaccinations" className="text-xs">
              <Syringe className="w-4 h-4 mr-1" />
              Vaccines
            </TabsTrigger>
            <TabsTrigger value="profile" className="text-xs">
              <User className="w-4 h-4 mr-1" />
              Profile
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="vitals" className="space-y-3">
            {mockPatientData.vitals.map((vital, index) => (
              <Card key={index} className="shadow-sm">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground mb-3">{vital.date}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Blood Pressure</p>
                      <p className="text-lg">{vital.bp} mmHg</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Sugar Level</p>
                      <p className="text-lg">{vital.sugar} mg/dL</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Heart Rate</p>
                      <p className="text-lg">{vital.hr} bpm</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Weight</p>
                      <p className="text-lg">{vital.weight} kg</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="visits" className="space-y-3">
            {mockPatientData.visits.map((visit, index) => (
              <Card key={index} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3>{visit.type}</h3>
                    <Badge variant="outline">{visit.date}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{visit.notes}</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="vaccinations" className="space-y-3">
            {mockPatientData.vaccinations.map((vax, index) => (
              <Card key={index} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3>{vax.name}</h3>
                      <p className="text-sm text-muted-foreground">{vax.date}</p>
                    </div>
                    <Badge className="bg-green-500 hover:bg-green-600">{vax.status}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="profile">
            <Card className="shadow-sm">
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Full Name</p>
                  <p>{mockPatientData.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Guardian</p>
                  <p>{mockPatientData.guardian}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p>{mockPatientData.address}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Mobile</p>
                  <p>{mockPatientData.mobile}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
