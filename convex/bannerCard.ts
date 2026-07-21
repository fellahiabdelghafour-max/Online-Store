import { v } from "convex/values";
import { mutation } from "./_generated/server";



 export const generateUploadUrl=mutation({
    args:{},
    handler:async (ctx)=> {
         return await ctx.storage.generateUploadUrl()
    }
 })
export const createBannerCard=mutation({
    args:{
        title:v.string(),
        desc:v.string(),
        image:v.id('_storage'),
        ButtonText:v.string()
    },
    handler:async (ctx,args)=>{
        const newCard=ctx.db.insert('bannerCard',
                                      {title:args.title,
                                        desc:args.desc,
                                        image:args.image,
                                        ButtonText:args.ButtonText})
        return newCard
    }
})

