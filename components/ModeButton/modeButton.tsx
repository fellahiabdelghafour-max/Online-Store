'use client'

import { useEffect } from "react";
import { useModeContext } from "../../cotext/mode_context"
import { IconButton } from "@mui/material";
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';

 export default function ModeButton(){
    const {setMode,mode}=useModeContext() || {};
    useEffect(()=>{
        localStorage.setItem('mode',mode || 'dark')
    },[mode])
  function ChangeMode() {
    if (!setMode) return;
    setMode(mode === 'light' ? 'dark' : 'light');
  }

  return (
    <IconButton onClick={ChangeMode}>
      {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
    </IconButton>)
 }