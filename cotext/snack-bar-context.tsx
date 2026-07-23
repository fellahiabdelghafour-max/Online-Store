"use client";
import { createContext, ReactNode, useContext, useState } from "react";

interface ToastProps {
  openT: boolean;
  setOpenT: (o: boolean) => void;
  message: string;
  setMessage: (M: string) => void;
  typeM: "success" | "warning" | "error";
  setTypeM: (T: "success" | "warning" | "error") => void;
}

const ToastContext = createContext<ToastProps | undefined>(undefined);

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [openT, setOpenT] = useState(false);
  const [message, setMessage] = useState("");
  const [typeM, setTypeM] = useState<"success" | "warning" | "error">(
    "warning",
  );

  return (
    <ToastContext.Provider
      value={{ openT, setOpenT, message, setMessage, typeM, setTypeM }}
    >
      {children}
    </ToastContext.Provider>
  );
}

export const useToastContext = () => useContext(ToastContext);
