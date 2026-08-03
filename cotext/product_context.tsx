'use client'
import { createContext, ReactNode, useContext, useState } from "react";

interface ProductProps{
    price:{min:number|undefined,max:number|undefined};
    setPrice:(p:{min:number|undefined,max:number|undefined})=>void;
    SearchV:string|undefined;
    setSearchV:(SearchV:string|undefined)=>void;
    showFav:boolean;
    setShowFav:(f:boolean)=>void;
    showCart:boolean;
    setShowCart:(C:boolean)=>void;
}
const ProductContext=createContext<ProductProps|undefined>(undefined)

export default function ProductProvider({children}:{children:ReactNode}){

    const [price,setPrice]=useState<{min:number|undefined,max:number|undefined}>({min:undefined,max:undefined})
    const [SearchV,setSearchV]=useState<string|undefined>(undefined)
    const [showFav,setShowFav]=useState(false);
    const [showCart,setShowCart]=useState(false);
    
return(<ProductContext.Provider value={{price,setPrice,SearchV,setSearchV,showFav,setShowFav,showCart,setShowCart}}>
              {children}
     </ProductContext.Provider>)

}

export const useProductContext=()=>useContext(ProductContext);