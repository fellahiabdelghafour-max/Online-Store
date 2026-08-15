import { Grid } from "@mui/material";
import FilteredProducts from "../../../../../components/Products/FilteredProducts/FilteredProducts";
import { Filter } from "../../../../../components/Products/Filter/Filter";

interface ProductsParams {
  params: Promise<{
    products: string;
  }>;
  searchParams: Promise<{
    category: string;
    bestSeller: "asc" | "desc";
    sort: "asc" | "desc";
    discounted: boolean;
    name: string;
  }>;
}

export default async function Products({
  params,
  searchParams,
}: ProductsParams) {
  const { category, bestSeller, sort, discounted, name } = await searchParams;
  const { products } = await params;

  return (
    <Grid
      sx={{ mt: 6, width: "100vw", minHeight: "100vh" }}
      container
      spacing={1}
    >
      <Grid size={{xs:4,sm:4,md:2}}>
        <Filter />
      </Grid>
      <Grid size={{xs:8,sm:8,md:10}}>
        <FilteredProducts
          category={category}
          bestSellers={bestSeller}
          sort={sort}
          discounted={Boolean(discounted)}
          PageName={products}
          ProductName={name}
        />
      </Grid>
    </Grid>
  );
}
