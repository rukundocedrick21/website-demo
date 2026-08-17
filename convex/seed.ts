import { mutation } from "./_generated/server";

const PRODUCTS = [
  {
    name: "Aurora Smartwatch",
    category: "Electronics",
    description:
      "A round-face smartwatch with a seven-day battery, heart-rate tracking, and a sapphire-coated face that shrugs off scratches.",
    price: 89.99,
    compareAtPrice: 129.99,
    image: "watch",
    stock: 24,
    featured: true,
  },
  {
    name: "Cloudwave Headphones",
    category: "Electronics",
    description:
      "Over-ear wireless headphones with plush memory-foam cups and 30 hours of playback on a single charge.",
    price: 59.99,
    compareAtPrice: 89.99,
    image: "headphones",
    stock: 40,
    featured: true,
  },
  {
    name: "Trailhead Backpack",
    category: "Accessories",
    description:
      "A 22-litre canvas backpack with a padded laptop sleeve and a water-resistant base for daily commutes or short trips.",
    price: 39.99,
    compareAtPrice: 59.99,
    image: "backpack",
    stock: 18,
    featured: true,
  },
  {
    name: "Glide Running Shoes",
    category: "Sports",
    description:
      "Lightweight knit runners with responsive foam cushioning, built for easy miles and everyday wear.",
    price: 49.99,
    compareAtPrice: 79.99,
    image: "footprints",
    stock: 32,
    featured: true,
  },
  {
    name: "Bloom Eau de Parfum",
    category: "Beauty",
    description:
      "A soft floral fragrance with notes of jasmine and white tea, bottled in a refillable glass flask.",
    price: 29.99,
    compareAtPrice: 49.99,
    image: "sparkles",
    stock: 27,
    featured: true,
  },
  {
    name: "Heritage Cotton Tee",
    category: "Fashion",
    description:
      "A heavyweight 100% cotton tee cut for a relaxed fit, garment-dyed for a slightly worn-in look from day one.",
    price: 19.99,
    image: "shirt",
    stock: 60,
    featured: false,
  },
  {
    name: "Nomad Canvas Tote",
    category: "Accessories",
    description:
      "A sturdy waxed-canvas tote with leather handles, roomy enough for a laptop, a notebook, and the day's groceries.",
    price: 24.99,
    image: "shopping-bag",
    stock: 35,
    featured: false,
  },
  {
    name: "Lumen Desk Lamp",
    category: "Home & Kitchen",
    description:
      "A dimmable LED desk lamp with a warm-to-cool colour range and a weighted base that won't tip.",
    price: 34.99,
    image: "lamp",
    stock: 21,
    featured: false,
  },
  {
    name: "Verdant Ceramic Planter",
    category: "Home & Kitchen",
    description:
      "A hand-glazed ceramic planter with a drainage dish, sized for a small fig, pothos, or herb garden.",
    price: 22.99,
    image: "flower-2",
    stock: 29,
    featured: false,
  },
  {
    name: "Drift Sunglasses",
    category: "Accessories",
    description:
      "Polarised lenses in a lightweight acetate frame that folds flat into the included hard case.",
    price: 27.99,
    image: "glasses",
    stock: 33,
    featured: false,
  },
  {
    name: "Pulse Resistance Bands",
    category: "Sports",
    description:
      "A set of five resistance bands with a door anchor and printed guide, covering everything from warm-ups to full sessions.",
    price: 18.99,
    image: "dumbbell",
    stock: 50,
    featured: false,
  },
  {
    name: "Terra Skincare Set",
    category: "Beauty",
    description:
      "A three-step cleanser, serum, and moisturiser set formulated with green tea extract for daily use.",
    price: 32.99,
    image: "droplet",
    stock: 26,
    featured: false,
  },
  {
    name: "Wanderlust Duffel Bag",
    category: "Fashion",
    description:
      "A weekender duffel with a separate shoe compartment and a strap that clips onto rolling luggage.",
    price: 44.99,
    image: "briefcase",
    stock: 17,
    featured: false,
  },
  {
    name: "Echo Bluetooth Speaker",
    category: "Electronics",
    description:
      "A pocket-sized speaker with room-filling sound, 12-hour battery life, and an IPX6 splash-proof shell.",
    price: 42.99,
    image: "speaker",
    stock: 38,
    featured: false,
  },
  {
    name: "Horizon Linen Shirt",
    category: "Fashion",
    description:
      "A breathable linen-blend shirt with a relaxed collar, equally at home buttoned up or worn open over a tee.",
    price: 36.99,
    image: "shirt",
    stock: 22,
    featured: false,
  },
];

export const seedDatabase = mutation({
  args: {},
  handler: async (ctx) => {
    const existingUsers = await ctx.db.query("users").collect();
    if (existingUsers.length > 0) {
      return { status: "already-seeded", message: "Database already has data. Nothing changed." };
    }

    const sellerId = await ctx.db.insert("users", {
      fullName: "Cedric Uwase",
      email: "seller@sagemarket.test",
      password: "seller123",
      role: "seller",
      avatarColor: "#5f7245",
      location: "Kigali, Rwanda",
    });

    const buyerSeeds = [
      {
        fullName: "Aline Mutesi",
        email: "aline@sagemarket.test",
        avatarColor: "#a3752c",
        location: "Kigali, Rwanda",
      },
      {
        fullName: "Diane Ishimwe",
        email: "diane@sagemarket.test",
        avatarColor: "#8a5fa3",
        location: "Musanze, Rwanda",
      },
      {
        fullName: "Eric Bahati",
        email: "eric@sagemarket.test",
        avatarColor: "#3d7ea6",
        location: "Huye, Rwanda",
      },
      {
        fullName: "Grace Uwimana",
        email: "grace@sagemarket.test",
        avatarColor: "#b25a5a",
        location: "Rubavu, Rwanda",
      },
    ];

    const buyerIds = [];
    for (const buyer of buyerSeeds) {
      const id = await ctx.db.insert("users", {
        ...buyer,
        password: "buyer123",
        role: "buyer",
      });
      buyerIds.push(id);
    }

    for (const product of PRODUCTS) {
      const slug = product.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      await ctx.db.insert("products", {
        ...product,
        slug,
        rating: 4.3 + Math.round(Math.random() * 6) / 10,
        reviewCount: 20 + Math.floor(Math.random() * 140),
        sellerId,
      });
    }

    return {
      status: "seeded",
      message: `Created 1 seller, ${buyerIds.length} buyers, and ${PRODUCTS.length} products.`,
    };
  },
});
