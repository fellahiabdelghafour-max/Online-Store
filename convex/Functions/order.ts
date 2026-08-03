import { v } from "convex/values";
import { mutation, query } from "../_generated/server";

export const CreateOrder = mutation({
  args: {
    UserId: v.string(),
    Wilaya: v.string(),
    Daira: v.string(),
    City: v.string(),
    PhoneN: v.union(v.number(), v.literal("")),
    FullName: v.string(),
  },

  handler: async (ctx, args) => {
    const UserId = args.UserId;

    // 1. Get user's cart
    const CartProducts = await ctx.db
      .query("Cart")
      .withIndex("userId", (q) => q.eq("UserId", UserId))
      .collect();

    if (CartProducts.length === 0) {
      throw new Error("Cart is empty");
    }

    // 2. Get products
    const Carts = await Promise.all(
      CartProducts.map(async (FP) => ({
        Product: await ctx.db.get(FP.ProductId),
        quantity: FP.quantity,
        CartId: FP._id,
      })),
    );

    // 3. Validate products and stock
    for (const Cart of Carts) {
      const CP = Cart.Product;

      if (!CP) {
        throw new Error("One of the products no longer exists");
      }

      if (CP.amount < Cart.quantity) {
        throw new Error(
          `Not enough stock for product ${CP.name}. Available: ${CP.amount}`,
        );
      }
    }

    // 4. Calculate total price from database
    const totalPrice = Carts.reduce((total, Cart) => {
      if (!Cart.Product) return total;

      return total + Cart.Product.price * Cart.quantity;
    }, 0);

    // 5. Create order
    const OrderId = await ctx.db.insert("Order", {
      UserId,
      status: "pending",
      totalPrice,
      PhoneN: args.PhoneN,
      Wilaya: args.Wilaya,
      Daira: args.Daira,
      City: args.City,
      FullName: args.FullName,
    });

    // 6. Create order items + update stock + delete cart
    for (const Cart of Carts) {
      const CP = Cart.Product;

      if (!CP) continue;

      await ctx.db.insert("OrderItem", {
        OrderId,
        ProductId: CP._id,
        quantity: Cart.quantity,
        price: CP.price,
      });

      await ctx.db.patch(CP._id, {
        amount: CP.amount - Cart.quantity,
      });

      await ctx.db.delete(Cart.CartId);
    }

    return OrderId;
  },
});

export const GetUserOrders = query({
  args: { UserId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (!args.UserId) return [];
    const UserId = args.UserId;
    const Orders = await ctx.db
      .query("Order")
      .withIndex("userId", (q) => q.eq("UserId", UserId))
      .collect();
    return Orders;
  },
});

export const UpdateOrderStatus = mutation({
  args: {
    OrderId: v.id("Order"),
    status: v.union(
      v.literal("pending"),
      v.literal("processing"),
      v.literal("shipped"),
      v.literal("delivered"),
      v.literal("canceled"),
    ),
  },
  handler: async (ctx, args) => {
    if (!args.OrderId) throw new Error("OrderId is required");
    const Order = await ctx.db.patch(args.OrderId, {
      status: args.status,
    });
    return Order;
  },
});

export const getOrderItemByOrderId = query({
  args: { id: v.id("Order") },
  handler: async (ctx, args) => {
    const OrderItems = await ctx.db
      .query("OrderItem")
      .withIndex("OId", (q) => q.eq("OrderId", args.id))
      .collect();

    const OrderItemWithProductInfo = await Promise.all(
      OrderItems.map(async (OI) => {
        const Product = await ctx.db.get(OI.ProductId);
        if (!Product?.image) return;
        const ImageUrl = await ctx.storage.getUrl(Product?.image);
        return {
          OI,
          name: Product?.name,
          description: Product?.description,
          image: ImageUrl,
        };
      }),
    );
    return OrderItemWithProductInfo;
  },
});

export const deleteOrder = mutation({
  args: { Id: v.id("Order") },
  handler: async (ctx, args) => {
    const OrderItems = await ctx.db
      .query("OrderItem")
      .withIndex("OId", (q) => q.eq("OrderId", args.Id))
      .collect();

      await Promise.all(OrderItems.map(async(O)=>{
          await ctx.db.delete(O._id);
      }));

      await ctx.db.delete(args.Id);
  },
});
