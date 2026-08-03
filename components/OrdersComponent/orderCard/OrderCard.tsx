"use client";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Collapse,
  IconButton,
  IconButtonProps,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEffect, useState } from "react";


import { Id } from "../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import Image from "next/image";
import BusinessIcon from "@mui/icons-material/Business";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import CancelOrder from "../CancelOrder/cancelOrder";
import OrderStatusComponent from "../OrderStatusComponent/OrderStatusComponent";

interface ExpandMoreProps extends IconButtonProps {
  expand: boolean;
}

const ExpandMore = styled((props: ExpandMoreProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

export default function OrderStatus(O: {
  O: {
    _id: Id<"Order">;
    _creationTime: number;
    UserId: string;
    status: "pending" | "processing" | "shipped" | "delivered" | "canceled";
    Wilaya: string;
    Daira: string;
    City: string;
    PhoneN: number | "";
    FullName: string;
    totalPrice: number;
  };
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    console.log(open);
  }, [open]);
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const OrderItems = useQuery(api.Functions.order.getOrderItemByOrderId, {
    id: O.O._id,
  });
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        justifyContent: "center",
        p: { xs: 1, sm: 1, md: 3 },
        m: 1,
        gap: { xs: 1, sm: 1, md: 2 },
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0px 0px 7px 1px #828282",
        borderRadius: 4,
        width: "100%",
      }}
      key={O.O._id}
    >
      <CancelOrder open={open} setOpen={setOpen} id={O.O._id} />
      <Stack direction={"column"} spacing={3}>
        <Stack
          direction={{ xs: "column", sm: "row", md: "row" }}
          spacing={3}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 1, md: 2 },
              flexDirection: "row",
              bgcolor: "#3c1fa59a",
              borderRadius: "16px",
              px: { xs: 1, sm: 1, md: 2 },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "15px", sm: "15px", md: "30px" },
                fontWeight: 900,
                color: "#e5ff00",
              }}
            >
              Order
            </Typography>{" "}
            <Typography
              sx={{
                fontSize: { xs: "10px", sm: "10px", md: "20px" },
                fontWeight: 700,
                color: "text.disabled",
              }}
            >
              id:{O.O._id}
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: { xs: "10px", sm: "10px", md: "20px" },
              fontWeight: 700,
              color: "text.disabled",
            }}
          >
            Create at: {new Date(O.O._creationTime).toLocaleDateString()}
          </Typography>
        </Stack>

      {/* Status */}
       <OrderStatusComponent O={O} />
      {/* ==Status== */}

      </Stack>

      <CardActions disableSpacing>
        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </ExpandMore>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Stack spacing={3}>
            {OrderItems?.map((Item) => (
              <Link
                key={Item?.OI.ProductId}
                href={`/proudcts/${Item?.OI.ProductId}`}
              >
                <Stack
                  direction={{ xs: "column", sm: "column", md: "row" }}
                  spacing={1}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    maxWidth: "1200px",
                  }}
                >
                  {Item?.image ? (
                    <Image
                      src={Item.image}
                      width={90}
                      height={90}
                      alt="Product Image"
                    />
                  ) : null}

                  <Stack>
                    <Typography
                      sx={{
                        fontSize: { xs: "20px", sm: "20px", md: "30px" },
                        fontWeight: 900,
                      }}
                    >
                      {Item?.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: "10px", sm: "10px", md: "20px" },
                        fontWeight: 500,
                        color: "text.disabled",
                      }}
                    >
                      {Item?.description}
                    </Typography>
                  </Stack>
                  <Typography
                    sx={{
                      fontSize: { xs: "20px", sm: "20px", md: "30px" },
                      fontWeight: 900,
                    }}
                  >
                    {Item?.OI.price}DA
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: "20px", sm: "20px", md: "30px" },
                      fontWeight: 900,
                    }}
                  >
                    X{Item?.OI.quantity}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: "10px", sm: "10px", md: "20px" },
                      fontWeight: 500,
                      color: "text.disabled",
                    }}
                  >
                    {Item?.OI._creationTime
                      ? new Date(Item?.OI._creationTime).toLocaleDateString()
                      : ""}
                  </Typography>
                </Stack>
              </Link>
            ))}
            <Stack
              direction={{ xs: "column", sm: "column", md: "row" }}
              spacing={1}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "10px", sm: "10px", md: "20px" },
                  fontWeight: 700,
                }}
              >
                {O.O.FullName}
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "10px", sm: "10px", md: "20px" },
                  fontWeight: 500,
                  color: "text.disabled",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                address: {O.O.Wilaya} / {O.O.Daira} / {O.O.City}
                <BusinessIcon />
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "10px", sm: "10px", md: "20px" },
                  fontWeight: 500,
                  color: "text.disabled",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                0{O.O.PhoneN}
                <LocalPhoneIcon />
              </Typography>
            </Stack>
            <Stack
              direction={{ xs: "column", sm: "column", md: "row" }}
              spacing={1}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                color="error"
                disabled={
                  O.O.status !== "pending" && O.O.status !== "processing"
                }
                onClick={() => setOpen(true)}
              >
                Cancel X
              </Button>
              <Typography
                sx={{
                  fontSize: { xs: "20px", sm: "20px", md: "30px" },
                  fontWeight: 900,
                }}
              >
                Total: {O.O.totalPrice}DA
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Collapse>
    </Card>
  );
}


