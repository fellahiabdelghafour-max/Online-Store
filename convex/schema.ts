import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  bannerCard: defineTable({
    title: v.string(),
    desc: v.string(),
    image: v.id("_storage"),
    ButtonText: v.string(),
    distination: v.string(),
  }),
  Category: defineTable({
    name: v.string(),
    image: v.id("_storage"),
    description: v.string(),
  }),
  Product: defineTable({
    name: v.string(),
    Category: v.string(),
    price: v.float64(),
    brand: v.string(),
    image: v.id("_storage"),
    amount: v.number(),
    description: v.string(),
    oldPrice: v.optional(v.float64()),
    discount: v.boolean(),
    sold: v.number(),
    type: v.string(),
  })
    .index("brand", ["brand"])
    .index("price", ["price"])
    .index("Category", ["Category"])
    .index("Category_Price", ["Category", "price"])
    .index("brand_price", ["brand", "price"])
    .index("brand_category_price", ["brand", "Category", "price"])
    .index("sold", ["sold"])
    .index("discount_price", ["discount", "price"])
    .searchIndex("name_price", { searchField: "name", filterFields: ["price"] })
    .searchIndex("name", { searchField: "name" }),
  EmailVerification: defineTable({
    Email: v.string(),
    ExpiredAt: v.number(),
    attempts: v.number(),
    code: v.number(),
  }).index("Email", ["Email"]),

  Cart: defineTable({
    ProductId: v.id("Product"),
    quantity: v.number(),
    UserId: v.string(),
  })
  .index('ProductId',['ProductId'])
  .index("userId", ["UserId"]),
  Favorit: defineTable({
    UserId: v.string(),
    ProductId: v.id("Product"),
  })
  .index('ProductId',['ProductId'])
  .index("userId", ["UserId"]),
  Order: defineTable({
    UserId: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("processing"),
      v.literal("shipped"),
      v.literal("delivered"),
      v.literal("canceled"),
    ),
    Wilaya:v.string(),
    Daira:v.string(),
    City:v.string(),
    PhoneN:v.union(v.number(),v.literal('')),
    FullName:v.string(),
    totalPrice: v.number(),
  }).index("userId", ["UserId"]),
  OrderItem: defineTable({
    OrderId: v.id("Order"),
    ProductId: v.id("Product"),
    quantity: v.number(),
    price: v.number(),
  }).index('OId',['OrderId']),
});
