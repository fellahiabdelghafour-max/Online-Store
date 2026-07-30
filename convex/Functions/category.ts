import { v } from "convex/values";
import {mutation, query } from "../_generated/server";

export const getCategories = query({
  args: {},
  handler: async (ctx) => {
    const Categories = await ctx.db.query("Category").collect();
    const CategoryWithImage = await Promise.all(
      Categories.map(async (Category) => {

        const ImageUrl= await ctx.storage.getUrl(Category.image);
         return{
            ...Category,
            image:ImageUrl
         }  
      }),
    );
    return CategoryWithImage;
  },
});

export const editeCategory= mutation({
    args:{
        image:v.id('_storage'),
        description:v.string(),
        id:v.id('Category')
    },
    handler:async(ctx,args)=>{
         await ctx.db.patch('Category',args.id,{
            image:args.image,
            description:args.description
         })
    }
})

export const getCategory= query({
    args:{id:v.id('Category')},
    handler:async(ctx,args)=>{
      if(!args.id) throw new Error ('No Id')
        const Category= await ctx.db.get('Category',args.id);

        return Category;
    }
})