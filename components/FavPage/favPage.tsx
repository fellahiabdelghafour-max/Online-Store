"use client";

import {
  Box,
  Card,
  Drawer,
  IconButton,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { authClient } from "../../lib/auth-client";
import Link from "next/link";
import Image from "next/image";
import { useProductContext } from "../../cotext/product_context";
import CloseIcon from '@mui/icons-material/Close';

export default function FaveComponent() {
  const { data } = authClient.useSession();
  const ProductContext = useProductContext();
  const open = ProductContext?.showFav;
  const setShowFav = ProductContext?.setShowFav;
  const FavProducts = useQuery(api.Functions.Fav.getProductFav, {
    UserId: data?.user.id,
  });
  if (!data)
    return (
      <Drawer open={open} anchor={"right"} onClose={() => setShowFav?.(false)}>
        <List>
          <ListItem>
            <Box
              sx={{
                width: "30vw",
                height: "100vh",
                bgcolor: "background.default",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "30px",
                  fontWeight: 900,
                  textShadow: "10px 10px 10px",
                  textAlign: "center",
                }}
              >
                Sign in first to showing Favorit page
              </Typography>
            </Box>
          </ListItem>
        </List>
      </Drawer>
    );

  const ProductsCards = FavProducts?.map((FP) => {
    if (!FP?.image) return null;
    return (
      <ListItem key={FP?._id} sx={{ p: 0, width: "100%" }}>
        <Link href={`/productPage/${FP?._id}`}>
          <Card
            sx={{
              borderRadius: 3,
              p: 1.5,
              transition: ".25s",
              width: "300px",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: 5,
                bgcolor: "#cd2d8260",
              },
            }}
          >
            <Stack direction={"row"} spacing={1}>
              <Image
                src={FP.image}
                width={90}
                height={90}
                style={{
                  borderRadius: 12,
                  objectFit: "cover",
                }}
                alt={FP.name}
              />
              <Stack spacing={0.5}>
                <Typography sx={{ fontWeight: 700 }}>{FP.name}</Typography>

                <Typography
                  color="text.secondary"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {FP.description}
                </Typography>

                <Typography color="primary" sx={{ fontWeight: 700 }}>
                  ${FP.price}
                </Typography>
              </Stack>
            </Stack>
          </Card>
        </Link>
      </ListItem>
    );
  });
  return (
    <Drawer
      open={open}
      anchor="right"
      onClose={() => setShowFav?.(false)}
      slotProps={{
        paper: {
          sx: { width: "320px" },
        },
      }}
    >
      {FavProducts?.length === 0 ? (
        <List>
          <ListItem>
            <Box
              sx={{
                width: "30vw",
                height: "100vh",
                bgcolor: "background.default",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{
                  fontSize: "30px",
                  fontWeight: 900,
                  textShadow: "10px 10px 10px",
                  textAlign: "center",
                }}
              >
                No favorites yet
              </Typography>
              <Typography
                sx={{
                  fontSize: "25px",
                  fontWeight: 700,
                  textShadow: "10px 10px 10px",
                  textAlign: "center",
                }}
              >
                Start adding products you love.
              </Typography>
            </Box>
          </ListItem>
        </List>
      ) : (
        <List>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
              borderBottom: "1px solid",
              borderColor: "divider",
              width: "300px",
            }}
          >
            <Typography
              sx={{ fontSize: "28px", fontWeight: 700, color: "red" }}
            >
              ❤ Favorites
            </Typography>
            <IconButton onClick={() => setShowFav?.(false)}  >
              <CloseIcon color='error' />
            </IconButton>
          </Box>
          {ProductsCards}
        </List>
      )}
    </Drawer>
  );
}
