/* eslint-disable react-hooks/set-state-in-effect */
'use client'
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface ModeProps {
  mode: 'light' | 'dark';
  setMode: (mode: 'light' | 'dark') => void;
}

const ModeContext = createContext<ModeProps | undefined>(undefined);

export default function ModeProvider({ children }: { children: ReactNode }) {
  // نفس القيمة دائمًا بأول render، سواء على السيرفر أو العميل — يمنع hydration mismatch
  const [mode, setMode] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('mode') as 'dark' | 'light' | null;
    if (saved) setMode(saved);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem('mode', mode);
  }, [mode, mounted]);

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export const useModeContext = () => useContext(ModeContext);