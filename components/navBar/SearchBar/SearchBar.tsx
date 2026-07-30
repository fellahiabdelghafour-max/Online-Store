"use client";
import {
  Box,
  Card,
  ClickAwayListener,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useProductContext } from "../../../cotext/product_context";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const ProductContext = useProductContext();
  const SearchV = ProductContext?.SearchV ?? "";
  const setSearchV = ProductContext?.setSearchV;
  const Products = useQuery(api.Functions.product.searchProduct, {
    name: SearchV,
  });

  if (!ProductContext) return null;

  return (
    <ClickAwayListener onClickAway={() => setSearchV?.("")} >
      <FormControl
       
        sx={{
          color: "text.primary",
          width: { xs: "80%", sm: "80%", md: "50%" },
          position: "relative",
          borderRadius: "4px",
          ":after": {
            content: '""',
            position: "absolute",
            height: "3px",
            width: "100%",
            left: 1,
            bottom: 0,
            background: "#08489c",
            transform: "scaleX(0)",
            transformOrigin: "left",
            transition: "transform .6s ease",
          },
          "&:hover::after": {
            transform: "scaleX(1)",
          },
          bgcolor: "background.paper",
        }}
      >
        <InputLabel
          htmlFor="Search-Input"
          sx={{
            color: "text.primary",
          }}
        >
          Search
        </InputLabel>
        <OutlinedInput
         onKeyDown={(e)=>{
                if(e.key==='Enter'){
                  router.push(`/products/Search_Product?name=${SearchV}`);
                  setSearchV?.("");                    
                }

                }}
          value={SearchV}
          onChange={(e) => setSearchV?.(e.target.value)}
          id="Search-Input"
          startAdornment={
            <InputAdornment position="start">
              <IconButton
                onClick={() => {
                  router.push(`/products/Search_Product?name=${SearchV}`);
                  setSearchV?.("");
                }}
              >
                <SearchIcon />
              </IconButton>
            </InputAdornment>
          }
          label="Search"
        />
        <Box sx={{ width: "100%" }}>
          <Stack
            sx={{
              position: "absolute",
              width: "100%",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {Products?.map((Product) => (
              <Card
                onClick={() => {
                  router.push(`/productPage/${Product._id}`);
                  setSearchV?.("");
                }}
                key={Product._id}
                sx={{
                  width: "80%",
                  border: "1px solid #303d66",
                  borderRadius: "7px",
                  ":hover": { cursor: "pointer", bgcolor: "gray" },
                }}
              >
                <Stack direction={"row"} spacing={1}>
                  <Image
                    src={`${Product.image}`}
                    alt="Product Image"
                    width={50}
                    height={70}
                  />
                  <Stack spacing={1}>
                    <Typography
                      sx={{
                        fontSize: { xs: "15px", sm: "15", md: "20px" },
                        fontWeight: 600,
                      }}
                    >
                      {Product.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: "10px", sm: "10", md: "15px" },
                        fontWeight: 600,
                      }}
                    >
                      {Product.description}
                    </Typography>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Stack>
        </Box>
      </FormControl>
    </ClickAwayListener>
  );
}
