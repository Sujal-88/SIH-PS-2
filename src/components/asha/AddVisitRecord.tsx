import { ArrowLeft, Mic, Save } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { useState } from "react";

interface AddVisitRecordProps {
  onNavigate: (screen: string) => void;
}

export function AddVisitRecord({ onNavigate }: AddVisitRecordProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    bp: "",
    sugar: "",
    heartRate: "",
    weight: "",
    notes: "",
    ancChecks: {
      ironTablets: false,
      calciumTablets: false,
      bloodTest: false,
      ultraSound: false,
    }
  });

  const handleSave = () => {
    // Save to offline DB and add to sync queue
    console.log("Saving visit record:", formData);
    onNavigate("patient-details");
  };

  return (
    <div className="min-h-screen w-full bg-background pb-8">
      {/* Header */}
      <div className="bg-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("patient-details")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Add Visit Record</h1>
            <p className="text-white/80 mt-1">विज़िट रिकॉर्ड जोड़ें</p>
          </div>
        </div>
      </div>
      
      {/* Form */}
      <div className="px-6 py-6 max-w-md mx-auto space-y-6">
        {/* Date */}
        <div>
          <Label className="mb-2 block">Visit Date</Label>
          <Input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="h-12 bg-input-background rounded-xl"
          />
        </div>
        
        {/* Vitals */}
        <div className="bg-card rounded-2xl p-6 shadow-sm">
          <h3 className="mb-4">Vitals / महत्वपूर्ण संकेत</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block text-sm">Blood Pressure</Label>
              <Input
                type="text"
                placeholder="120/80"
                value={formData.bp}
                onChange={(e) => setFormData({ ...formData, bp: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">mmHg</p>
            </div>
            
            <div>
              <Label className="mb-2 block text-sm">Sugar Level</Label>
              <Input
                type="text"
                placeholder="95"
                value={formData.sugar}
                onChange={(e) => setFormData({ ...formData, sugar: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">mg/dL</p>
            </div>
            
            <div>
              <Label className="mb-2 block text-sm">Heart Rate</Label>
              <Input
                type="text"
                placeholder="72"
                value={formData.heartRate}
                onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">bpm</p>
            </div>
            
            <div>
              <Label className="mb-2 block text-sm">Weight</Label>
              <Input
                type="text"
                placeholder="58"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
              <p className="text-xs text-muted-foreground mt-1">kg</p>
            </div>
          </div>
        </div>
        
        {/* ANC Follow-ups */}
        <div className="bg-card rounded-2xl p-6 shadow-sm">
          <h3 className="mb-4">ANC Follow-ups / एएनसी फॉलो-अप</h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Checkbox
                id="iron"
                checked={formData.ancChecks.ironTablets}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    ancChecks: { ...formData.ancChecks, ironTablets: checked as boolean }
                  })
                }
              />
              <label htmlFor="iron" className="text-sm cursor-pointer">
                Iron Tablets Provided / आयरन की गोलियाँ दी गईं
              </label>
            </div>
            
            <div className="flex items-center gap-3">
              <Checkbox
                id="calcium"
                checked={formData.ancChecks.calciumTablets}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    ancChecks: { ...formData.ancChecks, calciumTablets: checked as boolean }
                  })
                }
              />
              <label htmlFor="calcium" className="text-sm cursor-pointer">
                Calcium Tablets Provided / कैल्शियम की गोलियाँ दी गईं
              </label>
            </div>
            
            <div className="flex items-center gap-3">
              <Checkbox
                id="blood"
                checked={formData.ancChecks.bloodTest}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    ancChecks: { ...formData.ancChecks, bloodTest: checked as boolean }
                  })
                }
              />
              <label htmlFor="blood" className="text-sm cursor-pointer">
                Blood Test Done / रक्त परीक्षण किया गया
              </label>
            </div>
            
            <div className="flex items-center gap-3">
              <Checkbox
                id="ultrasound"
                checked={formData.ancChecks.ultraSound}
                onCheckedChange={(checked) => 
                  setFormData({ 
                    ...formData, 
                    ancChecks: { ...formData.ancChecks, ultraSound: checked as boolean }
                  })
                }
              />
              <label htmlFor="ultrasound" className="text-sm cursor-pointer">
                Ultrasound Recommended / अल्ट्रासाउंड की सिफारिश की गई
              </label>
            </div>
          </div>
        </div>
        
        {/* Notes */}
        <div className="bg-card rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Label>Notes / टिप्पणियाँ</Label>
            <button className="flex items-center gap-2 text-sm text-[#1976D2]">
              <Mic className="w-4 h-4" />
              Voice Input
            </button>
          </div>
          
          <Textarea
            placeholder="Add any additional notes or observations..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="min-h-[120px] bg-gray-50 rounded-xl"
          />
        </div>
        
        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="w-full h-14 bg-[#2E7D32] hover:bg-[#1B5E20] text-white rounded-xl text-lg"
        >
          <Save className="w-5 h-5 mr-2" />
          Save Record / रिकॉर्ड सेव करें
        </Button>
        
        <p className="text-xs text-center text-muted-foreground">
          ✓ Record will be saved offline and synced when online
        </p>
      </div>
    </div>
  );
}
