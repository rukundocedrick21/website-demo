import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
  args: { userId: v.id("users") },
  handler: async (ctx, { userId }) => {
    const items = await ctx.db
      .query("cartItems")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const withProducts = await Promise.all(
      items.map(async (item) => {
        const product = await ctx.db.get(item.productId);
        return product ? { ...item, product } : null;
      })
    );

    return withProducts.filter((i): i is NonNullable<typeof i> => i !== null);
  },
});

export const add = mutation({
  args: {
    userId: v.id("users"),
    productId: v.id("products"),
    quantity: v.optional(v.number()),
  },
  handler: async (ctx, { userId, productId, quantity }) => {
    const existing = await ctx.db
      .query("cartItems")
      .withIndex("by_user_and_product", (q) =>
        q.eq("userId", userId).eq("productId", productId)
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        quantity: existing.quantity + (quantity ?? 1),
      });
    } else {
      await ctx.db.insert("cartItems", {
        userId,
        productId,
        quantity: quantity ?? 1,
      });
    }
  },
});

export const setQuantity = mutation({
  args: {
    cartItemId: v.id("cartItems"),
    quantity: v.number(),
  },
  handler: async (ctx, { cartItemId, quantity }) => {
    if (quantity <= 0) {
      await ctx.db.delete(cartItemId);
    } else {
      await ctx.db.patch(cartItemId, { quantity });
    }
  },
});

export const remove = mutation({
  args: { cartItemId: v.id("cartItems") },
  handler: async (ctx, { cartItemId }) => {
    await ctx.db.delete(cartItemId);
  },
});

export const clear = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, { userId }) => {
    const items = await ctx.db
      .query("cartItems")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
    await Promise.all(items.map((item) => ctx.db.delete(item._id)));
  },
});
