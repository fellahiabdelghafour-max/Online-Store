'use client'
import { createTheme, ThemeProvider } from "@mui/material";
import { useModeContext } from "./cotext/mode_context";
import { ReactNode } from "react";

export default function ThemeMode({children}:{children:ReactNode}){
const context=useModeContext();
  const {mode}=context || {};

const theme = createTheme({
    palette: {
        mode,
        background: {
            default: mode === 'dark' ? '#000000' : '#ffffff',
            paper:mode==='dark'?'#0000':'#e0d8d8',
        },
        primary:{main:'#085ac5'},
        secondary:{main: mode === 'dark' ? '#000000' : '#ffffff'}
    },
    components:{
        MuiButton:{
            styleOverrides:{
                root:{

                }
            }
        },
        MuiTypography:{
            styleOverrides:{
                root:{

                }
            }
        }
    }
})

return (<ThemeProvider theme={theme}>
       {children}
</ThemeProvider>)

}
