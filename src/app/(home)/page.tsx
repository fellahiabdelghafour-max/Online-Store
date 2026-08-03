"use client";
import { Box } from "@mui/material";
import BannerCard from "../../../components/BannerCard/bannerCard";
import CtegoryCards from "../../../components/Category/categoryCard";
import Products from "../../../components/Products/HomeProducts";
import { Metadata } from "next";



export default function Home() {
  return (
    <Box sx={{ bgcolor: "background.default" }}>
      <BannerCard />
      <CtegoryCards/>
      <Products/>
    </Box>
  );
}
