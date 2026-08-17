import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    fullName: v.string(),
    email: v.string(),
    password: v.string(), // plain text on purpose — this is a teaching demo, not production auth
    role: v.union(v.literal("seller"), v.literal("buyer")),
    avatarColor: v.string(), // hex used to render the initials avatar
    location: v.optional(v.string()),
  }).index("by_email", ["email"]),

  products: defineTable({
    name: v.string(),
    slug: v.string(),
    category: v.string(),
    description: v.string(),
    price: v.number(),
    compareAtPrice: v.optional(v.number()),
    image: v.string(),
    rating: v.number(),
    reviewCount: v.number(),
    stock: v.number(),
    featured: v.boolean(),
    sellerId: v.id("users"),
  })
    .index("by_slug", ["slug"])
    .index("by_seller", ["sellerId"])
    .index("by_category", ["category"]),

  cartItems: defineTable({
    userId: v.id("users"),
    productId: v.id("products"),
    quantity: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_product", ["userId", "productId"]),

  orders: defineTable({
    userId: v.id("users"),
    items: v.array(
      v.object({
        productId: v.id("products"),
        name: v.string(),
        image: v.string(),
        price: v.number(),
        quantity: v.number(),
      })
    ),
    subtotal: v.number(),
    shipping: v.number(),
    total: v.number(),
    status: v.union(
      v.literal("processing"),
      v.literal("shipped"),
      v.literal("delivered")
    ),
    fullName: v.string(),
    address: v.string(),
    city: v.string(),
  }).index("by_user", ["userId"]),
});
