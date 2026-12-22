import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketplaceCollectionPage } from "@/components/marketplace-pages";
import {
  getMarketplaceCollection,
  photographyCollections,
} from "@/data/marketplace";

export function generateStaticParams() {
  return photographyCollections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getMarketplaceCollection("photography", slug);
  if (!collection) {
    notFound();
  }
  return {
    title: `${collection.title} | MOMENTA`,
    description: collection.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getMarketplaceCollection("photography", slug);
  if (!collection) {
    notFound();
  }
  return <MarketplaceCollectionPage collection={collection} />;
}
