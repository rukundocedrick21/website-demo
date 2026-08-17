import {
  boolean,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core"

// ---------- Better Auth tables ----------
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").default(false).notNull(),
  image: text("image"),
  role: text("role").default("customer").notNull(), // customer | seller | admin
  location: text("location"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
})

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
})

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
})

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
})

// ---------- App tables ----------
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sellerId: text("sellerId").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").default("").notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).default("0").notNull(),
  compareAtPrice: numeric("compareAtPrice", { precision: 12, scale: 2 }),
  image: text("image").default("").notNull(),
  location: text("location").default("").notNull(),
  stock: integer("stock").default(0).notNull(),
  isFeatured: boolean("isFeatured").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
})

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerId: text("customerId").notNull(),
  totalAmount: numeric("totalAmount", { precision: 12, scale: 2 })
    .default("0")
    .notNull(),
  status: text("status").default("pending").notNull(),
  shippingName: text("shippingName").default("").notNull(),
  shippingAddress: text("shippingAddress").default("").notNull(),
  shippingPhone: text("shippingPhone").default("").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
})

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("orderId").notNull(),
  productId: integer("productId").notNull(),
  productName: text("productName").default("").notNull(),
  quantity: integer("quantity").default(1).notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).default("0").notNull(),
})

export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  productId: integer("productId").notNull(),
  customerId: text("customerId").notNull(),
  customerName: text("customerName").default("").notNull(),
  comment: text("comment").default("").notNull(),
  rating: integer("rating").default(5).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
})

export type Product = typeof products.$inferSelect
export type Order = typeof orders.$inferSelect
export type OrderItem = typeof orderItems.$inferSelect
export type Comment = typeof comments.$inferSelect
export type User = typeof user.$inferSelect
