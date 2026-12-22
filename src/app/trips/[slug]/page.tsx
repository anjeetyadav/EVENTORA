import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketplaceCollectionPage } from "@/components/marketplace-pages";
import { getMarketplaceCollection, tripMarketplaceCollections } from "@/data/marketplace";

export function generateStaticParams() {
  return tripMarketplaceCollections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getMarketplaceCollection("trip", slug);

  if (!page) {
    notFound();
  }

  return {
    title: `${page.title} | MOMENTA`,
    description: page.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getMarketplaceCollection("trip", slug);

  if (!page) {
    notFound();
  }

  return <MarketplaceCollectionPage collection={page} />;
}
