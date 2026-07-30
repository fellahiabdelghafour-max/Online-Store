
import { Box } from "@mui/material";
import FilteredProducts from "../../../../../components/Products/FilteredProducts/FilteredProducts";
import { Filter } from "../../../../../components/Products/Filter/Filter";

interface ProductsParams {
  params: Promise<{
    products:string ;

  }>;
      searchParams:Promise< {
      category: string;
      bestSeller: "asc" | "desc";
      sort: "asc" | "desc";
      discounted: boolean;
      name:string;
    }>;
}

export default async function Products({ params,searchParams }:ProductsParams) {
  const {category,bestSeller,sort,discounted,name} =await searchParams;
  const {products}=(await params);

  return <Box sx={{mt:6,width:'100vw',minHeight:'100vh'}}>
    <Filter/>
<FilteredProducts category={category } bestSellers={bestSeller } sort={sort} discounted={Boolean(discounted)} PageName={products} ProductName={name}/>    
    </Box>
}
