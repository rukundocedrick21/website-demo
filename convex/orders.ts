import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const orderItem = v.object({
  productId: v.id("products"),
  name: v.string(),
  image: v.string(),
  price: v.number(),
  quantity: v.number(),
});

export const create = mutation({
  args: {
    userId: v.id("users"),
    items: v.array(orderItem),
    subtotal: v.number(),
    shipping: v.number(),
    total: v.number(),
    fullName: v.string(),
    address: v.string(),
    city: v.string(),
  },
  handler: async (ctx, args) => {
    const orderId = await ctx.db.insert("orders", {
      ...args,
      status: "processing",
    });

    const cartItems = await ctx.db
      .query("cartItems")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    await Promise.all(cartItems.map((item) => ctx.db.delete(item._id)));

    for (const item of args.items) {
      const product = await ctx.db.get(item.productId);
      if (product) {
        await ctx.db.patch(product._id, {
          stock: Math.max(0, product.stock - item.quantity),
        });
      }
    }

    return orderId;
  },
});

export const listByUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, { userId }) => {
    return await ctx.db
      .query("orders")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const listAll = query({
  args: {},
  handler: async (ctx) => {
    const orders = await ctx.db.query("orders").order("desc").collect();
    return await Promise.all(
      orders.map(async (order) => {
        const buyer = await ctx.db.get(order.userId);
        return { ...order, buyerName: buyer?.fullName ?? "Unknown" };
      })
    );
  },
});

export const updateStatus = mutation({
  args: {
    orderId: v.id("orders"),
    status: v.union(
      v.literal("processing"),
      v.literal("shipped"),
      v.literal("delivered")
    ),
  },
  handler: async (ctx, { orderId, status }) => {
    await ctx.db.patch(orderId, { status });
  },
});
