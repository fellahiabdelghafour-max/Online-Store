"use client";
import {
  Box,
  Button,
  Typography,
} from "@mui/material";
import OutboxIcon from "@mui/icons-material/Outbox";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { authClient } from "../../lib/auth-client";
import OrderStatus from "./orderCard/OrderCard";



export default function OrdersComponent() {
  const { data } = authClient.useSession();
  const Orders = useQuery(api.Functions.order.GetUserOrders, {
    UserId: data?.user.id,
  });

  const NoUser = (
    <>
      <Typography
        sx={{ fontSize: "25px", fontWeight: 700, textAlign: "center" }}
      >
        Not authorized, please sign in to view your Orders.
      </Typography>
    </>
  );

  const NoOrders = (
    <>
      <Typography
        sx={{ fontSize: "25px", fontWeight: 700, textAlign: "center" }}
      >
        No Orders Currently.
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



  const WithOrders = Orders?.map((O) => {
    return (
      <OrderStatus O={O} key={O._id}/>
    );
  });

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: !Orders?"center":'flex-start',
        p: 3,
        pt: "100px",
        width: "100vw",
        minHeight: "100vh",
        flexDirection: "column",
      }}
    >
      <Typography
        sx={{ fontSize: "40px", fontWeight: 900, textAlign: "center" }}
      >
        Orders <OutboxIcon sx={{ fontSize: { xs: "30px", sm: "30px", md: "40px" }}}/>
      </Typography>
      {!data ? NoUser : data && Orders?.length === 0 ? NoOrders : WithOrders}
    </Box>
  );
}





