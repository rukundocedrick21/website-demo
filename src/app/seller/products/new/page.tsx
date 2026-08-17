"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { EMPTY_PRODUCT, ProductForm, type ProductFormValues } from "@/components/product-form";
import { useCurrentUser } from "@/context/user-context";

export default function NewProductPage() {
  const { currentUser } = useCurrentUser();
  const createProduct = useMutation(api.products.create);
  const router = useRouter();

  const handleSubmit = async (values: ProductFormValues) => {
    if (!currentUser) return;
    await createProduct({
      name: values.name,
      category: values.category,
      description: values.description,
      price: parseFloat(values.price) || 0,
      compareAtPrice: values.compareAtPrice ? parseFloat(values.compareAtPrice) : undefined,
      image: values.image,
      stock: parseInt(values.stock, 10) || 0,
      featured: values.featured,
      sellerId: currentUser._id,
    });
    router.push("/seller/products");
  };

  return (
    <div>
      <h2 className="mb-5 font-bold text-ink">Add a new product</h2>
      <ProductForm initial={EMPTY_PRODUCT} submitLabel="Publish product" onSubmit={handleSubmit} />
    </div>
  );
}
