import ProductPageComponent from "../../../../../components/Products/productPage/productPage";
import { Id } from "../../../../../convex/_generated/dataModel";

interface paramsProp{
    params:Promise<{productPage:Id<'Product'>}>
}
export default async function ProductPage({params}:paramsProp){
         const {productPage}= await params

    return<ProductPageComponent id={productPage}/>
}