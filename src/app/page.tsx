import { Hero } from "@/components/hero";
import { FeatureBar } from "@/components/feature-bar";
import { CategoriesGrid } from "@/components/categories-grid";
import { BestSellers } from "@/components/best-sellers";
import { PromoBanner } from "@/components/promo-banner";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureBar />
      <CategoriesGrid />
      <BestSellers />
      <PromoBanner />
      <Testimonials />
    </>
  );
}
