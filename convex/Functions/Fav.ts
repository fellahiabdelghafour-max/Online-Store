import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { getToken } from "@convex-dev/better-auth/utils";

export const addProductToFav = mutation({
  args: {
    UserId: v.string(),
    ProductId: v.id("Product"),
  },

  handler: async (ctx, args) => {
    const token = await getToken;
    if (!token) throw new Error("Not authorized");
    const PC = await ctx.db.insert("Favorit", {
      UserId: args.UserId,
      ProductId: args.ProductId,
    });

    return PC;
  },
});

export const getProductFav = query({
  args: { UserId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (!args.UserId) return [];
    const UserId = args.UserId;
    const FavProducts = await ctx.db
      .query("Favorit")
      .withIndex("userId", (q) => q.eq("UserId", UserId))
      .collect();

    const products = await Promise.all(
      FavProducts.map(async (FP) => {
        return await ctx.db.get(FP.ProductId);
      }),
    );

    const ProductsWithImage = await Promise.all(
      products.map(async (product) => {
        if (!product?.image) return;
        const ImageUrl = await ctx.storage.getUrl(product?.image);

        return {
          ...product,
          image: ImageUrl,
        };
      }),
    );

    return ProductsWithImage;
  },
});

export const deleteFavProduct = mutation({
  args: { id: v.id("Favorit") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);

    return "Successful";
  },
});

export const getFavProductById = query({
  args: { id: v.id("Product") },
  handler: async (ctx, args) => {
    const ProductFav = await ctx.db
      .query("Favorit")
      .withIndex("ProductId", (q) => q.eq("ProductId", args.id))
      .unique();

      return ProductFav;
  },
});
