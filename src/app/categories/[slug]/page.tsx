import { notFound } from "next/navigation";
import CategoryListingPage from "@/components/category-listing-page";
import { categories, getCategory } from "@/data/categories";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  return <CategoryListingPage category={category} />;
}
