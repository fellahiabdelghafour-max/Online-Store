'use client'

import { useEffect, useState } from "react"

let LocalMode: 'dark' | 'light' | null ;

export default function useMode(){

   useEffect(()=>{
      const stored = localStorage.getItem('mode') as 'dark'|'light'|null;
      LocalMode = stored;
   },[])
   const [mode,setMode]=useState<'dark'|'light'>(LocalMode ?? 'dark');


   return [mode, setMode] as const;
}