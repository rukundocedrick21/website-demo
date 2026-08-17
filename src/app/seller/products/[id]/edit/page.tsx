"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../../../convex/_generated/api";
import { ProductForm, type ProductFormValues } from "@/components/product-form";
import type { Id } from "../../../../../../convex/_generated/dataModel";

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const productId = id as Id<"products">;
  const product = useQuery(api.products.getById, { productId });
  const updateProduct = useMutation(api.products.update);
  const router = useRouter();

  if (product === undefined) {
    return <p className="text-sm text-ink-soft">Loading…</p>;
  }

  if (product === null) {
    return <p className="text-sm text-ink-soft">Product not found.</p>;
  }

  const initial: ProductFormValues = {
    name: product.name,
    category: product.category,
    description: product.description,
    price: String(product.price),
    compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : "",
    image: product.image,
    stock: String(product.stock),
    featured: product.featured,
  };

  const handleSubmit = async (values: ProductFormValues) => {
    await updateProduct({
      productId,
      name: values.name,
      category: values.category,
      description: values.description,
      price: parseFloat(values.price) || 0,
      compareAtPrice: values.compareAtPrice ? parseFloat(values.compareAtPrice) : undefined,
      image: values.image,
      stock: parseInt(values.stock, 10) || 0,
      featured: values.featured,
    });
    router.push("/seller/products");
  };

  return (
    <div>
      <h2 className="mb-5 font-bold text-ink">Edit {product.name}</h2>
      <ProductForm initial={initial} submitLabel="Save changes" onSubmit={handleSubmit} />
    </div>
  );
}
