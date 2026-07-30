"use client";
import {
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { Shop } from "../navBar";
import useAuth from "../../../hook/useAuth/useAuth";
import { authClient } from "../../../lib/auth-client";
import { redirect } from "next/navigation";

const IconButtons = [
  { label: "Favorit", href: "/" },
  { label: "Cart", href: "/" },
];
export default function DrawerComponent({open,setOpen,label,setLabel}:{open:boolean,label:string|null,setOpen:(open:boolean)=>void,setLabel:(label:string|null)=>void}){
     const AuthHook = useAuth();
     const SignOut = AuthHook?.SignOut;
     const isPending = AuthHook?.isPending;
     const {data}= authClient.useSession();
    const DrawerList = (
    <List>
      {" "}
      <ListItem onClick={() => setLabel(null)}>
        <Link href={"/"}>
          <Stack direction={"row"} spacing={1} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: "20px",
                height: "20px",
                bgcolor: "#2d6bfd",
                borderRadius: "3px",
              }}
            ></Box>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: "20px",
              }}
            >
              Meridian
            </Typography>
          </Stack>
        </Link>
      </ListItem>
      {Shop.map((S, i) => (
        <ListItem key={i} disablePadding>
          <Link
            href={S.href}
            style={{ textDecoration: "none", color: "inherit", width: "100%" }}
          >
            <ListItemButton
              sx={{
                display: "block",
                position: "relative",
                overflow: "hidden",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: "100%",
                  height: "3px",
                  backgroundColor: "#08489c",
                  transform: label === S.label ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform .3s ease",
                },
                "&:hover::after": {
                  transform: "scaleX(1)",
                },
              }}
            >
              <ListItemText
                onClick={() => setLabel(S.label)}
                primary={S.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 600,
                      color:
                        label === S.label ? "text.primary" : "text.disabled",
                      fontSize: "15px",
                      ":hover": {
                        color: "text.primary",
                      },
                    },
                  },
                }}
              />
            </ListItemButton>
          </Link>
        </ListItem>
      ))}
      {IconButtons.map((B, i) => (
        <ListItem
          key={i}

          onClick={() => setLabel(null)}
        >
          <Link href={B.href}>
            <Stack direction={"row"} spacing={1} sx={{ alignItems: "center" }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "20px",
                }}
              >
                {B.label}
              </Typography>
            </Stack>
          </Link>
        </ListItem>
      ))}
      <ListItem>
        {data?
        <Button variant="contained" color="secondary" onClick={SignOut} loading={isPending} loadingPosition="start">
          Sign Out
        </Button>
        :<Button variant="contained" color='secondary' onClick={()=>{redirect('/auth/login')}}>
             Sign In
            </Button>}
      </ListItem>
    </List>
  );

        return <Drawer
          sx={{ display: { sm: "", xs: "", md: "none" } }}
          open={open}
          onClose={() => setOpen(false)}
        >
          {DrawerList}
        </Drawer>
}