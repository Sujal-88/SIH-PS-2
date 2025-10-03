import { createContext, useContext, ReactNode, useState } from "react";

interface UserData {
  name: string;
  nameHindi: string;
  mobile: string;
  role: "asha" | "patient" | "admin";
  id: string;
}

interface UserContextType {
  user: UserData | null;
  setUser: (user: UserData | null) => void;
}

const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}

// User database
export const userDatabase: Record<string, UserData> = {
  "8855955972": {
    name: "Virendra",
    nameHindi: "वीरेंद्र",
    mobile: "8855955972",
    role: "patient",
    id: "PT-2024-VIR001",
  },
  "9876543210": {
    name: "Sunita Devi",
    nameHindi: "सुनीता देवी",
    mobile: "9876543210",
    role: "asha",
    id: "ASHA-001",
  },
  "9999999999": {
    name: "Dr. Rajesh Kumar",
    nameHindi: "डॉ. राजेश कुमार",
    mobile: "9999999999",
    role: "admin",
    id: "PHC-ADM-001",
  },
};