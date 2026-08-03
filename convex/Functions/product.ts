import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { paginationOptsValidator } from "convex/server";

const ProducteProps = {
  name: v.string(),
  category: v.string(),
  amount: v.number(),
  image: v.optional(v.id("_storage")),
  price: v.float64(),
  brand: v.string(),
  description: v.string(),
  discount: v.boolean(),
  id: v.optional(v.id("Product")),
  oldPrice: v.optional(v.number()),
  sold: v.number(),
  type: v.string(),
};

export const generateProducte = mutation({
  args: ProducteProps,
  handler: async (ctx, args) => {
    if (!args.image) throw new Error("No Image Existe");
    const newProduct = await ctx.db.insert("Product", {
      name: args.name,
      amount: args.amount,
      image: args.image,
      price: args.price,
      brand: args.brand,
      Category: args.category,
      description: args.description,
      oldPrice: args.oldPrice,
      discount: args.discount,
      sold: args.sold,
      type: args.type,
    });

    return newProduct;
  },
});

export const getProducts = query({
  args: {
    paginationOpts: paginationOptsValidator,
    brand: v.optional(v.string()),
    Category: v.optional(v.string()),
    minP: v.optional(v.number()),
    maxP: v.optional(v.number()),
    sort: v.optional(v.union(v.literal("asc"), v.literal("desc"))),
    discounted: v.optional(v.boolean()),
    sold: v.optional(v.union(v.literal("asc"), v.literal("desc"))),
    name: v.optional(v.string()),
  },

  handler: async (ctx, args) => {
    const minPrice = args.minP ?? 0;
    const maxPrice = args.maxP ?? Number.MAX_SAFE_INTEGER;

    let products;

    // Brand + Category
    if (args.brand && args.Category && args.sort) {
      const brand = args.brand;
      const category = args.Category;
      products = await ctx.db
        .query("Product")
        .withIndex("brand_category_price", (q) =>
          q
            .eq("brand", brand)
            .eq("Category", category)
            .gte("price", minPrice)
            .lte("price", maxPrice),
        )
        .order(args.sort)
        .paginate(args.paginationOpts);
    }

    // Brand only
    else if (args.brand) {
      const brand = args.brand;
      products = await ctx.db
        .query("Product")
        .withIndex("brand_price", (q) =>
          q.eq("brand", brand).gte("price", minPrice).lte("price", maxPrice),
        )
        .paginate(args.paginationOpts);
    }

    // Category only
    else if (args.Category) {
      const Category = args.Category;
      products = await ctx.db
        .query("Product")
        .withIndex("Category_Price", (q) =>
          q
            .eq("Category", Category)
            .gte("price", minPrice)
            .lte("price", maxPrice),
        )
        .paginate(args.paginationOpts);
    }
    // discounted
    else if (args.discounted) {
      const discounted = args.discounted;
      products = await ctx.db
        .query("Product")
        .withIndex("discount_price", (q) =>
          q
            .eq("discount", discounted)
            .gte("price", minPrice)
            .lte("price", maxPrice),
        )
        .paginate(args.paginationOpts);
    }
    // Best Sellers
    else if (args.sold) {
      products = await ctx.db
        .query("Product")
        .withIndex("sold")
        .order(args.sold)
        .paginate(args.paginationOpts);
    } 
    
    else if (args.name) {
      const name = args.name;
      products = await ctx.db
        .query("Product")
        .withSearchIndex("name_price", (q) => q.search("name", name))
        .paginate(args.paginationOpts);

      if (minPrice > 0 || maxPrice < Number.MAX_SAFE_INTEGER) {
        products = {
          ...products,
          page: products.page.filter(
            (product) => product.price >= minPrice && product.price <= maxPrice,
          ),
        };
      }
    }
    // Price only
    else {
      products = await ctx.db
        .query("Product")
        .withIndex("price", (q) =>
          q.gte("price", minPrice).lte("price", maxPrice),
        )
        .paginate(args.paginationOpts);
    }

    const ProductsWithImage = await Promise.all(
      products.page.map(async (product) => ({
        ...product,
        image: await ctx.storage.getUrl(product.image),
      })),
    );

    const result = {
      ...products,
      page: ProductsWithImage,
    };

    return result;
  },
});

export const getProductById = query({
  args: { id: v.optional(v.id("Product")) },
  handler: async (ctx, args) => {
    if (!args.id) throw new Error("No Id");
    const Product = await ctx.db.get(args.id);
    if (!Product?.image) return Product;

    const ImageUrl = await ctx.storage.getUrl(Product.image);
    return {
      ...Product,
      image: ImageUrl,
    };
  },
});

export const editeProduct = mutation({
  args: ProducteProps,
  handler: async (ctx, args) => {
    if (!args.id) throw new Error("No Id");
    if (!args.image) {
      const updatedProduct = await ctx.db.patch(args.id, {
        name: args.name,
        amount: args.amount,
        price: args.price,
        brand: args.brand,
        Category: args.category,
        description: args.description,
        discount: args.discount,
        oldPrice: args.oldPrice,
      });

      return updatedProduct;
    }

    const updatedProduct = await ctx.db.patch(args.id, {
      name: args.name,
      amount: args.amount,
      price: args.price,
      brand: args.brand,
      Category: args.category,
      description: args.description,
      discount: args.discount,
      image: args.image,
    });

    return updatedProduct;
  },
});

export const deleteProduct = mutation({
  args: { id: v.id("Product") },
  handler: async (ctx, args) => {
    if (!args) throw new Error("No Id");
    const DeletedProduct = await ctx.db.delete(args.id);

    return DeletedProduct;
  },
});

export const searchProduct = query({
  args: { name: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (!args.name) return null;
    const name = args.name;
    const SearchProduct = await ctx.db
      .query("Product")
      .withSearchIndex("name", (q) => q.search("name", name))
      .take(10);

    const SearchProductWithImage = await Promise.all(
      SearchProduct.map(async (Product) => {
        const imageUrl = await ctx.storage.getUrl(Product.image);

        return {
          ...Product,
          image: imageUrl,
        };
      }),
    );

    return SearchProductWithImage;
  },
});

export const updateProductAmount = mutation({
  args: { id: v.id("Product"), amount: v.number() },
  handler: async (ctx, args) => {
      ctx.db.patch(args.id, {
        amount: args.amount,
          });
  },
});
