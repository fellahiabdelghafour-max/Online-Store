'use client'
import { createTheme, ThemeProvider } from "@mui/material";
import { useModeContext } from "./cotext/mode_context";
import { ReactNode } from "react";
  import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypeBackground {
    blurBg:string;
  }
}

export default function ThemeMode({children}:{children:ReactNode}){
const context=useModeContext();
  const {mode}=context || {};



const theme = createTheme({
    palette: {
        mode,
        background: {
            default: mode === 'dark' ? '#000000' : '#ffffff',
            paper:mode==='dark'?'#1e222f':'#eaeaf6',
            blurBg:mode==='dark'?'#1e222ff3':'rgba(255, 255, 255, 0.95)',
        },
        secondary:{main: mode === 'light' ? '#000000' : '#ffffff'},
        primary:{main:mode==='dark'?'#2578e3':'#2b6fc8'},
        
        text:{
          secondary:mode === 'dark' ? '#000000' : '#ffffff',
          primary:mode === 'light' ? '#000000' : '#ffffff',
        },
        
    },
    components:{
        MuiButton:{
            styleOverrides:{
                root:{
                   color:mode === 'light' ? '#000000' : '#ffffff',
                   textDecoration:"none",
                }
            }
        },
        MuiTypography:{
            styleOverrides:{
                root:{
                   color:mode === 'light' ? '#000000' : '#ffffff',
                }
            }
        },
        MuiIconButton:{
            styleOverrides:{
                root:{
                    color: mode === 'light' ? '#000000' : '#ffffff',
                }
            }
        }
    }
})

return (<ThemeProvider theme={theme}>
       {children}
</ThemeProvider>)

}
