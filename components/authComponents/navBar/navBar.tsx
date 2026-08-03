"use client";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Link from "next/link";
import { useState } from "react";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import { useRouter } from "next/navigation";
import { authClient } from "../../../lib/auth-client";
import useAuth from "../../../hook/useAuth/useAuth";
import DrawerComponent from "../../navBar/DrawerComponent/drawerComponent";
import ModeButton from "../../navBar/ModeButton/modeButton";
import SearchBar from "../../navBar/SearchBar/SearchBar";
import { useProductContext } from "../../../cotext/product_context";

export const Shop = [
  { label: "Shop", href: "/products/All_Products" },
  { label: "New Arrivals", href: "/products/New_Arivals?sort=desc" },
  { label: "Discounted", href: "/products/Discounted?discounted=true" },
  { label: "Best Sellers", href: "/products/Best_Sellers?bestSeller=desc" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const AuthHook = useAuth();
  const SignOut = AuthHook?.SignOut;
  const isPending = AuthHook?.isPending;
  const { data } = authClient.useSession();
  const ProductContext = useProductContext();
  const setShowFav = ProductContext?.setShowFav;
  const router=useRouter();
  console.log("data", data);
  console.log("setShowFav", setShowFav);
  return (
    <Box
      sx={{
        width: "100vw",
        position: "fixed",
        zIndex: 9999,
        bgcolor: "background.blurBg",
      }}
    >
      <Box
        sx={{
          width: "90%",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "center", sm: "center", md: "space-between" },
          flexDirection: "row",
          m: 4,
          gap: { sm: 5 },
        }}
      >
        <Button
          sx={{
            display: {
              sm: open ? "none" : "",
              xs: open ? "none" : "",
              md: "none",
            },
            color: "text.primary",
          }}
          onClick={() => setOpen(true)}
        >
          <DashboardOutlinedIcon sx={{ fontSize: "30px" }} />
        </Button>

        <DrawerComponent
          open={open}
          setOpen={setOpen}
          label={label}
          setLabel={setLabel}
        />

        <Stack
          spacing={1}
          direction={"row"}
          sx={{
            alignItems: "center",
            display: { sm: "none", xs: "none", md: "flex" },
            ":hover": {
              cursor: "pointer",
            },
          }}
        >
          <Link href={"/"}>
            <Stack
              direction={"row"}
              spacing={1}
              sx={{ alignItems: "center" }}
              onClick={() => setLabel(null)}
            >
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

          {Shop.map((S, i) => (
            <Link href={S.href} key={i}>
              <Button
                onClick={() => setLabel(S.label)}
                sx={{
                  color: label === S.label ? "text.primary" : "text.disabled",

                  fontWeight: 600,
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

                    transform: label === S.label ? "" : "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform .3s ease",
                  },

                  "&:hover": {
                    color: "text.primary",
                  },

                  "&:hover::after": {
                    transform: "scaleX(1)",
                  },
                }}
              >
                {S.label}
              </Button>
            </Link>
          ))}
        </Stack>

        <SearchBar />

        <Stack
          spacing={1}
          direction={"row"}
          sx={{ display: { sm: "none", xs: "none", md: "flex" } }}
        >
          <ModeButton />
          <IconButton
            onClick={() => {
              console.log('clicked');
              router.push("/Cart");
            }}
          >
            <ShoppingCartOutlinedIcon />
          </IconButton>
          <IconButton
            onClick={() => {
              setShowFav?.(true);
            }}
          >
            <FavoriteBorderIcon />
          </IconButton>
          {data ? (
            <Button
              onClick={SignOut}
              loading={isPending}
              loadingPosition="start"
              color="secondary"
              variant="contained"
              sx={{
                color: "text.secondary",
              }}
            >
              Sign out
            </Button>
          ) : (
            <Button
              onClick={() => {
                router.push("/auth/login");
              }}
              color="secondary"
              variant="contained"
              sx={{
                color: "text.secondary",
              }}
            >
              Sign In
            </Button>
          )}
        </Stack>
      </Box>
    </Box>
  );
}
