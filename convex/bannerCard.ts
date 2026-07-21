import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});
export const createBannerCard = mutation({
  args: {
    title: v.string(),
    desc: v.string(),
    image: v.id("_storage"),
    ButtonText: v.string(),
  },
  handler: async (ctx, args) => {
    const newCard = ctx.db.insert("bannerCard", {
      title: args.title,
      desc: args.desc,
      image: args.image,
      ButtonText: args.ButtonText,
    });
    return newCard;
  },
});

export const getBannerCards = query({
  args: {},
  handler: async (ctx) => {
    const Banners = await ctx.db.query("bannerCard").collect();
    const BannersWithImage = await Promise.all(
      Banners.map(async (Banner) => {
        const imageUrl = await ctx.storage.getUrl(Banner.image);
        return {
          ...Banner,
          image: imageUrl,
        };
      }),
    );
    return BannersWithImage;
  },
});

export const deleteBannerCardById = mutation({
  args: { id: v.id("bannerCard") },
  handler: async (ctx, args) => {
    const DeletedBanner = ctx.db.delete("bannerCard", args.id);

    return DeletedBanner;
  },
});
