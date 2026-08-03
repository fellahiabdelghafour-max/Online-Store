"use client";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { authClient } from "../../lib/auth-client";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Image from "next/image";
import Link from "next/link";
import { Id } from "../../convex/_generated/dataModel";
import CartDialog from "./CartDialog/CartDialog";
import { useState } from "react";

export default function CartComponent() {
  const { data } = authClient.useSession();
  const UserId = data?.user.id;
  const CartProducts = useQuery(api.Functions.cart.getProductCart, {
    UserId: UserId,
  });

  const deleteProductFromCartMutation = useMutation(
    api.Functions.cart.deleteCartProduct,
  );

  function DeleteProductFromCart(CartId: Id<"Cart">) {
    deleteProductFromCartMutation({ id: CartId });
  }

  const [open,setOpen]=useState(false)



  const NoUser = (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: 900, textAlign: "center" }}
      >
        Cart 🛒
      </Typography>
      <Typography
        sx={{ fontSize: "25px", fontWeight: 700, textAlign: "center" }}
      >
        Not authorized, please sign in to view your cart.
      </Typography>
    </>
  );

  const NoProducts = (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: 900, textAlign: "center" }}
      >
        Cart 🛒
      </Typography>
      <Typography
        sx={{ fontSize: "25px", fontWeight: 700, textAlign: "center" }}
      >
        Your cart is empty. Please add products to your cart.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        href="/products/All_Products"
        sx={{ fontSize: "25px", fontWeight: 500 }}
      >
        + Add Products
      </Button>
    </>
  );

  const withProducts = (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <Typography
        sx={{ fontSize: "30px", fontWeight: 900, textAlign: "center" }}
      >
        Cart 🛒
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: 2,
        }}
      >
        {CartProducts?.map((Cart) => {
          const CP = Cart?.Product;
          if (!CP?.image) return null;
          return (
            <Link
              href={`/productPage/${CP._id}`}
              key={CP._id}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Card
                sx={{
                  position: "relative",
                  width: "100%",
                  borderRadius: 3,
                  p: 1.5,
                  transition: ".25s",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: 5,
                    bgcolor: "#2d48cd60",
                  },
                }}
              >
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const CartId = Cart?.CartId;
                    if (!CartId) return;
                    DeleteProductFromCart(CartId);
                  }}
                  sx={{
                    position: "absolute",
                    top: 1,
                    right: 1,
                    bgcolor: "background.default",
                  }}
                >
                  Remove
                </Button>
                <Stack
                  direction={{ xs: "column", sm: "column", md: "row" }}
                  spacing={1}
                >
                  <Image
                    src={CP.image}
                    width={90}
                    height={90}
                    style={{ borderRadius: 12, objectFit: "cover" }}
                    alt={CP.name}
                  />
                  <Stack spacing={0.5}>
                    <Typography sx={{ fontWeight: 700 }}>{CP.name}</Typography>
                    <Typography
                      color="text.secondary"
                      sx={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {CP.description}
                    </Typography>
                    <Typography color="primary" sx={{ fontWeight: 700 }}>
                      ${CP.price}
                    </Typography>
                  
                  </Stack>
                  <Typography sx={{fontSize:'15px',color:'text.disabled',alignSelf:'center'}}>
                      X {Cart?.quantity}
                  </Typography>  
                </Stack>
              </Card>
            </Link>
          );
        })}
      </Box>
      <Button
        onClick={()=>setOpen(true)}
        variant="contained"
        color="primary"
        sx={{
          fontSize: "20px",
          fontWeight: 500,
          width: "fit-content",
          position: "fixed",
          right: "20px",
          bottom: "20px",
        }}
      >
        Order Now
      </Button>
    </Stack>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        p: 3,
        pt: "100px",
        display: CartProducts && CartProducts.length > 0 ? "" : "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <CartDialog open={open} setOpen={setOpen}/>
      {!data
        ? NoUser
        : data && CartProducts?.length === 0
          ? NoProducts
          : withProducts}

    </Box>
  );
}








