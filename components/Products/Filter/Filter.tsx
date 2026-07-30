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
          position: "fixed",
          bottom: 400,
          left: 9,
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
          bottom: 400,
          left: 9,
          width: { xs: "50%", sm: "30%", md: "15%" },
          minHeight: 200,
          zIndex: 1,
          bgcolor: "background.paper",
          display: openFilter ? "flex" : "none",
          alignItems: "flex-start",
          flexDirection: "column",
          px: 2,
          gap: 2,
        }}
      >
        <IconButton
          sx={{ position: "absolute", top: 0, right: 0 }}
          onClick={() => setOpenFilter(false)}
        >
          <CloseFullscreenIcon />
        </IconButton>
        <Typography sx={{ fontSize: "30px", fontWeight: 700 }}>
          Filter <FilterAltOutlinedIcon />
        </Typography>
        <Typography sx={{ fontSize: "20px", fontWeight: 700 }}>
          Price Range
        </Typography>
        <Stack
          direction={"row"}
          spacing={1}
          sx={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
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
              "& .MuiInputLabel-root": { color: "text.disabled" },
              "& .MuiInputLabel-root.Mui-focused": { color: "text.disabled" },
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}
