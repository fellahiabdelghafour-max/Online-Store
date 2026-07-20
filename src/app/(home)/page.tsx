'use client'
import { Box, Typography } from "@mui/material";
import BannerCard from "../../../components/BannerCard/bannerCarc";


export default function Home() {
  return (

    <Box sx={{bgcolor:'background.default'}}>
      <BannerCard/>
    <Typography>
         Hello world
    </Typography> 

    </Box>

  );
}
