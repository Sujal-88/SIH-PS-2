import { useState, useEffect } from "react";
import { ThemeProvider } from "./components/ThemeProvider";
import { UserProvider } from "./components/UserContext";
import { SplashScreen } from "./components/SplashScreen";
import { LanguageSelection } from "./components/LanguageSelection";
import { RoleLogin } from "./components/RoleLogin";
import { OTPVerification } from "./components/OTPVerification";
import { ASHADashboard } from "./components/asha/ASHADashboard";
import { MyPatients } from "./components/asha/MyPatients";
import { PatientDetails } from "./components/asha/PatientDetails";
import { AddVisitRecord } from "./components/asha/AddVisitRecord";
import { RegisterPatient } from "./components/asha/RegisterPatient";
import { ASHASchedule } from "./components/asha/ASHASchedule";
import { ASHAProfile } from "./components/asha/ASHAProfile";
import { PatientDashboard } from "./components/patient/PatientDashboard";
import { HealthRecords } from "./components/patient/HealthRecords";
import { HealthTrack } from "./components/patient/HealthTrack";
import { PatientProfile } from "./components/patient/PatientProfile";
import { PHCDashboard } from "./components/admin/PHCDashboard";
import { ASHAManagement } from "./components/admin/ASHAManagement";
import { PatientDatabase } from "./components/admin/PatientDatabase";
import { PHCSettings } from "./components/admin/PHCSettings";
import { PHCReports } from "./components/admin/PHCReports";

type Screen =
  | "splash"
  | "language"
  | "role-login"
  | "otp"
  | "asha-dashboard"
  | "patients"
  | "patient-details"
  | "add-visit"
  | "register-patient"
  | "asha-schedule"
  | "asha-profile"
  | "patient-dashboard"
  | "health-records"
  | "health-track"
  | "patient-profile"
  | "phc-dashboard"
  | "asha-management"
  | "patient-database"
  | "phc-settings"
  | "phc-reports";

type UserRole = "asha" | "patient" | "admin" | null;

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("splash");
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<
    string | null
  >(null);
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [selectedPatientId, setSelectedPatientId] =
    useState<string>("");

  // Show splash screen for 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen("language");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLanguageSelection = (language: string) => {
    setSelectedLanguage(language);
    setCurrentScreen("role-login");
  };

  const handleLogin = (
    role: "asha" | "patient",
    mobile: string,
  ) => {
    setUserRole(role);
    setMobileNumber(mobile);
    setCurrentScreen("otp");
  };

  const handleOTPVerification = () => {
    // Navigate to appropriate dashboard based on role
    if (userRole === "asha") {
      setCurrentScreen("asha-dashboard");
    } else if (userRole === "patient") {
      setCurrentScreen("patient-dashboard");
    }
  };

  const handleNavigation = (screen: string, data?: string) => {
    if (screen === "patient-details" && data) {
      setSelectedPatientId(data);
    }
    setCurrentScreen(screen as Screen);
  };

  // Demo mode selector - visible on top for demo purposes
  const renderDemoSelector = () => {
    if (
      currentScreen === "splash" ||
      currentScreen === "language" ||
      currentScreen === "role-login" ||
      currentScreen === "otp"
    ) {
      return null;
    }

    return (
      <div className="relative w-fit mx-auto mt-4 mb-2 z-50 bg-card/95 backdrop-blur-sm shadow-lg rounded-full px-6 py-2 flex items-center gap-4 border border-border">
        <span className="text-sm text-muted-foreground">
          Demo Mode:
        </span>
        <button
          onClick={() => setCurrentScreen("asha-dashboard")}
          className={`px-3 py-1 rounded-full text-sm ${
            currentScreen.includes("asha") ||
            currentScreen.includes("patient-details") ||
            currentScreen.includes("patients") ||
            currentScreen.includes("add-visit") ||
            currentScreen.includes("register")
              ? "bg-[#F57C00] text-white"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          ASHA Worker
        </button>
        <button
          onClick={() => setCurrentScreen("patient-dashboard")}
          className={`px-3 py-1 rounded-full text-sm ${
            currentScreen.includes("patient-dashboard") ||
            currentScreen.includes("health") ||
            currentScreen.includes("patient-profile")
              ? "bg-[#FFB74D] text-black"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Patient
        </button>
        <button
          onClick={() => setCurrentScreen("phc-dashboard")}
          className={`px-3 py-1 rounded-full text-sm ${
            currentScreen.includes("phc") ||
            currentScreen.includes("asha-management") ||
            currentScreen.includes("patient-database") ||
            currentScreen.includes("reports")
              ? "bg-[#FF9E80] text-black"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          PHC Admin
        </button>
      </div>
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <SplashScreen />;

      case "language":
        return (
          <LanguageSelection
            onContinue={handleLanguageSelection}
          />
        );

      case "role-login":
        return <RoleLogin onLogin={handleLogin} />;

      case "otp":
        return (
          <OTPVerification
            mobile={mobileNumber}
            role={userRole!}
            onVerify={handleOTPVerification}
          />
        );

      case "asha-dashboard":
        return <ASHADashboard onNavigate={handleNavigation} />;

      case "patients":
        return <MyPatients onNavigate={handleNavigation} />;

      case "patient-details":
        return (
          <PatientDetails
            patientId={selectedPatientId}
            onNavigate={handleNavigation}
          />
        );

      case "add-visit":
        return <AddVisitRecord onNavigate={handleNavigation} />;

      case "register-patient":
        return (
          <RegisterPatient onNavigate={handleNavigation} />
        );

      case "asha-schedule":
        return <ASHASchedule onNavigate={handleNavigation} />;

      case "asha-profile":
        return <ASHAProfile onNavigate={handleNavigation} />;

      case "patient-dashboard":
        return (
          <PatientDashboard onNavigate={handleNavigation} />
        );

      case "health-records":
        return <HealthRecords onNavigate={handleNavigation} />;

      case "health-track":
        return <HealthTrack onNavigate={handleNavigation} />;

      case "patient-profile":
        return <PatientProfile onNavigate={handleNavigation} />;

      case "phc-dashboard":
        return <PHCDashboard onNavigate={handleNavigation} />;

      case "asha-management":
        return <ASHAManagement onNavigate={handleNavigation} />;

      case "patient-database":
        return (
          <PatientDatabase onNavigate={handleNavigation} />
        );

      case "phc-settings":
        return <PHCSettings onNavigate={handleNavigation} />;

      case "phc-reports":
        return <PHCReports onNavigate={handleNavigation} />;

      default:
        return <SplashScreen />;
    }
  };

  return (
    <ThemeProvider>
      <UserProvider>
        <div className="size-full">
          {renderDemoSelector()}
          {renderScreen()}
        </div>
      </UserProvider>
    </ThemeProvider>
  );
}