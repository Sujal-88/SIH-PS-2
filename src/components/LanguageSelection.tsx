import { useState } from "react";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { ParticleBackground } from "./ParticleBackground";

const languages = [
  { code: "hi", name: "हिन्दी", nativeName: "हिन्दी" },
  { code: "en", name: "English", nativeName: "English" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
];

interface LanguageSelectionProps {
  onContinue: (language: string) => void;
}

export function LanguageSelection({ onContinue }: LanguageSelectionProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  // Extract all language names for particle background
  const languageNames = languages.map(lang => lang.nativeName);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#FFF3E0] via-[#FFE0B2] to-[#FFCC80]">
      {/* Animated Particle Background with Language Names */}
      <ParticleBackground variant="language" languages={languageNames} />
      
      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#F57C00] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#FFB74D] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#FF9E80] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Select Language</h1>
          <h2 className="text-2xl text-[#F57C00]">भाषा चुनें</h2>
          <p className="text-muted-foreground mt-2">Choose your preferred language</p>
        </div>
        
        {/* Language Grid */}
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-2 gap-4">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => setSelectedLanguage(language.code)}
                className={`
                  relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 min-h-[120px] flex flex-col items-center justify-center
                  transition-all duration-200 shadow-md hover:shadow-lg active:scale-95
                  ${selectedLanguage === language.code 
                    ? 'ring-4 ring-[#F57C00] ring-offset-2' 
                    : 'ring-1 ring-gray-200'
                  }
                `}
              >
                <div className="text-2xl mb-2">{language.nativeName}</div>
                {selectedLanguage === language.code && (
                  <div className="absolute top-3 right-3 bg-[#F57C00] rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
        
        {/* Continue Button */}
        <div className="mt-6 pt-4">
          <Button
            className="w-full h-14 bg-[#F57C00] hover:bg-[#E65100] text-white rounded-xl text-lg"
            disabled={!selectedLanguage}
            onClick={() => selectedLanguage && onContinue(selectedLanguage)}
          >
            Continue / जारी रखें
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
