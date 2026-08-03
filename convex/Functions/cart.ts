import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { getToken } from "@convex-dev/better-auth/utils";

export const addProductToCart = mutation({
  args: {
    UserId: v.string(),
    ProductId: v.id("Product"),
    quantity: v.number(),
  },

  handler: async (ctx, args) => {
    const token = await getToken;
    if (!token) throw new Error("Not authorized");
    const PC = await ctx.db.insert("Cart", {
      UserId: args.UserId,
      ProductId: args.ProductId,
      quantity: args.quantity,
    });

    return PC;
  },
});

export const getProductCart = query({
  args: { UserId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if(!args.UserId) return [];
     const UserId = args.UserId;
    const CartProducts = await ctx.db
      .query("Cart")
      .withIndex("userId", (q) => q.eq("UserId", UserId))
      .collect();

            const Carts = await Promise.all(
        CartProducts.map(async (FP) => {
            return {Product:await ctx.db.get(FP.ProductId),
            quantity:FP.quantity,
            CartId:FP._id
            };
        })
        );

        const ProductsWithImage= await Promise.all(
             Carts.map( async(Cart)=>{
                  const product=Cart.Product;
                 if(!product?.image) return;
               const ImageUrl=await ctx.storage.getUrl(product?.image);

               return {
                ...Cart,
                Product:{
                    ...product,
                    image:ImageUrl
                }
               }
             })
        );

      return ProductsWithImage;
  },
});

export const deleteCartProduct = mutation({
  args: { id: v.id("Cart") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);

    return "Successful";
  },
});

export const getProductCartById = query({
  args: {
    id: v.id("Product"),
  },

  handler: async (ctx, args) => {
    const product = await ctx.db
      .query("Cart")
      .withIndex('ProductId', (q) =>
        q.eq("ProductId", args.id)
      )
      .first();

    return product;
  },
});

export const updateCartProductQuantity = mutation({
  args: {
    id: v.id("Cart"),
    quantity: v.number(),
  },
  handler:async(ctx, args) => {
      await ctx.db.patch(args.id, {
        quantity: args.quantity,
      });
  },
});