import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import { useUser, userDatabase } from "./UserContext";
import { ParticleBackground } from "./ParticleBackground";

interface OTPVerificationProps {
  mobile: string;
  role: "asha" | "patient" | "admin";
  onVerify: () => void;
}

export function OTPVerification({ mobile, role, onVerify }: OTPVerificationProps) {
  const { setUser } = useUser();
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleResend = () => {
    setCountdown(30);
    setCanResend(false);
    setOtp("");
  };

  const handleVerify = () => {
    if (otp.length === 6) {
      // Check if this is Virendra's number with correct OTP
      if (mobile === "8855955972" && otp === "123456") {
        const userData = userDatabase["8855955972"];
        setUser(userData);
        onVerify();
        return;
      }
      
      // Check other users (default OTP is 123456 for demo)
      if (otp === "123456" && userDatabase[mobile]) {
        const userData = userDatabase[mobile];
        if (userData.role === role) {
          setUser(userData);
          onVerify();
          return;
        }
      }
      
      // For demo purposes, accept any 6-digit OTP for other numbers
      if (otp.length === 6) {
        // Create a generic user
        const defaultName = role === "asha" ? "Sunita Devi" : role === "patient" ? "Amit Kumar" : "Dr. Rajesh Kumar";
        const defaultNameHindi = role === "asha" ? "सुनीता देवी" : role === "patient" ? "अमित कुमार" : "डॉ. राजेश कुमार";
        setUser({
          name: defaultName,
          nameHindi: defaultNameHindi,
          mobile: mobile,
          role: role,
          id: `${role.toUpperCase()}-${Math.random().toString(36).substr(2, 9)}`,
        });
        onVerify();
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#FFCC80] via-[#FFB74D] to-[#FF9E80]">
      {/* Animated Particle Background */}
      <ParticleBackground variant="otp" />
      
      {/* Animated rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-[#F57C00] rounded-full opacity-10 animate-ping-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-[#FFB74D] rounded-full opacity-10 animate-ping-slow animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-[#FF9E80] rounded-full opacity-10 animate-ping-slow animation-delay-2000"></div>
      </div>

      {/* Floating gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#F57C00] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#FFB74D] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow animation-delay-1500"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Verify OTP</h1>
          <h2 className="text-2xl text-[#F57C00]">ओटीपी सत्यापित करें</h2>
          <p className="text-muted-foreground mt-4">
            Enter the 6-digit code sent to
          </p>
          <p className="text-lg mt-1">+91 {mobile}</p>
        </div>
        
        {/* OTP Input */}
        <div className="flex-1">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-md">
            <div className="flex justify-center mb-8">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(value) => setOtp(value)}
              >
                <InputOTPGroup className="gap-3">
                  <InputOTPSlot index={0} className="w-12 h-14 text-xl border-2 rounded-xl bg-white" />
                  <InputOTPSlot index={1} className="w-12 h-14 text-xl border-2 rounded-xl bg-white" />
                  <InputOTPSlot index={2} className="w-12 h-14 text-xl border-2 rounded-xl bg-white" />
                  <InputOTPSlot index={3} className="w-12 h-14 text-xl border-2 rounded-xl bg-white" />
                  <InputOTPSlot index={4} className="w-12 h-14 text-xl border-2 rounded-xl bg-white" />
                  <InputOTPSlot index={5} className="w-12 h-14 text-xl border-2 rounded-xl bg-white" />
                </InputOTPGroup>
              </InputOTP>
            </div>
            
            {/* Timer / Resend */}
            <div className="text-center mb-6">
              {canResend ? (
                <Button
                  variant="ghost"
                  onClick={handleResend}
                  className="text-[#F57C00] hover:text-[#E65100]"
                >
                  Resend OTP / फिर से भेजें
                </Button>
              ) : (
                <p className="text-muted-foreground">
                  Resend OTP in <span className="text-[#F57C00]">{countdown}s</span>
                </p>
              )}
            </div>
            
            <Button
              className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
              disabled={otp.length !== 6}
              onClick={handleVerify}
            >
              Verify & Continue / सत्यापित करें
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ping-slow {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.1;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.1;
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.3;
          }
        }
        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-1500 {
          animation-delay: 1.5s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
