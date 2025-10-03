import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { User, Stethoscope } from "lucide-react";
import { ParticleBackground } from "./ParticleBackground";

interface RoleLoginProps {
  onLogin: (role: "asha" | "patient", mobile: string) => void;
}

export function RoleLogin({ onLogin }: RoleLoginProps) {
  const [selectedRole, setSelectedRole] = useState<"asha" | "patient" | null>(null);
  const [mobile, setMobile] = useState("");

  const handleGetOTP = () => {
    if (selectedRole && mobile.length === 10) {
      onLogin(selectedRole, mobile);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#FFE0B2] via-[#FFCC80] to-[#FFB74D]">
      {/* Animated Particle Background */}
      <ParticleBackground variant="auth" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#F57C00] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#FF9E80] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-delayed"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-[#FFB74D] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"></div>
      </div>

      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-4 border-[#F57C00] rounded-lg rotate-12 animate-spin-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border-4 border-[#FF9E80] rounded-full animate-pulse"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome Back</h1>
          <h2 className="text-2xl text-[#F57C00]">स्वागत है</h2>
          <p className="text-muted-foreground mt-2">Select your role to continue</p>
        </div>
        
        {/* Role Selection */}
        <div className="mb-8">
          <p className="mb-4">I am a:</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedRole("asha")}
              className={`
                bg-white/90 backdrop-blur-sm rounded-2xl p-6 min-h-[160px] flex flex-col items-center justify-center gap-3
                transition-all duration-200 shadow-md hover:shadow-lg active:scale-95
                ${selectedRole === "asha" 
                  ? 'ring-4 ring-[#F57C00] ring-offset-2' 
                  : 'ring-1 ring-gray-200'
                }
              `}
            >
              <div className={`p-4 rounded-full ${selectedRole === "asha" ? 'bg-[#F57C00]' : 'bg-gray-100'}`}>
                <Stethoscope className={`w-8 h-8 ${selectedRole === "asha" ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-center">
                <p className="text-lg">ASHA Worker</p>
                <p className="text-sm text-muted-foreground">आशा कार्यकर्ता</p>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedRole("patient")}
              className={`
                bg-white/90 backdrop-blur-sm rounded-2xl p-6 min-h-[160px] flex flex-col items-center justify-center gap-3
                transition-all duration-200 shadow-md hover:shadow-lg active:scale-95
                ${selectedRole === "patient" 
                  ? 'ring-4 ring-[#F57C00] ring-offset-2' 
                  : 'ring-1 ring-gray-200'
                }
              `}
            >
              <div className={`p-4 rounded-full ${selectedRole === "patient" ? 'bg-[#F57C00]' : 'bg-gray-100'}`}>
                <User className={`w-8 h-8 ${selectedRole === "patient" ? 'text-white' : 'text-gray-600'}`} />
              </div>
              <div className="text-center">
                <p className="text-lg">Patient</p>
                <p className="text-sm text-muted-foreground">रोगी</p>
              </div>
            </button>
          </div>
        </div>
        
        {/* Mobile Input */}
        {selectedRole && (
          <div className="flex-1">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md">
              <label className="block mb-3">
                Mobile Number
                <span className="block text-sm text-muted-foreground">मोबाइल नंबर</span>
              </label>
              <div className="flex gap-2 mb-4">
                <div className="flex items-center bg-gray-100 px-4 rounded-xl">
                  <span>+91</span>
                </div>
                <Input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="flex-1 h-14 bg-gray-100 border-0 rounded-xl text-lg"
                  maxLength={10}
                />
              </div>
              
              <Button
                className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
                disabled={mobile.length !== 10}
                onClick={handleGetOTP}
              >
                Get OTP / ओटीपी प्राप्त करें
              </Button>
            </div>
          </div>
        )}
        
        {/* Footer */}
        <div className="mt-auto pt-6 text-center text-sm text-muted-foreground">
          By continuing, you agree to our{" "}
          <a href="#" className="text-[#F57C00] underline">Terms & Privacy Policy</a>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, 20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, -20px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(10px, -10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(12deg); }
          to { transform: rotate(372deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
