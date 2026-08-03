import { ReactNode } from "react";
import ThemeMode from "../../../them";
import ModeProvider from "../../../cotext/mode_context";
import ToastProvider from "../../../cotext/snack-bar-context";
import { ConvexClientProvider } from "../ConvexClientProvider";
import AuthProvider from "../../../cotext/auth_context";
import { Box } from "@mui/material";
import ModeButton from "../../../components/navBar/ModeButton/modeButton";
import { Metadata } from "next";
import CustomizedSnackbars from "../../../components/SnackBar/snackbar";

export const metadata: Metadata = {
  title: "Sign page",
  description: "Sign in/up",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body style={{ margin: 0 }}>
        <ToastProvider>
          <ModeProvider>
            <ThemeMode>
              <AuthProvider>
                <ConvexClientProvider>
                    <Box
                      sx={{
                        height: "100vh",
                        width: "100vw",
                        overflow: "hidden",
                      }}
                    >
                      <CustomizedSnackbars/>
                      <Box sx={{ position: "fixed", right: 2, top: 2 }}>
                        <ModeButton />
                      </Box>
                      {children}
                    </Box>
                </ConvexClientProvider>
              </AuthProvider>
            </ThemeMode>
          </ModeProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
