"use client";
import { createContext, ReactNode, useContext, useState } from "react";

interface AuthContextProps {
  InInfo: {
    Email: string;
    Password: string;
  };
  UpInfo: {
    UserName: string;
    Email: string;
    Password: string;
  };

  setInInfo: (InInfo: { Email: string; Password: string }) => void;
  setUpInfo: (upInfo: {
    UserName: string;
    Email: string;
    Password: string;
  }) => void;
  Email: string;
  setEmail: (e: string) => void;
}
const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [InInfo, setInInfo] = useState<{
    Email: string;
    Password: string;
  }>({
    Email: "",
    Password: "",
  });
  const [UpInfo, setUpInfo] = useState<{
    UserName: string;
    Email: string;
    Password: string;
  }>({ UserName: "", Email: "", Password: "" });
  const [Email, setEmail] = useState("");
  return (
    <AuthContext.Provider
      value={{ InInfo, setInInfo, UpInfo, setUpInfo, Email, setEmail }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
