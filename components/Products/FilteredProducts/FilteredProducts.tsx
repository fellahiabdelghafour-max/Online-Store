"use client";
import { Box, Button } from "@mui/material";
import { usePaginatedQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import SkeletonProducts from "../SkeletonProducts/skeletonProducts";
import { useState } from "react";
import EditeProducteDialog from "../EditeProduct/editeProduct";
import { Id } from "../../../convex/_generated/dataModel";
import DeleteProducte from "../DeleteProduct/deleteProduct";
import ProductCard from "../ProductCards/ProductCards";
import { useProductContext } from "../../../cotext/product_context";

interface ProductsProps {
  category: string | undefined;
  sort: "desc" | "asc";
  bestSellers: "desc" | "asc";
  discounted: boolean | undefined;
  PageName: string;
  ProductName:string;
}

export default function FilteredProducts({
  category,
  sort,
  bestSellers,
  discounted,
  PageName,
  ProductName
}: ProductsProps) {
  const ProductContext = useProductContext();
  const [open, setOpen] = useState<"edite" | "create" | "delete" | null>(null);
  const [id, setId] = useState<Id<"Product"> | undefined>(undefined);
  const price = ProductContext?.price ?? { min: undefined, max: undefined };
  let name: string;
  if (PageName.split("_").length >= 2) {
    name = PageName.split("_")[0] + " " + PageName.split("_")[1];
  } else {
    name = PageName;
  }

  const Products = usePaginatedQuery(
    api.Functions.product.getProducts,
    {
      sort: sort,
      discounted: discounted,
      sold: bestSellers,
      Category: category,
      name:ProductName,
      minP: price.min,
      maxP: price.max,
    },
    { initialNumItems: 8 },
  );
  if (Products.status === "LoadingFirstPage") return <SkeletonProducts />;
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        p: { xs: 1, md: 2 },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <EditeProducteDialog
        open={open}
        setOpen={setOpen}
        id={id}
        setId={setId}
      />
      <DeleteProducte open={open} setOpen={setOpen} id={id} />

      {/*Discounted*/}
      <ProductCard
        setOpen={setOpen}
        Product={Products}
        setId={setId}
        Title={name}
      />
      {/*==Discounted==*/}

      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          m: 3,
        }}
      >
        <Button
          variant="contained"
          onClick={() => Products.loadMore(8)}
          loading={Products.isLoading}
          loadingPosition="start"
          sx={{
            color: "text.primary",
            bgcolor: "background.paper",
            width: "400px",
            height: "60px",
            display: Products.status === "CanLoadMore" ? "" : "none",
          }}
        >
          Load More <ArrowRightAltIcon />
        </Button>
      </Box>
    </Box>
  );
}
