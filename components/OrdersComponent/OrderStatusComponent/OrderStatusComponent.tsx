/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import {
  Box,
} from "@mui/material";


import PendingIcon from "@mui/icons-material/Pending";
import MemoryIcon from "@mui/icons-material/Memory";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { Id } from "../../../convex/_generated/dataModel";
import { useEffect, useState } from "react";


 export default function OrderStatusComponent({O}:{O:{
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
    }}}){
 
         const [progress, setProgress]=useState('0');
         const target=O.O.status === "pending"
                  ? "5%"
                  : O.O.status === "processing"
                    ? "25%"
                    : O.O.status === "shipped"
                      ? "50%"
                      : O.O.status === "delivered"
                        ? "75%"
                        : "0%";

      useEffect(()=>{
         setProgress(target)
      },[target])
    return(        <Box
          sx={{
            width: "100%",
            px: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Pending */}
          <Box
            sx={{
              position: "relative",
              zIndex: 3,

              "&::after": {
                content: "'Pending'",
                position: "absolute",
                bottom: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                color: "text.primary",
                bgcolor: "background.paper",
                px: 1,
                py: 0.5,
                borderRadius: 1,
                whiteSpace: "nowrap",
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.2s ease",
              },

              "&:hover::after": {
                opacity: 1,
              },

              "&:hover": {
                cursor: "pointer",
              },
            }}
          >
            <PendingIcon
              sx={{
                fontSize: { xs: "30px", sm: "30px", md: "60px" },
                color: O.O.status === "canceled" ? "" : "#0f68ee",
                bgcolor: "background.paper",
                borderRadius: "50%",
                display: "block",transition:'all 1s ease',
              }}
            />
          </Box>

          {/* Processing */}
          <Box
            sx={{
              position: "relative",
              zIndex: 3,

              "&::after": {
                content: "'Processing'",
                position: "absolute",
                bottom: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                color: "text.primary",
                bgcolor: "background.paper",
                px: 1,
                py: 0.5,
                borderRadius: 1,
                whiteSpace: "nowrap",
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.2s ease",
              },

              "&:hover::after": {
                opacity: 1,
              },

              "&:hover": {
                cursor: "pointer",
              },
            }}
          >
            <MemoryIcon
              sx={{
                fontSize: { xs: "30px", sm: "30px", md: "60px" },
                color:
                  O.O.status !== "pending" && O.O.status !== "canceled"
                    ? "#0f68ee"
                    : "",
                bgcolor: "background.paper",
                borderRadius: "50%",
                display: "block",transition:'all 1s ease',
              }}
            />
          </Box>

          {/* Shipped */}
          <Box
            sx={{
              position: "relative",
              zIndex: 3,

              "&::after": {
                content: "'Shipped'",
                position: "absolute",
                bottom: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                color: "text.primary",
                bgcolor: "background.paper",
                px: 1,
                py: 0.5,
                borderRadius: 1,
                whiteSpace: "nowrap",
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.2s ease",
              },

              "&:hover::after": {
                opacity: 1,
              },

              "&:hover": {
                cursor: "pointer",
              },
            }}
          >
            <LocalShippingIcon
              sx={{
                fontSize: { xs: "30px", sm: "30px", md: "60px" },
                color:
                  O.O.status !== "pending" &&
                  O.O.status !== "processing" &&
                  O.O.status !== "canceled"
                    ? "#0f68ee"
                    : "",
                bgcolor: "background.paper",
                borderRadius: "50%",
                display: "block",transition:'all 1s ease',
              }}
            />
          </Box>

          {/* Delivered */}
          <Box
            sx={{
              position: "relative",
              zIndex: 3,

              "&::after": {
                content: "'Delivered'",
                position: "absolute",
                bottom: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                color: "text.primary",
                bgcolor: "background.paper",
                px: 1,
                py: 0.5,
                borderRadius: 1,
                whiteSpace: "nowrap",
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.2s ease",
              },

              "&:hover::after": {
                opacity: 1,
              },

              "&:hover": {
                cursor: "pointer",
              },
            }}
          >
            <CheckCircleIcon
              sx={{
                fontSize: { xs: "30px", sm: "30px", md: "60px" },
                color: O.O.status === "delivered" ? "#0f68ee" : "",
                bgcolor: "background.paper",
                borderRadius: "50%",
                display: "block",transition:'all 1s ease',
              }}
            />
          </Box>

          {/* Canceled */}
          <Box
            sx={{
              position: "relative",
              zIndex: 3,

              "&::after": {
                content: "'Canceled'",
                position: "absolute",
                bottom: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                color: "text.primary",
                bgcolor: "background.paper",
                px: 1,
                py: 0.5,
                borderRadius: 1,
                whiteSpace: "nowrap",
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.2s ease",
              },

              "&:hover::after": {
                opacity: 1,
              },

              "&:hover": {
                cursor: "pointer",
              },
            }}
          >
            <CancelIcon
              sx={{
                fontSize: { xs: "30px", sm: "30px", md: "60px" },
                color: O.O.status === "canceled" ? "#df0000" : "",
                bgcolor: "background.paper",
                borderRadius: "50%",
                display: "block",transition:'all 1s ease',
              }}
            />
          </Box>

          {/* Progress */}
          <Box
            sx={{
              width:progress,
              height: { xs: 5, sm: 5, md: 10 },
              position: "absolute",
              bgcolor: "#0f68ee",
              zIndex: 2,
              transition:'all 1s ease',
            }}
          />

          {/* Background line */}
          <Box
            sx={{
              width: "100%",
              height: { xs: 5, sm: 5, md: 10 },
              position: "absolute",
              bgcolor: "text.disabled",
              zIndex: 1,
            }}
          />
        </Box>)
}