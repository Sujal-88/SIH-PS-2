import { ArrowLeft, Save, TrendingUp, Home, FileText, User, Activity } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Card, CardContent } from "../ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";

interface HealthTrackProps {
  onNavigate: (screen: string) => void;
}

const mockBPData = [
  { date: "Sep 15", systolic: 125, diastolic: 82 },
  { date: "Sep 20", systolic: 122, diastolic: 80 },
  { date: "Sep 25", systolic: 120, diastolic: 78 },
  { date: "Oct 1", systolic: 118, diastolic: 76 },
];

export function HealthTrack({ onNavigate }: HealthTrackProps) {
  const [vitals, setVitals] = useState({
    bp: "",
    sugar: "",
    weight: "",
  });

  const handleSave = () => {
    console.log("Saving vitals:", vitals);
    // Save to local storage
  };

  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("patient-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Track My Health</h1>
            <p className="text-white/80 mt-1">स्वास्थ्य ट्रैक करें</p>
          </div>
        </div>
      </div>
      
      {/* Input Form */}
      <div className="px-6 py-6 max-w-md mx-auto space-y-6">
        <div className="bg-card rounded-2xl p-6 shadow-md">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Log Today's Vitals
          </h3>
          
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Blood Pressure / रक्तचाप</Label>
              <Input
                type="text"
                placeholder="e.g., 120/80"
                value={vitals.bp}
                onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">mmHg</p>
            </div>
            
            <div>
              <Label className="mb-2 block">Blood Sugar / रक्त शर्करा</Label>
              <Input
                type="text"
                placeholder="e.g., 95"
                value={vitals.sugar}
                onChange={(e) => setVitals({ ...vitals, sugar: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">mg/dL</p>
            </div>
            
            <div>
              <Label className="mb-2 block">Weight / वज़न</Label>
              <Input
                type="text"
                placeholder="e.g., 68"
                value={vitals.weight}
                onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">kg</p>
            </div>
          </div>
          
          <Button
            onClick={handleSave}
            className="w-full h-12 mt-6 bg-primary hover:bg-primary/90 text-white rounded-xl"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Record / सहेजें
          </Button>
        </div>
        
        {/* BP Trend Chart */}
        <div className="bg-card rounded-2xl p-6 shadow-md">
          <h3 className="mb-4">Blood Pressure Trend</h3>
          
          <div className="h-64 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockBPData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  stroke="#999"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#999"
                  domain={[60, 140]}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #ddd',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="systolic" 
                  stroke="#DC2626" 
                  strokeWidth={2}
                  name="Systolic"
                  dot={{ fill: '#DC2626', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="diastolic" 
                  stroke="#F57C00" 
                  strokeWidth={2}
                  name="Diastolic"
                  dot={{ fill: '#F57C00', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#DC2626]"></div>
              <span>Systolic</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F57C00]"></div>
              <span>Diastolic</span>
            </div>
          </div>
        </div>
        
        {/* Health Tips */}
        <Card className="shadow-md bg-gradient-to-r from-[#FFB74D]/10 to-[#F57C00]/10">
          <CardContent className="p-6">
            <h3 className="mb-3 flex items-center gap-2">
              💡 Health Tip
            </h3>
            <p className="text-sm text-muted-foreground">
              Regular monitoring of blood pressure helps in early detection of hypertension. 
              Maintain a healthy diet and exercise regularly for better cardiovascular health.
            </p>
          </CardContent>
        </Card>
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
          <button className="flex flex-col items-center gap-1 text-primary">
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
