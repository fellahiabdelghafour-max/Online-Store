'use client'
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface ModeProps{
    mode:'light'|'dark';
    setMode:(mode:'light'|'dark')=>void;
}
const ModeContext=createContext<ModeProps|undefined>(undefined)

export default function ModeProvider({children}:{children:ReactNode}){
    const [mode, setMode] = useState<'dark' | 'light'>(() => {
  return (localStorage.getItem("mode") as "dark" | "light") || "dark";
});
    

       useEffect(()=>{
        localStorage.setItem('mode',mode || 'dark')
    },[mode])
      console.log(mode)
return(<ModeContext.Provider value={{mode,setMode}}>
              {children}
     </ModeContext.Provider>)

}

export const useModeContext=()=>useContext(ModeContext);
