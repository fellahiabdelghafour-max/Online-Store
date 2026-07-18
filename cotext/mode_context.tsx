'use client'
import { createContext, ReactNode, useContext } from "react";
import useMode from "../hook/useMode/useMode";

interface ModeProps{
    mode:'light'|'dark';
    setMode:(mode:'light'|'dark')=>void;
}
const ModeContext=createContext<ModeProps|undefined>(undefined)

export default function ModeProvider({children}:{children:ReactNode}){
       const [mode,setMode]=useMode();
return(<ModeContext.Provider value={{mode,setMode}}>
              {children}
     </ModeContext.Provider>)

}

export const useModeContext=()=>useContext(ModeContext);
