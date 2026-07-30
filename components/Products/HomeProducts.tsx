import { Box, Button } from "@mui/material";
import { usePaginatedQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import SkeletonProducts from "./SkeletonProducts/skeletonProducts";
import { useState } from "react";
import CreateProducteDialog from "./CreateProduct/createProduct";
import EditeProducteDialog from "./EditeProduct/editeProduct";
import { Id } from "../../convex/_generated/dataModel";
import DeleteProducte from "./DeleteProduct/deleteProduct";
import ProductCard from "./ProductCards/ProductCards";

export default function Products() {
  const [open, setOpen] = useState<"edite" | "create" | "delete" | null>(null);
  const [id, setId] = useState<Id<"Product"> | undefined>(undefined);
  const Discounted = usePaginatedQuery(
    api.Functions.product.getProducts,
    {
      sort: "asc",
      discounted: true,
    },
    { initialNumItems: 4 },
  );

  const NewArrivals = usePaginatedQuery(
    api.Functions.product.getProducts,
    {
      sort: "asc",
    },
    { initialNumItems: 4 },
  );

  const BestSelers = usePaginatedQuery(
    api.Functions.product.getProducts,
    {
      sold: "desc",
      sort: "desc",
    },
    { initialNumItems: 4 },
  );
  if (Discounted.status === "LoadingFirstPage") return <SkeletonProducts />;
  return (
    <Box sx={{ width: "100%", minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <CreateProducteDialog open={open} setOpen={setOpen} />
      <EditeProducteDialog
        open={open}
        setOpen={setOpen}
        id={id}
        setId={setId}
      />
      <DeleteProducte open={open} setOpen={setOpen} id={id} />
      <Button
        color="primary"
        variant="contained"
        sx={{ ml: 2 }}
        onClick={() => setOpen("create")}
      >
        Create New Product
      </Button>
      {/*Discounted*/}
      <ProductCard
        setOpen={setOpen}
        Product={Discounted}
        setId={setId}
        Title="Discounted"
      />
      {/*==Discounted==*/}
      {/*New Arrivals*/}
      <ProductCard
        setOpen={setOpen}
        Product={NewArrivals}
        setId={setId}
        Title="New Arrivals"
      />
      {/*==New Arrivals==*/}
      {/*Best Sellers*/}
      <ProductCard
        setOpen={setOpen}
        Product={BestSelers}
        setId={setId}
        Title="BestSlers"
      />
      {/*==Best Sellers==*/}
    </Box>
  );
}
