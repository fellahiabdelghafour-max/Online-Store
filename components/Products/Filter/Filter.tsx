"use client";
import {
  Box,
  Button,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import CloseFullscreenIcon from "@mui/icons-material/CloseFullscreen";
import { useState } from "react";
import { useProductContext } from "../../../cotext/product_context";

export function Filter() {
  const [openFilter, setOpenFilter] = useState(true);
  const ProductContext = useProductContext();
  if (!ProductContext) return;
  const { setPrice, price } = ProductContext;

  return (
    <Box>
      <Button
        onClick={() => setOpenFilter(true)}
        sx={{
          display: openFilter ? "none" : "",
          position:'fixed',
          transform:'translate(10px,50%)',
          zIndex: 1,
          color: "text.primary",
          fontWeight: 700,
          bgcolor: "background.blurBg",
        }}
        variant="contained"
      >
        Filter
      </Button>
      <Box
        sx={{
          position: "fixed",
          transform:'translate(10px,50%)',
          maxWidth: { xs: "30%", sm: "30%", md: "15%" },
          minHeight: 150,
          zIndex: 1,
          bgcolor: "background.paper",
          display: openFilter ? "flex" : "none",
          alignItems: "flex-start",
          flexDirection: "column",
          p: 1,
          gap: 2,
        }}
      >
        <Stack direction={'row'} sx={{justifyContent:'space-between',direction:'rtl',alignItems:'center'}}>
        <IconButton
          onClick={() => setOpenFilter(false)}
        >
          <CloseFullscreenIcon />
        </IconButton>
        <FilterAltOutlinedIcon />
        <Typography sx={{ fontSize: {xs:'20px',sm:'20px',md:'30px'}, fontWeight: 700 }}>
          Filter 
        </Typography>          
        </Stack>

        <Typography sx={{ fontSize:{xs:'10px',sm:'10px',md:'10px'}, fontWeight: 700 }}>
          Price Range
        </Typography>
        <Stack
          direction={{xs:'column',sm:'column',md:"row"}}
          spacing={1}
          sx={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            px: 1,
          }}
        >
          <TextField
            value={price.max}
            type="number"
            label="max"
            onChange={(e) => {
              setPrice({
                ...price,
                max: e.target.value === "" ? undefined : Number(e.target.value),
              });
            }}
            sx={{
              boxShadow: "none",
              border: "1px solid text.primary",
              bgcolor: "background.default",
              width:{xs:'100%',sm:'100%',md:'50%'},
              "& .MuiInputLabel-root": { color: "text.disabled" },
            }}
          />
          <Typography>-</Typography>
          <TextField
            value={price.min}
            type="number"
            label="min"
            onChange={(e) => {
              setPrice({
                ...price,
                min: e.target.value === "" ? undefined : Number(e.target.value),
              });
            }}
            sx={{
              boxShadow: "none",
              border: "1px solid text.primary",
              bgcolor: "background.default",
              width:{xs:'100%',sm:'100%',md:'50%'},
              "& .MuiInputLabel-root": { color: "text.disabled" },
              "& .MuiInputLabel-root.Mui-focused": { color: "text.disabled" },
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}
