import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "../ConvexClientProvider";
import ModeProvider from "../../../cotext/mode_context";
import ThemeMode from "../../../them";
import { Box } from "@mui/material";
import Nav from "../../../components/navBar/navBar";
import ToastProvider from "../../../cotext/snack-bar-context";
import CustomizedSnackbars from "../../../components/SnackBar/snackbar";
import Footer from "../../../components/Footer/footer";
import ProductProvider from "../../../cotext/product_context";
import AuthProvider from "../../../cotext/auth_context";
import FaveComponent from "../../../components/FavPage/favPage";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdou tech",
  description: "online store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ToastProvider>
          <ModeProvider>
            <ThemeMode>
              <ProductProvider>
               <AuthProvider>
                <ConvexClientProvider>
                  <Box
                    sx={{
                      minHeight: "100vh",
                      bgcolor: "background.default",
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "column",
                    }}
                  >
                    <Nav />
                    <CustomizedSnackbars />
                    <FaveComponent/>
                    {children}
                    <Footer />
                  </Box>
                </ConvexClientProvider>                
               </AuthProvider>

              </ProductProvider>
            </ThemeMode>
          </ModeProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
