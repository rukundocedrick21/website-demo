import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: {
    category: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, { category, search }) => {
    let products = await ctx.db.query("products").order("desc").collect();

    if (category && category !== "All") {
      products = products.filter((p) => p.category === category);
    }

    if (search && search.trim().length > 0) {
      const term = search.trim().toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    return products;
  },
});

export const featured = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").collect();
    return products.filter((p) => p.featured).slice(0, 5);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    return await ctx.db
      .query("products")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
  },
});

export const getById = query({
  args: { productId: v.id("products") },
  handler: async (ctx, { productId }) => {
    return await ctx.db.get(productId);
  },
});

export const listBySeller = query({
  args: { sellerId: v.id("users") },
  handler: async (ctx, { sellerId }) => {
    return await ctx.db
      .query("products")
      .withIndex("by_seller", (q) => q.eq("sellerId", sellerId))
      .order("desc")
      .collect();
  },
});

export const categories = query({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").collect();
    return Array.from(new Set(products.map((p) => p.category)));
  },
});

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const create = mutation({
  args: {
    name: v.string(),
    category: v.string(),
    description: v.string(),
    price: v.number(),
    compareAtPrice: v.optional(v.number()),
    image: v.string(),
    stock: v.number(),
    featured: v.boolean(),
    sellerId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const base = slugify(args.name);
    const existing = await ctx.db
      .query("products")
      .withIndex("by_slug", (q) => q.eq("slug", base))
      .unique();
    const slug = existing ? `${base}-${Date.now().toString(36)}` : base;

    return await ctx.db.insert("products", {
      ...args,
      slug,
      rating: 4.5,
      reviewCount: 0,
    });
  },
});

export const update = mutation({
  args: {
    productId: v.id("products"),
    name: v.string(),
    category: v.string(),
    description: v.string(),
    price: v.number(),
    compareAtPrice: v.optional(v.number()),
    image: v.string(),
    stock: v.number(),
    featured: v.boolean(),
  },
  handler: async (ctx, { productId, ...rest }) => {
    await ctx.db.patch(productId, rest);
  },
});

export const remove = mutation({
  args: { productId: v.id("products") },
  handler: async (ctx, { productId }) => {
    await ctx.db.delete(productId);
  },
});
