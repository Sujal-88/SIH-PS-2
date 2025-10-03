import { ArrowLeft, Camera, Save } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useState } from "react";

interface RegisterPatientProps {
  onNavigate: (screen: string) => void;
}

export function RegisterPatient({ onNavigate }: RegisterPatientProps) {
  const [formData, setFormData] = useState({
    name: "",
    guardian: "",
    dob: "",
    gender: "",
    mobile: "",
    village: "",
    address: "",
  });

  const handleSave = () => {
    console.log("Registering patient:", formData);
    onNavigate("patients");
  };

  return (
    <div className="min-h-screen w-full bg-background pb-8">
      {/* Header */}
      <div className="bg-[#F57C00] text-white px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate("asha-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Register Patient</h1>
            <p className="text-white/80 mt-1">मरीज़ पंजीकृत करें</p>
          </div>
        </div>
      </div>
      
      {/* Form */}
      <div className="px-6 py-6 max-w-md mx-auto space-y-6">
        {/* Photo */}
        <div className="flex justify-center">
          <button className="w-32 h-32 rounded-full bg-white border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 shadow-sm">
            <Camera className="w-8 h-8 text-gray-400" />
            <span className="text-sm text-gray-500">Add Photo</span>
          </button>
        </div>
        
        {/* Basic Info */}
        <div className="bg-card rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="mb-2">Basic Information</h3>
          
          <div>
            <Label className="mb-2 block">Full Name / पूरा नाम</Label>
            <Input
              type="text"
              placeholder="Enter full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-12 bg-gray-50 rounded-xl"
            />
          </div>
          
          <div>
            <Label className="mb-2 block">Guardian Name / अभिभावक का नाम</Label>
            <Input
              type="text"
              placeholder="Father/Mother/Husband name"
              value={formData.guardian}
              onChange={(e) => setFormData({ ...formData, guardian: e.target.value })}
              className="h-12 bg-gray-50 rounded-xl"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Date of Birth</Label>
              <Input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="h-12 bg-gray-50 rounded-xl"
              />
            </div>
            
            <div>
              <Label className="mb-2 block">Gender / लिंग</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData({ ...formData, gender: value })}
              >
                <SelectTrigger className="h-12 bg-gray-50 rounded-xl">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="F">Female / महिला</SelectItem>
                  <SelectItem value="M">Male / पुरुष</SelectItem>
                  <SelectItem value="O">Other / अन्य</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="bg-card rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="mb-2">Contact Information</h3>
          
          <div>
            <Label className="mb-2 block">Mobile Number / मोबाइल नंबर</Label>
            <div className="flex gap-2">
              <div className="flex items-center bg-gray-50 px-4 rounded-xl">
                <span>+91</span>
              </div>
              <Input
                type="tel"
                placeholder="10-digit mobile"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                className="flex-1 h-12 bg-gray-50 rounded-xl"
                maxLength={10}
              />
            </div>
          </div>
          
          <div>
            <Label className="mb-2 block">Village / गाँव</Label>
            <Select
              value={formData.village}
              onValueChange={(value) => setFormData({ ...formData, village: value })}
            >
              <SelectTrigger className="h-12 bg-gray-50 rounded-xl">
                <SelectValue placeholder="Select village" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rampur">Rampur</SelectItem>
                <SelectItem value="shivpur">Shivpur</SelectItem>
                <SelectItem value="nayagaon">Nayagaon</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="mb-2 block">Address / पता</Label>
            <Input
              type="text"
              placeholder="House/Area details"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="h-12 bg-gray-50 rounded-xl"
            />
          </div>
        </div>
        
        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
          disabled={!formData.name || !formData.mobile || !formData.gender}
        >
          <Save className="w-5 h-5 mr-2" />
          Register Patient / मरीज़ पंजीकृत करें
        </Button>
        
        <p className="text-xs text-center text-muted-foreground">
          ✓ Data will be saved offline and synced when online
        </p>
      </div>
    </div>
  );
}
