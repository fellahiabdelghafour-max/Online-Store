import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
     bannerCard:defineTable({
                title:v.string(),
                desc:v.string(),
                image:v.id('_storage'),
                ButtonText:v.string(),
     })
})